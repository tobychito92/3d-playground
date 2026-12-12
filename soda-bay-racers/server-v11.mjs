// Node 22.13+ • single-origin static host, two-player rooms and time trials
import {createServer} from 'node:http';
import {randomBytes} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {DatabaseSync} from 'node:sqlite';
import {extname} from 'node:path';
import {homedir} from 'node:os';
const base=new URL('./',import.meta.url);
const db=new DatabaseSync(process.env.SODA_DB||homedir()+'/.soda-v11.sqlite');
db.exec('CREATE TABLE IF NOT EXISTS runs(id TEXT PRIMARY KEY, course TEXT, name TEXT, time REAL, data TEXT)');
const tracks='soda_bay neon_pier lime_ridge slush_cavern sunset_orchard fizz_skyway crystal_quarry rainspill_run steamworks_sprint windmill_causeway'.split(' ');
const rooms=new Map(), rates=new Map();
setInterval(()=>{
 for(const [key,r] of rooms)if(Date.now()-r.created>480000)rooms.delete(key);
 rates.clear();
},60000).unref();
const token=()=>randomBytes(12).toString('hex');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.ttf':'font/ttf'};
function valid(f){return Array.isArray(f)&&f.length===6&&f.every(n=>Number.isFinite(n)&&Math.abs(n)<10000)}
const server=createServer(async(req,res)=>{
 const url=new URL(req.url,'http://localhost');
 const send=(data,status=200)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(data))};
 try{
  const path=url.pathname;
  if(!path.startsWith('/api/')){
   if(path==='/'){res.writeHead(302,{Location:'/soda-bay-racers/'});return res.end()}
   const file=path==='/soda-bay-racers/'?'/soda-bay-racers/index.html':path;
   if(!/^\/(soda-bay-racers\/(index\.html|v11\/[\w-]+\.(js|css)|mobile-touch\.(js|css)|assets\/fonts\/[\w-]+\.ttf)|vendor\/three\/build\/three\.(core|module)\.js)$/.test(file))return send({},404);
   const data=await readFile(new URL('..'+file.replace('index.html','v11.html'),base));
   res.writeHead(200,{'Content-Type':types[extname(file)]});return res.end(data);
  }
  if(req.method!=='POST'||req.headers['content-type']!=='application/json'||req.headers['sec-fetch-site']==='cross-site')return send({},403);
  const ip=req.socket.remoteAddress;
  rates.set(ip,(rates.get(ip)||0)+1);
  if(rates.get(ip)>3600)return send({},429);
  let raw='';req.setEncoding('utf8');
  for await(const part of req){raw+=part;if(raw.length>180000)return send({},413)}
  const {course,name,room,key,frame,run,id,done}=JSON.parse(raw);
  const now=Date.now(),nick=String(name||'Racer').replace(/[^\p{L}0-9 _-]/gu,'').slice(0,12)||'Racer';
  if(path==='/api/state'){
   const r=rooms.get(room), me=r?.players.find(p=>p.key===key);
   if(!me)return send({},404);
   if(valid(frame)&&r.go && now>=r.go&&!me.done){
     me.frame=frame;
     if(done && frame[1]>=.999 && now-r.go>20000)me.done=(now-r.go)/1000;
   }
   const other=r.players.find(p=>p!==me);
   return send({left:r.go?r.go-now:null,course:r.course,other:other?.nick,frame:other?.frame,time:other?.done,mine:me.done});
  }
  if(path==='/api/join'){
   const r=rooms.get(room);
   if(!r||r.go)return send({},409);
   const key=token();r.players.push({key,nick});r.go=now+5500;
   return send({room,key,course:r.course});
  }
  if(path==='/api/ghost'){
    const row=db.prepare('SELECT data FROM runs WHERE id=?').get(String(id));
    return row?send(JSON.parse(row.data)):send({},404);
  }
  if(!tracks.includes(course))return send({},400);
  if(path==='/api/create'){
   if(rooms.size>=500)return send({},429);
   const key=token(),room=randomBytes(4).toString('hex').toUpperCase();
   rooms.set(room,{course,created:now,players:[{key,nick}]});return send({key,room,course});
  }
  if(path==='/api/upload'){
   if(!Array.isArray(run?.frames)||run.frames.length>2400||run.frames.length<130||!Number.isFinite(run.time)||run.time<25||run.time>300)return send({},400);
   let t=-1,d=0;
   for(const f of run.frames){
    if(!valid(f)||f[0]<=t||f[1]<d||f[1]>1||f[0]-t>1.02)return send({},400);
    t=f[0];d=f[1];
   }
   if(d!==1||t!==run.time)return send({},400);
   const id=token();
   db.prepare('INSERT INTO runs VALUES(?,?,?,?,?)').run(id,course,nick,t,JSON.stringify({course,time:t,frames:run.frames}));
   db.prepare('DELETE FROM runs WHERE course=? AND id NOT IN (SELECT id FROM runs WHERE course=? ORDER BY time LIMIT 100)').run(course,course);
   return send({id});
  }
  if(path==='/api/board')return send(db.prepare('SELECT id,name,time FROM runs WHERE course=? ORDER BY time LIMIT 20').all(course));
  send({},404);
 }catch{send({},400)}
});
server.listen(Number(process.env.PORT||3000),process.env.HOST||'127.0.0.1',()=>console.log('Soda Bay v11',server.address()));
