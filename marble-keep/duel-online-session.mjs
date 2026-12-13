import {MAX_FRAMES,RECOVERY_BATCH,TICKS_PER_FRAME,FrameLog,scrubAction,scrubFrames} from "./duel-online-core.mjs?v=1.0.0";
import {DuelRoom} from "./duel-room.mjs?v=1.0.0";

const STEP=1/60;
export class DuelOnlineSession{
 constructor(cb){this.cb=cb;this.round=0;this.inputSerial=0;this.remoteSerial=0;this.room=null;this.opening=false;}
 get host(){return this.room?.host??false;}
 get player(){return this.host?0:1;}
 get state(){return this.room?.state??(this.opening?"connecting":"idle");}
 get paired(){return !!this.room?.ready;}
 get active(){return this.round>0&&!!this.frames;}
 async open(code,host){
  if(this.opening||this.room)return;
  this.opening=true;this.cb.change();
  try{
   const room=await DuelRoom.open(code,host,{
    active:()=>this.cb.active(),
    change:()=>{
     if(this.room?.closed&&this.active)this.abandon();
     else this.cb.change();
    },
    packet:(kind,data)=>this.packet(kind,data),
    depart:()=>this.abandon(),
    poll:()=>this.poll()
   });
   this.room=room;
  }catch{this.cb.error("service");}
  finally{this.opening=false;this.cb.change();}
 }
 abandon(){
  this.frames=null;this.actions=[];this.cb.abandon();this.cb.change();
 }
 async leave(){
  if(this.opening)return; // creation has no usable socket until crypto resolves
  const room=this.room;this.room=null;this.round=0;
  this.abandon();
  if(room)await room.leave();
 }
 reset(round){
  this.round=round;this.frames=this.host?[]:new FrameLog();this.actions=[];
  this.remaining=0;this.highest=-1;this.final=-1;this.lastRecovery=0;
  this.inputSerial=0;this.remoteSerial=0;this.lastRemoteActionAt=-Infinity;
  this.cb.newRound();
  this.cb.change();
 }
 start(){
  if(!this.host||!this.paired||(this.active&&!this.cb.match().ended))return false;
  this.reset(this.round+1);
  void this.room.send("begin",this.round);
  return true;
 }
 input(value){
  const x=scrubAction(value);
  if(!x||!this.paired||!this.active||this.cb.match().ended)return;
  if(this.host)this.queue(0,x);
  else void this.room.send("input",[this.round,++this.inputSerial,x]);
 }
 queue(player,action){
  if(this.actions.length>=8||this.actions.filter(a=>a[0]===player).length>=4)return;
  this.actions.push([player,...action]);
 }
 apply(actions){
  const match=this.cb.match();
  for(const [player,kind,x,y] of actions){
   if(kind==="f")match.fire(player,x,y);
   else match.send(player,x,y);
  }
 }
 step(){
  if(!this.active||!this.paired||this.cb.match().ended)return;
  const match=this.cb.match();
  if(this.host){
   if(this.remaining===0){
    const actions=this.actions;this.actions=[];
    this.current=[this.frames.length,actions];this.apply(actions);
    this.remaining=TICKS_PER_FRAME;
   }
   match.tick(STEP);this.remaining--;
   if(this.remaining===0||match.ended){
    this.frames.push(this.current);
    // This is a safety cap, well after neutral Siege reinforcements.
    if(this.frames.length===MAX_FRAMES&&!match.ended){this.stopAtLimit(match); }
    if(match.ended)this.final=this.frames.length-1;
    this.sendFrames(Math.max(0,this.frames.length-2));
   }
  }else{
   if(this.remaining===0){
    if(!this.frames.has())return;
    if(this.final<0&&!this.frames.has(this.frames.next+1))return;
    const item=this.frames.read();this.apply(item[1]);this.remaining=TICKS_PER_FRAME;
   }
   match.tick(STEP);this.remaining--;
   if(this.final===MAX_FRAMES-1&&this.frames.next===MAX_FRAMES&&this.remaining===0&&!match.ended)this.stopAtLimit(match);
  }
 }
 stopAtLimit(match){match.ended=true;match.winner=null;this.cb.limit();}
 get catchup(){return !this.host&&this.active&&this.highest-this.frames.next>4;}
 sendFrames(from){
  const batch=this.frames.slice(from,from+RECOVERY_BATCH);
  if(batch.length)void this.room.send("frames",[this.round,this.final,batch]);
 }
 recover(){
  if(!this.active||this.host||!this.paired||this.cb.match().ended)return;
  const now=performance.now();
  if(now-this.lastRecovery<350)return;
  this.lastRecovery=now;void this.room.send("sync",[this.round,this.frames.next]);
 }
 poll(){
  if(!this.active)return;
  if(!this.host){if(!this.frames.has()||this.highest-this.frames.next>3)this.recover();}
  else if(this.cb.match().ended)this.sendFrames(Math.max(0,this.frames.length-2));
 }
 packet(kind,data){
  if(this.host){
   if(!this.active||!Array.isArray(data)||data[0]!==this.round)return;
   if(kind==="input"&&data.length===3&&this.paired&&!this.cb.match().ended){
    const seq=data[1],x=scrubAction(data[2]);
    if(!x||!Number.isSafeInteger(seq)||seq<=this.remoteSerial||seq>this.remoteSerial+256)return;
    this.remoteSerial=seq;
    const now=performance.now();
    if(now-this.lastRemoteActionAt<65)return;
    this.lastRemoteActionAt=now;this.queue(1,x);
   }else if(kind==="sync"&&data.length===2&&Number.isSafeInteger(data[1])&&data[1]>=0&&data[1]<this.frames.length){
    const now=performance.now();
    if(now-this.lastRecovery>=200){this.lastRecovery=now;this.sendFrames(data[1]);}
   }
   return;
  }
  if(kind==="begin"){
   if(Number.isSafeInteger(data)&&data>this.round&&data<10000)this.reset(data);
   return;
  }
  if(kind!=="frames"||!Array.isArray(data)||data.length!==3)return;
  const [round,final,wire]=data, normalized=scrubFrames(wire);
  if(!Number.isSafeInteger(round)||round<1||round>=10000||round<this.round||!normalized||!Number.isInteger(final)||final< -1||final>=MAX_FRAMES||
    (final>=0&&normalized.at(-1)[0]>final))return;
  if(round>this.round)this.reset(round);
  if(this.final>=0&&final>=0&&this.final!==final)return;
  if(final>=0)this.final=final;
  for(const frame of normalized)this.frames.accept(frame);
  this.highest=Math.max(this.highest,normalized.at(-1)[0]);
  if(!this.frames.has()&&this.highest>=this.frames.next)this.recover();
 }
}
