// Same-origin HTTPS long polling. A relay connection presents the same events as PeerJS.
(function () {
  'use strict';
  async function call(data) {
    const abort = new AbortController();
    const timer = setTimeout(()=>abort.abort(),data.op==='poll'?20000:15000);
    try {
      const response=await fetch('http://127.0.0.1:8645/api/talk',{method:'POST',headers:{'Content-Type':'application/json'},
        signal:abort.signal,body:JSON.stringify(data),cache:'no-store',credentials:'omit',redirect:'error'});
      const result=await response.json().catch(()=>null);
      if (!response.ok || !result) throw Object.assign(Error('Relay '+response.status),{
        status:response.status, missing:result && result.error==='room_missing'
      });
      return result;
    } finally { clearTimeout(timer); }
  }
  window.openTalkRelay=async function (code,secret,accept,onEnd) {
    const auth=await call({op:secret?'host':'join',code,secret});
    if (!auth.token || !auth.id) throw Error('Relay unavailable');
    const peers=new Map();
    const request=body=>call({...auth,code,...body});
    let closed=false;
    function channel(id) {
      const events={};
      let tail=Promise.resolve();
      const conn={peer:id,open:true,relay:true,
        on(type,fn){events[type]=fn;},
        fire(type,data){if (events[type]) events[type](data);},
        send(data){
          if (!conn.open) throw Error('Connection closed');
          tail=tail.then(()=>request({op:'send',to:id,data})).catch(()=>conn.close());
        },
        close(remote){
          if (!conn.open) return;
          conn.open=false;
          peers.delete(id);
          if (!remote && !closed) {
            if (secret) request({op:'drop',to:id}).catch(()=>{});
            else end();
          }
          conn.fire('close');
        }
      };
      peers.set(id,conn);
      return conn;
    }
    function end() {
      if (closed) return;
      closed=true;
      request({op:'leave'}).catch(()=>{});
      peers.forEach(c=>c.close(true));
      onEnd();
    }
    async function listen() {
      try {
        while (!closed) {
          const {frames}=await request({op:'poll'});
          for (const frame of frames) {
            if (closed) return;
            if (frame.type==='open' && secret) accept(channel(frame.from));
            const conn=peers.get(secret ? frame.from : 'host');
            if (frame.type==='close') {
              if (!secret) return end();
              if (conn) conn.close(true);
            }
            if (frame.type==='data' && conn) conn.fire('data',frame.data);
          }
        }
      } catch { end(); }
    }
    const conn=secret ? null : channel('host');
    listen();
    return {conn,close:end};
  };
})();
