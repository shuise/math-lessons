// Mono PCM WAV plays on iOS and Android without negotiating WebM vs AAC.
(function () {
  'use strict';
  const rate = 16000, limit = rate * 20;
  function wav(samples, sourceRate) {
    const n = Math.min(limit, Math.floor(samples.length * rate / sourceRate));
    if (n < rate / 4) throw Error('语音太短，请重新录制');
    const buffer = new ArrayBuffer(44 + n * 2);
    const view = new DataView(buffer);
    function tag(offset, text) {
      for (let i = 0; i < text.length; i++) view.setUint8(offset+i, text.charCodeAt(i));
    }
    tag(0,'RIFF'); view.setUint32(4,36+n*2,true); tag(8,'WAVE'); tag(12,'fmt ');
    view.setUint32(16,16,true); view.setUint16(20,1,true); view.setUint16(22,1,true);
    view.setUint32(24,rate,true); view.setUint32(28,rate*2,true);
    view.setUint16(32,2,true); view.setUint16(34,16,true);
    tag(36,'data'); view.setUint32(40,n*2,true);
    for (let i=0; i<n; i++) {
      const start = Math.floor(i*sourceRate/rate);
      const end = Math.max(start+1,Math.floor((i+1)*sourceRate/rate));
      let sum=0;
      for (let j=start; j<end; j++) sum+=samples[j];
      view.setInt16(44+i*2,32767*Math.max(-1,Math.min(1,sum/(end-start))),true);
    }
    return new Blob([buffer],{type:'audio/wav'});
  }

  window.bindVoice = function (ready,send,toast) {
    const $ = id => document.getElementById(id);
    const btn=$('recordVoice'), cancel=$('cancelVoice');
    const Context=window.AudioContext || window.webkitAudioContext;
    let active=null;
    function finish(commit) {
      const r=active;
      if (!r) return;
      active=null;
      clearInterval(r.timer);
      if (r.node) { r.node.onaudioprocess=null; r.node.disconnect(); }
      if (r.stream) r.stream.getTracks().forEach(t=>t.stop());
      if (r.ctx) r.ctx.close().catch(()=>{});
      btn.textContent='语音';
      cancel.hidden=true;
      if (commit && r.samples && r.room===ready()) {
        try { send(wav(r.samples.subarray(0,r.used),r.rate),r.room); }
        catch(e) { toast(e.message); }
      }
    }
    cancel.onclick=()=>finish(false);
    btn.onclick=async () => {
      if (active) return finish(true);
      const room=ready();
      if (!room) return toast('请先连接群聊');
      if (!Context || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        toast('当前浏览器不支持录音，请使用 HTTPS 和系统浏览器'); return;
      }
      const r=active={room,used:0};
      btn.textContent='授权中…'; cancel.hidden=false;
      try {
        r.ctx=new Context();
        const tasks=[r.ctx.resume(),navigator.mediaDevices.getUserMedia({audio:true}).then(stream=>{
          if (active!==r) stream.getTracks().forEach(t=>t.stop());
          else r.stream=stream;
        })];
        await Promise.all(tasks);
        if (active!==r) return;
        r.rate=r.ctx.sampleRate;
        r.samples=new Float32Array(r.rate*20);
        const source=r.ctx.createMediaStreamSource(r.stream);
        r.node=r.ctx.createScriptProcessor(4096,1,1);
        r.node.onaudioprocess=e=>{
          if (active!==r) return;
          const chunk=e.inputBuffer.getChannelData(0).subarray(0,r.samples.length-r.used);
          r.samples.set(chunk,r.used);
          r.used+=chunk.length;
          if (r.used>=r.samples.length) finish(true);
        };
        source.connect(r.node);
        r.node.connect(r.ctx.destination);
        btn.textContent='发送 0s';
        r.timer=setInterval(()=>{btn.textContent='发送 '+Math.floor(r.used/r.rate)+'s';},250);
        toast('再次点击发送，最长 20 秒');
      } catch(e) {
        if (active!==r) return;
        finish(false);
        toast('请允许麦克风权限');
      }
    };
    return ()=>finish(false);
  };
})();
