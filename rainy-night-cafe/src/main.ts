import { loadControls, setupControls } from './controls';
import { createCoop } from './coop';
import { openCareer, careerTick } from './career';
import { initPlaygama, isGameBlocked, onPlatformState, platformSilent, playgamaLanguage, readCafeSetting, signalGameReady } from './playgama';
import * as THREE from 'three';
import { AudioManager } from './audio';
import { CafeScene } from './cafeScene';
import {
  applyDocumentLanguage,
  getLanguage,
  hydrateLanguage,
  onLanguageChange,
  setLanguage,
  t,
} from './i18n';
import { STATION_IDS } from './layout';
import { updateTouchControls } from './platform';
import { GameSimulation } from './simulation';
import { SoftwareCafeScene } from './softwareCafeScene';
import { CafeRenderer, KitchenStationId, Language } from './types';
import { GameUI } from './ui';

function replaceCanvasElement(oldCanvas: HTMLCanvasElement): HTMLCanvasElement {
  const fresh = document.createElement('canvas');
  fresh.id = oldCanvas.id;
  fresh.className = oldCanvas.className;
  fresh.style.cssText = oldCanvas.style.cssText;
  oldCanvas.replaceWith(fresh);
  return fresh;
}

function createCafeRenderer(initialCanvas: HTMLCanvasElement, sim: GameSimulation): {
  canvas: HTMLCanvasElement;
  renderer: CafeRenderer;
} {
  let canvas = initialCanvas;
  const forceSoftware =
    Boolean((window as unknown as { __FORCE_SOFTWARE_3D__?: boolean }).__FORCE_SOFTWARE_3D__) ||
    new URLSearchParams(window.location.search).get('software3d') === '1';

  if (forceSoftware) {
    return {
      canvas,
      renderer: new SoftwareCafeScene(canvas, sim),
    };
  }

  try {
    return {
      canvas,
      renderer: new CafeScene(canvas, sim),
    };
  } catch (err) {
    console.warn('WebGL 3D unavailable, falling back to Canvas 2D software 3D:', err);
    canvas = replaceCanvasElement(canvas);
    return {
      canvas,
      renderer: new SoftwareCafeScene(canvas, sim),
    };
  }
}

function bootstrap(): void {
  const pgLanguage = playgamaLanguage();
  const savedLanguage = readCafeSetting('hk_cafe_lang');
  if (savedLanguage === 'zh-HK' || savedLanguage === 'en') setLanguage(savedLanguage,false);
  else if (pgLanguage) setLanguage(/^zh/i.test(pgLanguage)?'zh-HK':'en',false);
  applyDocumentLanguage();

  const initialCanvas = document.getElementById('game-canvas') as HTMLCanvasElement;
  const audio = new AudioManager();

  let ui: GameUI | null = null;
  let syncWindowGameState = () => {};
  let syncUI = () => {};
  let syncTouch = () => {};

  loadControls();
  const sim = new GameSimulation(audio, (s) => {
    syncTouch();
    syncWindowGameState();
    syncUI();
  });

  sim.loadNightMarket();
  const { canvas, renderer: cafeRenderer } = createCafeRenderer(initialCanvas, sim);
  ui = new GameUI(sim, audio);
  const controls = setupControls(sim,cafeRenderer,canvas,audio);
  const coop = createCoop(sim,cafeRenderer,()=>syncTouch());
  window.addEventListener('cafe-career',()=>openCareer(sim,night=>sim.startShift(night)));

  const getViewportSize = () => {
    const parent = canvas.parentElement;
    const w = (parent ? parent.clientWidth : window.innerWidth) || 1280;
    const h = (parent ? parent.clientHeight : window.innerHeight) || 720;
    return { w, h };
  };

  syncUI = () => {
    if (!ui) return;
    const { w, h } = getViewportSize();
    ui.update(cafeRenderer.camera, w, h);
  };

  onLanguageChange(() => {
    cafeRenderer.refreshLocalizedSigns();
    syncTouch();
    ui?.onLanguageChanged();
    syncWindowGameState();
    syncUI();
    cafeRenderer.render(0);
  });

  const keys = new Set<string>();
  let interactQueued = false;
  let queuedOptionIndex: number | undefined = undefined;

  const onKeyDown = (e: KeyboardEvent) => {
    if (document.querySelector('dialog[open]') || (e.target as Element)?.closest?.('input,textarea,select,[contenteditable=true]')) return;
    const code = e.code;
    const key = e.key.toLowerCase();
    if (sim.screen === 'playing' && !((code==='Space' || code==='Tab') && (e.target as HTMLElement | null)?.closest?.('button, a, input')) && ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'Tab'].includes(code)) {
      e.preventDefault();
    }
    audio.unlock();

    if (!e.repeat && !isGameBlocked()) {
      if (code === 'KeyE' || key === 'e') {
        interactQueued = true;
        queuedOptionIndex = undefined;
      } else if (/^[1-9]$/.test(key)) {
        interactQueued = true;
        queuedOptionIndex = Number(key) - 1;
      } else if (code === 'Tab') {
        sim.cycleSelectedOrder();
      } else if (code === 'KeyC' || key === 'c') {
        ui?.toggleMenu();
      } else if (code === 'Escape' || code === 'KeyP') {
        sim.togglePause();
      } else if (code === 'KeyM') {
        audio.toggleMute();
      }
    }
    keys.add(code);
  };

  const onKeyUp = (e: KeyboardEvent) => {
    keys.delete(e.code);
  };

  const touch = document.getElementById('cafe-touch')!;
  const touchKeys = new Map<number, string>();
  const coarse = matchMedia('(any-pointer: coarse)');
  const interactTap = touch.querySelector<HTMLButtonElement>('[data-cafe-interact]')!;
  syncTouch = () => {
    const native = coarse.matches;
    const active = sim.screen === 'playing' && !isGameBlocked();
    touch.hidden = !native || !active;
    interactTap.setAttribute('aria-label', t('touch.interact'));
    touch.querySelectorAll<HTMLButtonElement>('[data-cafe-key]').forEach((btn, i) =>
      btn.setAttribute('aria-label', (getLanguage()==='en' ? ['Up','Left','Down','Right'] : ['上','左','下','右'])[i]));
    if (!active) touchKeys.clear();
    updateTouchControls(!native && active, t('touch.interact'));
  };
  touch.querySelectorAll<HTMLButtonElement>('[data-cafe-key]').forEach(btn => {
    btn.addEventListener('pointerdown',e => {
      e.preventDefault();
      btn.setPointerCapture(e.pointerId);
      touchKeys.set(e.pointerId, btn.dataset.cafeKey!);
    });
    for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      btn.addEventListener(event,e=>touchKeys.delete((e as PointerEvent).pointerId));
    }
  });
  interactTap.addEventListener('click', ()=>{ audio.unlock(); interactQueued = true; });
  coarse.addEventListener?.('change',syncTouch);
  onPlatformState(()=>{
    const blocked = isGameBlocked();
    audio.setPlatformSilent(platformSilent());
    document.getElementById('app')?.toggleAttribute('data-pg-blocked',blocked);
    if(blocked){keys.clear();touchKeys.clear();interactQueued=false;queuedOptionIndex=undefined;}
    syncTouch();
  });
  window.addEventListener('blur',()=>{keys.clear();touchKeys.clear();});

  const onResize = () => {
    cafeRenderer.resize();
    syncUI();
  };

  const onContextLost = (e: Event) => {
    e.preventDefault();
  };

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('resize', onResize);
  if (cafeRenderer.mode === 'webgl') {
    canvas.addEventListener('webglcontextlost', onContextLost);
  }

  const readMoveInput = (): { x: number; z: number } => {
    let sx = controls.stick.x;
    let sy = controls.stick.y;
    const heldTouch = new Set(touchKeys.values());
    if (heldTouch.has('KeyW') || keys.has('KeyW') || !coop.local && keys.has('ArrowUp')) sy += 1;
    if (heldTouch.has('KeyS') || keys.has('KeyS') || !coop.local && keys.has('ArrowDown')) sy -= 1;
    if (heldTouch.has('KeyA') || keys.has('KeyA') || !coop.local && keys.has('ArrowLeft')) sx -= 1;
    if (heldTouch.has('KeyD') || keys.has('KeyD') || !coop.local && keys.has('ArrowRight')) sx += 1;

    try {
      const pads = !coop.local && navigator.getGamepads ? navigator.getGamepads() : [];
      for (const pad of pads) {
        if (!pad) continue;
        if (Math.abs(pad.axes[0] ?? 0) > 0.2) sx += pad.axes[0];
        if (Math.abs(pad.axes[1] ?? 0) > 0.2) sy -= pad.axes[1];
        if (pad.buttons[0]?.pressed) interactQueued = true;
      }
    } catch {
      // Ignore gamepad errors
    }

    if (Math.abs(sx) < 0.05 && Math.abs(sy) < 0.05) {
      return { x: 0, z: 0 };
    }

    const basis = cafeRenderer.getCameraBasisXZ();
    return {
      x: basis.right.x * sx + basis.forward.x * sy,
      z: basis.right.y * sx + basis.forward.y * sy,
    };
  };

  syncWindowGameState = () => {
    const nearest = sim.getNearestInteractable();
    const held = sim.player.heldItem;
    const heldDishStr = held
      ? held.kind === 'bag'
        ? `bag_${held.recipe}`
        : held.kind === 'dish'
          ? held.recipe
          : `prep_${held.item}`
      : null;

    const stationsSummary = {} as Record<
      KitchenStationId,
      { status: 'idle' | 'cooking' | 'ready'; progress: number; activeLabel: string }
    >;
    for (const sid of STATION_IDS) {
      const st = sim.stations[sid];
      stationsSummary[sid] = {
        status: st.status,
        progress: Number(st.progress.toFixed(2)),
        activeLabel: sim.getStationActiveLabel(st),
      };
    }

    window.game = {
      state: {
        screen: sim.screen,
        language: getLanguage(),
        score: sim.totalRevenue,
        lives: sim.endless ? sim.marketLives : sim.night,
      endless: sim.endless,
      marketTier: sim.marketTier,
        night: sim.night,
        timer: Number(sim.nightTimer.toFixed(2)),
        clearing: sim.clearing,
        cash: sim.cash,
        heldDish: heldDishStr,
        heldItem: held ? { ...held } : null,
        totalOrders: sim.totalOrders,
        nightOrders: sim.nightStats.served,
        nightLost: sim.nightStats.lost,
        upgrades: { ...sim.upgrades },
        activeCustomers: sim.getActiveCustomerCount(),
        queuedArrivals: sim.queuedArrivals,
        dirtyTables: sim.getDirtyTableCount(),
        checkoutQueue: sim.checkoutQueue.map((b) => ({
          id: b.id,
          sourceKind: b.sourceKind,
          sourceLabel: b.sourceLabel,
          status: b.status,
          basePrice: b.basePrice,
          tip: b.tip,
          totalPay: b.totalPay,
          paid: b.paid,
          queueSlot: b.queueSlot,
        })),
        takeawayOrders: sim.takeawayCustomers.map((tw) => ({
          id: tw.id,
          orderNumber: tw.orderNumber,
          status: tw.status,
          recipe: tw.recipe,
        })),
        groupOrder: sim.groupTable.group
          ? {
              status: sim.groupTable.group.status,
              items: [...sim.groupTable.group.items] as [typeof sim.groupTable.group.items[0], typeof sim.groupTable.group.items[1]],
              delivered: [...sim.groupTable.group.delivered] as [boolean, boolean],
            }
          : null,
        dineInOrders: sim.tables
          .filter((t) => t.customer !== null)
          .map((t) => ({
            tableId: t.id,
            status: t.customer!.status,
            recipe: t.customer!.recipe,
          })),
        stations: stationsSummary,
        player: {
          x: Number(sim.player.x.toFixed(2)),
          z: Number(sim.player.z.toFixed(2)),
          yaw: Number(sim.player.yaw.toFixed(2)),
        },
        nearestTarget: nearest ? nearest.id : null,
        nearestAction: nearest ? nearest.actionChip : null,
        rendererMode: cafeRenderer.mode,
        walkableMetrics: sim.getWalkableMetrics(),
      },
      sim: (seconds: number) => {
        const fixedDt = 1 / 60;
        const steps = Math.max(1, Math.round(seconds / fixedDt));
        for (let i = 0; i < steps; i++) {
          sim.step(fixedDt, { x: 0, z: 0 });
          careerTick(sim,fixedDt);
        }
        syncWindowGameState();
        syncUI();
      },
      pause: () => sim.pause(),
      resume: () => sim.resume(),
      moveTo: (x: number, z: number) => {
        const res = sim.resolveCollisions(x, z);
        sim.player.x = res.x;
        sim.player.z = res.z;
        syncWindowGameState();
        syncUI();
      },
      interact: (optionIndex?: number) => {
        sim.interact(optionIndex);
        syncWindowGameState();
        syncUI();
      },
      toggleMenu: () => {
        ui?.toggleMenu();
      },
      setLanguage: (lang: Language) => {
        setLanguage(lang, true);
      },
    };
  };

  syncWindowGameState();
  syncTouch();
  cafeRenderer.resize();
  cafeRenderer.render(0);
  syncUI();

  void hydrateLanguage().catch(() => {});

  const readyTimer=window.setTimeout(signalGameReady,4500);
  void cafeRenderer.loadAssets().catch((err) => {
    console.warn('Asset loading error:', err);
  }).finally(()=>{window.clearTimeout(readyTimer); signalGameReady();});

  const timer = new THREE.Timer();
  let lastFrame = -Infinity;
  const loop = (now: number) => {
    if (now - lastFrame < 1000/controls.prefs.fps - 1) { requestAnimationFrame(loop); return; }
    lastFrame = now;
    timer.update(now);
    const dt = Math.min(0.05, timer.getDelta());
    if (isGameBlocked()) { requestAnimationFrame(loop); return; }

    if (interactQueued) {
      interactQueued = false;
      const optIdx = queuedOptionIndex;
      queuedOptionIndex = undefined;
      coop.interact(optIdx);
    }

    const move = controls.move(readMoveInput(),dt);
    coop.step(dt, move, () => sim.step(dt, move));
    careerTick(sim,dt);
    cafeRenderer.render(dt);
    syncUI();
    syncWindowGameState();
    requestAnimationFrame(loop);
  };

  requestAnimationFrame(loop);
}

const launch=()=>{void initPlaygama().then(bootstrap);};
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', launch, { once: true });
} else {
  launch();
}
