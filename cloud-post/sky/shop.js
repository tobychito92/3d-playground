import {office, routeDestinations, sendWorker, claimRoute, recallRoute} from './operations.js'
import * as T from 'three'
import { makeShip } from './fleet.js'
import { ships, islands } from './career.js'

export const gearNames = [
  ['冷藏貨櫃','Cold storage'],['防水罩','Rain canopy'],['緩衝氣墊','Air cushions'],
  ['寶藏雷達','Treasure radar'],['抗風陀螺儀','Gyroscope'],['加速電池','Boost battery'],
  ['道具吸引器','Pickup magnet'],['緊急降落裝置','Smart descent'],['恆溫貨艙','Insulated hold'],['氣象雷達','Weather radar']
]
const money = n => '$' + Math.round(n).toLocaleString('en-US')
const defaults = () => ({color:'',pattern:0,flag:0,trail:0,charm:0,name:''})
const starts = () => [1,1,1,1,1,1]
const tag = (txt,cl='') => {
  const node=document.createElement('span')
  node.className=cl
  node.textContent=txt
  return node.outerHTML
}

// Render independently of the flight camera. Dispose when the modal closes.
function hangar(canvas) {
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true})
  renderer.setPixelRatio(Math.min(1.6,devicePixelRatio))
  const scene=new T.Scene(), camera=new T.PerspectiveCamera(34,1,.1,100)
  const sun=new T.DirectionalLight(0xffecd6,2.1)
  sun.position.set(-5,7,6)
  const rim=new T.DirectionalLight(0xaccfff,2)
  rim.position.set(4,4,-7)
  scene.add(sun,rim,new T.HemisphereLight(0xffffff,0xffd6b3,1.7))
  let model, width, height, angle=2.31, zoom=1, elevation=.2, drag=null
  const clear=()=>{
    if (!model) return
    scene.remove(model)
    model.traverse(m=>{
      m.geometry?.dispose()
      for(const mat of [m.material].flat()) {
        mat?.map?.dispose()
        mat?.dispose()
      }
    })
  }
  canvas.onpointerdown=e=>{
    canvas.setPointerCapture(e.pointerId)
    drag=e
  }
  canvas.onpointermove=e=>{
    if (e.pointerId!==drag?.pointerId) return
    angle+=(e.clientX-drag.clientX)*.015
    elevation=T.MathUtils.clamp(elevation+(e.clientY-drag.clientY)*.008,-.65,1.3)
    drag=e
  }
  canvas.onlostpointercapture=()=>drag=null
  let last=0
  renderer.setAnimationLoop(now=>{
    if (!model || now-last<32 || !canvas.isConnected) return
    const dt=Math.min(.05,(now-last)/1000)
    last=now
    if(width!==canvas.clientWidth || height!==canvas.clientHeight){
      width=canvas.clientWidth
      height=canvas.clientHeight
      if(!width||!height)return
      renderer.setSize(width,height,false)
      camera.aspect=width/height
      camera.updateProjectionMatrix()
    }
    const r=zoom*Math.max(15,20/camera.aspect)
    camera.position.set(0,3+r*Math.sin(elevation),r*Math.cos(elevation))
    camera.lookAt(0,3,0)
    model.rotation.y=angle
    model.userData.update?.({time:now/1000,dt,speed:10,boost:false,load:0,sling:false,swingX:0,swingZ:0})
    renderer.render(scene,camera)
  })
  return {
    show(...args){ clear(); model=makeShip(...args); scene.add(model) },
    zoom(delta){zoom=T.MathUtils.clamp(zoom+delta,.51,1.4)},
    dispose(){renderer.setAnimationLoop(null);clear();renderer.dispose();renderer.forceContextLoss()}
  }
}

export function shop({s,t,save,toast,el},tab) {
  const garage=tab==='garage'
  const tr=pair=>t(...pair)
  const labels=garage?[t('飛艇','Fleet'),t('改裝','Parts'),t('設備','Gear'),t('外觀','Style')]:
    [t('郵局','HQ'),t('設施','Build'),t('員工','Staff'),t('分店','Branches'),t('派班','Dispatch')]
  let page=0, id=s.ship, editName='', depot=[0,...s.branches].includes(s.port)?s.port:0
  const box=document.createElement('div')
  box.className=garage?'shop':'shop shop-office'
  box.innerHTML=`
    <div class="sh-wallet"></div>
    <div class="sh-layout">
      <div class="sh-poster">
        ${garage?`<div class="sh-sky"><canvas aria-label="${t('拖曳旋轉飛艇','Drag to rotate ship')}"></canvas>
          <small>${t('拖曳旋轉','Drag to rotate')}</small>
          <div><button data-zoom="-0.18" aria-label="${t('放大','Zoom in')}">＋</button><button data-zoom="0.18" aria-label="${t('縮小','Zoom out')}">−</button></div>
        </div>`:''}
        <div class="sh-info"></div>
      </div>
      <div class="sh-panel">
        <nav>${labels.map((l,i)=>`<button data-page="${i}">${l}</button>`).join('')}</nav>
        <div class="sh-list"></div>
      </div>
    </div>`
  el.replaceChildren(box)
  const q=sel=>box.querySelector(sel)
  const viewer=garage?hangar(q('canvas')):null
  const hints=[
    t('減慢冷鏈升溫','Slower thawing'),t('保護怕水貨物','Protects against rain'),t('碰撞損傷減半','Half collision damage'),
    t('追蹤附近寶物','Find nearby treasure'),t('側風及搖擺減半','Half wind and sway'),t('加速消耗減少 40%','40% lower boost drain'),
    t('擴大拾取範圍','Larger pickup radius'),t('急降時減速','Slows a steep descent'),t('熱食保溫','Keep food warm'),t('預報天氣','Weather forecast')
  ]
  const parts=[
    [t('氣囊','Balloon'),t('升力 +10%','Lift +10%')],
    [t('引擎','Engine'),t('極速 +6%','Top speed +6%')],
    [t('螺旋槳','Propeller'),t('轉向及制動 +9%','Turn & brake +9%')],
    [t('貨艙','Cargo hold'),t('載重 +1','Capacity +1')],
    [t('穩定器','Stabiliser'),t('風力及搖擺 −12%','Wind & sway −12%')],
    [t('特殊設備','Instruments'),t('收入 +4%','Payout +4%')]
  ]
  const offices=[t('木製小郵局','Old post hut'),t('鄉村郵站','Village post'),t('地區郵局','District office'),t('城市物流中心','City depot'),t('天空物流總部','Skyway HQ')]
  const buildings=[
    [t('飛艇停泊坪','Landing pad'),t('設備槽 +1','Gear slot +1'),1800],
    [t('維修工場','Workshop'),t('改裝費 −20%','20% off upgrades'),2300],
    [t('大型倉庫','Warehouse'),t('載重 +1','Capacity +1'),1900],
    [t('冷藏倉庫','Cold store'),t('減慢冷藏貨物升溫','Slower thawing'),1700],
    [t('氣象觀測站','Observatory'),t('預報天氣','Weather forecast'),1800],
    [t('員工休息室','Staff lounge'),t('員工收入 +20%','Staff income +20%'),2800],
    [t('郵件分類中心','Sorting centre'),t('非主線報酬 +10%','Side jobs +10%'),3600],
    [t('觀景台','Lookout'),t('探索獎勵 +25%','Discovery pay +25%'),2600],
    [t('紀念品商店','Souvenir shop'),t('小費 +5%','Tips +5%'),2300]
  ]
  const people=[
    [t('小樂 · 見習郵差','Lok · Courier'),t('負責自動短途郵線','Runs local mail routes'),2200],
    [t('飛仔 · 速遞員','Fei · Sprinter'),t('巡航快，縮短自動航程','Faster dispatch routes'),1800],
    [t('阿鐵 · 機械師','Tin · Mechanic'),t('改裝折扣隨等級增加','Upgrade discount improves with rank'),2500],
    [t('阿雪 · 氣象員','Suet · Forecaster'),t('預報天氣','Weather forecast'),1200],
    [t('浩哥 · 倉務員','Ho · Loader'),t('載重 +1','Capacity +1'),1900],
    [t('阿嵐 · 探險家','Lan · Explorer'),t('追蹤附近寶物','Find nearby treasure'),2400]
  ]
  const actions=[]
  function button(label,fn,cl='',lock=false,extra=''){
    const i=actions.push(fn)-1
    return `<button data-do="${i}" class="${cl}" ${lock?'disabled':''} ${extra}>${label}</button>`
  }
  function buy(price,fn,label=''){
    return button((label?label+' ':'')+money(price),()=>{
      if(s.cash<price) return toast(t('郵費不足','Insufficient funds'))
      s.cash-=price
      fn()
      save()
      draw()
      toast(t('完成！','Done!'))
    },s.cash<price?'sh-poor':'sh-pay')
  }
  const row=(name,hint,action)=>`<div class="sh-row"><div><b>${name}</b><small>${hint}</small></div>${action}</div>`
  const note=text=>`<div class="sh-note">${text}</div>`
  const check=title=>tag('✓ '+title,'sh-check')
  const setShip=()=>{s.ship=id;save();draw()}
  const owned=()=>s.owned.includes(id)
  const count=()=>2+Number(s.level>=4)+Number(s.facilities.includes(0))
  function garageInfo(){
    const ship=ships[id], looks=s.looks[id]||defaults()
    const stats=[ship.speed,ship.load,ship.handling]
    const names=[t('速度','Speed'),t('載重','Load'),t('操控','Handling')]
    const unlock=id!==11 || s.mission>=60 || s.collection?.parts?.length>=12
    const control=s.ship===id?check(t('使用中','In service')):
      owned()?button(t('換艇','Select'),setShip,'sh-pay'):
      !unlock?note(t('完成主線或收集 12 件傳說零件','Finish the story or collect 12 rare parts')):
      buy(ship.price,()=>{s.owned.push(id);s.mods[id]=starts();s.looks[id]=defaults();s.ship=id},t('購買並換艇','Buy & use'))
    viewer.show(id,s.mods[id]||starts(),looks,s.gear)
    return `<div class="sh-title">${tag(looks.name||tr(ship.name))}${control}</div>
      <div class="sh-stats">${stats.map((n,i)=>`<div>${names[i]} <b>${n}</b><i style="--score:${n*10}%"></i></div>`).join('')}</div>`
  }
  function garageList(){
    if(!page) return '<div class="sh-fleet">'+ships.map((ship,k)=>button(
      `<small>${String(k+1).padStart(2,'0')}</small>${tag(tr(ship.name))}<small>${s.ship===k?'✓ '+t('使用中','Active'):s.owned.includes(k)?t('已擁有','Owned'):k===11?t('傳說','Legend'):money(ship.price)}</small>`,
      ()=>{id=k;draw()},id===k?'sh-sel':'' )).join('')+'</div>'
    if(!owned())return note(t('先購買飛艇，或返回飛艇頁選擇已擁有嘅型號。','Purchase this model or choose one you own.'))
    if(page===1){
      const factor=1-(s.facilities.includes(1)?.2:0)-(s.staff.includes(2)?.15+Math.min(4,Math.floor(s.crew[2]/5))*.02:0)
      return note(t('每級提升 · 改裝只套用到目前預覽嘅飛艇','Per-level gains for this model only'))+parts.map(([name,hint],i)=>{
        const lev=s.mods[id][i]
        return row(name+' · Lv.'+lev,hint,lev>=5?check('MAX'):buy(Math.round([0,330,700,1300,2200][lev]*factor),()=>s.mods[id][i]++))
      }).join('')
    }
    if(page===2){
      const full=s.gear.length>=count()
      return note(t('共用設備槽','Shared slots')+' '+s.gear.length+' / '+count()+(full?' · '+t('先卸除一件再換裝','Unequip one to swap'):''))+gearNames.map((name,i)=>{
        const on=s.gear.includes(i)
        return row(tr(name),hints[i],s.equipment.includes(i)?
          button(on?t('卸除','Remove'):t('裝備','Equip'),()=>{
            if(on) s.gear.splice(s.gear.indexOf(i),1)
            else s.gear.push(i)
            save();draw()
          },on?'sh-sel':'',!on&&full):buy([900,750,1100,1400,1400,1800,1300,1200,900,1000][i],()=>{s.equipment.push(i);if(!full)s.gear.push(i)}))
      }).join('')
    }
    const looks=s.looks[id], rare=(s.collection?.crystals?.length||0)>=10
    function update(key,val){ looks[key]=val;save();draw() }
    const colors=['','#ed6450','#ffba45','#52bca2','#77aad9','#75628e','#e887af','#393c5b','#cefcff','#feeb88']
    return row(t('艇名','Name'),'<input maxlength="16" aria-label="'+t('艇名','Ship name')+'">',button(t('保存','Save'),()=>{editName=q('input').value.trim();update('name',editName)}))+
      note(t('氣囊顏色','Balloon paint')+(rare?'':' · '+t('收集 10 顆水晶解鎖最後兩色','Collect 10 crystals to unlock the last two')))+
      '<div class="sh-colors">'+colors.map((c,k)=>button(`<i style="background:${c||'#fff9ed'}">${k>=8&&!rare?'🔒':looks.color===c?'✓':k===0?'↺':''}</i>`,()=>update('color',c),'',k>=8&&!rare,'aria-label="'+(c||t('原色','Original'))+'"')).join('')+'</div>'+
      ['pattern','flag','trail','charm'].map((key,i)=>row([t('塗裝','Livery'),t('旗幟','Pennant'),t('尾流','Trail'),t('掛飾','Charm')][i],'',
      '<div class="sh-swatch">'+[0,1,2,3].map(k=>button(k||'–',()=>update(key,k),looks[key]===k?'sh-sel':'')).join('')+'</div>')).join('')
  }
  function officeInfo(){
    const ownership=[[s.facilities.length,t('已建設施','Facilities')],[s.staff.length,t('員工','Team')],[s.branches.length,t('分店','Branches'),t('派班','Dispatch')]]
    return `<div class="sh-hq"><strong>✉</strong><small>Lv. ${s.level}</small><b>${offices[s.level-1]}</b></div>
      <div class="sh-totals">${ownership.map(([n,title])=>`<div><b>${n}</b><small>${title}</small></div>`).join('')}</div>`
  }
  function officeList(){
    if(!page) {
      const benefits=[t('一般委託','Standard orders'),t('興建設施','Construction'),t('招聘員工','Recruitment'),t('自動郵線及額外設備槽','Postal dispatch and extra gear slot'),t('開設分店','Branches')]
      return offices.map((name,i)=>row('Lv.'+(i+1)+' · '+name,benefits[i],s.level>i?check(t('已開放','Open')):s.level===i?buy([0,1200,2900,5800,9600][i],()=>s.level++,t('升級','Upgrade')):'—')).join('')
    }
    if(page===4){
      const d=office(s)
      if(s.level<4)return note(t('郵局達 Lv.4 解鎖派班。','Upgrade to HQ Lv.4 to dispatch staff.'))
      const posts=[0,...s.branches]
      const chooser=posts.length>1?'<div class="row">'+posts.map(i=>button(tr(islands[i].name),()=>{depot=i;draw()},i===depot?'sh-pay':'')).join('')+'</div>':''
      const summary=note(t('已完成 ','Completed ')+d.done+' · '+t('淨郵費 ','Net revenue ')+money(d.earned)+' · '+t('後備件 ','Spare kits ')+d.kits)
      return summary+chooser+[0,1].map(worker=>{
        const r=d.routes.find(v=>v.worker===worker)
        if(!s.staff.includes(worker)&&!r)return row(people[worker][0],t('先聘請員工','Hire this worker first'),'—')
        if(r){
          const ready=r.progress>=r.eta,net=r.pay-r.wage
          return row(people[worker][0],
            tr(islands[r.from].name)+' → '+tr(islands[r.to].name)+' · '+(ready?t('結算 ','Ready ')+money(net):Math.ceil(r.eta-r.progress)+'s · '+t('人工 ','Wage ')+money(r.wage)),
            ready?button(t('收取 ','Claim ')+money(net),()=>{claimRoute(s,worker);save();draw()},'sh-pay'):
                  button(t('召回','Recall'),()=>{recallRoute(s,worker);save();draw()}))
        }
        return '<div class="sh-dispatch"><b>'+people[worker][0]+'</b><small>'+t('由 ','From ')+tr(islands[depot].name)+'</small><div class="sh-destinations">'+routeDestinations(s,depot).map(to=>
          button(tr(islands[to].name),()=>{if(sendWorker(s,worker,depot,to)){save();draw();toast(t('已派班','Dispatched'))}})).join('')+'</div></div>'
      }).join('')+note(t('飛行期間推進員工航程。只代送普通郵件，完成後扣除人工再領取。','Staff progress while you fly. They carry ordinary mail only. Claim the net fare after completion.'))
    }
    if(page===3) {
      const headsUp=note(t('分店可以做派班起點，並接通附近其他分店。到訪其他島嶼可喺當地開設。','Branches serve as dispatch hubs and link nearby branches. Build one at the island you are visiting.'))
      const build=s.level<5?note(t('郵局達 Lv.5 解鎖','Requires HQ Lv.5')):
        s.port===0?note(t('此處為總部','This is your headquarters')):
        s.branches.includes(s.port)?'':row(tr(islands[s.port].name),t('目前停泊地','Current port'),buy(3100,()=>s.branches.push(s.port),t('開設','Build')))
      return headsUp+build+s.branches.map(i=>row(tr(islands[i].name),'',check(t('營業中','Open')))).join('')
    }
    const isStaff=page===2, collection=isStaff?s.staff:s.facilities, locked=s.level<page+1
    return (isStaff?note(t('每累積 5 次本職工作升一級，最高 Lv.5。郵差升級後出貨更快。','Level up every five role-specific jobs, up to Lv.5. Experienced couriers fly faster.')):'')+(locked?note(t('需要郵局','Requires HQ')+' Lv.'+(page+1)):'')+(isStaff?people:buildings).map(([name,desc,price],i)=>
      row(name+(isStaff&&collection.includes(i)?' · Lv.'+(1+Math.min(4,Math.floor(s.crew[i]/5))):''),desc,collection.includes(i)?check(isStaff?t('已聘請','Hired'):t('已建成','Built')):locked?tag(money(price)):buy(price,()=>collection.push(i)))).join('')
  }
  function draw(){
    actions.length=0
    q('.sh-wallet').innerHTML=tag(garage?t('飛艇收藏','Fleet')+' '+s.owned.length+' / '+ships.length:t('天空郵局','Post office'))+tag('✦ '+money(s.cash))
    q('.sh-info').innerHTML=garage?garageInfo():officeInfo()
    q('.sh-list').innerHTML=garage?garageList():officeList()
    box.querySelectorAll('[data-page]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.page===page)))
    if(q('input'))q('input').value=s.looks[id].name
  }
  box.onclick=e=>{
    const b=e.target.closest('button')
    if(!b||b.disabled)return
    if('page' in b.dataset){page=+b.dataset.page;draw();q('.sh-list').scrollTop=0}
    else if('zoom' in b.dataset)viewer.zoom(+b.dataset.zoom)
    else actions[+b.dataset.do]?.()
  }
  draw()
  return ()=>{viewer?.dispose();box.remove()}
}
