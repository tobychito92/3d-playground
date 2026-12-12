// Node 22.13+ • single-origin static host, 2-6 player rooms and time trials
import {createServer} from 'node:http';
import {randomBytes} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {DatabaseSync} from 'node:sqlite';
import {extname} from 'node:path';
import {homedir} from 'node:os';
const base=new URL('./',import.meta.url);
const db=new DatabaseSync(process.env.SODA_DB||homedir()+'/.soda-v16.sqlite');
db.exec('CREATE TABLE IF NOT EXISTS runs(id TEXT PRIMARY KEY, course TEXT, name TEXT, time REAL, data TEXT)');
import {Worker} from 'node:worker_threads';
import {ids,courses,startMatch,stepMatch,statePacket} from './v16/referee.mjs';
const rooms=new Map(),rates=new Map(),token=()=>randomBytes(16).toString('hex');
const quarter=()=>new Date().getUTCFullYear()+' Q'+(1+Math.floor(new Date().getUTCMonth()/3));
db.exec('CREATE TABLE IF NOT EXISTS league(season TEXT, player TEXT, name TEXT, pts INTEGER, PRIMARY KEY(season,player))');
const points=db.prepare('INSERT INTO league VALUES(?,?,?,?) ON CONFLICT(season,player) DO UPDATE SET pts=pts+excluded.pts,name=excluded.name');
setInterval(()=>{
 const now=Date.now();
 for(const [code,r] of rooms){
   if(now-r.created>900000){rooms.delete(code);continue}
   if(r.sim&&!r.ended){
     stepMatch(r,now);
     if(r.ended)for(const [j,p] of r.players.entries()){
       const kart=r.sim.state.racers[j];
       if(kart.finished)points.run(quarter(),p.player,p.nick,[0,12,9,7,5,3,1][kart.rank]);
     }
   }
 }
},1000/60).unref();
setInterval(()=>rates.clear(),60000).unref();
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.ttf':'font/ttf'};
let jobs=0;
async function judge(args){
 if(jobs>=2)return null;
 jobs++;
 try{return await new Promise((resolve,reject)=>{
    const job=new Worker(new URL('./v16/judge.mjs',base),{workerData:args});
    const t=setTimeout(()=>{job.terminate();resolve(null)},6000);
    job.once('message',resolve);job.once('error',reject);job.once('exit',()=>{clearTimeout(t);resolve(null)});
 })}finally{jobs--}
}
const server=createServer(async(req,res)=>{
 const send=(data,status=200)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(data))};
 try{
  const path=new URL(req.url,'http://localhost').pathname;
  if(!path.startsWith('/api/')){
   if(path==='/'){res.writeHead(302,{Location:'/soda-bay-racers/'});return res.end()}
   const file=path==='/soda-bay-racers/'?'/soda-bay-racers/index.html':path;
   if(!/^\/(soda-bay-racers\/(index\.html|v16\/[\w-]+\.(js|css)|mobile-touch\.(js|css)|assets\/fonts\/[\w-]+\.ttf)|vendor\/three\/build\/three\.(core|module)\.js)$/.test(file))return send({},404);
   const data=await readFile(new URL('..'+file,base));
   res.writeHead(200,{'Content-Type':types[extname(file)],'Cache-Control':'no-cache'});return res.end(data);
  }
  if(req.method!=='POST'||req.headers['content-type']!=='application/json'||req.headers['sec-fetch-site']==='cross-site')return send({},403);
  const ip=req.socket.remoteAddress+(path==='/api/upload'?':upload':'');
  rates.set(ip,(rates.get(ip)||0)+1);
  if(rates.get(ip)>(path==='/api/upload'?8:11000))return send({},429);
  let raw='';req.setEncoding('utf8');
  for await(const part of req){raw+=part;if(raw.length>(path==='/api/upload'?235000:2048))return send({},413)}
  const {course,name,room,key,driver,keys,rule,watch,proof,id,player}=JSON.parse(raw);
  const now=Date.now(),nick=String(name||'Racer').replace(/[^\p{L}0-9 _-]/gu,'').slice(0,12)||'Racer';
  if(path==='/api/ghost'){
    const row=db.prepare('SELECT data FROM runs WHERE id=?').get(String(id));
    return row?send(JSON.parse(row.data)):send({},404);
  }
  if(path==='/api/league')return send({season:quarter(),list:db.prepare('SELECT name,pts FROM league WHERE season=? ORDER BY pts DESC LIMIT 20').all(quarter())});
  if(path==='/api/board'&&courses.includes(course))return send(db.prepare('SELECT id,name,time FROM runs WHERE course=? ORDER BY time LIMIT 20').all(course));
  if(path==='/api/upload'){
    const run=await judge([course,driver,proof]);
    if(!run)return send({},422);
    const id=token();
    db.prepare('INSERT INTO runs VALUES(?,?,?,?,?)').run(id,course,nick,run.time,JSON.stringify(run));
    db.prepare('DELETE FROM runs WHERE course=? AND id NOT IN (SELECT id FROM runs WHERE course=? ORDER BY time LIMIT 100)').run(course,course);
    return send({id,time:run.time});
  }
  if(path==='/api/create'||path==='/api/join'){
    const create=path==='/api/create';
    if(!ids.includes(driver)||!/^\w{16,64}$/.test(player))return send({},400);
    if(create&&(rooms.size>=100||!courses.includes(course)))return send({},409);
    const code=create?randomBytes(4).toString('hex').toUpperCase():room;
    const r=create?{created:now,players:[],observers:[],course,rule:['clean','double'].includes(rule)?rule:'race'}:rooms.get(code);
    if(!r||r.ended||(!watch&&(r.start||r.players.length>=6))||r.observers.length>=16)return send({},409);
    const me={key:token(),nick,driver,player,last:now,keys:100};
    if(watch&&!create)r.observers.push(me);
    else r.players.push(me);
    if(create)rooms.set(code,r);
    return send({room:code,key:me.key,course:r.course,watch:!!watch&&!create,host:create,rule:r.rule});
  }
  const r=rooms.get(room),me=r&&[...r.players,...r.observers].find(p=>p.key===key);
  if(!me)return send({},404);
  if(path==='/api/leave'){
   me.last=0;
   if(!r.start){r.players=r.players.filter(p=>p!==me);if(!r.players.length)rooms.delete(room)}
   r.observers=r.observers.filter(p=>p!==me);return send({});
  }
  if(path==='/api/start'){
   if(r.players[0]!==me||r.players.length<2||r.start)return send({},409);
   r.start=now;startMatch(r);return send({});
  }
  if(path!=='/api/state')return send({},404);
  me.last=now;
  if(Number.isInteger(keys)&&keys>=0&&keys<32768&&(keys&255)<=200)me.keys=keys;
  return send({players:r.players.map(p=>({nick:p.nick,driver:p.driver,away:now-p.last>3500})),slot:r.players.indexOf(me),
    host:r.players[0]===me,started:!!r.start,state:r.sim?statePacket(r):null});
 }catch{send({},400)}
});
server.listen(Number(process.env.PORT||3000),process.env.HOST||'127.0.0.1',()=>console.log('Soda Bay V16',server.address()));
