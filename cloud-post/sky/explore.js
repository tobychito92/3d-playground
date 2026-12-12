import {events, makeEvent, hydrateEvent, eventPoint, tickEvent, useEvent, office} from './operations.js'
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {islands} from './career.js';

const categories = [
  ['stamps',60,'地區郵票','Stamps','✉','每枚都印有當地郵戳。','Each bears its island’s postmark.'],
  ['letters',30,'失落信件','Letters','✎','尋回舊郵路嘅故事。','Read fragments from the old mail routes.'],
  ['crystals',100,'天空水晶','Crystals','◆','集齊 10 粒可用稀有船漆。','Find 10 to unlock rare paints.'],
  ['secrets',24,'秘密地點','Secrets','⚑','留意島後嘅細小浮石。','Look for tiny floating outcrops.'],
  ['views',36,'觀景明信片','Postcards','▣','飛近觀景標誌，收集當地風景。','Fly through camera signs for island postcards.'],
  ['fauna',18,'天空生物','Wildlife','≈','飛近就會記錄生物。','Approach a creature to log it.'],
  ['parts',12,'傳說零件','Relics','⚙','集齊 12 件解鎖傳說飛艇。','Find all 12 for the legendary ship.'],
];
const fauna = [
  '蜜翅雀|芒果鯨|青瓷鯉|飛絮燕|花雨鯨|晚霞鯉|小燈鷗|霓虹鯨|星塵鯉|雪靴雀|冰川鯨|水晶鯉|雨燕|雷鳴鯨|閃電鯉|金羽鷹|月影鯨|透明鯉',
  'Honey finch|Mango whale|Jade carp|Silk swallow|Petal whale|Sunset carp|Lantern gull|Neon whale|Stardust carp|Snow finch|Glacier whale|Crystal carp|Storm swallow|Thunder whale|Spark carp|Golden hawk|Lunar whale|Glass carp',
].map(row=>row.split('|'));
const lore = [
  ['阿公話，第一班郵船靠風車投影校時間。','Grandpa timed his first mail run by the windmill’s shadow.'],
  ['天剛光，大家都等住聽郵船三響汽笛。','At dawn we listened for three whistles from the post boat.'],
  ['以前無郵票，鎮上用蘋果印認信。','Before stamps the town marked letters with apple prints.'],
  ['當年收件地址只寫雲頂第七棵樹。','Someone once wrote “seventh tree above the clouds” as an address.'],
  ['爺爺，個紅郵筒我哋補好咗啦。','Grandpa, we fixed the old red mailbox.'],
  ['花瓣一路向東飛，跟住佢就搵到村口。','Petals drift east. Follow them to find our village.'],
  ['吊橋修好以後，第一件送到嘅貨係婚紗。','The first parcel over the repaired bridge was a wedding dress.'],
  ['將封信掛喺樹梢，等燕子帶佢返鄉。','Hang this in the branches for the swallows to carry home.'],
  ['沿路放嘅風鈴可以提醒郵差幾時要轉彎。','Chimes tell pilots when to turn in the gorge.'],
  ['我哋約好，櫻花開嗰晚喺木橋見。','Meet me on the wooden bridge the night the blossoms open.'],
  ['第一盞街燈由壞咗嘅飛艇頭燈改裝。','Our first streetlight was an old airship lamp.'],
  ['夜市開檔前，記住留低一碗熱湯。','Save a bowl of hot soup before the market opens.'],
  ['尾班火車永遠等多一分鐘，畀趕路嘅郵差。','The last train waits one extra minute for couriers.'],
  ['樓頂嘅霓虹燈閃三下，代表平安到埗。','Three flashes from the rooftop mean a safe return.'],
  ['停電嗰晚，全城嘅人都拎燈籠引路。','During the blackout everyone came out with lanterns.'],
  ['雪地上嘅小腳印一路行到郵局門口。','Little footprints in the snow lead to the post office.'],
  ['上次結冰後，阿媽織咗件冷衫畀郵筒。','After the last freeze Mum knitted a cover for the mailbox.'],
  ['極光亮起嗰陣，雪山會變成淺綠色。','In the aurora the whole mountain turns jade green.'],
  ['冰層下面仲見到舊郵船個錨。','Under the ice you can still see the old ship’s anchor.'],
  ['再凍都好，你送到嘅茶總係暖嘅。','Even on the coldest days your tea arrives warm.'],
  ['記住先睇旗，再決定喺邊個港口落。','Read the flags before choosing your landing port.'],
  ['暴雨夜，燈塔熄咗，郵船就代佢守夜。','In the storm our boat stood watch for the dark lighthouse.'],
  ['雷聲隔咗好耐先到，可以起飛。','A long gap before the thunder. We can take off.'],
  ['風暴吹走晒路牌，得返張手繪航圖。','The gale took every sign. Only a hand-drawn chart remains.'],
  ['水晶收音機收到南面傳嚟嘅訊號。','A crystal radio caught a signal from the south.'],
  ['古塔上面刻住我哋郵局嘅標誌。','Our postal emblem is carved into the ancient tower.'],
  ['呢度嘅鐘慢咗好多年，仲係每日響。','The clock is years behind but still rings every day.'],
  ['有人一直喺等，連門口嘅燈都未熄。','Someone is still waiting. The porch lamp is lit.'],
  ['原來飛得再遠，都會有人記得你。','No matter how far you fly, someone remembers.'],
  ['最後一封信得兩個字，返嚟。','The last letter says just two words. Come home.'],
];
const brief = [
  ['靠近故障郵船，接通無線電。','Hail the stranded courier at close range.'],
  ['靠近商船，開啟限時交易。','Approach the trader to browse its stock.'],
  ['慢飛伴航 6 秒，唔好撞到佢。','Escort the whale slowly for six seconds.'],
  ['穿過三道彩虹門。','Fly through three rainbow gates.'],
  ['追蹤夜空三塊流星碎片。','Track three falling fragments.'],
  ['跟風撿回三袋郵件。','Recover three mailbags drifting on the wind.'],
  ['貼近而唔好撞。慢飛 2 秒，再打撈。','Match its drift for two seconds, then recover it.'],
  ['靠近石環，按次序喚醒三枚符印。','Approach the ruin and awaken three runes in order.'],
]
const runes=[['雲','Cloud'],['星','Star'],['月','Moon']]
const tau=Math.PI*2;

// Build each silhouette once. Vertex colours keep each family to a single draw.
function model(kind,tint=0x34bbca){
  const bits=[];
  function add(g,color,x,y,z,w,h,d,tilt=0){
    g.scale(w,h,d); g.rotateZ(tilt); g.translate(x,y,z);
    const rgb=new T.Color(color);
    const buffer=new T.BufferAttribute(new Float32Array(g.attributes.position.count*3),3);
    for(let i=0;i<buffer.count;++i) buffer.setXYZ(i,rgb.r,rgb.g,rgb.b);
    g.setAttribute('color',buffer);
    bits.push(g.index?g.toNonIndexed():g);
  }
  const box=(...a)=>add(new T.BoxGeometry(),...a);
  const ball=(...a)=>add(new T.SphereGeometry(1,12,7),...a);
  const gem=(...a)=>add(new T.OctahedronGeometry(),...a);
  const hoop=(c,r,t,y=0)=>add(new T.TorusGeometry(r,t,5,24),c,0,y,0,1,1,1);
  const gold=0xffc33a,cream=0xfff6d6,red=0xef5542,ink=0x174960;
  if(kind===0){
    box(cream,0,0,0,3,3.6,.5);
    box(0x52ccc4,0,0,0,2.5,3,.58);
    for(let i=-1.2;i<1.4;i+=.6) for(let sign of [-1,1]) box(cream,i,1.86*sign,0,.38,.3,.38);
    ball(gold,0,.25,0,.9,.9,.46); box(red,0,-.8,0,2,.34,.7);
  } else if(kind===1||kind===12){
    box(cream,0,0,0,4,2.7,.55);
    for(let sign of [-1,1]){
      box(ink,sign*.9,.7,0,2.3,.15,.64,sign*.56);
      box(red,sign*1.8,-1,0,.24,.45,.6,sign*.56);
    }
    ball(red,0,0,0,.54,.54,.53);
    if(kind===12)for(let i=-2;i<=2;i++)box(cream,i*1.7,i%2+2.6,-1,1.5,1,.2,i);
  } else if(kind===2||kind===11){
    gem(tint,0,0,0,1.4,2.5,1.4);
    gem(cream,1.55,1.6,0,.35,.82,.35);
    gem(gold,-1.6,-1,0,.4,.65,.4);
    if(kind===11)for(let i=-2;i<=2;i++)gem(i%2?gold:cream,i*2,4+i%3,-1,.35,2.8,.35,.55);
  } else if(kind===3||kind===14){
    gem(0xb77855,0,-1.4,0,3.7,2.5,3.5);
    ball(0x83d468,0,-.48,0,3.3,.7,3.4);
    if(kind===3){
      box(ink,0,1.65,0,.2,4,.2); box(red,1.1,3,0,2.2,1.25,.2);
    } else {
      hoop(gold,2.6,.45,2);gem(0x23f7ff,0,2,0,1,1.8,1);
      for(const sign of [-1,1]) box(ink,3*sign,1,0,.9,4,.9);
    }
  } else if(kind===4){
    box(ink,0,0,0,4,2.4,1);box(cream,0,.2,0,4.2,1.1,1.1);box(red,1,1.35,0,.8,.4,.6);
    ball(gold,0,0,0,1.2,1.2,.9);ball(ink,0,0,0,.87,.87,1.1);
  } else if(kind===5||kind===9||kind===15||kind===16){
    ball(tint,0,0,0,2.8,1.53,1.38);ball(cream,0,-.62,0,2.4,1,1.27);
    for(const sign of [-1,1]){
      ball(ink,1.48,.28,sign*1.16,.23,.24,.17);
      if(kind===15)ball(cream,0,.3,sign*2.3,1,.34,2.3);
      else ball(tint,-.6,-.6,sign*1.44,.88,.42,.76,.3);
      ball(tint,-3.3,sign*.57,0,1.22,.44,.42,-sign*.54);
    }
    if(kind===15)gem(gold,2.69,0,0,.94,.45,.46);
    if(kind===16)gem(red,0,1.4,0,1,.77,.2);
    if(kind===9)for(let i=-2;i<=2;i++)ball(cream,i,3-i*i*.21,0,.29,.37,.3);
  } else if(kind===6){
    hoop(gold,1.46,.56);
    for(let i=0;i<8;i++)box(0xea893c,Math.sin(i*.785)*2,Math.cos(i*.785)*2,0,.68,.79,.73,-i*.785);
    gem(0x4ff1cd,0,0,0,.6,.9,.55);
  } else if(kind===7||kind===8){
    ball(kind===7?red:0x2ab3aa,0,2.9,0,4.2,2,2.2);
    for(const sign of [-1,1]){
      box(ink,sign*1.65,.6,0,.15,2.8,.2);ball(cream,sign*1.5,2.9,0,.55,2,2.14);
    }
    box(0xa95530,0,-.7,0,5.45,1.65,2.6);
    if(kind===7){
      box(cream,0,-.6,0,.38,1.32,2.7);box(cream,0,-.6,0,1.32,.38,2.7);
    }else for(let i=-2;i<=2;i++)box(i%2?red:gold,i,0,0,1,.34,3.5);
  } else if(kind===10){
    [red,gold,0x61e478,0x2acff7,0xac73ef].forEach((c,i)=>hoop(c,7-i*.55,.32));
  } else if(kind===13){
    box(0x984d35,0,0,0,4,3,3);
    for(const sign of [-1,1])box(gold,sign*1.5,0,0,.45,3.2,3.2);
    box(gold,0,.1,0,4.2,.32,3.3);box(ink,0,0,0,.71,.87,3.48);
  }
  if(kind<7&&kind!==3)hoop(gold,3,.103);
  const result=mergeGeometries(bits);
  bits.forEach(g=>g.dispose());
  return result;
}

function populate(){
  const points=[];
  for(const [cat,[,n]] of categories.entries()){
    for(let i=0;i<n;i++){
      const island=islands[Math.floor(i*islands.length/n)];
      const a=(cat*2.4+i*.58+island.id*1.71)%tau;
      const d=island.r+15+(cat*11+i*13)%29;
      const variant=cat===5?[15,5,16][i%3]:cat;
      points.push({cat,i,island,variant,
        x:island.x+d*Math.cos(a),z:island.z+d*Math.sin(a),y:island.y+10+(i*7+cat*3)%26});
    }
  }
  return points;
}

// Printed souvenirs share the island palette and a skyline unique to that stop.
function souvenir({island,i,cat}) {
  const [sky,far,near,light]=[
    ['99dff6','72b9cb','469783','fff3bd'],['ffe3da','edb1c1','c67282','fffdcf'],
    ['5255a3','43407d','24365c','ffd272'],['92d4e9','77a2cc','396793','ecffff'],
    ['846fc0','5c5f9f','303a66','ffe5a2'],['405592','2b4872','182954','fce098'],
  ][island.region];
  const ix=island.id*37+i;
  const x=25+ix%72, y=18+ix%15;
  let silhouette='';
  for(let j=0;j<7;j++){
    const u=8+18*j,v=28+((j+3)*(ix+33)*17)%28;
    silhouette+=island.region===2 ?
      `<rect x="${u-8}" y="${v}" width="16" height="45" fill="#${near}"/><rect x="${u-4}" y="${v+3}" width="4" height="6" fill="#${light}"/>`:
      `<path d="M${u-20} 68 L${u} ${v} L${u+22} 68Z" fill="#${near}"/>`;
  }
  return `<svg class="j-print ${cat?'':'j-stamp'}" viewBox="0 0 124 68" aria-hidden="true">
    <rect width="124" height="68" fill="#${sky}"/><circle cx="${x}" cy="${y}" r="11" fill="#${light}"/>
    <path d="M0 49 L34 23 L60 42 L100 18 L124 40 V68 H0Z" fill="#${far}"/>
    ${silhouette}
    <path d="M0 59 Q30 52 64 58 T124 53 V68 H0Z" fill="#${near}"/>
    <g transform="translate(${124-x},${36-y/2})">
      <ellipse rx="11" ry="6" fill="#ffca58"/><path d="M-8 6H8L5 10H-4Z" fill="#673f49"/>
      <path d="M-7 -3 Q-12 2 -5 4 M7 -3 Q12 2 5 4" stroke="#fff9ed" fill="none" stroke-width="2"/>
    </g></svg>`;
}

export function explore(ctx,scene){
  const {s,t,save,toast}=ctx;
  let c,pending;
  const all=populate();
  const record=p=>c[categories[p.cat][0]];
  const found=p=>record(p).includes(p.i);
  function sync(){
    if(c && c===s.collection)return;
    if(!s.collection||typeof s.collection!=='object'||Array.isArray(s.collection))s.collection={};
    c=s.collection;
    for(const [key,n] of categories){
      c[key]=Array.isArray(c[key])?[...new Set(c[key].filter(i=>Number.isInteger(i)&&i>=0&&i<n))]:[];
    }
    for(const k of ['clock','next','turn','claims','cleared'])if(!Number.isFinite(c[k])||c[k]<0)delete c[k];
    for(const k of ['turn','claims','cleared'])if(!Number.isSafeInteger(c[k]))delete c[k];
    if(c.event)c.event=hydrateEvent(c.event);
    pending=all.filter(p=>!found(p));
  }
  sync();
  const label=p=>{
    if(p.event)return t(...events[p.i].name);
    if(p.cat===5)return t(fauna[0][p.i],fauna[1][p.i]);
    return t(...categories[p.cat].slice(2,4))+' '+String(p.i+1).padStart(2,'0');
  };
  const marker=p=>({x:p.x,y:p.y,z:p.z,label:label(p)});
  const start=islands[s.port]||islands[0];
  const current=new T.Vector3(start.x,start.y+3,start.z+start.r*.56);
  const shape=new T.Object3D();
  const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.7,flatShading:true,emissive:0x231708});
  const batches=new Map();
  function batch(id){
    if(!batches.has(id)){
      const mesh=new T.InstancedMesh(model(id),material,categories[id]?.[1]??18);
      mesh.count=0;mesh.frustumCulled=false;
      scene.add(mesh);batches.set(id,mesh);
    }
    return batches.get(id);
  }
  function place(p,time){
    const m=batch(p.variant), k=m.count++,phase=p.i+time;
    const swim=p.variant===9||p.cat===5;
    shape.position.set(p.x+(swim?Math.cos(phase)*2:0),p.y+Math.sin(phase*1.4)*.75,p.z);
    shape.rotation.set(0,swim?phase*.4:Math.atan2(current.x-p.x,current.z-p.z)+.27*Math.sin(phase),.095*Math.sin(phase));
    shape.scale.setScalar(p.variant===9?4.5:p.event?1.4:.84);
    shape.updateMatrix();
    m.setMatrixAt(k,shape.matrix);
    if(swim||p.variant===2)m.setColorAt(k,new T.Color().setHSL((p.i*.14+.41)%1,.73,.8));
  }
  const radar=()=>s.gear.includes(3)||s.staff.includes(5);
  const reach=()=>s.staff.includes(5)?Math.min(4,Math.floor((s.crew?.[5]??0)/5))*14:0;
  const count=()=>{sync();return all.length-pending.length;};
  function points(){
    sync();
    const list=pending.filter(p=>current.distanceToSquared(p)<(radar()?310+reach():105)**2);
    const p=activePoint()
    return [...(p?[p]:[]),...list.map(marker)]
  }
  function activePoint(){
    sync()
    return c.event?{...eventPoint(c.event,c.clock||0),label:label(c.event),encounter:true}:null
  }
  function objective(e){
    const meter=(n,max)=>' · '+n+'/'+max
    if(e.i===0&&e.step===1)return t('去光標撿後備件','Recover a spare kit at the beacon')
    if(e.i===0&&e.step===2)return t('返回郵船維修','Return to repair the courier')
    if(e.i===2)return t(...brief[e.i])+meter(Math.floor(e.hold),6)
    if(e.i>=3&&e.i<=5)return t(...brief[e.i])+meter(e.step,3)
    if(e.i===6)return t(...brief[e.i])+meter(Math.floor(e.hold),2)
    if(e.i===7)return t('符印 ','Runes ')+e.sequence.map(i=>t(...runes[i])).join(' → ')+meter(e.step,3)
    return t(...brief[e.i])
  }
  function reward(p){
    const amount=Math.round(([90,120,55,270,90,150,350][p.cat])*(s.facilities.includes(7)?1.25:1));
    s.cash+=amount;s.xp+=10;
    if(s.staff.includes(5))s.crew[5]++;
    record(p).push(p.i);pending=pending.filter(item=>item!==p);
    toast('✓ '+label(p)+'  +$'+amount);save();
  }
  function finish(e,details={}){
    const amount=Math.round(events[e.i].pay*(s.facilities.includes(7)?1.25:1));
    s.cash+=amount;s.xp+=40;
    if(details.item==='kit'&&e.i!==1){const d=office(s);d.kits=Math.min(20,d.kits+1)}
    c.event=null;c.cleared=(c.cleared||0)+1;
    toast('✓ '+label(e)+(amount?'  +$'+amount:''));save();
  }
  const flightPos=new T.Vector3()
  let velocity=0
  function interactionChoices(e){
    if(e.i===1){
      const id=[3,4,5,8,9].find(id=>!s.equipment.includes(id))
      const gear=[['寶藏雷達','Treasure radar'],['抗風陀螺儀','Gust gyro'],['後備電池','Boost battery'],['恆溫艙','Insulated bay'],['天氣雷達','Weather radar']]
      return [['trade-kit',t('後備件 $145','Spare kit $145')],
        ...(id==null?[]:[['trade-gear',t(...gear[[3,4,5,8,9].indexOf(id)])+' $'+(480+id*35)]])]
    }
    return e.i===7?runes.map((r,i)=>['rune-'+i,t(...r)]):[]
  }
  function nearby(pos){
    sync()
    const e=c.event,p=activePoint()
    if(!e||!p||pos.distanceTo(p)>22)return null
    const interactRange=pos.distanceTo(p)<=19
    const action=!interactRange?null:e.i===0?(e.step===0?'hail':e.step===2?'repair':null):[1,7].includes(e.i)?'open':e.i===6&&e.hold>=2?'recover':null
    const names={hail:t('接通郵船','Hail courier'),repair:t('修理郵船','Repair courier'),recover:t('打撈寶箱','Recover chest'),open:e.i===1?t('交易','Trade'):t('啟動符印','Align runes')}
    return {action,label:action?names[action]:objective(e)}
  }
  function interact(which){
    sync()
    const e=c.event
    if(!e||!nearby(flightPos))return
    if(which==='open'){
      if(![1,7].includes(e.i)||flightPos.distanceTo(activePoint())>19)return
      ctx.encounter(label(e),objective(e),interactionChoices(e));return
    }
    const result=useEvent(e,which,{position:flightPos,clock:c.clock,speed:velocity},s)
    if(result.status==='complete'){
      finish(e,result)
      if(e.i===1||e.i===7)ctx.close()
    } else if(result.status==='advance'||result.status==='wrong'){
      if(e.i===7)ctx.encounter(label(e),objective(e),interactionChoices(e))
      toast(result.status==='wrong'?t('次序錯誤，再睇一次提示','Wrong order; read the clue again'):objective(e))
      save()
    } else if(result.status==='funds')toast(t('郵費不足或後備件已滿','Not enough funds or kit bay full'))
  }
  let displayTime=1;
  function update(dt,pos,hour,time,weather,speed=0){
    sync();flightPos.copy(pos);velocity=speed;
    current.copy(pos);current.y+=3;
    c.clock=(c.clock||0)+dt;
    if(c.event){
      const next=tickEvent(c.event,{position:pos,clock:c.clock,dt,speed,weather})
      if(next==='complete')finish(c.event)
      else if(next==='expired'){c.event=null;toast(t('世界事件已結束','The encounter has ended'));save()}
      else if(next==='advance'){toast(objective(c.event));save()}
    }
    if(!c.event&&c.clock>=(c.next??42)){
      let turn=c.turn||0, i=(turn*5)%events.length
      if(i===4&&hour>=5&&hour<20)i=5
      const a=turn*2.4+hour*.7+weather*.3
      const x=T.MathUtils.clamp(pos.x+Math.cos(a)*82,-705,705);
      const z=T.MathUtils.clamp(pos.z+Math.sin(a)*82,-650,1040);
      const y=Math.max(29,...islands.filter(b=>Math.hypot(x-b.x,z-b.z)<b.r+18).map(b=>b.y+41),Math.min(91,pos.y+8));
      c.event=makeEvent(i,{x,y,z},c.clock,turn)
      c.next=c.event.until+21;c.turn=turn+1;
      toast('✦ '+label(c.event)+' · '+t('圖鑑可追蹤','Track in journal'));
      save();
    }
    displayTime+=dt;
    if(displayTime<.045)return;
    displayTime=0;
    for(const b of batches.values()) b.count=0;
    if(c.event)place({...c.event,...eventPoint(c.event,c.clock)},time);
    for(const p of pending){
      const d=current.distanceToSquared(p);
      if(d<(s.gear.includes(6)?15:9)**2)reward(p);
      else if(d<(radar()?155:92)**2)place(p,time);
    }
    for(const b of batches.values()){
      b.instanceMatrix.needsUpdate=true;
      if(b.instanceColor)b.instanceColor.needsUpdate=true;
      b.visible=!!b.count;
    }
  }

  let cat=0;
  function journal(el){
    sync();
    const root=document.createElement('div');
    root.className='journal';el.replaceChildren(root);
    const [key,total,zh,en,icon,hint,hintEN]=categories[cat];
    const unclaimed=Math.max(0,Math.floor(count()/10)-(c.claims||0));
    const e=c.event;
    const list=all.filter(p=>p.cat===cat).sort((a,b)=>
      found(a)-found(b)||current.distanceToSquared(a)-current.distanceToSquared(b));
    root.innerHTML=`
      <div class="j-head">
        <span><b>${count()} / ${all.length}</b> · ${t('已收集','collected')}　
          ✦ ${t('事件','Events')} ${c.cleared||0}</span>
        <button class="j-redeem" ${unclaimed?'':'disabled'}>${unclaimed?t('領取','Claim')+' $'+unclaimed*500:t('每 10 件 +$500','Every 10 earns $500')}</button>
      </div>
      ${e?`<button class="j-event">✦ ${label(e)} · ${objective(e)} · ${Math.ceil(e.until-c.clock)}s　${t('追蹤','Track')} ↗</button>`:''}
      <div class="j-tabs">${categories.map(([k,n,z,h,sym],id)=>`<button data-tab="${id}" aria-pressed="${id===cat}">${sym} ${t(z,h)}<small>${c[k].length} / ${n}</small></button>`).join('')}</div>
      <p><b>${t(zh,en)} · ${c[key].length}/${total}</b>　${t(hint,hintEN)}</p>
      <p>${t('距離由近至遠。飛至標記 9 米內自動收集。','Nearest first. Fly within 9 m to collect.')}</p>
      <div class="j-items">${list.map((p,index)=>`
        <div class="j-card ${found(p)?'j-done':''}">
          ${found(p)&&(cat===0||cat===4)?souvenir(p):`<span class="j-symbol">${icon}</span>`}
          <div><strong>${label(p)}</strong><small>${t(...p.island.name)}</small>
          ${found(p)?(cat===1?`<small>「${t(...lore[p.i])}」</small>`:''):`<small>${Math.round(current.distanceTo(p))} m · ↑ ${Math.round(p.y)} m</small>`}</div>
          ${found(p)?'<b>✓</b>':`<button data-point="${index}">${t('追蹤','Track')} ↗</button>`}
        </div>`).join('')}
      </div>`;
    root.querySelector('.j-redeem').onclick=()=>{
      if(!unclaimed)return;
      s.cash+=unclaimed*500;c.claims=(c.claims||0)+unclaimed;
      save();toast('+$'+unclaimed*500);journal(el);
    };
    const track=p=>{ctx.close();ctx.track(marker(p));};
    if(e)root.querySelector('.j-event').onclick=()=>{ctx.close();ctx.track(activePoint())};
    root.querySelectorAll('[data-tab]').forEach(button=>button.onclick=()=>{cat=Number(button.dataset.tab);journal(el);});
    root.querySelectorAll('[data-point]').forEach(button=>button.onclick=()=>track(list[Number(button.dataset.point)]));
  }
  function visible(enabled){
    for(const b of batches.values())b.visible=!!enabled && b.count>0;
  }
  function dispose(){
    for(const b of batches.values()){scene.remove(b);b.geometry.dispose();b.dispose();}
    material.dispose();batches.clear();
  }
  return {update,journal,points,count,dispose,visible,activePoint,nearby,interact};
}
