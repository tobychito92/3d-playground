(() => {
  'use strict';
  const media = matchMedia('(pointer:coarse), (hover:none) and (any-pointer:coarse)');
  const byId = (id) => document.getElementById(id);
  const kit = byId('touch-kit');
  const menu = byId('touch-menu');
  const drawer = byId('touch-drawer');
  const pressed = new Map();
  const keys = {ArrowUp:'ArrowUp',ArrowLeft:'ArrowLeft',ArrowDown:'ArrowDown',ArrowRight:'ArrowRight',Space:' ',KeyQ:'q',KeyF:'f'};
  const keyEvent = (type,code) => window.dispatchEvent(new KeyboardEvent(type,{code,key:keys[code],bubbles:true,cancelable:true}));
  const game = () => window.game;
  let resumeAfter = false;

  function release(id) {
    const b = pressed.get(id);
    if (!b) return;
    pressed.delete(id);
    if (![...pressed.values()].includes(b)) {
      keyEvent('keyup',b.dataset.code);
      b.classList.remove('is-held');
    }
  }
  const stick=byId('touch-stick');
  const dispatch=(type,x,z)=>window.dispatchEvent(new CustomEvent('scrap-touch-'+type,{detail:{x,z}}));
  let stickId=null,dragId=null,aimFrom=null;
  const stickReset=()=>{stickId=null;stick.style.setProperty('--stick-x','0px');stick.style.setProperty('--stick-y','0px');dispatch('move',0,0);};
  const releaseAll=()=>{[...pressed.keys()].forEach(release);stickReset();dragId=null;aimFrom=null;kit.querySelector('[data-code=KeyF]')?.classList.remove('is-held');};
  const moveStick=e=>{
    const r=stick.getBoundingClientRect(),radius=Math.max(15,r.width*.34);
    let x=(e.clientX-r.left-r.width*.5)/radius,z=(e.clientY-r.top-r.height*.5)/radius;
    const raw=Math.hypot(x,z),len=Math.max(1,raw);x/=len;z/=len;
    if(raw<.13)x=z=0;
    stick.style.setProperty('--stick-x',x*radius+'px');stick.style.setProperty('--stick-y',z*radius+'px');dispatch('move',x,z);
  };
  stick.addEventListener('pointerdown',e=>{if(stickId!==null||drawer.open)return;e.preventDefault();stickId=e.pointerId;stick.setPointerCapture(e.pointerId);moveStick(e);});
  stick.addEventListener('pointermove',e=>{if(stickId===e.pointerId)moveStick(e);});
  for(const k of ['pointerup','pointercancel','lostpointercapture'])stick.addEventListener(k,e=>{if(stickId===e.pointerId)stickReset();});
  const fire=kit.querySelector('[data-code="KeyF"]');
  fire.addEventListener('pointerdown',e=>{
    if(dragId!==null||drawer.open)return;e.preventDefault();dragId=e.pointerId;aimFrom=[e.clientX,e.clientY];
    fire.setPointerCapture(e.pointerId);fire.classList.add('is-held');
  });
  for(const k of ['pointerup','pointercancel','lostpointercapture'])fire.addEventListener(k,e=>{
    if(dragId!==e.pointerId||!aimFrom)return;
    const [x,y]=aimFrom;dragId=null;aimFrom=null;fire.classList.remove('is-held');
    if(k==='pointerup')dispatch('aim',e.clientX-x,e.clientY-y);
  });
  window.addEventListener('blur',releaseAll);
  document.addEventListener('visibilitychange',releaseAll);

  for (const b of kit.querySelectorAll('[data-code]')) {
    b.addEventListener('pointerdown', e => {
      if(b===fire)return;
      if (e.button !== 0 || kit.hidden || drawer.open) return;
      e.preventDefault();
      if (pressed.has(e.pointerId)) return;
      const wasHeld = [...pressed.values()].includes(b);
      pressed.set(e.pointerId,b);
      b.setPointerCapture(e.pointerId);
      b.classList.add('is-held');
      if (!wasHeld) keyEvent('keydown',b.dataset.code);
    });
    for (const name of ['pointerup','pointercancel','lostpointercapture']) b.addEventListener(name,e=>release(e.pointerId));
    b.addEventListener('click',e=>{
      if (e.detail !== 0 || kit.hidden || drawer.open) return;
      if(b===fire){dispatch('aim',0,0);return;}
      keyEvent('keydown',b.dataset.code);
      setTimeout(()=>keyEvent('keyup',b.dataset.code),80);
    });
  }

  const isPlaying = () => game()?.state?.screen === 'playing';
  const blocked = () => !!document.querySelector('.modal-screen.visible');
  function sync() {
    kit.hidden = !media.matches || !isPlaying() || blocked();
    if (kit.hidden) releaseAll();
    if (drawer.open && (!media.matches || !isPlaying() || blocked())) drawer.close();
    if (media.matches) {
      const inventory = byId('armor-pips');
      if (!inventory.inert) inventory.inert = true;
    } else {
      byId('armor-pips').inert = false;
    }
  }

  menu.addEventListener('click',() => {
    if (!isPlaying() || kit.hidden || drawer.open) return;
    const openWorld = game().state.mode === 'open_world';
    for (const b of drawer.querySelectorAll('[data-world]')) b.hidden = !openWorld;
    const tutorial = byId('tutorial-banner').classList.contains('visible');
    for (const b of drawer.querySelectorAll('[data-tutorial]')) b.hidden = !tutorial;
    releaseAll();
    resumeAfter = !game().state.paused;
    drawer.showModal();
    menu.setAttribute('aria-expanded','true');
    if (resumeAfter) game().pause();
    byId('touch-menu-close').focus();
  });
  function returnToGame() {
    if (resumeAfter && isPlaying()) game().resume();
    resumeAfter = false;
    menu.setAttribute('aria-expanded','false');
  }
  drawer.addEventListener('close',()=>{
    returnToGame();
    if (!kit.hidden) menu.focus();
  });
  drawer.addEventListener('click',e=>{ if (e.target===drawer) drawer.close(); });
  byId('touch-menu-close').addEventListener('click',()=>drawer.close());
  for (const b of drawer.querySelectorAll('[data-proxy]')) {
    b.addEventListener('click',()=>{
      drawer.close();
      // Resume first, so opening game settings can pause it again.
      returnToGame();
      byId(b.dataset.proxy)?.click();
    });
  }
  for(const b of drawer.querySelectorAll('[data-tap-code]'))b.addEventListener('click',()=>{
    drawer.close();returnToGame();
    keyEvent('keydown',b.dataset.tapCode);setTimeout(()=>keyEvent('keyup',b.dataset.tapCode),b.dataset.tapCode==='KeyC'?1150:85);
  });
  // Watch game screens and modals, not per-frame HUD/text changes.
  const watcher = new MutationObserver(sync);
  for (const el of document.querySelectorAll('#ui-layer,.modal-screen')) watcher.observe(el,{attributes:true,attributeFilter:['class']});
  media.addEventListener('change',sync);
  sync();
})();
