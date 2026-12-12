/* Optional Chromium QA: NODE_PATH with Playwright installed, Chromium on CHROMIUM. */
const assert=require('node:assert/strict')
const {chromium}=require('playwright')
const {spawn}=require('node:child_process')
const {resolve}=require('node:path')
const storage='sky.career.1'
async function run(){
  const root=resolve(__dirname,'../..'), port=8362
  const server=spawn('python3',['-m','http.server',String(port),'--bind','127.0.0.1'],{cwd:root,stdio:'ignore'})
  let browser
  try{
    const url='http://127.0.0.1:'+port+'/cloud-post/sky/'
    for(let i=0;i<60;i++){try{const r=await fetch(url);if(r.ok)break}catch{}await new Promise(r=>setTimeout(r,100))}
    browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader']})
    const errors=[]
    const wire=p=>{p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+': '+r.url())})}
    const p=await browser.newPage({viewport:{width:1100,height:720}});wire(p)
    const saved=(x=p)=>x.evaluate(key=>JSON.parse(localStorage.getItem(key)),storage)
    const click=(x,q)=>x.locator(q).click({timeout:15000})
    await p.goto(url);await click(p,'[data-act=career]');await click(p,'[data-act="take:story"]')
    const raw=await saved()
    assert.equal(raw.cargo.length,1)
    await p.reload();await click(p,'[data-act=career]')
    assert.match(await p.locator('#body').innerText(),/第一封信|主線/)
    await click(p,'[data-act=launch]');await click(p,'[data-act=auto]')
    await p.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).mission===1,storage,{timeout:120000})
    assert.equal((await saved()).port,1)
    await p.close()
    const m=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1});wire(m)
    // Real version-2 format from first boot. Starts before the test journey, not inside an overlay.
    const seed={...raw,mission:2,cargo:[],cash:4000,level:5,crew:[4,0,0,0,0,0],staff:[0,1],branches:[]}
    delete seed.logistics
    await m.addInitScript(([k,d])=>{
      if(!localStorage.getItem(k)){
        localStorage.setItem(k,JSON.stringify(d))
        localStorage.setItem('sky.settings',JSON.stringify({en:true,sound:false,quality:0}))
      }
    },[storage,seed])
    await m.goto(url);await click(m,'[data-act=career]')
    assert.match(await m.locator('#body').innerText(),/Passenger service/)
    await click(m,'[data-act="take:trip-0"]')
    const manifest=await saved(m)
    assert.equal(manifest.cargo[0].trip.seats,1)
    assert.equal(manifest.cargo[0].trip.comfort,100)
    assert.match(await m.locator('#body h3').filter({hasText:'Hold'}).innerText(),/0 \/ /)
    await click(m,'#body [data-act=office]');await click(m,'[data-page="4"]')
    const dispatch=m.locator('.sh-list button').first()
    await dispatch.click()
    const running=await saved(m)
    assert.equal(running.logistics.routes.length,1)
    assert.equal(running.logistics.routes[0].worker,0)
    await m.reload();await click(m,'[data-act=career]');await click(m,'#body [data-act=office]');await click(m,'[data-page="4"]')
    assert.match(await m.locator('.sh-list').innerText(),/Recall/)
    if(process.env.SKY_SCREEN)await m.screenshot({path:process.env.SKY_SCREEN})
    assert.equal((await saved(m)).mission,2)
    await m.locator('#dismiss').click()
    await click(m,'[data-act=bid-contract]')
    await click(m,'[data-act="take:contract"]')
    assert.equal((await saved(m)).cargo.filter(x=>x.contract).length,1)
    await m.close()
    const v=await browser.newPage({viewport:{width:930,height:610}});wire(v)
    const event={event:true,i:1,x:0,y:29,z:20.16,start:0,until:100,step:0,hold:0,turn:0}
    await v.addInitScript(([k,d])=>{
      if(!localStorage.getItem(k)){
        localStorage.setItem(k,JSON.stringify(d))
        localStorage.setItem('sky.settings',JSON.stringify({en:true,sound:false,quality:0}))
      }
    },[storage,{...seed,collection:{clock:1,event}}])
    await v.goto(url);await click(v,'[data-act=career]');await click(v,'[data-act=launch]')
    await v.keyboard.down('KeyE')
    await v.locator('[data-act="event:open"]').waitFor({state:'visible',timeout:15000})
    await v.keyboard.up('KeyE')
    await click(v,'[data-act="event:open"]')
    await click(v,'[data-act="event:trade-kit"]')
    const trade=await saved(v)
    assert.equal(trade.logistics.kits,1)
    assert.equal(trade.cash,seed.cash-145)
    assert.equal(trade.collection.event,null)
    await v.close()
    if(process.env.SKY_OFFLINE){
      const offline=await browser.newContext({offline:true})
      const op=await offline.newPage();wire(op)
      await op.goto(require('node:url').pathToFileURL(process.env.SKY_OFFLINE).href)
      await click(op,'[data-act=career]');await click(op,'[data-act="take:story"]')
      assert.equal((await saved(op)).cargo.length,1)
      await offline.close()
    }
    assert.equal(errors.length,0,errors.join('\n'))
    console.log('PASS Chromium: first story delivery, previous-format save, 390×844 English passenger boarding, separate hold, office dispatch and reload, branch contract, live merchant trade and offline boot')
  }finally{await browser?.close();server.kill()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
