// Screen capture is always previewed before it can be sent.
window.bindScreen = function (room, send, toast) {
  'use strict';
  const $ = id => document.getElementById(id);
  const button=$('recordScreen'), cancel=$('cancelScreen'), file=$('screenFile');
  const preview=$('screenPreview'), modal=$('screenModal');
  const maxBytes=5*1024*1024;
  let active=null;
  function release(r) {
    clearInterval(r.timer);
    if (r.stream) { r.stream.getTracks().forEach(t=>t.stop()); r.stream=null; }
    button.textContent='录屏';
    cancel.hidden=true;
  }
  function reset() {
    const r=active;
    active=null;
    if (!r) return;
    if (r.rec && r.rec.state==='recording') r.rec.stop();
    release(r);
    if (r.url) {
      preview.pause();
      preview.removeAttribute('src');
      preview.load();
      URL.revokeObjectURL(r.url);
    }
    modal.classList.remove('is-on');
  }
  function show(r,blob) {
    if (active!==r) return;
    if (r.room!==room()) return reset();
    if (!blob.size || blob.size>maxBytes) {
      reset(); return toast('视频为空或超过 5 MB，请缩短录屏');
    }
    r.blob=blob;
    r.url=URL.createObjectURL(blob);
    preview.src=r.url;
    modal.classList.add('is-on');
  }
  $('discardScreen').onclick=cancel.onclick=reset;
  $('sendScreen').onclick=()=>{
    if (active && active.blob && active.room===room() && send(active.blob,active.room)) reset();
  };
  file.onchange=()=>{
    const f=file.files[0];
    file.value='';
    if (!f || !room() || active) return;
    if (!/^video\/(mp4|webm|quicktime)$/i.test(f.type)) return toast('请选择 MP4、WebM 或 MOV 视频');
    show(active={room:room()},f);
  };
  button.onclick=async()=>{
    if (active) {
      if (active.stop) active.stop();
      return;
    }
    if (!room()) return toast('请先连接群聊');
    if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia || !window.MediaRecorder) {
      toast('请用系统录屏后选择视频，最大 5 MB');
      file.click(); return;
    }
    const r=active={room:room()};
    button.textContent='选择屏幕…';
    cancel.hidden=false;
    try {
      const stream=await navigator.mediaDevices.getDisplayMedia({
        video:{width:{ideal:1280},height:{ideal:720},frameRate:{ideal:15}},audio:false
      });
      if (r!==active) {stream.getTracks().forEach(t=>t.stop()); return;}
      r.stream=stream;
      const mime=['video/mp4','video/webm;codecs=vp8','video/webm'].find(t=>MediaRecorder.isTypeSupported(t));
      const opts={videoBitsPerSecond:900000};
      if (mime) opts.mimeType=mime;
      const recorder=r.rec=new MediaRecorder(stream,opts);
      const chunks=[];
      let bytes=0;
      r.stop=()=>{
        if (r!==active || recorder.state!=='recording') return;
        recorder.stop();
        release(r);
      };
      stream.getVideoTracks()[0].onended=r.stop;
      recorder.ondataavailable=e=>{
        if (r!==active || !e.data.size) return;
        chunks.push(e.data);
        bytes+=e.data.size;
        if (bytes>maxBytes-350000) r.stop();
      };
      recorder.onerror=()=>{if (active===r) {reset();toast('录屏失败，请重试');}};
      recorder.onstop=()=>{
        if (active!==r) return;
        release(r);
        const type=recorder.mimeType.split(';')[0];
        show(r,new Blob(chunks,{type:type==='video/mp4'?type:'video/webm'}));
      };
      recorder.start(500);
      const start=Date.now();
      button.textContent='停止录屏 0s';
      r.timer=setInterval(()=>{
        const seconds=Math.floor((Date.now()-start)/1000);
        button.textContent='停止录屏 '+seconds+'s';
        if (seconds>=30) r.stop();
      },250);
    } catch(e) {
      if (active!==r) return;
      reset();
      toast(e.name==='NotAllowedError'?'已取消或未授权录屏':'当前浏览器无法录屏，请使用系统录屏');
    }
  };
  window.addEventListener('pagehide',reset);
  return reset;
};
