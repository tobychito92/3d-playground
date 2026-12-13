// Keep these constants in sync between the two clients; changing them needs a new protocol version.
const ALPHABET="0123456789ABCDEFGHJKMNPQRSTVWXYZ";
export const PROTOCOL=1;
export const TICKS_PER_FRAME=8;
export const MAX_FRAMES=13500; // 30 minutes; no unbounded room history
export const RECOVERY_BATCH=12;
const WINDOW=192;
export const aimLaunchAngle=(x,z,launchZ)=>Math.atan2(x,Math.max(1,launchZ-z));

export function roomCode(){
 return Array.from(crypto.getRandomValues(new Uint8Array(20)), b=>ALPHABET[b&31]).join("");
}
export function normalizeCode(value){
 if(typeof value!=="string"||value.length>60)return null;
 const s=value.toUpperCase().replace(/[\s-]/g,"");
 return s.length===20&&Array.from(s).every(c=>ALPHABET.includes(c))?s:null;
}
export const goodId=x=>typeof x==="string"&&/^[a-f0-9]{24}$/.test(x);
const hex=buf=>Array.from(new Uint8Array(buf),v=>v.toString(16).padStart(2,"0")).join("");
export const participantId=()=>hex(crypto.getRandomValues(new Uint8Array(12)));
const encoder=new TextEncoder(),decoder=new TextDecoder("utf-8",{fatal:true});
const binary=x=>btoa(String.fromCharCode(...x));
const bytes=x=>Uint8Array.from(atob(x),v=>v.charCodeAt(0));

export async function roomCrypto(input){
 const code=normalizeCode(input);
 if(!code)throw new TypeError("Invalid room code");
 const digest=tag=>crypto.subtle.digest("SHA-256",encoder.encode("mk-duel-v1:"+tag+":"+code));
 const [hash,seed]=await Promise.all([digest("channel"),digest("payload")]);
 const topic="realtime:marble-duel-v1-"+hex(hash).slice(0,40);
 const key=await crypto.subtle.importKey("raw",seed,"AES-GCM",false,["encrypt","decrypt"]);
 const additionalData=encoder.encode(topic);
 return {
  topic,
  async seal(message){
   const data=encoder.encode(JSON.stringify(message));
   if(data.length>10000)throw new RangeError("Packet too long");
   const iv=crypto.getRandomValues(new Uint8Array(12));
   const sealed=await crypto.subtle.encrypt({name:"AES-GCM",iv,additionalData},key,data);
   return {iv:binary(iv),body:binary(new Uint8Array(sealed))};
  },
  async open(value){
   try{
    if(typeof value?.iv!=="string"||value.iv.length!==16||typeof value.body!=="string"||value.body.length<24||value.body.length>13400)return null;
    const plain=await crypto.subtle.decrypt({name:"AES-GCM",iv:bytes(value.iv),additionalData},key,bytes(value.body));
    return JSON.parse(decoder.decode(plain));
   }catch{return null;}
  }
 };
}

export function scrubAction(value){
 if(!Array.isArray(value)||value.length!==3)return null;
 const [type,x,y]=value;
 if(type==="f"&&Number.isFinite(x)&&x>=-1.32&&x<=1.32&&Number.isFinite(y)&&y>=.4&&y<=1)
  return [type,x,y];
 if(type==="s"&&Number.isInteger(x)&&x>=0&&x<=7&&Number.isInteger(y)&&y>=0&&y<=4)
  return [type,x,y];
 return null;
}
export function scrubFrames(input){
 if(!Array.isArray(input)||input.length<1||input.length>RECOVERY_BATCH)return null;
 let last=null;const output=[];
 for(const item of input){
  if(!Array.isArray(item)||item.length!==2)return null;
  const [index,actions]=item;
  if(!Number.isSafeInteger(index)||index<0||index>=MAX_FRAMES||(last!==null&&index!==last+1)||!Array.isArray(actions)||actions.length>8)return null;
  const normalized=[];
  for(const data of actions){
   if(!Array.isArray(data)||data.length!==4||(data[0]!==0&&data[0]!==1))return null;
   const action=scrubAction(data.slice(1));
   if(!action)return null;
   normalized.push([data[0],...action]);
  }
  output.push([index,normalized]);last=index;
 }
 return output;
}
export class FrameLog{
 #frames=new Map();
 next=0;
 accept(item){
  const frame=scrubFrames([item])?.[0];
  if(!frame||frame[0]<this.next||frame[0]>=this.next+WINDOW||this.#frames.has(frame[0]))return false;
  this.#frames.set(frame[0],frame);
  return true;
 }
 has(index=this.next){return this.#frames.has(index);}
 read(){
  const item=this.#frames.get(this.next);
  if(!item)return null;
  this.#frames.delete(this.next++);
  return item;
 }
}
