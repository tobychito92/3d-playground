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
  const releaseAll = () => [...pressed.keys()].forEach(release);
  window.addEventListener('blur',releaseAll);
  document.addEventListener('visibilitychange',releaseAll);

  for (const b of kit.querySelectorAll('[data-code]')) {
    b.addEventListener('pointerdown', e => {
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
    const action = drawer.querySelector('[data-context]');
    const liveAction = byId('contextual-action-pill');
    action.hidden = !openWorld || !liveAction?.classList.contains('visible');
    if (!action.hidden) action.textContent = byId('contextual-action-title').textContent;
    const pole=drawer.querySelector('[data-proxy="btn-battle-pole"]');
    const livePole=byId('btn-battle-pole');
    pole.hidden = Boolean(livePole?.hidden);
    pole.disabled = Boolean(livePole?.disabled);
    if(!pole.hidden) pole.textContent='磁極 · '+(livePole?.textContent??'');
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
  // Watch game screens and modals, not per-frame HUD/text changes.
  const watcher = new MutationObserver(sync);
  for (const el of document.querySelectorAll('#ui-layer,.modal-screen')) watcher.observe(el,{attributes:true,attributeFilter:['class']});
  media.addEventListener('change',sync);
  sync();
})();
