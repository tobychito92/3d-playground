"""Two browser profiles over the real Realtime relay; local frontend by default."""
import json, os
from playwright.sync_api import sync_playwright

MOCK=os.environ.get("MOCK_REALTIME")=="1"
class LocalBroadcast:
 """Minimal Phoenix relay fixture. Doesn't implement the duel or decrypt frames."""
 def __init__(self):
  self.sockets={}
  self.cut=set()
 def attach(self,name,ctx):
  if not MOCK:return
  def handler(ws):
   if name in self.cut:
    ws.close();return
   self.sockets[ws]=(name,None)
   def incoming(raw):
    m=json.loads(raw)
    kind=m["event"]
    if kind=="phx_join":
     self.sockets[ws]=(name,m["topic"])
     ws.send(json.dumps({"topic":m["topic"],"event":"phx_reply","ref":m["ref"],"payload":{"status":"ok"}}))
    if kind=="broadcast":
     for peer,(_,topic) in list(self.sockets.items()):
      if peer!=ws and topic==m["topic"]:peer.send(raw)
   ws.on_message(incoming)
   ws.on_close(lambda *args:self.sockets.pop(ws,None))
  ctx.route_web_socket("wss://**.supabase.co/**",handler)
 def disconnect(self,name):
  self.cut.add(name)
  for ws,(owner,_) in list(self.sockets.items()):
   if owner==name:ws.close();self.sockets.pop(ws,None)

BASE=os.environ.get("MARBLE_DUEL_URL","http://127.0.0.1:8769/marble-keep/duel.html?lang=en&v=2.1")
with sync_playwright() as p:
 proxy={"server":os.environ["MARBLE_TEST_PROXY"],"bypass":"localhost,127.0.0.1"} if os.environ.get("MARBLE_TEST_PROXY") else None
 args=["--no-sandbox","--enable-unsafe-swiftshader","--use-angle=swiftshader","--disable-background-timer-throttling","--disable-renderer-backgrounding","--disable-backgrounding-occluded-windows"]
 executable=os.environ.get("CHROMIUM")
 opts={"args":args,"proxy":proxy,**({"executable_path":executable} if executable else {})}
 b=p.chromium.launch(**opts); b_guest=p.chromium.launch(**opts)
 hc=b.new_context(viewport={"width":1100,"height":820},permissions=["clipboard-read","clipboard-write"])
 gc=b_guest.new_context(viewport={"width":390,"height":844},is_mobile=True,has_touch=True,device_scale_factor=1)
 gc.add_init_script("window.WebSocket=class extends WebSocket {constructor(...args){super(...args);window.qaGameSocket=this;}};")
 relay=LocalBroadcast();relay.attach("host",hc);relay.attach("guest",gc)
 host=hc.new_page();guest=gc.new_page(); errors=[]
 def watch(label, page):
  page.on("pageerror",lambda e:errors.append(str(e)))
  page.on("console",lambda m:print(label,m.text,flush=True) if m.type=="error" else None)
 watch("host",host);watch("guest",guest)
 host.goto(BASE,wait_until="domcontentloaded")
 host.wait_for_function("duelState().graphicsReady",timeout=30000)
 host.locator("#start").click()
 host.locator("#duel-board").press("Space")
 host.wait_for_function("duelState().sides[0].marbles > 0")
 print("PASS CPU, two WebGL renderers",flush=True)
 host.reload(wait_until="domcontentloaded");host.wait_for_function("duelState().graphicsReady")
 host.locator("#online").click();host.locator("#room-create").click()
 host.wait_for_function("duelState().online.state === 'waiting'",timeout=22000)
 host.locator("#room-copy").click()
 host.wait_for_function("/copied|copy/i.test(document.querySelector('#room-status').textContent)")
 link=host.evaluate("navigator.clipboard.readText()")
 assert "#room=" in link,link
 guest.goto(link,wait_until="domcontentloaded")
 try:
  guest.wait_for_function("duelState().online?.paired && duelState().graphicsReady",timeout=25000)
  host.wait_for_function("duelState().online.paired",timeout=15000)
 except Exception:
  for page in (host,guest):
   print("ROOM DEBUG",page.evaluate("({visibility:document.visibilityState,state:window.duelState?.().online,graphics:window.duelState?.().graphicsReady})"),"errors",errors,flush=True)
  raise
 print("PASS room connected using copied link across two isolated profiles",flush=True)
 # Extra player using manual code cannot enter or start the match.
 xc=b.new_context(viewport={"width":780,"height":700});relay.attach("third",xc);x=xc.new_page()
 watch("third",x)
 x.goto(BASE.split('duel.html')[0]+'docs/online-duel.md',wait_until="domcontentloaded")
 x.evaluate("""async (code)=>{const {DuelRoom}=await import('../duel-room.mjs'); window.qaExtra=await DuelRoom.open(code.replaceAll('-',''),false,{active:()=>true})}""",host.locator("#room-display").input_value())
 x.wait_for_function("window.qaExtra?.state==='full'",timeout=22000); x.context.close()
 print("PASS third player rejected",flush=True)
 assert host.locator("#controls0").is_visible() and not host.locator("#controls1").is_visible()
 assert guest.locator("#controls1").is_visible() and not guest.locator("#controls0").is_visible()
 assert guest.locator('[data-side="1"]').bounding_box()["y"] < guest.locator('[data-side="0"]').bounding_box()["y"]
 host.locator("#start").press("Enter")
 for page in (host,guest):
  page.wait_for_function("duelState().ready && duelState().online.round===1 && duelState().elapsed>0.5")
  assert page.evaluate("duelState().boards.join(',')")=="3d,3d"
 host.locator('#lane0 button[data-lane="0"]').click()
 host.locator('#units0 button[data-unit="0"]').click()
 guest.locator('#lane1 button[data-lane="4"]').tap()
 guest.locator('#units1 button[data-unit="0"]').tap()
 guest.locator("#duel-board-1").tap(position={"x":133,"y":110})
 host.locator("#duel-board").press("Space")
 for page in (host,guest):
  page.wait_for_function("duelState().sides[0].marbles>0&&duelState().sides[1].marbles>0",timeout=7000)
  page.wait_for_function("duelState().sides[0].enemies.some(e=>e.kind==='scout'&&e.lane===4)&&duelState().sides[1].enemies.some(e=>e.kind==='scout'&&e.lane===0)",timeout=7000)
 print("PASS both directions of dispatch and fire; simulated mobile tap on 3D canvas",flush=True)
 # Hold a short network outage; the host should stop frames instead of running against an absent player.
 if MOCK:relay.disconnect("guest")
 else:
  gc.set_offline(True)
  guest.evaluate("window.qaGameSocket?.close()")
 guest.wait_for_function("!duelState().online.paired",timeout=14000)
 host.wait_for_function("!duelState().online.paired",timeout=14000)
 stopped=host.evaluate("duelState().elapsed")
 host.wait_for_timeout(500)
 assert host.evaluate("duelState().elapsed")==stopped
 if MOCK:relay.cut.remove("guest")
 else:gc.set_offline(False)
 for page in (host,guest): page.wait_for_function("duelState().online.paired",timeout=25000)
 guest.wait_for_function("(t)=>duelState().elapsed>t+.15",arg=stopped,timeout=9000)
 print("PASS temporary outage pauses then resumes the same round",flush=True)
 # Repeated legitimate siege dispatches drive a real shared result; no test-only win injection.
 for _ in range(23):
  if host.evaluate("duelState().ended"):break
  for u in (7,0):
   button=host.locator(f'#units0 button[data-unit="{u}"]')
   if button.is_enabled():button.click(timeout=1500);break
  host.wait_for_timeout(1150)
 host.wait_for_function("duelState().ended",timeout=80000);guest.wait_for_function("duelState().ended",timeout=12000)
 a=host.evaluate("duelState()");c=guest.evaluate("duelState()")
 assert a["winner"]==c["winner"]
 assert [s["hearts"] for s in a["sides"]]==[s["hearts"] for s in c["sides"]]
 print("PASS one complete duel:",a["winner"],[s["hearts"] for s in a["sides"]],flush=True)
 host.locator("#replay").click()
 guest.wait_for_function("duelState().online.round===2 && duelState().elapsed>0.25")
 assert guest.evaluate("duelState().sides.every(x=>x.hearts===5)")
 host.locator("#room-leave").click()
 guest.wait_for_function("duelState().online.state==='ended' && !duelState().ready",timeout=12000)
 assert not errors,errors
 print("PASS rematch, host leave, and no uncaught JS errors",flush=True)
 b.close();b_guest.close()
