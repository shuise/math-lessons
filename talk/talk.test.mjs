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
  .replace('  boot();','  window.chat = {state, appendMessage, enterChat, inviteAI, sendImage, sendText, sendOut, destroyPeer, sanitizeMsg, inviteLink, bindHost, onMemberConn, openInvite, uid}; boot();');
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
      addEventListener(k,f){listeners[k]=f;},click(){return (listeners.click||this.onclick)?.call(this);},
      input(){listeners.input?.call(this);},focus(){},pause(){},load(){},children:[],appendChild(el){this.children.push(el);},setAttribute(){},removeAttribute(k){delete this[k];},querySelector:element,
      getContext(){return {fillRect(){}};},toDataURL(type){return 'data:'+type+';base64,test';}};
  }
  function get(id){if(!dom.has(id))dom.set(id,element());return dom.get(id);}
  const ctx={navigator:{userAgent:ua},URL,URLSearchParams,Blob,Response,AbortController,crypto:webcrypto,
    location:new URL(url),
    document:{querySelector:get,getElementById:k=>get('#'+k),querySelectorAll:()=>[],createElement:element,
      createTextNode:element,createDocumentFragment:element,addEventListener(){}},
    localStorage:{getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v),removeItem:k=>saved.delete(k)},
    setInterval:(fn,ms)=>{if(ms===3000)ctx.heartbeat=fn;return 1;},setTimeout:()=>1,clearInterval(){},clearTimeout(){},requestAnimationFrame:f=>f(),addEventListener(){},
    RTCPeerConnection:rtc,fetch:async(url,options)=>{
      if(url==='/api/talk'){frames.push(options.body);return request(JSON.parse(options.body));}
      assert.equal(url,'https://api.deepseek.com/chat/completions');
      calls.push(options);
      return {ok:true,json:async()=>({choices:[{message:{content:JSON.stringify(ctx.botResults?.shift() || {answer:'回复成功'})}}]})};
    }};
  ctx.window=ctx;
  vm.createContext(ctx);
  for(const name of ['lib/qr.js','voice.js','share.js','relay.js'])vm.runInContext(file(name).replace('  window.bindVoice','  window.wav=wav; window.bindVoice'),ctx);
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

test('群主和成员轮流共享屏幕，按需观看，结束后释放连接',async t=>{
  const links=[];
  class RTC {
    constructor(){links.push(this);}
    iceGatheringState='complete';
    addTrack(track){this.track=track;}
    async createOffer(){return {type:'offer',sdp:'offer'};}
    async createAnswer(){return {type:'answer',sdp:'answer'};}
    async setLocalDescription(d){this.localDescription=d;}
    async setRemoteDescription(d){
      this.remote=d;
      if(d.type==='offer') this.ontrack({streams:[{video:true}]});
    }
    close(){this.closed=true;}
  }
  const h=page('Safari',RTC),m=page('Chrome',RTC);
  t.after(()=>{m.destroyPeer();h.destroyPeer();});
  enter(h,true);
  await waitFor(()=>h.state.connected);
  enter(m,false);
  await waitFor(()=>m.state.connected);
  for(const [owner,viewer] of [[h,m],[m,h]]){
    const track={stop(){this.stopped=true;}};
    owner.ctx.navigator.mediaDevices={getDisplayMedia:async opts=>{
      assert.equal(opts.audio,false);
      return {getVideoTracks:()=>[track],getTracks:()=>[track]};
    }};
    viewer.get('#liveVideo').play=async()=>{};
    await owner.get('#shareScreen').click();
    await waitFor(()=>viewer.get('#liveAction').textContent==='观看屏幕');
    assert.ok(links.every(pc=>pc.closed));
    await viewer.get('#liveAction').click();
    await waitFor(()=>links.some(pc=>!pc.closed && pc.remote?.type==='answer'));
    assert.ok(viewer.get('#liveVideo').srcObject.video);
    if(owner===h) await viewer.get('#liveAction').click();
    track.onended();
    await waitFor(()=>viewer.get('#liveBar').hidden);
    assert.ok(track.stopped);
    assert.ok(links.every(pc=>pc.closed));
    assert.equal(viewer.get('#liveVideo').srcObject,null);
  }
});

test('群会话按群号隔离，刷新后延续问答，已处理消息不重复发送',async()=>{
  const saved=new Map();
  async function ask(room,text) {
    const p=page('Safari',undefined,saved);
    p.state.me={name:'群主',avatar:'🐼'};
    p.state.role='host';
    p.enterChat(room);
    await waitFor(()=>p.state.connected);
    try {
      p.state.bot.key='sk-exampleOnly1234';
      p.get('#msgInput').value=text;
      p.sendText();
      await p.inviteAI();
      return JSON.parse(p.calls[0].body).messages;
    } finally {p.destroyPeer();await pause();}
  }
  const a=await ask('AAAA222222','第一个话题');
  assert.equal(a.length,2);
  const b=await ask('BBBB333333','另一个群');
  assert.equal(b.length,2);
  assert.doesNotMatch(JSON.stringify(b),/第一个话题/);
  const next=await ask('AAAA222222','继续解释');
  assert.deepEqual(next.map(x=>x.role),['system','user','assistant','user']);
  assert.equal(next[1].content,a[1].content);
  assert.equal(next[2].content,'回复成功');
  assert.match(next[3].content,/继续解释/);
  assert.doesNotMatch(next[3].content,/第一个话题|另一个群/);
  assert.doesNotMatch(file('group.html'),/recordScreen|screenFile|录屏/);
});

test('RTC 通道打开但没有入群确认时，中继仍能完成握手',async t=>{
  const host=page(), member=page('Chrome',class {});
  t.after(()=>{member.destroyPeer();host.destroyPeer();});
  enter(host,true);
  await waitFor(()=>host.state.connected);
  const pending=new EventEmitter();
  pending.open=true;
  pending.send=()=>{};
  pending.close=()=>{pending.open=false;pending.emit('close');};
  member.ctx.Peer=class extends EventEmitter {
    open=true;
    destroy(){}
    connect(){return pending;}
  };
  let fallback;
  member.ctx.setTimeout=(fn,ms)=>{if(ms===1800) fallback=fn;return 1;};
  enter(member,false);
  member.state.peer.emit('open');
  pending.emit('open');
  assert.equal(member.state.connected,false);
  fallback();
  await waitFor(()=>member.state.connected);
  assert.equal(member.state.hostConn.relay,true);
  assert.equal(pending.open,false);
  member.get('#msgInput').value='切换后发送';
  member.sendText();
  await waitFor(()=>host.state.history.some(m=>m.text==='切换后发送'));
});

test('成员早于群主上线时保留入群重试',async t=>{
  const host=page(),member=page();
  t.after(()=>{member.destroyPeer();host.destroyPeer();});
  let retry;
  member.ctx.setTimeout=(fn,ms)=>{if(ms===6000)retry=fn;return 1;};
  enter(member,false);
  await waitFor(()=>retry);
  assert.match(member.get('#connBanner').textContent,/群主尚未上线/);
  enter(host,true);
  await waitFor(()=>host.state.connected);
  retry();
  await waitFor(()=>member.state.connected);
  assert.equal(member.state.role,'member');
});

test('成员确认代答方向，讨论提示不进入群消息，重复选择无效',async t=>{
  const h=page(),m=page();
  t.after(()=>{m.destroyPeer();h.destroyPeer();});
  enter(h,true);
  await waitFor(()=>h.state.connected);
  enter(m,false);
  await waitFor(()=>m.state.connected);
  h.get('#botKeyInput').value='sk-exampleOnly1234';
  h.get('#saveBot').click();
  await waitFor(()=>m.state.botEnabled);
  h.ctx.botResults=[{question:'想强调什么？',options:['成本','公平']},
    {answer:'可以比较不同家庭的负担。',tip:'试着追问谁承担费用。'}];
  for(const text of ['我有些担心','这对大家都好吗']){
    m.get('#msgInput').value=text;
    m.sendText();
  }
  await waitFor(()=>h.state.history.filter(x=>x.kind==='text').length===2);
  h.get('#msgInput').value='成本呢？';
  h.sendText();
  m.inviteAI();
  const box=m.get('#botNote');
  await waitFor(()=>box.textContent?.includes('想强调')&&!m.state.botBusy);
  const prompt=JSON.parse(JSON.parse(h.calls[0].body).messages.at(-1).content);
  assert.equal(prompt.邀请人,'同学');
  assert.deepEqual(prompt.邀请人最近发言,['我有些担心','这对大家都好吗']);
  assert.match(prompt.新增群聊,/群主：成本/);
  assert.ok(!h.state.history.some(x=>x.kind==='bot'));
  const pick=box.children.at(-1).children[1];
  pick.click();pick.click();
  await waitFor(()=>box.textContent?.includes('谁承担'));
  assert.equal(h.calls.length,2);
  assert.match(JSON.parse(h.calls[1].body).messages.at(-1).content,/公平/);
  assert.match(m.state.history.find(x=>x.kind==='bot').text,/应「同学」邀请代答/);
  assert.doesNotMatch(JSON.stringify(h.state.history),/谁承担|想强调/);
  assert.ok(!h.get('#botNote').textContent);
});

test('群主用 @ 邀请，确认时保持原话题，新消息留给下一轮',async t=>{
  const h=page();
  t.after(()=>h.destroyPeer());
  enter(h,true);
  await waitFor(()=>h.state.connected);
  h.state.bot.key='sk-exampleOnly1234';
  h.ctx.botResults=[{question:'想解释哪一点？',options:['现象','原理']},{answer:'从分子运动解释。'}];
  h.get('#msgInput').value='@茶博士 帮我解释蒸发';
  h.sendText();
  await waitFor(()=>h.state.botChoice&&!h.state.botBusy);
  h.get('#msgInput').value='换个话题聊月球';
  h.sendText();
  await h.get('#botNote').children.at(-1).children[1].click();
  assert.doesNotMatch(h.calls[1].body,/月球/);
  assert.match(h.state.history.at(-1).text,/应「群主」邀请代答/);
  h.state.lastAI=0;
  await h.inviteAI();
  assert.match(JSON.parse(h.calls[2].body).messages.at(-1).content,/新增群聊.*月球/);
});

test('本机密钥跨群回填，留空不自动启用，更新和清除后刷新生效',async t=>{
  const saved=new Map(),fresh=()=>page('Safari',undefined,saved,'https://example.org/talk/group.html');
  const h=fresh(),key='sk-exampleOnly1234';
  h.get('#nameInput').value='小林';
  h.get('#createKey').value=key;
  h.get('#createGroup').click();
  await waitFor(()=>h.state.connected);
  h.destroyPeer();
  await pause();
  const home=fresh();
  home.ctx.confirm=()=>true;
  home.get('#dropMyGroup').click();
  assert.equal(home.get('#createKey').value,key);
  const next=fresh();
  assert.equal(next.get('#createKey').value,key);
  next.get('#createKey').value='';
  next.get('#createKey').input();
  next.get('#createGroup').click();
  t.after(()=>next.destroyPeer());
  await waitFor(()=>next.state.connected);
  assert.equal(next.state.bot.key,'');
  next.get('#menuBot').click();
  assert.equal(next.get('#botKeyInput').value,key);
  next.get('#botKeyInput').value='sk-newExample1234';
  next.get('#saveBot').click();
  assert.equal(JSON.parse(saved.get('talk.deepseekKey')),'sk-newExample1234');
  next.get('#clearBot').click();
  assert.ok(![...saved.values()].join('').includes('sk-'));
  next.get('#menuBot').click();
  assert.equal(next.get('#botKeyInput').value,'');
  assert.ok(!next.frames.join('').includes('sk-'));
});

test('长消息缓动跟随，连发保留起点，返回阅读后暂停直到点击最新',()=>{
  const p=page(), list=p.get('#msgList'), jump=p.get('#readingJump'), frames=[];
  p.ctx.requestAnimationFrame=f=>frames.push(f);
  const tick=ms=>frames.splice(0).forEach(f=>f(ms));
  Object.assign(list,{scrollTop:300,clientHeight:400,scrollHeight:700,
    firstElementChild:{offsetTop:260,offsetHeight:100},
    appendChild(){this.scrollHeight+=500;}});
  const add=()=>p.appendMessage({id:p.uid(),kind:'text',text:'长消息',name:'小林',ts:Date.now()});
  add();
  assert.equal(jump.hidden,false);
  assert.match(jump.textContent,/上次阅读/);
  tick(0);tick(400);
  assert.ok(list.scrollTop>300 && list.scrollTop<800);
  add();tick(450);tick(1600);
  assert.equal(list.scrollTop,1300);
  jump.click();tick(1650);tick(2800);
  assert.equal(list.scrollTop,300);
  add();tick(2900);tick(4000);
  assert.equal(list.scrollTop,300);
  assert.match(jump.textContent,/最新消息/);
  jump.click();tick(4100);tick(5300);
  assert.equal(list.scrollTop,1800);
  assert.equal(jump.hidden,true);
});

test('心跳修复漏收的启用通知和忙碌状态，陈旧状态不拦截成员邀请',async t=>{
  const h=page(),m=page();
  t.after(()=>{m.destroyPeer();h.destroyPeer();});
  enter(h,true);
  await waitFor(()=>h.state.connected);
  enter(m,false);
  await waitFor(()=>m.state.connected);
  m.inviteAI();
  await waitFor(()=>m.get('#botNote').textContent?.includes('尚未启用'));
  h.get('#botKeyInput').value='sk-exampleOnly1234';
  h.get('#botModel').value='deepseek-flash';
  h.get('#saveBot').click();
  await waitFor(()=>m.state.botEnabled);
  m.state.botEnabled=false;
  m.state.botBusy=true;
  h.ctx.heartbeat();
  await waitFor(()=>m.state.botEnabled&&!m.state.botBusy);
  m.get('#msgInput').value='这个结论怎么验证？';
  m.sendText();
  await waitFor(()=>h.state.history.some(x=>x.kind==='text'));
  m.state.botEnabled=false;
  m.state.botBusy=true;
  m.inviteAI();
  await waitFor(()=>m.state.history.some(x=>x.kind==='bot')&&!m.state.botBusy);
  assert.equal(m.state.botEnabled,true);
  assert.equal(h.calls.length,1);
  assert.equal(m.calls.length,0);
  assert.doesNotMatch(h.frames.join(''),/sk-exampleOnly1234/);
});

test('DeepSeek 空白响应只重试一次，鉴权失败只提示邀请人且不重试',async t=>{
  const h=page(),m=page();
  t.after(()=>{m.destroyPeer();h.destroyPeer();});
  enter(h,true);
  await waitFor(()=>h.state.connected);
  enter(m,false);
  await waitFor(()=>m.state.connected);
  h.state.bot.key='sk-exampleOnly1234';
  const fetch=h.ctx.fetch;
  let count=0;
  h.ctx.fetch=async(url,opts)=>{
    if(url==='/api/talk')return fetch(url,opts);
    count++;
    if(count===1)return {ok:true,json:async()=>({choices:[{message:{content:'  '}}]})};
    if(count===2)return fetch(url,opts);
    return {ok:false,status:401};
  };
  m.get('#msgInput').value='请解释原因';
  m.sendText();
  m.inviteAI();
  await waitFor(()=>m.state.history.some(x=>x.kind==='bot'));
  assert.equal(count,2);
  h.state.lastAI=0;
  m.get('#msgInput').value='@茶博士 再解释一下';
  m.sendText();
  await waitFor(()=>m.get('#botNote').textContent?.includes('401')&&!m.state.botBusy);
  assert.equal(count,3);
  assert.ok(!h.state.history.some(x=>x.text?.includes('DeepSeek 返回')));
  assert.doesNotMatch(h.frames.join(''),/sk-exampleOnly1234/);
});
