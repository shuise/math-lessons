// Single-process fallback for clients unable to establish a PeerJS data channel.
// The owner and each member have distinct private session tokens. No history on disk.
import {randomBytes} from 'node:crypto';
import {createServer} from 'node:http';
import {pathToFileURL} from 'node:url';
const rooms = new Map();
const nonce = () => randomBytes(24).toString('hex');
const endpoint = () => ({id:nonce(),token:nonce(),queue:[],bytes:0,last:Date.now()});
function push(target,frame) {
  const size=Buffer.byteLength(JSON.stringify(frame));
  if (target.bytes+size>8500000 || target.queue.length>=128) return false;
  target.queue.push(frame);
  target.bytes+=size;
  target.flush?.();
  return true;
}
function close(room,client) {
  if (client===room.host) {
    rooms.delete(room.code);
    for (const other of room.members.values()) push(other,{type:'close'});
  } else {
    room.members.delete(client.id);
    push(room.host,{type:'close',from:client.id});
  }
  client.flush?.();
}
setInterval(()=>{
  for (const r of rooms.values()) {
    if (Date.now()-r.host.last>35000) close(r,r.host);
    else for (const c of r.members.values()) if (Date.now()-c.last>35000) close(r,c);
  }
},5000).unref();

export default async function talk(req,res) {
  function reply(status,data={}) {
    if (res.writableEnded || res.destroyed) return;
    res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});
    res.end(JSON.stringify(data));
  }
  if (req.method!=='POST' || !/^application\/json\b/i.test(req.headers['content-type']||'')) return reply(405);
  if (req.headers['sec-fetch-site']==='cross-site') return reply(403);
  let d;
  try {
    let size=0;
    const chunks=[];
    for await (const chunk of req) {
      if ((size+=chunk.length)>7100000) return reply(413);
      chunks.push(chunk);
    }
    d=JSON.parse(Buffer.concat(chunks).toString());
  } catch { return reply(400); }
  if (!d || typeof d.code!=='string' || !/^[A-Z0-9]{10}$/.test(d.code)) return reply(400);
  let room=rooms.get(d.code);
  if (d.op==='host') {
    if (typeof d.secret!=='string'|| !/^[a-f0-9]{48}$/.test(d.secret)) return reply(400);
    if (room && room.secret!==d.secret) return reply(403);
    if (room) close(room,room.host);
    if (rooms.size>=100) return reply(503);
    room={code:d.code,secret:d.secret,host:endpoint(),members:new Map()};
    rooms.set(d.code,room);
    return reply(200,{id:room.host.id,token:room.host.token});
  }
  if (!room) return reply(404,{error:'room_missing'});
  if (d.op==='join') {
    if (room.members.size>=24) return reply(429);
    const member=endpoint();
    if (!push(room.host,{type:'open',from:member.id})) return reply(429);
    room.members.set(member.id,member);
    return reply(200,{id:member.id,token:member.token});
  }
  const c=room.host.id===d.id ? room.host : room.members.get(d.id);
  if (!c || c.token!==d.token) return reply(403);
  c.last=Date.now();
  if (d.op==='leave') { close(room,c); return reply(200); }
  if (d.op==='poll') {
    c.flush?.();
    const flush=()=>{
      clearTimeout(timer);
      if (c.flush!==flush) return;
      c.flush=null;
      if (res.destroyed) return;
      const frames=c.queue.splice(0);
      c.bytes=0;
      reply(200,{frames});
    };
    const timer=setTimeout(flush,12000);
    c.flush=flush;
    res.on('close',flush);
    if (c.queue.length) flush();
    return;
  }
  const dest=c===room.host ? room.members.get(d.to) : room.host;
  if (!dest) return reply(410);
  if (d.op==='drop' && c===room.host) {
    push(dest,{type:'close'}); close(room,dest); return reply(200);
  }
  if (d.op!=='send' || !d.data || typeof d.data.t!=='string') return reply(400);
  reply(push(dest,{type:'data',from:c.id,data:d.data}) ? 200 : 429);
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url) {
  createServer((req,res)=>{
    if (req.url==='/api/talk') return talk(req,res);
    res.writeHead(404); res.end();
  }).listen(Number(process.env.PORT||8645),'127.0.0.1');
}
