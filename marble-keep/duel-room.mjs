import {PROTOCOL,roomCrypto,participantId,goodId} from "./duel-online-core.mjs?v=1.0.0";

// Public browser credential shared with the Playground's existing café relay.
// No room table, authenticated account, replay or database writes are used.
const ENDPOINT="wss://lnggjsuvvsrfmyysysrk.supabase.co/realtime/v1/websocket?apikey=sb_publishable_WFJ7l2kHPGd9KfPIssXc9A_JN3JbFTg&vsn=1.0.0";
const SOCKET_LIMIT=65536, STALE=5200;
const ALLOWED=new Set(["hello","seat","full","ping","bye","begin","frames","input","sync"]);

export class DuelRoom {
 static async open(code,host,callbacks){
  const cipher=await roomCrypto(code);
  return new DuelRoom(code,host,callbacks,cipher);
 }
 constructor(code,host,callbacks,cipher){
  this.code=code;this.host=host;this.cb=callbacks;this.cipher=cipher;
  this.id=participantId();this.other=null;this.otherActive=false;
  this.lastPeer=0;this.peerSeen=0;this.socket=null;this.ref=0;this.lastHeart=0;this.joined=false;
  this.mark="";this.inFlight=0;this.incoming=0;this.outChain=Promise.resolve();this.inChain=Promise.resolve();
  this.created=Date.now();this.pulse=setInterval(()=>this.poll(),1050);
  this.connect();
 }
 get connected(){return this.joined&&!!this.other&&Date.now()-this.lastPeer<STALE;}
 get ready(){return this.connected&&this.otherActive&&this.cb.active();}
 get state(){
  if(this.failure)return this.failure;
  if(!this.joined)return "connecting";
  if(!this.other)return this.host?"waiting":"searching";
  if(!this.connected||!this.otherActive)return "reconnecting";
  return "paired";
 }
 change(){
  const tag=this.state+":"+Number(this.ready);
  if(tag!==this.mark){this.mark=tag;this.cb.change?.();}
 }
 connect(){
  if(this.closed||this.socket)return;
  this.lastConnect=Date.now();
  let ws;
  try{ws=new WebSocket(ENDPOINT);}catch{return;}
  this.socket=ws;
  ws.onopen=()=>{
   if(ws!==this.socket)return;
   this.joinRef=this.post(this.cipher.topic,"phx_join",{config:{broadcast:{self:false,ack:false},presence:{enabled:false},postgres_changes:[],private:false}});
  };
  ws.onclose=()=>{
   if(ws!==this.socket)return;
   this.socket=null;this.joined=false;this.lastPeer=0;this.change();
  };
  ws.onerror=()=>{if(ws===this.socket)ws.close();};
  ws.onmessage=e=>{
   if(ws!==this.socket||typeof e.data!=="string"||e.data.length>14500)return;
   let msg;try{msg=JSON.parse(e.data);}catch{return;}
   if(msg.topic!==this.cipher.topic)return;
   if(msg.event==="phx_reply"&&msg.ref===this.joinRef){
    if(msg.payload?.status!=="ok"){this.finish("service");return;}
    this.joined=true;this.lastHeart=Date.now();this.poll();this.change();
   }else if(msg.event==="phx_close"||msg.event==="phx_error")ws.close();
   else if(msg.event==="broadcast"&&msg.payload?.event==="duel"&&this.incoming<32){
    this.incoming++;
    this.inChain=this.inChain.then(async()=>{
     const m=await this.cipher.open(msg.payload.payload);
     if(ws===this.socket&&!this.closed)this.receive(m);
    }).catch(()=>{}).finally(()=>{this.incoming--;});
   }
  };
 }
 post(topic,event,payload){
  const ws=this.socket;
  if(ws?.readyState!==1||ws.bufferedAmount>SOCKET_LIMIT)return null;
  const ref=String(++this.ref);
  try{ws.send(JSON.stringify({topic,event,payload,ref}));}catch{return null;}
  return ref;
 }
 send(kind,data=null,to=this.other){
  if(!this.joined||!ALLOWED.has(kind)||this.inFlight>=28)return Promise.resolve(false);
  const ws=this.socket;
  this.inFlight++;
  const work=this.outChain.then(async()=>{
   if(ws!==this.socket||!this.joined||this.closed)return false;
   const secured=await this.cipher.seal({v:PROTOCOL,from:this.id,to,kind,data});
   if(ws!==this.socket||!this.joined||this.closed)return false;
   return !!this.post(this.cipher.topic,"broadcast",{type:"broadcast",event:"duel",payload:secured});
  }).catch(()=>false);
  this.outChain=work.finally(()=>{this.inFlight--;});
  return work;
 }
 poll(){
  if(this.closed)return;
  const now=Date.now();
  if(!this.joined&&now-this.created>15000&&!this.everJoined){this.finish("service");return;}
  if(!this.socket&&now-this.lastConnect>750)this.connect();
  if(this.other&&this.peerSeen&&now-this.peerSeen>35000){
   if(!this.host){this.finish("ended");return;}
   this.other=null;this.lastPeer=0;this.peerSeen=0;this.otherActive=false;this.cb.depart?.();
  }
  if(this.joined){
   this.everJoined=true;
   if(now-this.lastHeart>20000){this.post("phoenix","heartbeat",{});this.lastHeart=now;}
   if(this.other)void this.send("ping",this.cb.active());
   if(!this.host&&!this.other){
    if(now-this.created>18000){this.finish("notFound");return;}
    void this.send("hello",this.cb.active(),null);
   }
   if(this.ready)this.cb.poll?.();
  }
  this.change();
 }
 receive(m){
  if(m?.v!==PROTOCOL||!goodId(m.from)||m.from===this.id||(m.to!==null&&m.to!==this.id)||!ALLOWED.has(m.kind))return;
  if(this.host&&m.kind==="hello"&&m.to===null){
   if(typeof m.data!=="boolean")return;
   if(this.other&&this.other!==m.from){void this.send("full",null,m.from);return;}
   const isNew=this.other!==m.from;
   this.other=m.from;this.lastPeer=this.peerSeen=Date.now();this.otherActive=m.data;
   void this.send("seat",this.cb.active());
   if(isNew)this.cb.arrive?.();
   this.change();return;
  }
  if(!this.host&&!this.other){
   if(m.to!==this.id)return;
   if(m.kind==="full"){this.finish("full");return;}
   if(m.kind!=="seat"||typeof m.data!=="boolean")return;
   this.other=m.from;this.lastPeer=this.peerSeen=Date.now();this.otherActive=m.data;
   void this.send("ping",this.cb.active());this.change();return;
  }
  if(m.from!==this.other||m.to!==this.id)return;
  if(m.kind==="bye"){
   this.other=null;this.lastPeer=0;this.peerSeen=0;this.otherActive=false;
   if(this.host){this.cb.depart?.();this.change();}
   else this.finish("ended");
   return;
  }
  if(m.kind==="ping"){
   if(typeof m.data!=="boolean")return;
   this.otherActive=m.data;
  }else if(this.host?m.kind!=="input"&&m.kind!=="sync":m.kind!=="begin"&&m.kind!=="frames")return;
  this.lastPeer=this.peerSeen=Date.now();
  this.change();
  if(m.kind!=="ping")this.cb.packet?.(m.kind,m.data);
 }
 async leave(){
  if(this.closed)return;
  if(this.other)await this.send("bye");
  this.finish("left");
 }
 finish(failure){
  if(this.closed)return;
  this.failure=failure;this.closed=true;this.joined=false;
  clearInterval(this.pulse);
  const ws=this.socket;this.socket=null;if(ws&&ws.readyState<2)ws.close();
  this.change();
 }
}
