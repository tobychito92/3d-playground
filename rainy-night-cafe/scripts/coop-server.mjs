// Optional co-op host. This process serves only the public café assets and relays
// room messages. The host browser alone simulates orders and settles bills.
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {randomBytes} from 'node:crypto';
import {extname} from 'node:path';
import {WebSocketServer, WebSocket} from 'ws';

const types = {'.css':'text/css; charset=utf-8','.html':'text/html; charset=utf-8','.js':'text/javascript','.mjs':'text/javascript','.png':'image/png','.woff':'font/woff','.ttf':'font/ttf','.mp3':'audio/mpeg','.wav':'audio/wav','.glb':'model/gltf-binary'};
const http = createServer(async (req,res)=>{
  let p = req.url.split('?')[0];
  if (p === '/') p = '/index.html';
  const shared = ['/shared/game-pause.mjs','/shared/game-pause.css'].includes(p);
  const allowed = shared || ['/index.html','/dist/bundle.js','/controls.css','/hud.css','/cooking.css','/career.css'].includes(p) ||
    /^\/assets\/(models|audio|textures|fonts)\/[a-z0-9_-]+\.[a-z0-9]+$/i.test(p);
  try {
    if (!allowed || !types[extname(p)] || req.method !== 'GET') throw Error();
    const data = await readFile(new URL((shared?'../..':'..')+p,import.meta.url));
    res.writeHead(200,{'Content-Type':types[extname(p)],'X-Content-Type-Options':'nosniff'});
    res.end(data);
  } catch { res.writeHead(404).end(); }
});
const wss = new WebSocketServer({noServer:true,maxPayload:65536});
const rooms = new Map();
http.on('upgrade',(req,socket,head)=>{
  const origin = req.headers.origin;
  const same = origin === 'http://'+req.headers.host || origin === 'https://'+req.headers.host;
  if(req.url!=='/coop' || wss.clients.size>=256 ||
     !(process.env.CAFE_ORIGIN ? origin===process.env.CAFE_ORIGIN : same)) return socket.destroy();
  wss.handleUpgrade(req,socket,head,ws=>wss.emit('connection',ws,req));
});
function send(ws,obj){
  if(ws?.readyState===WebSocket.OPEN && ws.bufferedAmount < 128*1024) ws.send(JSON.stringify(obj));
}
wss.on('connection', ws=>{
  let id=0,room,code,quota=80,reset=Date.now();
  ws.alive=true;
  ws.on('error',()=>ws.terminate());
  ws.on('pong',()=>{ws.alive=true;});
  const joinTimeout=setTimeout(()=>ws.close(4000,'timeout'),10000);
  ws.on('message',(raw,binary)=>{
    if(Date.now()-reset>=1000){quota=80;reset=Date.now();}
    if(--quota<0 || binary || (id!==1 && raw.length>1024)) return ws.close(4000,'invalid input');
    let msg;
    try {msg=JSON.parse(raw.toString());} catch {return ws.close(4000,'invalid input');}
    if (!msg || typeof msg!=='object') return;
    if(!room){
      if(msg.type==='host'){
        do {code=randomBytes(5).toString('hex').toUpperCase();} while(rooms.has(code));
        room=new Map();rooms.set(code,room);id=1;
      }else if(msg.type==='join'){
        code=msg.code;
        const found=rooms.get(code);
        if(!found || found.size>=4) return ws.close(4001,'unavailable');
        room=found;
        id=[2,3,4].find(i=>!room.has(i));
      }else return ws.close(4000,'invalid handshake');
      clearTimeout(joinTimeout);
      room.set(id,ws);
      send(ws,{type:'welcome',id,code});
      if(id!==1)send(room.get(1),{type:'join',id});
    }else if(id===1 && msg.type==='state'){
      for(const [i,peer] of room)if(i!==1)send(peer,{type:'state',data:msg.data});
    }else if(id!==1 && msg.type==='input'){
      send(room.get(1),{type:'input',id,data:msg.data});
    }
  });
  ws.on('close',()=>{
    clearTimeout(joinTimeout);
    if(!room)return;
    room.delete(id);
    if(id===1){
      rooms.delete(code);
      for(const peer of room.values())peer.close(4002,'host left');
    }else send(room.get(1),{type:'leave',id});
  });
});
setInterval(()=>{
  for(const ws of wss.clients){
    if(!ws.alive){ws.terminate();continue;}
    ws.alive=false;ws.ping();
  }
},15000).unref();
http.listen(Number(process.env.PORT || 8787), process.env.HOST || '127.0.0.1',()=>{
  console.log('Cafe co-op ready on port',http.address().port);
});
