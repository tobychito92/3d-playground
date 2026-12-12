import {islands, regionFor, distance} from './career.js'

const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v))
const safe=(v,hi)=>Number.isSafeInteger(v)&&v>=0&&v<=hi
const pts=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)
const prepared=new WeakSet()
const workers=[0,1]
export function office(s){
  if(s.logistics&&prepared.has(s.logistics))return s.logistics
  const old=s.logistics,used=new Set()
  const routes=Array.isArray(old?.routes)?old.routes.filter(r=>{
    if(!r||!workers.includes(r.worker)||used.has(r.worker)||!islands[r.from]||!islands[r.to]||r.from===r.to||
      !safe(r.eta,360)||r.eta===0||!Number.isFinite(r.progress)||r.progress<0||r.progress>r.eta||!safe(r.pay,2500)||!safe(r.wage,r.pay))return false
    used.add(r.worker);return true
  }).map(({worker,from,to,eta,progress,pay,wage})=>({worker,from,to,eta,progress,pay,wage})):[]
  const c=old?.contract
  const contract=c&&Array.isArray(c.route)&&c.route.length===4&&new Set(c.route).size===4&&c.route.every(i=>safe(i,islands.length-1))&&safe(c.next,2)&&safe(c.serial,1e8)&&Number.isFinite(c.until)&&c.until>=0
    ?{route:[...c.route],next:c.next,serial:c.serial,until:c.until}:null
  const d=s.logistics={routes,earned:safe(old?.earned,1e9)?old.earned:0,done:safe(old?.done,1e7)?old.done:0,kits:safe(old?.kits,20)?old.kits:0,contract,
    serial:safe(old?.serial,1e8)?old.serial:0,finishedDay:safe(old?.finishedDay,1e6)?old.finishedDay:0}
  prepared.add(d);return d
}
export function routeDestinations(s,from){
  const ports=[0,...(s.branches??[])], p=islands[from]
  if(!p||!ports.includes(from))return []
  const local=islands.filter(v=>v.id!==from&&v.region===p.region).sort((a,b)=>distance({from,to:a.id})-distance({from,to:b.id})).slice(0,3)
  return [...new Set([...local.map(v=>v.id),...ports.filter(to=>to!==from&&islands[to]&&distance({from,to})<=900)])]
}
export function sendWorker(s,worker,from,to){
  const d=office(s)
  if(s.level<4||!workers.includes(worker)||!s.staff.includes(worker)||d.routes.some(r=>r.worker===worker)||!routeDestinations(s,from).includes(to))return false
  const len=distance({from,to}),rank=Math.min(4,Math.floor((s.crew[worker]||0)/5))
  const eta=Math.ceil(24+len/(worker===1?6:4.8)-rank*2)
  const pay=Math.round(140+len*.43+rank*20+(s.facilities.includes(6)?30:0))
  const wage=Math.round(pay*(s.facilities.includes(5)?.19:.27))
  d.routes.push({worker,from,to,eta,progress:0,pay,wage})
  return true
}
export function tickOffice(s,dt){
  if(!Number.isFinite(dt)||dt<=0)return
  for(const r of office(s).routes)r.progress=Math.min(r.eta,r.progress+dt)
}
export function claimRoute(s,worker){
  const d=office(s),i=d.routes.findIndex(r=>r.worker===worker&&r.progress>=r.eta)
  if(i<0)return 0
  const [{pay,wage}]=d.routes.splice(i,1),net=pay-wage
  d.earned+=net;d.done++;s.cash+=net;s.xp+=10;s.crew[worker]++
  return net
}
export function recallRoute(s,worker){
  const d=office(s),i=d.routes.findIndex(r=>r.worker===worker&&r.progress<r.eta)
  if(i<0)return false
  d.routes.splice(i,1);return true
}

export function activeContract(s){
  const d=office(s)
  if(d.contract&&(s.time??0)>=d.contract.until){
    d.contract=null
    d.finishedDay=s.day
  }
  return d.contract
}
export function bidContract(s){
  const d=office(s), p=islands[s.port]
  if(s.level<5||!p||![0,...s.branches].includes(p.id)||activeContract(s)||d.finishedDay===s.day)return false
  const area=Math.max(p.region,regionFor(s.mission))
  const regional=islands.filter(a=>a.region===p.region&&a.id!==p.id)
  const hubs=s.branches.map(k=>islands[k]).filter(a=>a&&a.id!==p.id&&a.region<=area&&pts(a,p)<620&&a.region!==p.region)
  const candidates=[...hubs.sort((a,b)=>pts(a,p)-pts(b,p)),...regional.sort((a,b)=>pts(a,p)-pts(b,p))]
  const route=[p.id,...candidates.slice(0,3).map(a=>a.id)]
  if(route.length!==4)return false
  d.contract={route,next:0,serial:++d.serial,until:(s.time??0)+720}
  return true
}
export function contractLeg(s){
  const a=activeContract(s)
  if(!a||a.route[a.next]!==s.port)return null
  const from=s.port,to=a.route[a.next+1]
  return {from,to,via:[],good:[1,2,9][a.next],contract:{serial:a.serial,leg:a.next},pay:320+Math.round(distance({from,to})*.56),
    type:['物流合約','Logistics contract'],title:['分站專屬合約','Branch contract'],dialog:['保持貨物完好以解鎖下一段。','Deliver intact to unlock the next leg.']}
}
export function settleContract(s,j,grade){
  const d=office(s),a=activeContract(s)
  if(!a||!j.contract||j.contract.serial!==a.serial||j.contract.leg!==a.next||j.to!==a.route[a.next+1]||j.from!==a.route[a.next])
    return {completed:false,stamped:false,bonus:0}
  if(j.condition<65||grade===0)return {completed:false,stamped:false,bonus:0}
  a.next++
  if(a.next<3)return {completed:false,stamped:true,bonus:0}
  const bonus=550+70*(new Set(a.route.map(i=>islands[i].region)).size-1)
  d.finishedDay=s.day;d.contract=null;d.earned+=bonus
  s.cash+=bonus;s.xp+=35
  return {completed:true,stamped:true,bonus}
}

const passengerTypes=[['乘客接送','Passenger'],['觀光飛行','Sightseeing']]
const riderNames=[['風鈴師傅','The chime maker'],['果園旅客','Orchard visitors'],['小郵差學員','Cadet courier'],['天文愛好者','Sky watchers'],['白熊旅人','The polar traveler'],['古郵票收藏家','The stamp collector']]
export const seatCapacity=(ship)=>Math.min(5,1+Math.floor(ship.load/2))
export const seatsFor=(j)=>j.trip?.seats??(j.transit?.seats??0)
export function passengerOffers(s){
  const from=s.port,p=islands[from]
  if(!p)return []
  const area=Math.max(p.region,regionFor(s.mission))
  const options=islands.filter(v=>v.id!==from&&(s.mode!=='story'||v.region<=area))
  const local=options.filter(v=>v.region===p.region).sort((a,b)=>pts(a,p)-pts(b,p))
  const seed=(Math.floor(s.day||1)+from*7+s.delivered*3)>>>0
  return [0,1].map(kind=>{
    const dest=kind?local[2+(seed%Math.min(2,local.length-2))]:local[seed%2]
    const to=dest.id,len=distance({from,to})
    const n=kind?Math.min(3,1+(seed%3)):1
    const stops=kind?[.27,.58,.79].map((fr,i)=>{
      const x=p.x+(dest.x-p.x)*fr+(i-1)*14,z=p.z+(dest.z-p.z)*fr
      const obstruction=islands.reduce((top,v)=>Math.hypot(x-v.x,z-v.z)<v.r+22?Math.max(top,v.y+37):top,0)
      return {x,z,y:Math.min(116,Math.max(obstruction,Math.max(p.y,dest.y)+35+(i%2)*8))}
    }):[]
    return {from,to,via:[],good:0,transit:{kind,seats:n,stops,id:'trip-'+from+'-'+to+'-'+seed+'-'+kind},
      title:kind?['雲海觀光團','Cloudline sightseeing']:['空中接駁','Island shuttle'],
      npc:riderNames[(seed+kind)%riderNames.length],type:passengerTypes[kind],
      dialog:kind?['穿過三個觀景光標，再送團友到站。','Fly through three lookout beacons before dropping off the group.']:['預留座位，平穩駕駛，準時到站。','Save a seat and land smoothly before the schedule.'],
      pay:Math.round(190+len*(kind?.74:.56)+n*65)}
  })
}
export function passengerTrip(j){
  const kind=j.type?.[1]==='Sightseeing'?1:j.type?.[1]==='Passenger'?0:null
  if(kind===null)return undefined
  return {kind,seats:j.transit?.seats??1,comfort:100,elapsed:0,stops:j.transit?.stops??[],seen:0,
    deadline:Math.round(44+distance(j)/4),extras:!!j.transit}
}
export function tickTrip(j,dt,f){
  const p=j.trip
  if(!p)return {}
  p.elapsed+=dt
  const turbulence=([4,5,6].includes(f.weather)?.65:0)+(Math.abs(f.roll)>.32?(Math.abs(f.roll)-.31)*14:0)+Math.max(0,Math.abs(f.vertical)-7)*.36
  p.comfort=clamp(p.comfort+(turbulence>0?-turbulence:.17)*dt-f.hit*2.4,0,100)
  const next=p.stops[p.seen]
  if(next&&pts(next,f.position)<18&&f.speed<36){p.seen++;return {checkpoint:true}}
  return {}
}
export function closeTrip(j,grade){
  const p=j.trip
  if(!p)return {ready:true,adjustment:0}
  if(p.seen<p.stops.length)return {ready:false,adjustment:0}
  const comfort=clamp(p.comfort-(grade===0?18:0),0,100)
  const adjustment=Math.round(j.pay*((comfort>=90?.16:comfort<60?-.24:0)+(p.extras&&p.kind===0?(p.elapsed<=p.deadline?.16:-.18):0)+(p.seen>0?.25:0)))
  return {ready:true,comfort,adjustment}
}

export const events=[
  {name:['故障郵船','Stranded courier'],pay:560,ttl:100},
  {name:['流動商船','Travelling merchant'],pay:0,ttl:88},
  {name:['雲海巨鯨','Sky leviathan'],pay:440,ttl:80},
  {name:['彩虹之門','Rainbow arch'],pay:450,ttl:75},
  {name:['流星雨','Meteor shower'],pay:590,ttl:85},
  {name:['散落郵件','Scattered letters'],pay:520,ttl:84},
  {name:['漂浮寶箱','Drifting chest'],pay:470,ttl:80},
  {name:['浮空遺跡','Drifting ruins'],pay:680,ttl:95}
]
const durations=[100,88,80,75,85,84,80,95]
export function makeEvent(i,p,clock,turn=0){
  return {event:true,i,variant:i+7,x:p.x,y:p.y,z:p.z,start:clock,until:clock+durations[i],
    step:0,hold:0,turn,sequence:[[0,1,2],[1,2,0],[2,0,1]][turn%3]}
}
export function hydrateEvent(e){
  if(!e||!safe(e.i,7)||![e.x,e.y,e.z,e.until].every(Number.isFinite))return null
  if(!safe(e.turn,1e8))e.turn=0
  if(!Number.isFinite(e.start))e.start=Math.max(0,e.until-durations[e.i])
  if(!safe(e.step,2))e.step=0
  if(!Number.isFinite(e.hold))e.hold=0
  return Object.assign(e,{event:true,variant:e.i+7,sequence:[[0,1,2],[1,2,0],[2,0,1]][e.turn%3]})
}
const aerial=(x,y,z)=>{
  const b=islands.reduce((top,p)=>Math.hypot(x-p.x,z-p.z)<p.r+12?Math.max(top,p.y+28):top,22)
  return {x:clamp(x,-736,736),y:clamp(Math.max(y,b),22,118),z:clamp(z,-680,1070)}
}
export function eventPoint(e,clock){
  if(!e)return null
  const n=Math.max(0,clock-e.start),step=e.step,angle=(e.turn%12)*Math.PI/6
  const o=(dx,dy,dz)=>aerial(e.x+dx*Math.cos(angle)+dz*Math.sin(angle),e.y+dy,e.z+dz*Math.cos(angle)-dx*Math.sin(angle))
  if(e.i===0&&step===1)return o(32,6,14)
  if(e.i===1)return o(Math.sin(n*.12)*8,0,Math.sin(n*.18)*7)
  if(e.i===2)return o(Math.sin(n*.27)*17,Math.sin(n*.19)*5,Math.cos(n*.27)*17)
  if(e.i===3)return o(step*32,step*3,step===1?12:0)
  if(e.i===4)return o(step*24+Math.sin(n*.7+step)*5,20-step*9+Math.cos(n*.6)*3,step%2?15:-8)
  if(e.i===5)return o(step*25+Math.sin(n*.38+step)*6,-step*4,step%2?16:0)
  if(e.i===6)return o(Math.sin(n*.32)*14,Math.sin(n*.4)*3,Math.cos(n*.23)*11)
  return o(0,0,0)
}
const res=(status,details={})=>({status,...details})
const near=(e,f,r)=>pts(eventPoint(e,f.clock),f.position)<=r
export function tickEvent(e,f){
  if(f.clock>=e.until)return 'expired'
  if(e.i===0&&e.step===1&&near(e,f,11)){e.step=2;return 'advance'}
  if(e.i===2){
    e.hold=near(e,f,36)&&f.speed<=23?e.hold+f.dt:Math.max(0,e.hold-2*f.dt)
    if(e.hold>=6)return 'complete'
  }
  if(e.i>=3&&e.i<=5&&near(e,f,e.i===3?12:10)){
    if(e.step===2)return 'complete'
    e.step++;return 'advance'
  }
  if(e.i===6)e.hold=near(e,f,16)&&f.speed<=13?Math.min(2,e.hold+f.dt):0
  return null
}
export function useEvent(e,action,f,s){
  if(!e||f.clock>=e.until||!near(e,f,19))return res('blocked')
  const d=office(s)
  if(e.i===0){
    if(action==='hail'&&e.step===0){
      if(d.kits){d.kits--;return res('complete')}
      e.step=1;return res('advance')
    }
    if(action==='repair'&&e.step===2)return res('complete')
  }
  if(e.i===1){
    if(action==='trade-kit'){
      if(s.cash<145||d.kits>=20)return res('funds')
      s.cash-=145;d.kits++;return res('complete',{item:'kit'})
    }
    if(action==='trade-gear'){
      const id=[3,4,5,8,9].find(id=>!s.equipment.includes(id))
      if(id===undefined)return res('blocked')
      const price=480+id*35
      if(s.cash<price)return res('funds')
      s.cash-=price;s.equipment.push(id)
      return res('complete',{item:'gear',id})
    }
  }
  if(e.i===6&&action==='recover'&&e.hold>=2)return res('complete',{item:'kit'})
  if(e.i===7){
    const n=/^rune-([0-2])$/.exec(action)
    if(n){
      if(+n[1]!==e.sequence[e.step]){e.step=0;return res('wrong')}
      if(e.step===2)return res('complete')
      e.step++;return res('advance')
    }
  }
  return res('blocked')
}
