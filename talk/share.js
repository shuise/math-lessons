// Signalling travels inside the group. Each viewer gets a separate video-only RTC link.
window.bindShare = function (state, ice, toast, uid) {
  const el=id=>document.getElementById(id);
  const button=el('shareScreen'), bar=el('liveBar'), video=el('liveVideo');
  const host=()=>state.role==='host';
  const peers=new Map();
  let live=null, stream=null, pending=null, watching=false;
  const RTC=window.RTCPeerConnection || window.webkitRTCPeerConnection;
  function update() {
    button.disabled=!state.connected;
    button.textContent=stream?'停止共享':pending?'取消共享':live?(watching?'退出观看':'观看屏幕'):'共享屏幕';
    bar.hidden=!live;
    video.hidden=!watching;
    el('liveName').textContent=live ? (stream?'你正在共享屏幕':live.name+' 正在共享屏幕') : '';
    el('liveAction').textContent=button.textContent;
  }
  function drop(id) {
    const pc=peers.get(id);
    if (!pc) return;
    peers.delete(id);
    clearTimeout(pc.timeout);
    pc.close();
  }
  function clear() {
    pending=null;
    if (stream) stream.getTracks().forEach(t=>t.stop());
    stream=null;
    peers.forEach((_,id)=>drop(id));
    video.srcObject=null;
    watching=false;
    live=null;
    update();
  }
  function tell(to, data) {
    if (to==='@') return receive(data);
    const c=state.conns[to];
    if (c && c.conn.open) c.conn.send(data);
  }
  function announce() {
    Object.keys(state.conns).forEach(id=>tell(id,{t:'share',op:'status',live}));
    update();
  }
  function route(from,d) {
    if (!host() || !state.connected || (from!=='@' && !state.conns[from])) return;
    if (d.op==='start') {
      if (live) return tell(from,{t:'share',op:'status',live});
      live={id:d.id,from,name:from==='@'?state.me.name:state.conns[from].name};
      return announce();
    }
    if (!live || d.id!==live.id) return;
    const owner=from===live.from;
    if (owner && d.op==='stop') {clear();announce();return;}
    if (owner ? !['offer','failed'].includes(d.op) : !['watch','leave','answer'].includes(d.op)) return;
    const target=owner?d.to:live.from;
    if (target===from || (target!=='@' && !Object.hasOwnProperty.call(state.conns,target))) return;
    if (d.op==='offer'||d.op==='answer') {
      if (typeof d.sdp!=='string'||d.sdp.length>65536) return;
    }
    tell(target,{t:'share',op:d.op,from,id:live.id,sdp:d.sdp,link:d.link});
  }
  function send(op,to,sdp,link) {
    if (!live) return;
    const data={t:'share',id:live.id,op,to,sdp,link};
    if (host()) route('@',data);
    else if (state.hostConn && state.hostConn.open) state.hostConn.send(data);
  }
  function exitView() {
    if (!watching) return;
    send('leave');
    drop(live.from);
    watching=false;
    video.srcObject=null;
    update();
  }
  function failure(id,pc) {
    if (peers.get(id)!==pc) return;
    if (stream) {drop(id);send('failed',id);}
    else {exitView();toast('无法直连共享画面，请重试或切换网络');}
  }
  async function connect(d) {
    const id=d.from;
    drop(id);
    const pc=new RTC(ice);
    peers.set(id,pc);
    pc.link=d.link;
    pc.timeout=setTimeout(()=>failure(id,pc),20000);
    pc.oniceconnectionstatechange=()=>{
      if (['connected','completed'].includes(pc.iceConnectionState)) clearTimeout(pc.timeout);
      if (pc.iceConnectionState==='failed') failure(id,pc);
    };
    try {
      if (stream) {
        pc.addTrack(stream.getVideoTracks()[0],stream);
        await pc.setLocalDescription(await pc.createOffer());
      } else {
        pc.ontrack=e=>{
          if (peers.get(id)!==pc || !watching) return;
          video.srcObject=e.streams[0] || new MediaStream([e.track]);
          video.play().catch(()=>toast('点击画面播放'));
        };
        await pc.setRemoteDescription({type:'offer',sdp:d.sdp});
        await pc.setLocalDescription(await pc.createAnswer());
      }
      // Send SDP and candidates together, including on browsers with slow STUN.
      if (pc.iceGatheringState!=='complete') await new Promise(resolve=>{
        const timeout=setTimeout(resolve,4000);
        pc.onicegatheringstatechange=()=>{
          if (pc.iceGatheringState==='complete') {clearTimeout(timeout);resolve();}
        };
      });
      if (peers.get(id)===pc) send(pc.localDescription.type,id,pc.localDescription.sdp,pc.link);
    } catch {failure(id,pc);}
  }
  let viewId;
  function receive(d) {
    if (d.op==='status') {
      if (!d.live || !live || live.id!==d.live.id) clear();
      live=d.live;
      update();
      return;
    }
    if (!live || live.id!==d.id) return;
    if (stream && d.op==='leave') drop(d.from);
    if (stream && d.op==='watch') connect(d);
    if (watching && d.op==='offer' && d.link===viewId) connect(d);
    if (watching && d.op==='failed') {exitView();toast('共享连接失败');}
    if (stream && d.op==='answer') {
      const pc=peers.get(d.from);
      if (pc && pc.link===d.link) pc.setRemoteDescription({type:'answer',sdp:d.sdp}).catch(()=>failure(d.from,pc));
    }
  }
  function stop() {
    if (stream) send('stop');
    else if (watching) exitView();
    clear();
  }
  button.onclick=el('liveAction').onclick=async()=>{
    if (stream || pending) return stop();
    if (!state.connected || state.leaving) return;
    if (watching) return exitView();
    if (!RTC) return toast('请使用支持 WebRTC 的浏览器');
    if (live) {
      watching=true;
      viewId=uid();
      update();
      send('watch',null,null,viewId);
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia)
      return toast('当前浏览器无法发起共享，请用电脑浏览器发起');
    const request=pending=uid();
    update();
    try {
      const capture=await navigator.mediaDevices.getDisplayMedia({video:{frameRate:{ideal:15}},audio:false});
      if (pending!==request || !state.connected || state.leaving || live) {
        capture.getTracks().forEach(t=>t.stop());return;
      }
      pending=null;
      stream=capture;
      stream.getVideoTracks()[0].onended=()=>{if(stream===capture) stop();};
      if (!host()) live={from:'self',id:request,name:state.me.name};
      const start={t:'share',op:'start',id:request};
      if (host()) route('@',start);
      else state.hostConn.send(start);
      update();
    } catch {
      if (pending===request || (live && live.id===request)) {clear();toast('未能启动屏幕共享');}
    }
  };
  window.addEventListener('pagehide',stop);
  update();
  return {route,receive,clear,stop,update,
    welcome(id){if (live) tell(id,{t:'share',op:'status',live});},
    left(id){
      if (!live) return;
      if (id===live.from) {clear();announce();}
      else route(id,{op:'leave',id:live.id});
    }
  };
};
