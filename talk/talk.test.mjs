import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {Readable} from 'node:stream';
import {EventEmitter} from 'node:events';
import vm from 'node:vm';
import talk from '../api/talk.mjs';
import {webcrypto} from 'node:crypto';

const file=name=>readFileSync(new URL(name,import.meta.url),'utf8');
const script=file('group.html').split('<script>').pop().split('</script>')[0]
  .replace('  boot();','  window.chat = {state, enterChat, inviteAI, sendImage, sendText, sendOut, destroyPeer, sanitizeMsg, inviteLink, bindHost, onMemberConn, openInvite, uid}; boot();');
const code='ABC2345678';
function request(body) {
  return new Promise((resolve,reject)=>{
    const req=Object.assign(Readable.from([Buffer.from(JSON.stringify(body))]),{method:'POST',headers:{'content-type':'application/json'}});
    const res=Object.assign(new EventEmitter(),{
      writeHead(status){this.status=status;},
      end(data){resolve({ok:this.status===200,status:this.status,json:async()=>JSON.parse(data)});this.emit('close');}
    });
    talk(req,res).catch(reject);
  });
}
const pause=()=>new Promise(r=>setImmediate(r));
async function waitFor(predicate){
  for(let i=0;i<50;i++){if(predicate())return;await pause();}
  assert.fail('未收到预期消息');
}
function page(ua='Safari',rtc,saved=new Map(),url='https://example.org/talk/group.html?room='+code+'&from=singlemessage') {
  const dom=new Map(),calls=[],frames=[];
  function element(){
    const listeners={};
    return {value:'',style:{},parentElement:{style:{}},classList:{add(){},remove(){},toggle(){},contains(){return false;}},
      addEventListener(k,f){listeners[k]=f;},click(){return (listeners.click||this.onclick)?.();},
      input(){listeners.input?.call(this);},focus(){},pause(){},load(){},children:[],appendChild(el){this.children.push(el);},setAttribute(){},removeAttribute(k){delete this[k];},querySelector:element,
      getContext(){return {fillRect(){}};},toDataURL(type){return 'data:'+type+';base64,test';}};
  }
  function get(id){if(!dom.has(id))dom.set(id,element());return dom.get(id);}
  const ctx={navigator:{userAgent:ua},URL,URLSearchParams,Blob,Response,AbortController,crypto:webcrypto,
    location:new URL(url),
    document:{querySelector:get,getElementById:k=>get('#'+k),querySelectorAll:()=>[],createElement:element,
      createTextNode:element,createDocumentFragment:element,addEventListener(){}},
    localStorage:{getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v),removeItem:k=>saved.delete(k)},
    setInterval:()=>1,setTimeout:()=>1,clearInterval(){},clearTimeout(){},requestAnimationFrame:f=>f(),addEventListener(){},
    RTCPeerConnection:rtc,fetch:async(url,options)=>{
      if(url==='/api/talk'){frames.push(options.body);return request(JSON.parse(options.body));}
      assert.equal(url,'https://api.deepseek.com/chat/completions');
      calls.push(options);
      return {ok:true,json:async()=>({choices:[{message:{content:'回复成功'}}]})};
    }};
  ctx.window=ctx;
  vm.createContext(ctx);
  for(const name of ['lib/qr.js','voice.js','screen.js','relay.js'])vm.runInContext(file(name).replace('  window.bindVoice','  window.wav=wav; window.bindVoice'),ctx);
  vm.runInContext(script,ctx);
  return {...ctx.chat,get,calls,frames,wav:ctx.wav,ctx};
}
test('微信无 RTC 时保留邀请信息，只提示用系统浏览器',()=>{
  for (const rtc of [undefined,class {createDataChannel(){throw Error();} close(){}}]){
    const p=page('MicroMessenger/8',rtc);
    assert.match(p.get('#screenHome').innerHTML,/系统浏览器/);
    assert.match(p.get('#fallbackURL').value,/room=ABC2345678/);
    assert.equal(p.frames.length,0);
  }
  const supported=page('MicroMessenger/8',class {createDataChannel(){return {close(){}};}close(){}});
  assert.equal(supported.get('#fallbackURL').value,'');
  assert.equal(supported.inviteLink(code),'https://example.org/talk/group.html?room='+code);
});
test('PCM 录音转单声道 WAV，最长 20 秒', async()=>{
  const p=page();
  const blob=p.wav(new Float32Array(48000*21),48000);
  assert.equal(blob.type,'audio/wav');
  const v=new DataView(await blob.arrayBuffer());
  assert.equal(v.getUint32(24,true),16000);
  assert.equal(v.getUint32(40,true),640000);
  assert.throws(()=>p.wav(new Float32Array(50),16000));
});
function enter(p,host){
  p.state.me=host?{name:'群主',avatar:'🐱'}:{name:'同学',avatar:'🐶'};
  p.state.role=host?'host':'member';
  p.enterChat(code);
}
test('中继两端真实协议、聊天记录、成员点击邀请、媒体发送、密钥隔离',async t=>{
  const h=page(),m=page();
  t.after(()=>{m.destroyPeer();h.destroyPeer();});
  enter(h,true);
  await waitFor(()=>h.state.connected);
  enter(m,false);
  await waitFor(()=>m.state.connected);
  const key='sk-exampleOnly1234';
  h.get('#botKeyInput').value=key;
  h.get('#botModel').value='deepseek-flash';
  h.get('#saveBot').click();
  await waitFor(()=>m.state.botEnabled);
  m.get('#msgInput').value='水为什么会蒸发？';
  m.sendText();
  await waitFor(()=>h.state.history.some(x=>x.kind==='text'));
  m.get('#msgInput').value='未发送草稿';
  m.inviteAI();m.inviteAI();
  await waitFor(()=>m.state.history.some(x=>x.kind==='bot'));
  assert.equal(m.get('#msgInput').value,'未发送草稿');
  assert.equal(h.calls.length,1);
  assert.match(h.calls[0].body,/水为什么会蒸发/);
  assert.doesNotMatch(h.calls[0].body,/未发送草稿/);
  assert.equal(h.calls[0].headers.Authorization,'Bearer '+key);
  assert.equal(m.calls.length,0);
  assert.ok(!h.frames.join('').includes(key));
  assert.equal(m.state.bot.key,'');
  m.sendImage('data:image/jpeg;base64,AAAA');
  m.sendOut({id:m.uid(),kind:'audio',url:'data:audio/wav;base64,'+'A'.repeat(853392),...m.state.me,ts:Date.now()});
  await waitFor(()=>h.state.history.some(x=>x.kind==='audio'));
  assert.ok(h.state.history.some(x=>x.kind==='image'));
  m.sendOut({id:m.uid(),kind:'video',url:'data:video/mp4;base64,'+'A'.repeat(6990508),...m.state.me,ts:Date.now()});
  await waitFor(()=>h.state.history.some(x=>x.kind==='video'));
  assert.equal(h.sanitizeMsg({id:m.uid(),kind:'audio',url:'https://example.org/a.wav'},m.state.me),null);
  assert.equal((await request({op:'host',code,secret:'a'.repeat(48)})).status,403);
  assert.equal((await request({op:'send',code,id:'invalid',token:'invalid'})).status,403);
  h.get('#clearBot').click();
  await waitFor(()=>!m.state.botEnabled);
});

test('只有首页和群聊；刷新仅回填，创建和重新进入均需点击', async t=>{
  assert.equal(file('group.html').match(/<section class="screen/g).length,2);
  const saved=new Map(), url='https://example.org/talk/group.html';
  const fresh=()=>page('Safari',undefined,saved,url);
  const p=fresh();
  p.get('#createGroup').click();
  assert.equal(p.state.code,'');
  for (const [selector,value] of [['#nameInput','小林'],['#joinCode','abcd123456'],['#createKey','sk-exampleOnly1234']]) {
    const input=p.get(selector); input.value=value; input.input();
  }
  p.get('#avatarGrid').children[2].click();
  const q=fresh();
  assert.equal(q.get('#pickAvatar').textContent,'🐼');
  assert.equal(q.get('#nameInput').value,'小林');
  assert.equal(q.get('#joinCode').value,'ABCD123456');
  assert.equal(q.get('#createKey').value,'sk-exampleOnly1234');
  assert.equal(q.frames.length,0);
  q.get('#createGroup').click();
  await waitFor(()=>q.state.connected);
  const room=q.state.code;
  assert.equal(q.state.bot.key,'sk-exampleOnly1234');
  assert.ok(!q.frames.join('').includes(q.state.bot.key));
  q.destroyPeer();
  await pause();
  const back=fresh();
  t.after(()=>back.destroyPeer());
  assert.equal(back.frames.length,0);
  assert.equal(back.get('#myGroupCode').textContent,room);
  assert.equal(back.get('#createKey').value,'');
  back.get('#enterMyGroup').click();
  await waitFor(()=>back.state.connected);
  assert.equal(back.state.code,room);
  assert.equal(back.state.bot.key,'sk-exampleOnly1234');
  const guest=page('Safari',undefined,saved);
  assert.equal(guest.get('#joinCode').value,code);
  assert.equal(guest.frames.length,0);
});

test('模拟 RTC 通道：无需 Key 建群、邀请链接手动加入、同标签刷新重新握手',async t=>{
  const h=page(), m=page();
  h.get('#nameInput').value='发起者';
  h.get('#createGroup').click();
  await waitFor(()=>h.state.connected);
  t.after(()=>{m.destroyPeer();h.destroyPeer();});
  assert.equal(h.state.bot.key,'');
  const saved=new Map();
  m.ctx.sessionStorage={getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v)};
  m.state.me={name:'成员',avatar:h.state.me.avatar==='🐶'?'🐱':'🐶'};
  m.state.code=h.state.code;
  m.state.role='member';
  function link(id){
    const a=new EventEmitter(),b=new EventEmitter();
    a.peer=id; b.peer='host'; a.open=b.open=true;
    a.send=data=>b.emit('data',structuredClone(data));
    b.send=data=>a.emit('data',structuredClone(data));
    a.close=b.close=()=>{a.open=b.open=false;a.emit('close');b.emit('close');};
    h.onMemberConn(a); m.state.hostConn=b; m.bindHost(b); b.emit('open');
  }
  link('first');
  assert.ok(m.state.connected);
  link('next');
  assert.deepEqual(Object.keys(h.state.conns),['next']);
  m.get('#msgInput').value='第二条连接';
  m.sendText();
  assert.equal(h.state.history.at(-1).text,'第二条连接');
  assert.equal(m.state.history.filter(x=>x.text==='第二条连接').length,1);
});

test('录音取消释放麦克风，不发送语音',async()=>{
  const p=page();
  let stopped=0,sent=0;
  p.ctx.navigator.mediaDevices={getUserMedia:async()=>({getTracks:()=>[{stop(){stopped++;}}]})};
  p.ctx.AudioContext=class {
    sampleRate=48000;
    async resume(){} async close(){}
    createMediaStreamSource(){return {connect(){}};}
    createScriptProcessor(){return {connect(){},disconnect(){}};}
  };
  p.ctx.bindVoice(()=>1,()=>sent++,()=>{});
  await p.get('#recordVoice').click();
  p.get('#cancelVoice').click();
  assert.equal(stopped,1);assert.equal(sent,0);
});

test('邀请二维码跟随当前群号，与复制链接一致',()=>{
  const p=page(), encode=p.ctx.inviteMatrix, matrices=[];
  p.ctx.inviteMatrix=link=>{
    assert.equal(link,p.inviteLink(p.state.code));
    const rows=encode(link);
    matrices.push(rows);
    return rows;
  };
  for(const room of [code,'ZYX7654321']){
    p.state.code=room;
    p.openInvite();
    assert.equal(p.get('#inviteQR').hidden,false);
    assert.equal(p.get('#inviteLink').textContent,p.inviteLink(room));
  }
  assert.notDeepEqual(matrices[0],matrices[1]);
});

test('录屏停止后必须确认，取消不发送，释放屏幕共享',async()=>{
  const p=page();
  let stops=0;
  const sent=[];
  p.ctx.navigator.mediaDevices={getDisplayMedia:async()=>({
    getTracks:()=>[{stop(){stops++;}}],getVideoTracks:()=>[{}]
  })};
  p.ctx.MediaRecorder=class {
    static isTypeSupported(){return true;}
    mimeType='video/mp4';
    start(){this.state='recording';}
    stop(){this.state='inactive';queueMicrotask(()=>{
      this.ondataavailable({data:new Blob(['test'])});this.onstop();
    });}
  };
  p.ctx.bindScreen(()=>1,b=>{sent.push(b);return true;},()=>{});
  await p.get('#recordScreen').click();
  p.get('#cancelScreen').click();
  await pause();
  assert.equal(stops,1);
  await p.get('#recordScreen').click();
  await p.get('#recordScreen').click();
  await pause();
  assert.equal(sent.length,0);
  assert.match(p.get('#screenPreview').src,/^blob:/);
  p.get('#sendScreen').click();
  assert.equal(sent.length,1);
  assert.equal(sent[0].type,'video/mp4');
  assert.equal(stops,2);
  assert.doesNotMatch(file('group.html'),/chooseAudio|audioFile/);
});
