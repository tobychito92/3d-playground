// A personal mail thread for each recurring islander, separate from the main route.
import {missions,goods,islands,distance} from './career.js'
const threads=[
  ['阿晴','Ching',0,0,1,5,'最後一班郵車','Last mail coach','有封寫住「畀未來嘅我」嘅信，麻煩送去棉雲村。','Take this letter addressed to my future self to Cotton Village.','我收到自己十年前寄出嘅信，當年話想做郵差。','My letter from ten years ago just arrived. I wanted to be a courier.'],
  ['小米','Mai',1,1,12,6,'第二棵樹','A second tree','茶莊種唔出果樹，幫我帶一棵幼苗過去試吓。','The tea house has trouble growing fruit. Take this sapling.','茶莊送咗第一罐果茶畀我！','They sent me their first jar of fruit tea!'],
  ['阿鐵','Iron',2,2,15,3,'鐘樓校準','Calibration','幫我帶氣壓計上去，校準鐘樓。','Bring a barometer up to calibrate the bell tower.','新鐘聲喺海港都聽到。','I hear the new chime even at the harbor.'],
  ['洛克船長','Captain Lock',8,7,22,12,'旅店搬遷','Inn on the move','溫泉旅店欠最後一張長枱。','The baths need one last banquet table.','下次聚會，所有船員終於可以坐埋一枱。','The whole crew can finally share a table.'],
  ['阿梟','Owl',19,14,8,19,'月下閱讀','Moon reading','月牙碼頭開咗夜更圖書館。帶埋呢本書去。','Bring this to the night library on Crescent Quay.','館長幫你留咗靠窗個位。','The librarian saved you the window seat.'],
  ['白博士','Dr White',28,20,7,24,'雪地果園','Winter garden','幫我送幾粒低溫保存嘅種子去雪地試種。','Bring these chilled seeds to the snow for a trial planting.','第一朵花開咗。爺爺講嘅雪地花園係真嘅。','The first blossom opened. Your grandfather’s snow garden was real.'],
  ['神秘收件人','Unknown recipient',60,0,18,35,'再寄一封','One more letter','呢次，換你寫畀下一位郵差。','This time, write to the next courier.','所有風都有歸處。多謝你。','Every wind finds its home. Thank you.']
]
export function sideOffer(s){
  if(s.cargo.some(j=>j.thread!=null))return
  const i=threads.findIndex((a,i)=>s.mission>=a[2]&&s.port===a[3]&&!s.friends.includes(i))
  if(i<0)return
  const [zh,en,,from,good,to,title,english,line,translation]=threads[i]
  const j={thread:i,npc:[zh,en],type:['朋友委託','Friend request'],title:[title,english],dialog:[line,translation],from,good,to,via:[]}
  j.pay=700+150*i+distance(j);return j
}
export const letter=i=>threads[i].slice(-2)

export function certified(s){
  const tier=s.license
  if(!tier||s.cargo.some(j=>j.cert))return
  const to=(s.port+3+tier*3)%36
  return {cert:true,from:s.port,to,good:[0,9,14,23,17,21][tier],via:tier===5?[(to+2)%36]:[],pay:700+tier*280,type:['執照專單','Licensed freight']}
}
export function radar(el,f,a,tracks){
  const c=el.getContext('2d')
  c.clearRect(0,0,200,200);c.save();c.translate(100,100)
  c.fillStyle='#133a50bb';c.strokeStyle='#fff9edc0';c.lineWidth=5
  c.beginPath();c.arc(0,0,95,0,2*Math.PI);c.fill();c.stroke();c.clip()
  c.rotate(f.yaw)
  const dot=(p,color,r,edge=false)=>{
    let x=(p.x-f.pos.x)*.44,y=(p.z-f.pos.z)*.44
    if(edge){const d=Math.max(1,Math.hypot(x,y)/83);x/=d;y/=d}
    c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fillStyle=color;c.fill()
  }
  for(const p of islands)dot(p,'#a4deac',12)
  for(const p of tracks)dot(p,'#67f3ff',3)
  if(a)dot(a,'#ffca58',9,true)
  c.rotate(-f.yaw)
  c.fillStyle='white';c.beginPath();c.moveTo(0,-17);c.lineTo(11,11);c.lineTo(0,7);c.lineTo(-11,11);c.fill();c.restore()
}

// Soft regional chimes over a wind bed. Audio starts only after a gesture.
export function ambience(ctx){
  const master=ctx.createGain()
  master.gain.value=0;master.connect(ctx.destination)
  const buf=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate)
  const d=buf.getChannelData(0)
  for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1
  const source=ctx.createBufferSource(),low=ctx.createBiquadFilter(),wind=ctx.createGain()
  source.buffer=buf;source.loop=true;source.connect(low).connect(wind).connect(master);source.start()
  const scales=[[0,4,7,11,12,7,4,2],[0,2,5,7,9,12,14,7],[0,3,7,10,14,12,10,7],[12,16,19,23,21,16,14,7],[0,7,3,10,12,7,2,3],[0,7,14,19,16,12,9,7]]
  let next=0,i=0
  return (active,region,speed,w)=>{
    const now=ctx.currentTime
    master.gain.setTargetAtTime(active?1:0,now,.15)
    if(!active)return
    low.frequency.value=260+speed*9+([2,6].includes(w)?2600:0)
    wind.gain.value=.012+speed*.002
    if(now<next)return
    next=now+[.65,.54,.39,.86,.45,.73][region]
    const tone=ctx.createOscillator(),gain=ctx.createGain()
    tone.frequency.value=261.63*2**(scales[region][i++%8]/12)
    gain.gain.value=0;gain.gain.linearRampToValueAtTime(.034,now+.06);gain.gain.exponentialRampToValueAtTime(.0001,now+2)
    tone.connect(gain).connect(master);tone.start();tone.stop(now+2)
  }
}
