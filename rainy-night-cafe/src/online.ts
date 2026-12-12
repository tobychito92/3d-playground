// Phoenix v1 JSON frames over Supabase Realtime. Only the host assigns seats.
// This publishable browser key is public. Rooms never read or write database rows.
const endpoint='wss://lnggjsuvvsrfmyysysrk.supabase.co/realtime/v1/websocket?apikey=sb_publishable_WFJ7l2kHPGd9KfPIssXc9A_JN3JbFTg&vsn=1.0.0';
const token=(n:number)=>Array.from(crypto.getRandomValues(new Uint8Array(n)),x=>x.toString(16).padStart(2,'0')).join('').toUpperCase();

export class OnlineRoom {
  private ws=new WebSocket(endpoint);
  private uid=token(12);
  private members=new Map<string,{id:number,last:number}>();
  private leader='';
  private joined=false;
  private closed=false;
  private last=Date.now();
  private ref=0;
  private timer:number;
  private previous=new Map<string,string>();
  private snapshot:Record<string,unknown>={};
  private lastFull=0;
  private lastState=0;
  onopen?:()=>void;
  onclose?:(e:{code:number})=>void;
  onmessage?:(e:{data:string})=>void;
  get readyState(){return this.ws.readyState}
  get bufferedAmount(){return this.ws.bufferedAmount}
  constructor(private host:boolean,private code:string){
    if(host)this.code=token(5);
    const topic='realtime:hk-cafe-v1-'+this.code;
    this.ws.onopen=()=>this.frame(topic,'phx_join',{config:{broadcast:{self:false,ack:false},presence:{enabled:false},postgres_changes:[],private:false}});
    this.ws.onclose=()=>this.finish(4002);
    this.ws.onmessage=e=>{
      if(this.closed||typeof e.data!=='string'||e.data.length>100000)return;
      try{
        const m=JSON.parse(e.data);
        if(m.topic!==topic)return;
        if(m.event==='phx_reply'&&m.ref==='1'){
          if(m.payload.status!=='ok')return this.close(4002);
          this.joined=true;
          if(host)this.emit({type:'welcome',id:1,code:this.code});
          else this.broadcast('join');
        }else if(m.event==='broadcast'&&m.payload.event==='crew')this.receive(m.payload.payload);
        else if(['phx_error','phx_close'].includes(m.event))this.close(4002);
      }catch{this.close(4002)}
    };
    this.timer=window.setInterval(()=>{
      if(!this.joined)return;
      const now=Date.now();
      this.frame('phoenix','heartbeat',{});
      if(host){
        for(const [uid,p] of this.members)if(now-p.last>16000)this.drop(uid);
        if(this.members.size&&now-this.lastState>2500)this.broadcast('ping');
      }else if(!this.leader)this.broadcast('join');
      else if(now-this.last>16000)this.close(4002);
      else this.broadcast('ping');
    },4000);
    window.addEventListener('pagehide',this.unload);
  }
  private unload=()=>this.close();
  private frame(topic:string,event:string,payload:unknown){
    if(this.readyState===1)this.ws.send(JSON.stringify({topic,event,payload,ref:String(++this.ref)}));
  }
  private broadcast(kind:string,data?:unknown,to?:string){
    this.frame('realtime:hk-cafe-v1-'+this.code,'broadcast',{type:'broadcast',event:'crew',payload:{from:this.uid,kind,data,to}});
  }
  private emit(msg:unknown){this.onmessage?.({data:JSON.stringify(msg)})}
  private drop(uid:string){
    const p=this.members.get(uid);
    if(p){this.members.delete(uid);this.emit({type:'leave',id:p.id})}
  }
  private receive(m:{from:string,to?:string,kind:string,data:any}){
    if(!m||!/^([A-F0-9]{24})$/.test(m.from)||m.from===this.uid||m.to&&m.to!==this.uid)return;
    const {from,kind,data}=m;
    if(this.host){
      let p=this.members.get(from);
      if(kind==='join'){
        if(!p){
          const id=[2,3,4].find(i=>![...this.members.values()].some(v=>v.id===i));
          if(!id)return this.broadcast('full',null,from);
          p={id,last:Date.now()};this.members.set(from,p);
          this.emit({type:'join',id});
        }
        this.broadcast('seat',p.id,from);this.previous.clear();
      }
      if(!p)return;
      p.last=Date.now();
      if(kind==='leave')this.drop(from);
      if(kind==='input'&&JSON.stringify(data??null).length<512)this.emit({type:'input',id:p.id,data});
    }else{
      if(!this.leader&&m.to===this.uid){
        if(kind==='full')return this.close(4001);
        if(kind==='seat'&&[2,3,4].includes(data)){
          this.leader=from;this.emit({type:'welcome',id:data,code:this.code});
        }
      }
      if(from!==this.leader)return;
      this.last=Date.now();
      if(kind==='leave')return this.close(4002);
      if(kind==='state'){
        if(data.full)this.snapshot={};
        if(!data.full&&!this.snapshot.screen)return;
        this.snapshot={...this.snapshot,...data.state};
        this.emit({type:'state',data:{state:this.snapshot,team:data.team}});
      }
    }
  }
  send(value:string){
    const {type,data}=JSON.parse(value);
    if(!this.host&&type==='input')this.broadcast('input',data,this.leader);
    if(this.host&&type==='state'&&this.members.size){
      const now=Date.now();
      const full=!this.previous.size||now-this.lastFull>4000;
      if(!full&&now-this.lastState<90)return;
      if(full)this.lastFull=now;
      this.lastState=now;
      // Reliable ordered delivery lets us skip unchanged kitchen and table data.
      for(const [key,val] of Object.entries(data.state)){
        const json=JSON.stringify(val);
        if(!full&&this.previous.get(key)===json)delete data.state[key];
        this.previous.set(key,json);
      }
      this.broadcast('state',{...data,full});
    }
  }
  private finish(code:number){
    if(this.closed)return;
    this.closed=true;clearInterval(this.timer);
    window.removeEventListener('pagehide',this.unload);
    this.onclose?.({code});
  }
  close(code=1000,_reason?:string){
    if(this.closed)return;
    if(this.joined)this.broadcast('leave');
    this.ws.close();this.finish(code);
  }
}
