import {settings,wall,suspension,buzz,pilot,clamp} from "./handling.js";
import {raceClearance,safeLookWeight} from "./visibility.js";
import {cornerGuideGeometry,isCornerGuideVisible} from "./corner-guide.js?v=1";
import {buildDistrict,advanceDistrict} from "./districts.js?rev=visibility-1";
import {pilotInput,replayState,captureFinish} from './pit.js';
import {suit,quality,labels,horizon,wetRoad} from './scene.js?rev=corner-fog-1';
import {install,begin,updateRace,tickRace,finishLap,stepClient} from "./tour.js?rev=corner-guide-1";
import {season,hooks,ALL_USABLE_ITEMS, CHALLENGES, CHALLENGE_IDS, COURSE_LIST, DRIFT_COLORS, DRIVER_PROFILES, GHOST_COLOR, ITEM_LABELS, MINI_POP_CHARGE, RaceSimulation, __commonJS, __esm, __publicField, buildRacerConfigs, buildTrack, driftTier, getCourseMeta, getCourseMinimapPoints, getDriverProfile, getNextCourseId, getSteamVentPhase, init_challenge, init_drift, init_sim, init_track, racingWorld, readGhost, sampleRacingTrack, sampleTrack, storeGhost, trackToWorld, wrapS} from "./model.js";
Object.assign(hooks,{begin,tickRace,finishLap});
// src/audio.ts
var SoundEngine;
var init_audio = __esm({
  "src/audio.ts"() {
    SoundEngine = class {
      constructor() {
        __publicField(this, "ctx", null);
        __publicField(this, "masterGain", null);
        __publicField(this, "bgmGain", null);
        __publicField(this, "sfxGain", null);
        __publicField(this, "engineOsc", null);
        __publicField(this, "engineHarmOsc", null);
        __publicField(this, "engineFilter", null);
        __publicField(this, "engineGain", null);
        __publicField(this, "driftNoiseFilter", null);
        __publicField(this, "driftNoiseGain", null);
        __publicField(this, "muted", false);
        __publicField(this, "unlocked", false);
        __publicField(this, "bgmPlaying", false);
        __publicField(this, "bgmTimer", null);
        __publicField(this, "bgmStep", 0);
        // Simulated 4-speed gear state for expressive engine pitch & shift transitions
        __publicField(this, "currentGear", 1);
        __publicField(this, "shiftDipTimer", 0);
        // Cheerful coastal cartoon melody (C major / pentatonic tropical bounce)
        __publicField(this, "melodyNotes", [
          523.25,
          659.25,
          783.99,
          659.25,
          880,
          783.99,
          659.25,
          587.33,
          523.25,
          587.33,
          659.25,
          783.99,
          1046.5,
          880,
          783.99,
          659.25,
          698.46,
          880,
          783.99,
          659.25,
          587.33,
          659.25,
          783.99,
          587.33,
          523.25,
          659.25,
          783.99,
          880,
          783.99,
          659.25,
          523.25,
          0
        ]);
        __publicField(this, "bassNotes", [
          130.81,
          0,
          196,
          0,
          146.83,
          0,
          196,
          0,
          130.81,
          0,
          196,
          0,
          164.81,
          0,
          196,
          0,
          174.61,
          0,
          220,
          0,
          196,
          0,
          146.83,
          0,
          130.81,
          0,
          196,
          0,
          130.81,
          196,
          130.81,
          0
        ]);
      }
      isMuted() {
        return this.muted;
      }
      setMuted(muted) {
        this.muted = muted;
        if (this.masterGain && this.ctx) {
          this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.65, this.ctx.currentTime, 0.03);
        }
      }
      unlock() {
        if (this.unlocked) {
          if (this.ctx && this.ctx.state === "suspended") {
            this.ctx.resume().catch(() => {
            });
          }
          return;
        }
        try {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (!AudioCtx) return;
          this.ctx = new AudioCtx();
          this.masterGain = this.ctx.createGain();
          this.masterGain.gain.value = this.muted ? 0 : 0.65;
          this.masterGain.connect(this.ctx.destination);
          this.bgmGain = this.ctx.createGain();
          this.bgmGain.gain.value = 0.22;
          this.bgmGain.connect(this.masterGain);
          this.sfxGain = this.ctx.createGain();
          this.sfxGain.gain.value = 0.56;
          this.sfxGain.connect(this.masterGain);
          const delay=this.ctx.createDelay();delay.delayTime.value=.155;
          this.echo=this.ctx.createGain();this.echo.gain.value=0;
          this.sfxGain.connect(delay);delay.connect(this.echo);this.echo.connect(this.masterGain);
          this.initContinuousNodes();
          this.unlocked = true;
          this.startBgm();
        } catch {
        }
      }
      initContinuousNodes() {
        if (!this.ctx || !this.sfxGain) return;
        const osc = this.ctx.createOscillator();
        osc.type = "triangle";
        osc.frequency.value = 72;
        const harm = this.ctx.createOscillator();
        harm.type = "sawtooth";
        harm.frequency.value = 144;
        const harmGain = this.ctx.createGain();
        harmGain.gain.value = 0.28;
        const filter = this.ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 280;
        filter.Q.value = 1.4;
        const gain = this.ctx.createGain();
        gain.gain.value = 0;
        osc.connect(filter);
        harm.connect(harmGain);
        harmGain.connect(filter);
        filter.connect(gain);
        gain.connect(this.sfxGain);
        osc.start();
        harm.start();
        this.engineOsc = osc;
        this.engineHarmOsc = harm;
        this.engineFilter = filter;
        this.engineGain = gain;
        const bufSize = this.ctx.sampleRate;
        const noiseBuf = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
        const data = noiseBuf.getChannelData(0);
        for (let i = 0; i < bufSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }
        const noiseSrc = this.ctx.createBufferSource();
        noiseSrc.buffer = noiseBuf;
        noiseSrc.loop = true;
        const band = this.ctx.createBiquadFilter();
        band.type = "bandpass";
        band.frequency.value = 2400;
        band.Q.value = 1.5;
        const dGain = this.ctx.createGain();
        dGain.gain.value = 0;
        noiseSrc.connect(band);
        band.connect(dGain);
        dGain.connect(this.sfxGain);
        noiseSrc.start();
        this.driftNoiseFilter = band;
        this.driftNoiseGain = dGain;
      }
      startBgm() {
        if (this.bgmPlaying || !this.ctx) return;
        this.bgmPlaying = true;
        const stepMs = 155;
        this.bgmTimer = window.setInterval(() => {
          if (!this.ctx || !this.bgmGain || this.muted || this.ctx.state !== "running") return;
          const now = this.ctx.currentTime;
          const idx = this.bgmStep % this.melodyNotes.length;
          const course=this.course||0;
          const tune=2**([0,3,-2,5,2,7,-4,1,-5,4][course]/12);
          const riffs=[[0,4,7,9,7,4,2,7],[0,3,7,10,12,7,3,5],[7,4,0,2,4,9,7,2],[0,7,12,10,7,3,5,2],[4,9,12,7,4,2,0,4],[0,5,9,12,14,12,9,5],[0,3,6,9,12,6,3,0],[7,5,3,0,2,5,7,10],[0,0,7,3,10,7,3,7],[0,4,5,7,11,12,9,7]];
          const mFreq=this.melodyNotes[idx]===0?0:330*tune*2**((riffs[course][idx%8]+(idx%16>7?5:0))/12);
          const bFreq = this.bassNotes[(idx+course*4)%this.bassNotes.length]*tune;
          if (mFreq > 0) this.playMarimbaNote(mFreq, now, 0.14, 0.24);
          if (bFreq > 0) this.playBassNote(bFreq, now, 0.16, 0.26);
          if(this.lastLap&&idx%2===1)this.playMarimbaNote(mFreq||440,now+.075,.06,.12);
          if (idx % 4 === 0) this.playKick(now, 0.2);
          else if (idx % 2 === 1) this.playShaker(now, 0.05);
          this.bgmStep++;
        }, stepMs);
      }
      playMarimbaNote(freq, start, dur, vol) {
        if (!this.ctx || !this.bgmGain) return;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, start);
        g.gain.setValueAtTime(1e-3, start);
        g.gain.linearRampToValueAtTime(vol, start + 0.012);
        g.gain.exponentialRampToValueAtTime(1e-3, start + dur);
        osc.connect(g);
        g.connect(this.bgmGain);
        osc.start(start);
        osc.stop(start + dur + 0.02);
      }
      playBassNote(freq, start, dur, vol) {
        if (!this.ctx || !this.bgmGain) return;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, start);
        g.gain.setValueAtTime(vol, start);
        g.gain.exponentialRampToValueAtTime(1e-3, start + dur);
        osc.connect(g);
        g.connect(this.bgmGain);
        osc.start(start);
        osc.stop(start + dur + 0.02);
      }
      playKick(start, vol) {
        if (!this.ctx || !this.bgmGain) return;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(140, start);
        osc.frequency.exponentialRampToValueAtTime(48, start + 0.08);
        g.gain.setValueAtTime(vol, start);
        g.gain.exponentialRampToValueAtTime(1e-3, start + 0.09);
        osc.connect(g);
        g.connect(this.bgmGain);
        osc.start(start);
        osc.stop(start + 0.1);
      }
      playShaker(start, vol) {
        if (!this.ctx || !this.bgmGain) return;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = "square";
        osc.frequency.setValueAtTime(4200 + Math.random() * 1400, start);
        g.gain.setValueAtTime(vol, start);
        g.gain.exponentialRampToValueAtTime(1e-3, start + 0.025);
        osc.connect(g);
        g.connect(this.bgmGain);
        osc.start(start);
        osc.stop(start + 0.03);
      }
      updateEngine(speedRatio, drifting, active, throttle = 1, surface = "asphalt", dt = 1 / 60) {
        if (!this.ctx || !this.engineOsc || !this.engineHarmOsc || !this.engineFilter || !this.engineGain || !this.driftNoiseGain || !this.driftNoiseFilter) {
          return;
        }
        const now = this.ctx.currentTime;
        if (!active || this.muted) {
          this.engineGain.gain.setTargetAtTime(0, now, 0.07);
          this.driftNoiseGain.gain.setTargetAtTime(0, now, 0.05);
          return;
        }
        if(this.echo)this.echo.gain.setTargetAtTime(this.course===3?.23:0,now,.12);
        const clamped = Math.max(0, Math.min(1.5, speedRatio));
        const desiredGear = clamped < 0.3 ? 1 : clamped < 0.58 ? 2 : clamped < 0.86 ? 3 : 4;
        if (desiredGear !== this.currentGear) {
          this.currentGear = desiredGear;
          this.shiftDipTimer = 0.09;
        }
        if (this.shiftDipTimer > 0) {
          this.shiftDipTimer = Math.max(0, this.shiftDipTimer - dt);
        }
        const gearMin = [0, 0, 0.24, 0.52, 0.8][this.currentGear];
        const gearMax = [0, 0.34, 0.62, 0.9, 1.45][this.currentGear];
        const gearNorm = Math.max(0, Math.min(1, (clamped - gearMin) / Math.max(0.1, gearMax - gearMin)));
        const loadBoost = throttle > 0.2 ? 1 : 0.74;
        const shiftDip = this.shiftDipTimer > 0 ? 0.86 : 1;
        const baseFreq = (68 + gearNorm * 88 + this.currentGear * 12) * loadBoost * shiftDip;
        this.engineOsc.frequency.setTargetAtTime(baseFreq*[1,.8,1.25][settings.engine], now, 0.04);
        this.engineHarmOsc.frequency.setTargetAtTime(baseFreq * [1.98,1.56,2.45][settings.engine], now, 0.04);
        this.engineFilter.frequency.setTargetAtTime(
          throttle > 0.2 ? 260 + gearNorm * 420 : 160 + gearNorm * 160,
          now,
          0.05
        );
        const vol = (0.07 + clamped * 0.05) * (throttle > 0.2 ? 1.05 : 0.68) * (this.shiftDipTimer > 0 ? 0.65 : 1);
        this.engineGain.gain.setTargetAtTime(vol, now, 0.04);
        const surfFreq = surface === "wet" ? 1400 : surface === "ice" ? 3600 : surface === "dirt" ? 950 : 2500;
        this.driftNoiseFilter.frequency.setTargetAtTime(surfFreq, now, 0.05);
        const surfaceNoise = (drifting ? .08+Math.min(.1,(this.slip||0)*.28) : surface!=="asphalt"&&clamped>.35?.045:0)+.02*clamped*clamped;
        this.driftNoiseGain.gain.setTargetAtTime(surfaceNoise, now, 0.04);
      }
      tone(freqStart, freqEnd, dur, type, vol, delay = 0) {
        if (!this.ctx || !this.sfxGain || this.muted) return;
        const now = this.ctx.currentTime + delay;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freqStart, now);
        if (freqEnd !== freqStart) {
          osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + dur);
        }
        g.gain.setValueAtTime(1e-3, now);
        g.gain.linearRampToValueAtTime(vol, now + 0.01);
        g.gain.exponentialRampToValueAtTime(1e-3, now + dur);
        osc.connect(g);
        g.connect(this.sfxGain);
        osc.start(now);
        osc.stop(now + dur + 0.03);
      }
      playClick() {
        this.tone(540, 780, 0.07, "sine", 0.28);
      }
      playCountdown(isGo) {
        if (isGo) {
          this.tone(880, 1174.66, 0.28, "triangle", 0.42);
          this.tone(659.25, 880, 0.25, "sine", 0.25, 0.04);
        } else {
          this.tone(440, 440, 0.15, "triangle", 0.34);
        }
      }
      playPickup() {
        this.tone(523.25, 659.25, 0.09, "sine", 0.32, 0);
        this.tone(783.99, 1046.5, 0.14, "triangle", 0.32, 0.07);
      }
      playBoost() {
        this.tone(240, 920, 0.11, "sine", 0.42, 0);
        this.tone(420, 1240, 0.35, "sawtooth", 0.18, 0.05);
      }
      playFizzBurst() {
        this.tone(360, 880, 0.12, "triangle", 0.36, 0);
        this.tone(620, 1180, 0.16, "sine", 0.24, 0.04);
      }
      playPadBoost() {
        this.tone(520, 1040, 0.14, "triangle", 0.3, 0);
        this.tone(780, 1420, 0.18, "sine", 0.2, 0.05);
      }
      playLemonGrip() {
        this.tone(660, 990, 0.1, "sine", 0.28, 0);
        this.tone(990, 1320, 0.16, "triangle", 0.26, 0.08);
      }
      playStrawDraft(locked) {
        if (locked) {
          this.tone(320, 820, 0.22, "sine", 0.32, 0);
          this.tone(520, 1040, 0.24, "triangle", 0.2, 0.06);
        } else {
          this.tone(280, 210, 0.11, "sine", 0.22, 0);
        }
      }
      playGingerTelegraph() {
        this.tone(440, 620, 0.14, "triangle", 0.24, 0);
        this.tone(520, 740, 0.14, "triangle", 0.24, 0.18);
      }
      playGingerPulse() {
        this.tone(280, 95, 0.24, "sawtooth", 0.26, 0);
        this.tone(540, 160, 0.2, "triangle", 0.32, 0.03);
      }
      playStickyDrop() {
        this.tone(340, 160, 0.15, "sine", 0.3, 0);
        this.tone(220, 130, 0.12, "triangle", 0.22, 0.05);
      }
      playBubbleGate() {
        this.tone(523.25, 783.99, 0.12, "sine", 0.3, 0);
        this.tone(783.99, 1174.66, 0.18, "triangle", 0.28, 0.08);
      }
      playRecarb() {
        this.tone(420, 840, 0.14, "sine", 0.34, 0);
        this.tone(630, 940, 0.12, "triangle", 0.25, 0.06);
      }
      playFoamBumper() {
        this.tone(300, 640, 0.18, "sine", 0.34, 0);
        this.tone(480, 880, 0.2, "triangle", 0.24, 0.06);
      }
      playSteamHit() {
        this.tone(520, 210, 0.22, "sawtooth", 0.2, 0);
        this.tone(300, 120, 0.24, "triangle", 0.26, 0.04);
      }
      playDriftCharge(tier) {
        if(tier===3)this.tone(1480,2700,.27,"sine",.26,.19);
        if (tier === 1) {
          this.tone(510, 1e3, 0.09, "sine", 0.25);
          this.tone(650, 1220, 0.1, "triangle", 0.21, 0.095);
        } else {
          this.tone(1240, 440, 0.075, "square", 0.18);
          this.tone(820, 1580, 0.14, "triangle", 0.29, 0.025);
          this.tone(1040, 1860, 0.14, "sine", 0.21, 0.1);
        }
      }
      playDriftBoost(tier = 1) {
        this.tone(480, 960, 0.12, "triangle", 0.35, 0);
        if(tier===3)this.tone(1480,2700,.27,"sine",.26,.19);
        this.tone(720, 1320, 0.18, "sine", 0.28, 0.06);
        if (tier === 2) this.tone(980, 1760, 0.28, "triangle", 0.23, 0.16);
      }
      playShieldOn() {
        this.tone(360, 720, 0.22, "sine", 0.3, 0);
        this.tone(540, 1080, 0.22, "sine", 0.2, 0.08);
      }
      playShieldPop() {
        this.tone(820, 220, 0.14, "sine", 0.38, 0);
      }
      playTrapDrop() {
        this.tone(420, 260, 0.12, "triangle", 0.3, 0);
      }
      playSpinout() {
        this.tone(680, 180, 0.32, "sawtooth", 0.24, 0);
        this.tone(520, 140, 0.32, "triangle", 0.26, 0.08);
      }
      playBonk() {
        this.tone(190, 82, 0.14, "triangle", 0.36, 0);
      }
      playLap() {
        this.tone(523.25, 523.25, 0.1, "triangle", 0.32, 0);
        this.tone(659.25, 659.25, 0.1, "triangle", 0.32, 0.09);
        this.tone(1046.5, 1046.5, 0.24, "triangle", 0.36, 0.18);
      }
      playFinish(rank) {
        const notes = rank <= 3 ? [523.25, 659.25, 783.99, 1046.5] : [392, 440, 493.88, 523.25];
        notes.forEach((n, i) => {
          this.tone(n, n, i === 3 ? 0.42 : 0.13, "triangle", 0.36, i * 0.11);
        });
      }
      dispose() {
        if (this.bgmTimer !== null) {
          clearInterval(this.bgmTimer);
          this.bgmTimer = null;
        }
        this.bgmPlaying = false;
      }
    };
  }
});

// src/input.ts
var ThumbSteering, InputManager;
var init_input = __esm({
  "src/input.ts"() {
    ThumbSteering = class {
      constructor() {
        __publicField(this, "pointer", null);
        __publicField(this, "anchor", 0);
        __publicField(this, "value", 0);
      }
      get axis() {
        return this.value;
      }
      start(pointer, x) {
        if (this.pointer !== null || !Number.isFinite(x)) return false;
        this.pointer = pointer;
        this.anchor = x;
        this.value = 0;
        return true;
      }
      move(pointer, x) {
        if (pointer !== this.pointer || !Number.isFinite(x)) return false;
        const dx = x - this.anchor;
        const normalized = Math.min(1, Math.max(0, (Math.abs(dx) - 5) / (settings.travel-5)));
        this.value = normalized === 0 ? 0 : Math.sign(dx) * normalized * (0.97 + 0.03 * normalized);
        return true;
      }
      end(pointer) {
        if (pointer !== this.pointer) return false;
        this.reset();
        return true;
      }
      reset() {
        this.pointer = null;
        this.value = 0;
      }
    };
    InputManager = class {
      constructor() {
        __publicField(this, "keys", /* @__PURE__ */ new Set());
        __publicField(this, "thumbAxis", 0);
        __publicField(this, "thumbSteering", false);
        __publicField(this, "touch", {
          left: false,
          right: false,
          throttle: false,
          brake: false,
          drift: false,
          useItem: false
        });
        __publicField(this, "prevGamepadItem", false);
        __publicField(this, "prevGamepadPause", false);
        __publicField(this, "onPauseCallback", null);
        __publicField(this, "onAnyGestureCallback", null);
        __publicField(this, "itemPulse", false);
        __publicField(this, "handleKeyDown", (e) => {
          this.onAnyGestureCallback?.();
          if (e.code === "ArrowLeft" || e.code === "ArrowRight" || e.code === "ArrowDown" || e.code === "ArrowUp" || e.code === "Space") {
            e.preventDefault();
          }
          if (e.code === "Escape" && !e.repeat) {
            this.onPauseCallback?.();
            return;
          }
          if ((e.code === (settings.keys?"Space":"KeyE") || e.code === "ShiftLeft" || e.code === "ShiftRight") && !e.repeat) {
            this.itemPulse = true;
          }
          this.keys.add(e.code);
        });
        __publicField(this, "handleKeyUp", (e) => {
          this.keys.delete(e.code);
        });
        __publicField(this, "handleBlur", () => {
          this.clearAll();
        });
        __publicField(this, "handleVisibilityChange", () => {
          if (document.hidden) {
            this.clearAll();
          }
        });
      }
      clearAll() {
        this.keys.clear();
        this.thumbAxis = 0;
        this.thumbSteering = false;
        this.touch.left = false;
        this.touch.right = false;
        this.touch.throttle = false;
        this.touch.brake = false;
        this.touch.drift = false;
        this.touch.useItem = false;
        this.itemPulse = false;
      }
      attach(onPause, onAnyGesture) {
        this.onPauseCallback = onPause;
        this.onAnyGestureCallback = onAnyGesture;
        window.addEventListener("keydown", this.handleKeyDown, { passive: false });
        window.addEventListener("keyup", this.handleKeyUp);
        window.addEventListener("blur", this.handleBlur);
        document.addEventListener("visibilitychange", this.handleVisibilityChange);
      }
      detach() {
        window.removeEventListener("keydown", this.handleKeyDown);
        window.removeEventListener("keyup", this.handleKeyUp);
        window.removeEventListener("blur", this.handleBlur);
        document.removeEventListener("visibilitychange", this.handleVisibilityChange);
      }
      setTouchSteer(axis) {
        if (axis !== 0 && this.thumbAxis === 0) this.onAnyGestureCallback?.();
        this.thumbAxis = Number.isFinite(axis) ? Math.max(-1, Math.min(1, axis)) : 0;
      }
      setTouch(control, pressed) {
        if (pressed) this.onAnyGestureCallback?.();
        if (control === "useItem" && pressed && !this.touch.useItem) {
          this.itemPulse = true;
        }
        this.touch[control] = pressed;
      }
      sample() {
        let left = this.keys.has("ArrowLeft") || this.keys.has("KeyA") || this.touch.left;
        let right = this.keys.has("ArrowRight") || this.keys.has("KeyD") || this.touch.right;
        let throttle = this.keys.has("ArrowUp") || this.keys.has("KeyW") || this.touch.throttle;
        let brake = this.keys.has("ArrowDown") || this.keys.has("KeyS") || this.touch.brake;
        let drift = this.keys.has(settings.keys?"KeyE":"Space") || this.touch.drift;
        let useItem = this.itemPulse || this.keys.has(settings.keys?"Space":"KeyE") || this.touch.useItem;
        let steerAxis = (right ? 1 : 0) - (left ? 1 : 0);
        if (left || right) this.thumbSteering = false;
        if (steerAxis === 0 && this.thumbAxis !== 0) {
          this.thumbSteering = true;
          steerAxis = this.thumbAxis;
          left = steerAxis < 0;
          right = steerAxis > 0;
        }
        try {
          const pads = navigator.getGamepads ? navigator.getGamepads() : [];
          for (const pad of pads) {
            if (!pad) continue;
            const ax = pad.axes[0] ?? 0;
            if (Math.abs(ax) > 0.16) {
              this.thumbSteering = false;
              steerAxis = Math.max(-1, Math.min(1, ax));
              left = ax < -0.2;
              right = ax > 0.2;
            }
            if (pad.buttons[14]?.pressed) {
              this.thumbSteering = false;
              left = true;
              steerAxis = -1;
            }
            if (pad.buttons[15]?.pressed) {
              this.thumbSteering = false;
              right = true;
              steerAxis = 1;
            }
            if (pad.buttons[7]?.pressed || pad.buttons[0]?.pressed) {
              throttle = true;
            }
            if (pad.buttons[1]?.pressed || pad.buttons[6]?.pressed) {
              brake = true;
            }
            if (pad.buttons[settings.pad?4:5]?.pressed || pad.buttons[3]?.pressed) {
              drift = true;
            }
            const gpItem = Boolean(pad.buttons[2]?.pressed || pad.buttons[settings.pad?5:4]?.pressed);
            if (gpItem && !this.prevGamepadItem) {
              useItem = true;
            }
            this.prevGamepadItem = gpItem;
            const gpPause = Boolean(pad.buttons[9]?.pressed);
            if (gpPause && !this.prevGamepadPause) {
              this.onPauseCallback?.();
            }
            this.prevGamepadPause = gpPause;
            break;
          }
        } catch {
        }
        this.itemPulse = false;
        return {
          left,
          right,
          throttle,
          brake,
          drift,
          useItem,
          steerAxis,
          thumbSteering: this.thumbSteering
        };
      }
    };
  }
});

// src/platform.ts
function safeLocalGet(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return memoryStore.get(key) ?? null;
  }
}
function safeLocalSet(key, value) {
  memoryStore.set(key, value);
  try {
    window.localStorage.setItem(key, value);
  } catch {
  }
}
async function readKey(key) {
  const storage = window.pillowfort?.storage;
  try {
    if (storage?.get) {
      const res = await Promise.race([
        storage.get(key, null),
        new Promise((resolve) => setTimeout(() => resolve(null), 500))
      ]);
      if (res !== null && res !== void 0) return res;
    } else if (storage?.getItem) {
      const res = await Promise.race([
        Promise.resolve(storage.getItem(key)),
        new Promise((resolve) => setTimeout(() => resolve(null), 500))
      ]);
      if (typeof res === "string" && res.length > 0) {
        return JSON.parse(res);
      }
    }
  } catch {
  }
  const raw = safeLocalGet(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
async function loadSaveData() {
  try {
    const savedV5 = await readKey(STORAGE_KEY_V5), legacy= savedV5 ? null : await readKey("soda_bay_racers_v11");
    const rawV2 = savedV5 ?? (legacy && {...legacy,bestTimes:{}});
    if (rawV2 && typeof rawV2 === "object") {
      const bestTimes = {};
      const rawTimes = rawV2.bestTimes;
      if (rawTimes && typeof rawTimes === "object") {
        for (const cid of VALID_COURSES) {
          if (!savedV5 && cid === "soda_bay") continue;
          const val = rawTimes[cid];
          if (typeof val === "number" && Number.isFinite(val) && val > 0) {
            bestTimes[cid] = val;
          }
        }
      }
      const selectedCourse = VALID_COURSES.includes(rawV2.selectedCourse) ? rawV2.selectedCourse : "soda_bay";
      const selectedDriver = VALID_DRIVERS.includes(rawV2.selectedDriver) ? rawV2.selectedDriver : "otter";
      return {
        bestTimes,
        muted: Boolean(rawV2.muted),
        autoAccel: typeof rawV2.autoAccel === "boolean" ? rawV2.autoAccel : true,
        selectedCourse,
        selectedDriver,
        touchSteer: rawV2.touchSteer === "buttons" ? "buttons" : "swipe"
      };
    }
    const rawV1 = await readKey(STORAGE_KEY_V1);
    if (rawV1 && typeof rawV1 === "object") {
      return {
        bestTimes: {},
        muted: Boolean(rawV1.muted),
        autoAccel: true,
        selectedCourse: "soda_bay",
        selectedDriver: "otter",
        touchSteer: "swipe"
      };
    }
  } catch {
  }
  return { ...DEFAULT_SAVE, bestTimes: {} };
}
function persistSaveData(data) {
  const serialized = JSON.stringify(data);
  const storage = window.pillowfort?.storage;
  try {
    if (storage?.set) {
      Promise.resolve(storage.set(STORAGE_KEY_V5, data)).catch(() => {
      });
    } else if (storage?.setItem) {
      Promise.resolve(storage.setItem(STORAGE_KEY_V5, serialized)).catch(() => {
      });
    }
  } catch {
  }
  safeLocalSet(STORAGE_KEY_V5, serialized);
}
var memoryStore, STORAGE_KEY_V5, STORAGE_KEY_V2, STORAGE_KEY_V1, VALID_COURSES, VALID_DRIVERS, DEFAULT_SAVE;
var init_platform = __esm({
  "src/platform.ts"() {
    memoryStore = /* @__PURE__ */ new Map();
    STORAGE_KEY_V5 = "soda_bay_racers_v16";
    STORAGE_KEY_V2 = "soda_bay_racers_v2";
    STORAGE_KEY_V1 = "soda_bay_racers_v1";
    VALID_COURSES = [
      "soda_bay",
      "neon_pier",
      "lime_ridge",
      "slush_cavern",
      "sunset_orchard",
      "fizz_skyway",
      "crystal_quarry",
      "rainspill_run",
      "steamworks_sprint",
      "windmill_causeway"
    ];
    VALID_DRIVERS = [
      "otter",
      "puffer",
      "seal",
      "crab",
      "pelican",
      "seagull"
    ];
    DEFAULT_SAVE = {
      bestTimes: {},
      muted: false,
      autoAccel: true,
      selectedCourse: "soda_bay",
      selectedDriver: "otter",
      touchSteer: "swipe"
    };
  }
});

// src/renderer2d.ts
function normalize(v) {
  const len = Math.hypot(v.x, v.y, v.z) || 1;
  return { x: v.x / len, y: v.y / len, z: v.z / len };
}
function cross(a, b) {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x
  };
}
var OUTLINE, Renderer2D;
var init_renderer2d = __esm({
  "src/renderer2d.ts"() {
    init_challenge();
    init_drift();
    init_track();
    OUTLINE = "#14284B";
    Renderer2D = class {
      constructor(canvas, track) {
        __publicField(this, "canvas");
        __publicField(this, "ctx");
        __publicField(this, "track");
        __publicField(this, "width", 1280);
        __publicField(this, "height", 720);
        __publicField(this, "camPos", { x: 0, y: 8, z: 55 });
        __publicField(this, "camLook", { x: 0, y: 3, z: 25 });
        __publicField(this, "camInitialized", false);
        __publicField(this, "particles", []);
        this.canvas = canvas;
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Canvas2D context unavailable");
        this.ctx = ctx;
        this.track = track;
      }
      setTrack(track) {
        this.track = track;
        this.camInitialized = false;
        this.particles = [];
      }
      resize(width, height) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        this.width = Math.max(1, width);
        this.height = Math.max(1, height);
        this.canvas.width = Math.round(this.width * dpr);
        this.canvas.height = Math.round(this.height * dpr);
        this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      buildCamera(state, dt, alpha) {
        const player = state.racers[0];
        const px = player.prevPos.x + (player.pos.x - player.prevPos.x) * alpha;
        const py = player.prevPos.y + (player.pos.y - player.prevPos.y) * alpha;
        const pz = player.prevPos.z + (player.pos.z - player.prevPos.z) * alpha;
        const len = this.track.length;
        let ds = player.s - player.prevS;
        if (ds > len * 0.5) ds -= len;
        else if (ds < -len * 0.5) ds += len;
        const interpS = player.prevS + ds * alpha;
        const interpLat = player.prevLateral + (player.lateral - player.prevLateral) * alpha;
        const sp = sampleRacingTrack(this.track, interpS, player.onDockCut);
        let desiredPos;
        let desiredLook;
        let fovDeg = 62;
        if (state.screen === "title") {
          const ang = Math.sin(state.time * 0.45) * 0.32 + 0.55;
          const dist = 5.8;
          desiredPos = {
            x: px + Math.sin(player.yaw + ang) * dist,
            y: py + 2.5,
            z: pz + Math.cos(player.yaw + ang) * dist
          };
          desiredLook = { x: px, y: py + 1, z: pz };
          fovDeg = 54;
        } else {
          const backDist = 8.4 + state.fovKick * 1.1;
          const driftOff = player.driftDir * player.driftSlip * 0.5;
          const velLatLead = Math.max(-0.5, Math.min(0.5, -player.lateralVel * 0.07));
          const latOff = driftOff + velLatLead;
          desiredPos = {
            x: px - sp.tangent.x * backDist + sp.right.x * latOff,
            y: py + 4.7 - sp.tangent.y * 1.5,
            z: pz - sp.tangent.z * backDist + sp.right.z * latOff
          };
          const lane = player.onDockCut ? this.track.linkAt(interpS)?.lane ?? 0 : 0;
          const ahead = racingWorld(this.track, interpS + 18, lane + (interpLat - lane) * 0.52, 1.35, player.onDockCut);
          desiredLook = ahead;
          fovDeg = 62 + state.fovKick * 9;
        }
        const jumpDist = Math.hypot(
          desiredPos.x - this.camPos.x,
          desiredPos.y - this.camPos.y,
          desiredPos.z - this.camPos.z
        );
        const snap = !this.camInitialized || jumpDist > 25;
        const posRate = snap ? 1 : 1 - Math.exp(-12 * dt);
        const lookRate = snap ? 1 : 1 - Math.exp(-11 * dt);
        this.camPos.x += (desiredPos.x - this.camPos.x) * posRate;
        this.camPos.y += (desiredPos.y - this.camPos.y) * posRate;
        this.camPos.z += (desiredPos.z - this.camPos.z) * posRate;
        this.camLook.x += (desiredLook.x - this.camLook.x) * lookRate;
        this.camLook.y += (desiredLook.y - this.camLook.y) * lookRate;
        this.camLook.z += (desiredLook.z - this.camLook.z) * lookRate;
        this.camInitialized = true;
        const shakeX = state.cameraShake > 0 ? (Math.random() - 0.5) * state.cameraShake * 0.45 : 0;
        const shakeY = state.cameraShake > 0 ? (Math.random() - 0.5) * state.cameraShake * 0.35 : 0;
        const pos = { x: this.camPos.x + shakeX, y: this.camPos.y + shakeY, z: this.camPos.z };
        const fwd = normalize({
          x: this.camLook.x - pos.x,
          y: this.camLook.y - pos.y,
          z: this.camLook.z - pos.z
        });
        const right = normalize(cross(fwd, { x: 0, y: 1, z: 0 }));
        const up = normalize(cross(right, fwd));
        const fovRad = fovDeg * Math.PI / 180;
        const focal = this.height * 0.5 / Math.tan(fovRad * 0.5);
        return { pos, fwd, right, up, focal, cx: this.width * 0.5, cy: this.height * 0.5 };
      }
      project(cam, p) {
        const dx = p.x - cam.pos.x;
        const dy = p.y - cam.pos.y;
        const dz = p.z - cam.pos.z;
        const depth = dx * cam.fwd.x + dy * cam.fwd.y + dz * cam.fwd.z;
        if (depth <= 0.6) return null;
        const rx = dx * cam.right.x + dy * cam.right.y + dz * cam.right.z;
        const ry = dx * cam.up.x + dy * cam.up.y + dz * cam.up.z;
        const scale = cam.focal / depth;
        return {
          x: cam.cx + rx * scale,
          y: cam.cy - ry * scale,
          depth,
          scale
        };
      }
      render(state, dt, alpha = 1) {
        const a = Math.max(0, Math.min(1, alpha));
        const ctx = this.ctx;
        const w = this.width;
        const h = this.height;
        const cam = this.buildCamera(state, dt, a);
        const pal = this.track.meta.palette;
        const horizonY = Math.max(h * 0.16, Math.min(h * 0.62, cam.cy + cam.fwd.y * cam.focal * 0.95));
        const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
        skyGrad.addColorStop(0, pal.skyTop);
        skyGrad.addColorStop(0.65, pal.skyMid);
        skyGrad.addColorStop(1, pal.skyHorizon);
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, w, horizonY + 2);
        const camYaw = Math.atan2(cam.fwd.x, cam.fwd.z);
        const sunX = ((camYaw * 0.6 + 0.4) % 1 + 1) % 1;
        const sunPx = sunX * w;
        const sunPy = this.track.id === "sunset_orchard" ? horizonY * 0.68 : horizonY * 0.36;
        const sunR = this.track.id === "sunset_orchard" ? 52 : 34;
        ctx.fillStyle = "rgba(255, 230, 109, 0.32)";
        ctx.beginPath();
        ctx.arc(sunPx, sunPy, sunR * 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = this.track.id === "neon_pier" ? "#FF7AE5" : this.track.id === "slush_cavern" ? "#A8F5FF" : "#FFE66D";
        ctx.beginPath();
        ctx.arc(sunPx, sunPy, sunR, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = this.track.id === "neon_pier" ? "rgba(120,95,180,0.55)" : "rgba(255,255,255,0.88)";
        for (let i = 0; i < 5; i++) {
          const cx = (((i * 0.23 - camYaw * 0.16 + state.time * 4e-3) % 1.2 + 1.2) % 1.2 - 0.1) * w;
          const cy = horizonY * (0.28 + i % 3 * 0.18);
          const r = 18 + i % 2 * 8;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.arc(cx - r * 0.85, cy + 5, r * 0.72, 0, Math.PI * 2);
          ctx.arc(cx + r * 0.85, cy + 4, r * 0.78, 0, Math.PI * 2);
          ctx.fill();
        }
        const groundGrad = ctx.createLinearGradient(0, horizonY, 0, h);
        groundGrad.addColorStop(0, pal.hasWater ? pal.waterColor : pal.groundColor);
        groundGrad.addColorStop(1, pal.hasWater ? "#144B73" : pal.groundAccent);
        ctx.fillStyle = groundGrad;
        ctx.fillRect(0, horizonY, w, h - horizonY);
        if (pal.hasWater) {
          ctx.fillStyle = pal.waterWaveColor;
          for (let row = 0; row < 8; row++) {
            const t = (row + 1) / 9;
            const wy = horizonY + t * t * (h - horizonY) * 0.88;
            const segW = 24 + t * 48;
            for (let k = 0; k < 7; k++) {
              const wx = (((k * 0.18 + row * 0.07 - camYaw * 0.35 + state.time * 0.015) % 1.1 + 1.1) % 1.1 - 0.05) * w;
              ctx.fillRect(wx, wy, segW, 3 + t * 3);
            }
          }
        }
        this.drawTrackSurface(cam, state);
        for (const sk of state.skids) {
          const p = this.project(cam, { x: sk.x, y: sk.y, z: sk.z });
          if (!p || p.depth > 110) continue;
          ctx.save();
          ctx.globalAlpha = Math.max(0.1, sk.alpha);
          ctx.fillStyle = sk.color;
          ctx.beginPath();
          ctx.ellipse(p.x, p.y, Math.max(2, sk.width * p.scale * 0.65), Math.max(1.5, sk.length * p.scale * 0.28), 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        this.updateParticles(state, dt);
        const drawList = [];
        for(const ob of state.challenge?[]:this.track.hazards.list){
          const lap=state.fixedEvents?1:state.playerLap;
          const lane=ob.lane(state.raceTime,lap);
          const p=this.project(cam,this.track.at(ob.s,lane,ob.height(state.raceTime,lap)+.14));
          if(!p||p.depth>135||p.depth<.5)continue;
          drawList.push({depth:p.depth,draw:()=>{
            const radius=Math.max(2,p.scale*(ob.width||1.3));
            ctx.save();ctx.translate(p.x,p.y);
            ctx.fillStyle=({wave:"#2de2ff",pool:"#57bdea",crack:"#17377b",lift:"#39ffb5",flag:"#ffdf14"})[ob.kind]||"#e45736";
            ctx.strokeStyle="white";ctx.lineWidth=Math.max(1,radius*.05);
            ctx.beginPath();
            if(["pool","crack","wave","lift"].includes(ob.kind))ctx.ellipse(0,0,radius,radius*.27,0,0,2*Math.PI);
            else if(["rock","orb"].includes(ob.kind))ctx.arc(0,-radius*.7,radius*.7,0,2*Math.PI);
            else ctx.rect(-radius*.8,-radius*1.1,radius*1.6,radius*1.1);
            ctx.fill();ctx.stroke();ctx.restore();
          }});
        }
        for (const prop of this.track.scenery) {
          const p = this.project(cam, prop.pos);
          if (!p || p.depth > 240 || p.x < -220 || p.x > w + 220) continue;
          drawList.push({
            depth: p.depth,
            draw: () => this.drawSceneryProp(prop, p, state.time)
          });
        }
        for (const sign of this.track.turnSigns) {
          const p = this.project(cam, sign.pos);
          if (!p || p.depth > 155 || p.x < -120 || p.x > w + 120) continue;
          drawList.push({
            depth: p.depth,
            draw: () => this.drawTurnSign(sign, p)
          });
        }
        for (const box of state.itemBoxes) {
          if (!box.active) continue;
          const bobPos = {
            x: box.pos.x,
            y: box.pos.y + Math.sin(state.time * 3.5 + box.id) * 0.22,
            z: box.pos.z
          };
          const p = this.project(cam, bobPos);
          if (!p || p.depth > 135 || p.x < -80 || p.x > w + 80) continue;
          drawList.push({
            depth: p.depth,
            draw: () => this.drawItemCap(p, state.time + box.id)
          });
        }
        for (const vent of this.track.steamVents) {
          const p = this.project(cam, vent.pos);
          if (!p || p.depth > 140 || p.x < -100 || p.x > w + 100) continue;
          const phase = getSteamVentPhase(vent, state.time);
          drawList.push({
            depth: p.depth,
            draw: () => {
              const r = p.scale * vent.radius * 0.55;
              ctx.save();
              ctx.translate(p.x, p.y);
              ctx.fillStyle = phase === "telegraph" ? "#FFB703" : phase === "active" ? "#FF5A36" : "#334155";
              ctx.beginPath();
              ctx.ellipse(0, 0, r, r * 0.35, 0, 0, Math.PI * 2);
              ctx.fill();
              if (phase === "active") {
                ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
                ctx.beginPath();
                ctx.ellipse(0, -r * 1.4, r * 0.85, r * 1.5, 0, 0, Math.PI * 2);
                ctx.fill();
              }
              ctx.restore();
            }
          });
        }
        for (const gate of state.speedGates) {
          const p = this.project(cam, gate.pos);
          if (!p || p.depth > 140 || p.x < -100 || p.x > w + 100) continue;
          drawList.push({
            depth: p.depth,
            draw: () => {
              const s = p.scale;
              ctx.save();
              ctx.translate(p.x, p.y);
              ctx.strokeStyle = "#38D9C0";
              ctx.lineWidth = Math.max(3, s * 0.35);
              ctx.beginPath();
              ctx.arc(0, 0, s * 2.2, Math.PI, 0);
              ctx.stroke();
              ctx.restore();
            }
          });
        }
        for (const trap of state.traps) {
          const p = this.project(cam, trap.pos);
          if (!p || p.depth > 125 || p.x < -80 || p.x > w + 80) continue;
          drawList.push({
            depth: p.depth,
            draw: () => trap.kind === "sticky_soda" ? this.drawStickyPuddle(p) : this.drawTrap(p, state.time + trap.id)
          });
        }
        const trial = state.challenge;
        if (trial) {
          const spec = CHALLENGES[trial.id];
          for (const [fraction, finish] of [[spec.start, false], [spec.end, true]]) {
            const s = fraction * this.track.length;
            const half = sampleTrack(this.track, s).halfWidth - 0.3;
            for (let i = 0; i < 12; i++) {
              const a2 = -half + 2 * half * i / 12, b = -half + 2 * half * (i + 1) / 12;
              const lane = [
                trackToWorld(this.track, s, a2, 0.06),
                trackToWorld(this.track, s, b, 0.06),
                trackToWorld(this.track, s + 0.85, b, 0.06),
                trackToWorld(this.track, s + 0.85, a2, 0.06)
              ];
              const p = lane.map((v) => this.project(cam, v));
              if (p.every((x) => !!x && x.depth < 170)) {
                drawList.push({ depth: p[0].depth, draw: () => this.fillQuad(
                  p[0].x,
                  p[0].y,
                  p[1].x,
                  p[1].y,
                  p[2].x,
                  p[2].y,
                  p[3].x,
                  p[3].y,
                  finish ? i % 2 ? "#fff7df" : "#173354" : spec.color
                ) });
              }
            }
          }
          }
        {
          const ghost = trial?.ghostPose ?? state.ghostPose, player = state.racers[0];
          if (ghost && (state.screen === "playing" || state.screen === "paused") && Math.hypot(ghost.x - player.pos.x, ghost.z - player.pos.z) > 0.65) {
            const p = this.project(cam, ghost);
            if (p && p.depth < 155) drawList.push({ depth: p.depth, draw: () => {
              ctx.save();
              ctx.translate(p.x, p.y);
              const u = Math.max(2, p.scale);
              ctx.fillStyle = GHOST_COLOR;
              ctx.globalAlpha = 0.48;
              ctx.beginPath();
              ctx.ellipse(0, -0.33 * u, 1.22 * u, 0.58 * u, 0, 0, Math.PI * 2);
              ctx.fill();
              ctx.globalAlpha = 0.76;
              ctx.strokeStyle = "#e8fcff";
              ctx.lineWidth = Math.max(1, u * 0.1);
              ctx.stroke();
              ctx.beginPath();
              ctx.arc(0, -0.94 * u, 0.45 * u, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = "#257fbc";
              ctx.fillRect(-1.16 * u, -0.35 * u, 0.42 * u, 0.57 * u);
              ctx.fillRect(0.74 * u, -0.35 * u, 0.42 * u, 0.57 * u);
              ctx.restore();
            } });
          }
        }
        for (const r of state.racers) {
          if(r.out)continue;
          const ipos = {
            x: r.prevPos.x + (r.pos.x - r.prevPos.x) * a,
            y: r.prevPos.y + (r.pos.y - r.prevPos.y) * a,
            z: r.prevPos.z + (r.pos.z - r.prevPos.z) * a
          };
          const p = this.project(cam, ipos);
          if (!p || p.depth > 180 || p.x < -160 || p.x > w + 160) continue;
          drawList.push({
            depth: p.depth,
            draw: () => this.drawKart(r, p, state.time, state.screen === "title")
          });
        }
        for (const pt of this.particles) {
          const p = this.project(cam, pt.pos);
          if (!p || p.depth > 120) continue;
          drawList.push({
            depth: p.depth,
            draw: () => {
              const rad = Math.max(2, pt.size * p.scale * (pt.life / pt.maxLife));
              ctx.fillStyle = pt.color;
              ctx.beginPath();
              ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
              ctx.fill();
            }
          });
        }
        drawList.sort((a2, b) => b.depth - a2.depth);
        for (const item of drawList) {
          item.draw();
        }
      }
      drawTrackSurface(cam, state) {
        const ctx = this.ctx;
        const pal = this.track.meta.palette;
        const player = state.racers[0];
        const samples = this.track.samples;
        const n = samples.length;
        const baseIdx = Math.floor(player.s / this.track.sampleStep);
        const quads = [];
        const backSteps = state.screen === "title" ? 14 : 6;
        const fwdSteps = 78;
        for (let offset = -backSteps; offset <= fwdSteps; offset++) {
          const i0 = ((baseIdx + offset) % n + n) % n;
          const i1 = (i0 + 1) % n;
          const a = samples[i0];
          const b = samples[i1];
          const wA = a.halfWidth;
          const wB = b.halfWidth;
          const cA = wA + 0.95;
          const cB = wB + 0.95;
          const aL = this.project(cam, { x: a.pos.x - a.right.x * wA, y: a.pos.y - a.right.y * wA, z: a.pos.z - a.right.z * wA });
          const aR = this.project(cam, { x: a.pos.x + a.right.x * wA, y: a.pos.y + a.right.y * wA, z: a.pos.z + a.right.z * wA });
          const bL = this.project(cam, { x: b.pos.x - b.right.x * wB, y: b.pos.y - b.right.y * wB, z: b.pos.z - b.right.z * wB });
          const bR = this.project(cam, { x: b.pos.x + b.right.x * wB, y: b.pos.y + b.right.y * wB, z: b.pos.z + b.right.z * wB });
          if (!aL || !aR || !bL || !bR) continue;
          const avgDepth = (aL.depth + aR.depth + bL.depth + bR.depth) * 0.25;
          if (avgDepth > 190) continue;
          const aCL = this.project(cam, { x: a.pos.x - a.right.x * cA, y: a.pos.y - a.right.y * cA, z: a.pos.z - a.right.z * cA }) ?? aL;
          const aCR = this.project(cam, { x: a.pos.x + a.right.x * cA, y: a.pos.y + a.right.y * cA, z: a.pos.z + a.right.z * cA }) ?? aR;
          const bCL = this.project(cam, { x: b.pos.x - b.right.x * cB, y: b.pos.y - b.right.y * cB, z: b.pos.z - b.right.z * cB }) ?? bL;
          const bCR = this.project(cam, { x: b.pos.x + b.right.x * cB, y: b.pos.y + b.right.y * cB, z: b.pos.z + b.right.z * cB }) ?? bR;
          quads.push({
            depth: avgDepth,
            idx: i0,
            s: a.s,
            aL,
            aR,
            bL,
            bR,
            aCL,
            aCR,
            bCL,
            bCR,
            isBridge: a.zone === "bridge",
            surface: a.surface,
            isFinish: i0 <= 1 || i0 >= n - 1
          });
        }
        for(const d of this.track.links){
          for (let i = 0; i < d.samples.length - 2; i += 2) {
            const a = d.samples[i], b = d.samples[i + 2];
            const at = (m, x) => this.project(cam, racingWorld(this.track, m.s, d.lane + x, 0.09, true));
            const w = d.halfWidth;
            const aL = at(a, -w), aR = at(a, w), bL = at(b, -w), bR = at(b, w);
            if (!aL || !aR || !bL || !bR) continue;
            const depth = (aL.depth + aR.depth + bL.depth + bR.depth) / 4;
            if (depth > 185) continue;
            quads.push({
              depth,
              idx: i,
              s: a.s,
              aL,
              aR,
              bL,
              bR,
              aCL: at(a, -w - 0.22) ?? aL,
              aCR: at(a, w + 0.22) ?? aR,
              bCL: at(b, -w - 0.22) ?? bL,
              bCR: at(b, w + 0.22) ?? bR,
              isBridge: true,
              isDockCut: true,
              surface: "asphalt",
              isFinish: false
            });
          }
        }
        quads.sort((a, b) => b.depth - a.depth);
        for (const q of quads) {
          const alt = Math.floor(q.idx / 2) % 2 === 0;
          if (!q.isBridge) {
            const padL = (q.aR.x - q.aL.x) * 0.42;
            const padB = (q.bR.x - q.bL.x) * 0.42;
            this.fillQuad(
              q.aCL.x - padL,
              q.aCL.y,
              q.aCR.x + padL,
              q.aCR.y,
              q.bCR.x + padB,
              q.bCR.y,
              q.bCL.x - padB,
              q.bCL.y,
              pal.vergeColor
            );
          }
          const curbColor = q.isDockCut ? "#30e4bd" : q.isBridge ? alt ? "#8B5A2B" : "#A46D38" : alt ? pal.curbPrimary : pal.curbSecondary;
          this.fillQuad(q.aCL.x, q.aCL.y, q.aL.x, q.aL.y, q.bL.x, q.bL.y, q.bCL.x, q.bCL.y, curbColor);
          this.fillQuad(q.aR.x, q.aR.y, q.aCR.x, q.aCR.y, q.bCR.x, q.bCR.y, q.bR.x, q.bR.y, curbColor);
          let roadColor;
          if (q.isFinish) roadColor = "#FFFDF7";
          else if (q.isBridge) roadColor = alt ? "#D89B5C" : "#C38343";
          else if (q.surface === "dirt") roadColor = alt ? "#BA7F48" : "#A8703D";
          else roadColor = alt ? pal.roadColor : pal.roadAltColor;
          this.fillQuad(q.aL.x, q.aL.y, q.aR.x, q.aR.y, q.bR.x, q.bR.y, q.bL.x, q.bL.y, roadColor);
          for (const patch of q.isDockCut ? [] : this.track.surfacePatches) {
            if (q.s >= patch.sStart && q.s <= patch.sEnd) {
              const t0 = (patch.latMin + 1) * 0.5;
              const t1 = (patch.latMax + 1) * 0.5;
              const patchCol = patch.surface === "wet" ? "rgba(69, 200, 245, 0.55)" : patch.surface === "ice" ? "rgba(168, 245, 255, 0.72)" : "rgba(186, 127, 72, 0.85)";
              this.fillQuad(
                q.aL.x + (q.aR.x - q.aL.x) * t0,
                q.aL.y + (q.aR.y - q.aL.y) * t0,
                q.aL.x + (q.aR.x - q.aL.x) * t1,
                q.aL.y + (q.aR.y - q.aL.y) * t1,
                q.bL.x + (q.bR.x - q.bL.x) * t1,
                q.bL.y + (q.bR.y - q.bL.y) * t1,
                q.bL.x + (q.bR.x - q.bL.x) * t0,
                q.bL.y + (q.bR.y - q.bL.y) * t0,
                patchCol
              );
            }
          }
          for (const strip of q.isDockCut ? [] : this.track.boostStrips) {
            if (q.s >= strip.sStart && q.s <= strip.sEnd) {
              const t0 = (strip.latMin + 1) * 0.5;
              const t1 = (strip.latMax + 1) * 0.5;
              const stripCol = strip.kind === "boost_pad" ? alt ? "rgba(0, 229, 255, 0.82)" : "rgba(255, 217, 61, 0.85)" : "rgba(0, 229, 255, 0.34)";
              this.fillQuad(
                q.aL.x + (q.aR.x - q.aL.x) * t0,
                q.aL.y + (q.aR.y - q.aL.y) * t0,
                q.aL.x + (q.aR.x - q.aL.x) * t1,
                q.aL.y + (q.aR.y - q.aL.y) * t1,
                q.bL.x + (q.bR.x - q.bL.x) * t1,
                q.bL.y + (q.bR.y - q.bL.y) * t1,
                q.bL.x + (q.bR.x - q.bL.x) * t0,
                q.bL.y + (q.bR.y - q.bL.y) * t0,
                stripCol
              );
            }
          }
          if (q.isFinish) {
            const cols = 6;
            for (let c = 0; c < cols; c++) {
              if ((c + q.idx) % 2 !== 0) continue;
              const t0 = c / cols;
              const t1 = (c + 1) / cols;
              this.fillQuad(
                q.aL.x + (q.aR.x - q.aL.x) * t0,
                q.aL.y + (q.aR.y - q.aL.y) * t0,
                q.aL.x + (q.aR.x - q.aL.x) * t1,
                q.aL.y + (q.aR.y - q.aL.y) * t1,
                q.bL.x + (q.bR.x - q.bL.x) * t1,
                q.bL.y + (q.bR.y - q.bL.y) * t1,
                q.bL.x + (q.bR.x - q.bL.x) * t0,
                q.bL.y + (q.bR.y - q.bL.y) * t0,
                OUTLINE
              );
            }
          } else if (!q.isBridge && q.surface !== "dirt" && alt) {
            const t0 = 0.48;
            const t1 = 0.52;
            this.fillQuad(
              q.aL.x + (q.aR.x - q.aL.x) * t0,
              q.aL.y + (q.aR.y - q.aL.y) * t0,
              q.aL.x + (q.aR.x - q.aL.x) * t1,
              q.aL.y + (q.aR.y - q.aL.y) * t1,
              q.bL.x + (q.bR.x - q.bL.x) * t1,
              q.bL.y + (q.bR.y - q.bL.y) * t1,
              q.bL.x + (q.bR.x - q.bL.x) * t0,
              q.bL.y + (q.bR.y - q.bL.y) * t0,
              pal.curbSecondary
            );
          }
          if (q.idx % 4 === 0) {
            const postH = q.aCL.scale * 1.1;
            const postW = Math.max(2, q.aCL.scale * 0.22);
            ctx.fillStyle = q.isBridge ? "#8B5A2B" : pal.railAccent;
            ctx.fillRect(q.aCL.x - postW * 0.5, q.aCL.y - postH, postW, postH);
            ctx.fillRect(q.aCR.x - postW * 0.5, q.aCR.y - postH, postW, postH);
          }
        }
      }
      fillQuad(x1, y1, x2, y2, x3, y3, x4, y4, color) {
        const ctx = this.ctx;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.lineTo(x3, y3);
        ctx.lineTo(x4, y4);
        ctx.closePath();
        ctx.fill();
      }
      drawTurnSign(sign, p) {
        const ctx = this.ctx;
        const s = p.scale;
        const bw = s * 2.8;
        const bh = s * 2.2;
        const postH = s * 3;
        if (bw < 4) return;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.fillStyle = OUTLINE;
        ctx.fillRect(-s * 0.16, -postH, s * 0.32, postH);
        const by = -postH - bh * 0.75;
        ctx.fillStyle = "#FFD93D";
        ctx.strokeStyle = OUTLINE;
        ctx.lineWidth = Math.max(1.5, s * 0.16);
        ctx.beginPath();
        ctx.roundRect(-bw * 0.5, by, bw, bh, s * 0.28);
        ctx.fill();
        ctx.stroke();
        ctx.translate(0, by + bh * 0.5);
        if (sign.dir < 0) ctx.scale(-1, 1);
        ctx.fillStyle = "#FF5A36";
        ctx.beginPath();
        ctx.moveTo(-bw * 0.25, -bh * 0.28);
        ctx.lineTo(bw * 0.05, -bh * 0.28);
        ctx.lineTo(bw * 0.32, 0);
        ctx.lineTo(bw * 0.05, bh * 0.28);
        ctx.lineTo(-bw * 0.25, bh * 0.28);
        ctx.lineTo(0, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      drawSceneryProp(prop, p, time) {
        const ctx = this.ctx;
        const s = p.scale * prop.scale;
        if (s < 1.2) return;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.strokeStyle = OUTLINE;
        ctx.lineWidth = Math.max(1.2, Math.min(4.5, s * 0.14));
        if (prop.kind === "gantry" || prop.kind === "neon_arch") {
          const halfSpan = s * 9.2;
          const h = s * 10;
          const pw = s * 1.1;
          ctx.fillStyle = prop.color;
          ctx.fillRect(-halfSpan - pw * 0.5, -h, pw, h);
          ctx.strokeRect(-halfSpan - pw * 0.5, -h, pw, h);
          ctx.fillRect(halfSpan - pw * 0.5, -h, pw, h);
          ctx.strokeRect(halfSpan - pw * 0.5, -h, pw, h);
          ctx.fillStyle = prop.accent || "#FFD93D";
          ctx.fillRect(-halfSpan - pw * 0.6, -h, halfSpan * 2 + pw * 1.2, s * 1.8);
          ctx.strokeRect(-halfSpan - pw * 0.6, -h, halfSpan * 2 + pw * 1.2, s * 1.8);
        } else if (prop.kind === "bay_flags") {
          ctx.fillStyle = OUTLINE;
          ctx.fillRect(-s * 0.1, -s * 4.8, s * 0.2, s * 4.8);
          ctx.fillStyle = prop.color;
          ctx.beginPath();
          ctx.moveTo(0, -s * 4.8);
          ctx.lineTo(s * 1.6, -s * 4.4);
          ctx.lineTo(0, -s * 3.8);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else if (prop.kind === "dock_portal") {
          ctx.fillStyle = prop.color;
          ctx.fillRect(-s * 4.95, -s * 5.25, s * 0.42, s * 5.25);
          ctx.fillRect(-s * 4.95, -s * 5.25, s * 8.1, s * 0.28);
          ctx.fillStyle = OUTLINE;
          ctx.fillRect(-s * 3.2, -s * 5.13, s * 6.4, s * 0.9);
          ctx.fillStyle = "#6bffe0";
          ctx.textAlign = "center";
          ctx.font = `bold ${Math.max(7, s * 0.52)}px system-ui`;
          ctx.fillText("\u25C6 SHORTCUT", 0, -s * 4.5);
        } else if (prop.kind === "crane") {
          ctx.fillStyle = prop.color;
          ctx.fillRect(-s * 1.2, -s * 20, s * 2.4, s * 20);
          ctx.strokeRect(-s * 1.2, -s * 20, s * 2.4, s * 20);
          const sway = Math.sin(time * 0.6 + (prop.animPhase ?? 0)) * s * 3.5;
          ctx.fillStyle = prop.accent || "#00F0FF";
          ctx.fillRect(-s * 2, -s * 20, s * 14 + sway, s * 1.6);
          ctx.strokeRect(-s * 2, -s * 20, s * 14 + sway, s * 1.6);
        } else if (prop.kind === "crystal") {
          ctx.fillStyle = prop.color;
          for (const [ox, w, h] of [[0, 2.2, 7.2], [-1.6, 1.6, 4.8], [1.6, 1.6, 5.2]]) {
            ctx.beginPath();
            ctx.moveTo((ox - w * 0.5) * s, 0);
            ctx.lineTo((ox + w * 0.5) * s, 0);
            ctx.lineTo(ox * s, -h * s);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          }
        } else if (prop.kind === "cave_arch") {
          ctx.strokeStyle = prop.color;
          ctx.lineWidth = Math.max(4, s * 2.2);
          ctx.beginPath();
          ctx.arc(0, 0, s * 11, Math.PI, 0);
          ctx.stroke();
        } else if (prop.kind === "pine") {
          ctx.fillStyle = "#7F4F24";
          ctx.fillRect(-s * 0.45, -s * 3, s * 0.9, s * 3);
          ctx.fillStyle = prop.color;
          for (const [y, w, h] of [[2.5, 3.4, 4.4], [5.4, 2.7, 3.8], [7.8, 1.9, 3]]) {
            ctx.beginPath();
            ctx.moveTo(-w * s, -y * s);
            ctx.lineTo(w * s, -y * s);
            ctx.lineTo(0, -(y + h) * s);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          }
        } else if (prop.kind === "citrus_tree") {
          ctx.fillStyle = "#8B5A2B";
          ctx.fillRect(-s * 0.45, -s * 4.2, s * 0.9, s * 4.2);
          ctx.fillStyle = prop.color;
          ctx.beginPath();
          ctx.arc(0, -s * 5.6, s * 2.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = prop.accent || "#FF9F1C";
          for (const [fx, fy] of [[-1.1, -6.1], [1.2, -5.2], [0.1, -6.8]]) {
            ctx.beginPath();
            ctx.arc(fx * s, fy * s, s * 0.45, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (prop.kind === "windmill") {
          ctx.fillStyle = prop.color;
          ctx.fillRect(-s * 2.5, -s * 14, s * 5, s * 14);
          ctx.strokeRect(-s * 2.5, -s * 14, s * 5, s * 14);
          ctx.save();
          ctx.translate(0, -s * 12);
          ctx.rotate(time * 0.85);
          ctx.fillStyle = prop.accent || "#FF9F43";
          for (let i = 0; i < 4; i++) {
            ctx.rotate(Math.PI / 2);
            ctx.fillRect(-s * 0.5, 0, s * 1, s * 5.6);
            ctx.strokeRect(-s * 0.5, 0, s * 1, s * 5.6);
          }
          ctx.restore();
        } else if (prop.kind === "lighthouse") {
          const totalH = s * 22;
          const sh = totalH / 5;
          for (let i = 0; i < 5; i++) {
            const wBot = s * (6.2 - i * 0.65);
            const wTop = s * (6.2 - (i + 1) * 0.65);
            ctx.fillStyle = i % 2 === 0 ? "#FFFDF7" : "#FF5E4D";
            ctx.beginPath();
            ctx.moveTo(-wBot * 0.5, -i * sh);
            ctx.lineTo(wBot * 0.5, -i * sh);
            ctx.lineTo(wTop * 0.5, -(i + 1) * sh);
            ctx.lineTo(-wTop * 0.5, -(i + 1) * sh);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          }
          ctx.fillStyle = "#FFE66D";
          ctx.fillRect(-s * 1.4, -totalH - s * 2.2, s * 2.8, s * 2.2);
          ctx.strokeRect(-s * 1.4, -totalH - s * 2.2, s * 2.8, s * 2.2);
        } else if (prop.kind === "palm") {
          ctx.fillStyle = "#C68642";
          ctx.fillRect(-s * 0.5, -s * 8.2, s * 1, s * 8.2);
          ctx.fillStyle = "#2ECC71";
          for (const ang of [-2.5, -1.8, -1.1, -0.5, 0.2]) {
            ctx.beginPath();
            ctx.ellipse(Math.cos(ang) * s * 2.4, -s * 8.2 + Math.sin(ang) * s * 1.2, s * 2.4, s * 0.75, ang, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }
        } else {
          ctx.fillStyle = prop.color;
          ctx.beginPath();
          ctx.roundRect(-s * 2.4, -s * 4.5, s * 4.8, s * 4.5, s * 0.6);
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
      }
      drawItemCap(p, t) {
        const ctx = this.ctx;
        const r = p.scale * 0.9;
        if (r < 3) return;
        const spin = 0.55 + Math.abs(Math.cos(t * 3.2)) * 0.45;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.fillStyle = "rgba(255, 217, 61, 0.35)";
        ctx.beginPath();
        ctx.arc(0, 0, r * 1.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.scale(spin, 1);
        ctx.fillStyle = "#FFD93D";
        ctx.strokeStyle = OUTLINE;
        ctx.lineWidth = Math.max(1.5, r * 0.16);
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#FF6B4A";
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.52, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      drawTrap(p, t) {
        const ctx = this.ctx;
        const r = p.scale * 0.72;
        if (r < 3) return;
        const wob = 1 + Math.sin(t * 9) * 0.08;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.scale(wob, 1 / wob);
        ctx.strokeStyle = OUTLINE;
        ctx.lineWidth = Math.max(1.2, r * 0.14);
        for (const [ox, oy, sr] of [
          [-r * 0.55, r * 0.1, r * 0.65],
          [r * 0.52, r * 0.12, r * 0.62],
          [0, -r * 0.25, r * 0.8]
        ]) {
          ctx.fillStyle = "rgba(92, 238, 230, 0.85)";
          ctx.beginPath();
          ctx.arc(ox, oy, sr, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#FFFFFF";
          ctx.beginPath();
          ctx.arc(ox - sr * 0.3, oy - sr * 0.3, sr * 0.22, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      drawStickyPuddle(p) {
        const ctx = this.ctx;
        const r = p.scale * 1.45;
        if (r < 3) return;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.fillStyle = "rgba(155, 93, 229, 0.82)";
        ctx.strokeStyle = OUTLINE;
        ctx.lineWidth = Math.max(1.2, r * 0.08);
        ctx.beginPath();
        ctx.ellipse(0, 0, r, r * 0.34, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "rgba(255, 209, 102, 0.75)";
        ctx.beginPath();
        ctx.ellipse(-r * 0.25, -r * 0.04, r * 0.26, r * 0.1, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      drawKart(r, p, time, isTitle) {
        const ctx = this.ctx;
        const s = p.scale;
        if (s < 3) return;
        const bounce = Math.abs(Math.sin(r.bouncePhase)) * (r.speed > 2 ? s * 0.12 : s * 0.04);
        const tilt = r.roll + (r.spinoutTimer > 0 ? Math.sin(r.spinoutAngle) * 0.35 : 0);
        const cfg = r.config;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.fillStyle = "rgba(20, 40, 75, 0.34)";
        ctx.beginPath();
        ctx.ellipse(0, 0, s * 1.48, s * 0.44, 0, 0, Math.PI * 2);
        ctx.fill();
        if (r.boostTimer > 0 || r.driftBoostTimer > 0) {
          const fLen = s * (1.1 + Math.sin(time * 40) * 0.25);
          ctx.fillStyle = "#FFF6E0";
          ctx.beginPath();
          ctx.arc(0, -s * 0.55, fLen * 0.55, 0, Math.PI * 2);
          ctx.fill();
        }
        if (r.drifting && r.driftCharge > 0.05) {
          const auraColor = DRIFT_COLORS[driftTier(r.driftCharge)];
          const ar = s * (0.55 + r.driftCharge * 0.65);
          ctx.fillStyle = auraColor;
          ctx.strokeStyle = OUTLINE;
          ctx.lineWidth = Math.max(1.2, s * 0.09);
          for (let i = 0; i < 6; i++) {
            const ang = time * 7 + i / 6 * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(Math.cos(ang) * ar, -s * 0.65 + Math.sin(ang) * ar * 0.52, s * 0.22, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }
        }
        ctx.translate(0, -bounce);
        ctx.rotate(tilt);
        ctx.strokeStyle = OUTLINE;
        ctx.lineWidth = Math.max(1.8, Math.min(5, s * 0.14));
        const wheelW = s * 0.48;
        const wheelH = s * 0.64;
        ctx.fillStyle = "#1F2A3E";
        ctx.beginPath();
        ctx.roundRect(-s * 1.34, -wheelH, wheelW, wheelH, s * 0.14);
        ctx.roundRect(s * 1.34 - wheelW, -wheelH, wheelW, wheelH, s * 0.14);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = cfg.secondaryColor;
        ctx.beginPath();
        ctx.roundRect(-s * 1.15, -s * 0.72, s * 2.3, s * 0.44, s * 0.22);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = cfg.primaryColor;
        ctx.beginPath();
        ctx.roundRect(-s * 1.1, -s * 0.98, s * 2.2, s * 0.52, s * 0.26);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = cfg.accentColor;
        ctx.fillRect(-s * 0.22, -s * 0.96, s * 0.44, s * 0.5);
        ctx.fillStyle = r.brakeAmount > 0.2 ? "#FF3B30" : "#6A1C1C";
        ctx.fillRect(-s * 0.46, -s * 0.58, s * 0.92, s * 0.16);
        const headY = -s * 1.52;
        const headR = s * 0.52;
        const sway = r.earSway * s * 0.32;
        ctx.fillStyle = cfg.animalColor;
        ctx.beginPath();
        ctx.arc(0, headY, headR, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = cfg.helmetColor;
        ctx.beginPath();
        ctx.arc(0, headY - s * 0.04, headR * 1.04, Math.PI, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        if (cfg.species === "otter") {
          ctx.fillStyle = cfg.animalColor;
          for (const side of [-1, 1]) {
            ctx.beginPath();
            ctx.arc(side * s * 0.48 + sway, headY - s * 0.32, s * 0.18, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }
          if (isTitle && !r.isBlinking) {
            ctx.fillStyle = "#FFFFFF";
            for (const side of [-1, 1]) {
              ctx.beginPath();
              ctx.arc(side * s * 0.2, headY + s * 0.06, s * 0.12, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = OUTLINE;
              ctx.beginPath();
              ctx.arc(side * s * 0.2, headY + s * 0.06, s * 0.07, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = "#FFFFFF";
            }
          }
          ctx.fillStyle = "#FFD93D";
          ctx.beginPath();
          ctx.roundRect(-s * 0.22 + sway, headY + s * 0.4, s * 0.44, s * 0.2, s * 0.08);
          ctx.fill();
          ctx.stroke();
        }
        if (r.shieldTimer > 0) {
          const sr = s * 1.85 * (1 + Math.sin(time * 10) * 0.04);
          ctx.fillStyle = "rgba(108, 245, 232, 0.32)";
          ctx.strokeStyle = "#6CF5E8";
          ctx.lineWidth = Math.max(2, s * 0.12);
          ctx.beginPath();
          ctx.arc(0, -s * 1.05, sr, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
      }
      updateParticles(state, dt) {
        for (const ev of state.particles) {
          for (let i = 0; i < ev.count; i++) {
            if (this.particles.length > 80) break;
            this.particles.push({
              pos: {
                x: ev.pos.x + (Math.random() - 0.5) * 0.8,
                y: ev.pos.y + (Math.random() - 0.5) * 0.5,
                z: ev.pos.z + (Math.random() - 0.5) * 0.8
              },
              vx: (Math.random() - 0.5) * 6,
              vy: 2.5 + Math.random() * 4.5,
              vz: (Math.random() - 0.5) * 6,
              color: ev.color,
              life: 0.45 + Math.random() * 0.2,
              maxLife: 0.65,
              size: 0.28 + Math.random() * 0.2
            });
          }
        }
        for (let i = this.particles.length - 1; i >= 0; i--) {
          const pt = this.particles[i];
          pt.life -= dt;
          if (pt.life <= 0) {
            this.particles.splice(i, 1);
            continue;
          }
          pt.pos.x += pt.vx * dt;
          pt.pos.y += pt.vy * dt;
          pt.pos.z += pt.vz * dt;
          pt.vy -= 5.5 * dt;
        }
      }
    };
  }
});

// src/renderer3d.ts
import * as THREE from "three";
function createToonGradient() {
  const data = new Uint8Array([155, 155, 155, 255, 218, 218, 218, 255, 255, 255, 255, 255]);
  const tex = new THREE.DataTexture(data, 3, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  return tex;
}
function makeRoadTexture(palette, isDirt = false) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  ctx.fillStyle = isDirt ? "#B57B46" : palette.roadColor;
  ctx.fillRect(0, 0, 512, 512);
  ctx.fillStyle = isDirt ? "rgba(92, 52, 24, 0.22)" : "rgba(255,255,255,0.06)";
  for (let i = 0; i < 700; i++) {
    ctx.fillRect(i * 73 % 512, i * 131 % 512, isDirt ? 6 : 4, isDirt ? 5 : 4);
  }
  if(!isDirt){
    for(let j=0;j<5000;j++){
      ctx.fillStyle=j%2?"#15203c20":"#ffffff14";
      ctx.fillRect(48+(j*177.3)%413,(j*257.5)%512,1.8,1.3);
    }
    for(let j=0;j<4;j++){
      ctx.fillStyle="#12182419";ctx.fillRect(109+j*96,0,12,512);
    }
    ctx.fillStyle="#11172930";ctx.fillRect(48,5,415,2);
  }
  if (isDirt) {
    ctx.fillStyle = "rgba(120, 74, 34, 0.32)";
    ctx.fillRect(118, 0, 48, 512);
    ctx.fillRect(346, 0, 48, 512);
  }
  ctx.fillStyle = "#14284B";
  ctx.fillRect(0, 0, 48, 512);
  ctx.fillRect(464, 0, 48, 512);
  for (let y = 0; y < 512; y += 64) {
    ctx.fillStyle = y / 64 % 2 === 0 ? palette.curbPrimary : palette.curbSecondary;
    ctx.fillRect(6, y + 4, 34, 56);
    ctx.fillRect(472, y + 4, 34, 56);
  }
  ctx.fillStyle = palette.shoulderColor;
  ctx.fillRect(54, 0, 8, 512);
  ctx.fillRect(450, 0, 8, 512);
  if (!isDirt) {
    ctx.fillStyle = palette.curbSecondary;
    ctx.fillRect(249, 28, 14, 180);
    ctx.fillRect(249, 284, 14, 180);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}
function makeBridgeTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#C98A4B";
  ctx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 42) {
    ctx.fillStyle = y / 42 % 2 === 0 ? "#D89B5C" : "#BE7E3F";
    ctx.fillRect(0, y, 512, 38);
    ctx.fillStyle = "#14284B";
    ctx.fillRect(0, y + 38, 512, 4);
  }
  ctx.fillStyle = "#8B5A2B";
  ctx.fillRect(0, 0, 36, 512);
  ctx.fillRect(476, 0, 36, 512);
  ctx.fillStyle = "#14284B";
  ctx.fillRect(34, 0, 5, 512);
  ctx.fillRect(473, 0, 5, 512);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
function makeWaterTexture(palette) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  ctx.fillStyle = palette.hasWater ? palette.waterColor : palette.groundColor;
  ctx.fillRect(0, 0, 512, 512);
  ctx.fillStyle = palette.hasWater ? palette.waterWaveColor : "rgba(255,255,255,0.12)";
  for (let y = 16; y < 512; y += 44) {
    for (let x = 0; x < 512; x += 96) {
      const ox = (y % 88 === 16 ? 0 : 48) + x;
      ctx.beginPath();
      ctx.roundRect(ox % 512, y, 42, 8, 4);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(36, 36);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
function makeTurnSignTexture(dir) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#FFD93D";
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = "#14284B";
  ctx.lineWidth = 22;
  ctx.strokeRect(11, 11, 234, 234);
  ctx.save();
  ctx.translate(128, 128);
  if (dir < 0) ctx.scale(-1, 1);
  ctx.fillStyle = "#FF5A36";
  ctx.strokeStyle = "#14284B";
  ctx.lineWidth = 12;
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(-58, -58);
  ctx.lineTo(12, -58);
  ctx.lineTo(74, 0);
  ctx.lineTo(12, 58);
  ctx.lineTo(-58, 58);
  ctx.lineTo(4, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
function makeCheckeredTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext("2d");
  const sz = 32;
  for (let y = 0; y < 2; y++) {
    for (let x = 0; x < 8; x++) {
      ctx.fillStyle = (x + y) % 2 === 0 ? "#14284B" : "#FFFDF7";
      ctx.fillRect(x * sz, y * sz, sz, sz);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
function makeContactShadowTexture() {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext("2d");
  const grad = ctx.createRadialGradient(64, 64, 14, 64, 64, 60);
  grad.addColorStop(0, "rgba(16, 30, 56, 0.56)");
  grad.addColorStop(0.65, "rgba(16, 30, 56, 0.28)");
  grad.addColorStop(1, "rgba(16, 30, 56, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
function makeBoostStripTexture(isSlipstream) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  if (isSlipstream) {
    ctx.fillStyle = "rgba(0, 229, 255, 0.28)";
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = "#FFD93D";
    ctx.fillRect(10, 0, 14, 256);
    ctx.fillRect(232, 0, 14, 256);
    ctx.strokeStyle = "#FFFDF7";
    ctx.lineWidth = 18;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    for (const yOff of [64, 192]) {
      ctx.beginPath();
      ctx.moveTo(64, yOff + 28);
      ctx.lineTo(128, yOff - 28);
      ctx.lineTo(192, yOff + 28);
      ctx.stroke();
    }
  } else {
    ctx.fillStyle = "#14284B";
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = "#00E5FF";
    ctx.fillRect(12, 0, 232, 256);
    ctx.fillStyle = "#FFD93D";
    for (const yOff of [52, 148, 244]) {
      ctx.beginPath();
      ctx.moveTo(38, yOff + 24);
      ctx.lineTo(128, yOff - 38);
      ctx.lineTo(218, yOff + 24);
      ctx.lineTo(192, yOff + 46);
      ctx.lineTo(128, yOff - 2);
      ctx.lineTo(64, yOff + 46);
      ctx.closePath();
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
var OUTLINE_COLOR, Renderer3D;
var init_renderer3d = __esm({
  "src/renderer3d.ts"() {
    init_challenge();
    init_drift();
    init_track();
    OUTLINE_COLOR = 1321035;
    Renderer3D = class {
      constructor(canvas, track) {
        __publicField(this, "canvas");
        __publicField(this, "renderer");
        __publicField(this, "scene");
        __publicField(this, "camera");
        __publicField(this, "gradientMap");
        __publicField(this, "contactShadowTex");
        __publicField(this, "checkTex");
        __publicField(this, "turnLeftTex");
        __publicField(this, "turnRightTex");
        __publicField(this, "boostPadTex");
        __publicField(this, "slipstreamTex");
        __publicField(this, "track");
        __publicField(this, "worldGroup", new THREE.Group());
        __publicField(this, "animatedScenery", []);
        __publicField(this, "steamVentVisuals", []);
        __publicField(this, "seaTexture", null);
        __publicField(this, "trialMarkers", new THREE.Group());
        __publicField(this, "trialId", null);
        __publicField(this, "ghostKart", null);
        __publicField(this, "kartVisuals", /* @__PURE__ */ new Map());
        __publicField(this, "itemBoxMeshes", /* @__PURE__ */ new Map());
        __publicField(this, "trapMeshes", /* @__PURE__ */ new Map());
        __publicField(this, "speedGateMeshes", /* @__PURE__ */ new Map());
        __publicField(this, "pulseRingMeshes", /* @__PURE__ */ new Map());
        __publicField(this, "skidMeshes", /* @__PURE__ */ new Map());
        __publicField(this, "particles", []);
        __publicField(this, "particleGeo");
        __publicField(this, "skidGeo");
        __publicField(this, "hemiLight");
        __publicField(this, "sunLight");
        __publicField(this, "camPos", new THREE.Vector3(0, 8, 55));
        __publicField(this, "camLook", new THREE.Vector3(0, 3, 25));
        __publicField(this, "camInitialized", false);
        this.canvas = canvas;
        this.track = track;
        this.renderer = new THREE.WebGLRenderer({
          canvas,
          antialias: true,
          alpha: false,
          powerPreference: "high-performance"
        });
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,settings.quality?1.6:1));
        this.renderer.outputColorSpace = THREE.SRGBColorSpace;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.08;
        this.renderer.shadowMap.enabled=!!settings.quality;
        this.renderer.shadowMap.type = THREE.PCFShadowMap;
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(62, 16 / 9, 0.4, 560);
        this.gradientMap = createToonGradient();
        this.contactShadowTex = makeContactShadowTexture();
        this.checkTex = makeCheckeredTexture();
        this.turnLeftTex = makeTurnSignTexture(-1);
        this.turnRightTex = makeTurnSignTexture(1);
        this.boostPadTex = makeBoostStripTexture(false);
        this.slipstreamTex = makeBoostStripTexture(true);
        this.particleGeo = new THREE.SphereGeometry(0.28, 7, 7);
        this.skidGeo = new THREE.PlaneGeometry(1, 1);
        this.skidGeo.rotateX(-Math.PI / 2);
        this.hemiLight = new THREE.HemisphereLight("#E6FBFF", "#3AAFA9", 1.65);
        this.scene.add(this.hemiLight);
        this.sunLight = new THREE.DirectionalLight("#FFF7DC", 2.4);
        this.sunLight.castShadow = true;
        this.sunLight.shadow.mapSize.set(1024,1024);this.sunLight.shadow.normalBias=.045;
        this.sunLight.shadow.camera.near = 20;
        this.sunLight.shadow.camera.far = 320;
        const d = 58;
        this.sunLight.shadow.camera.left = -d;
        this.sunLight.shadow.camera.right = d;
        this.sunLight.shadow.camera.top = d;
        this.sunLight.shadow.camera.bottom = -d;
        this.scene.add(this.sunLight);
        this.scene.add(this.sunLight.target);
        this.scene.add(this.worldGroup, this.trialMarkers);
        this.rebuildWorld();
      }
      setTrack(track) {
        this.track = track;
        this.camInitialized = false;
        this.setTrialMarkers(null);
        for (const m of this.itemBoxMeshes.values()) this.scene.remove(m);
        this.itemBoxMeshes.clear();
        for (const m of this.trapMeshes.values()) this.scene.remove(m);
        this.trapMeshes.clear();
        for (const m of this.speedGateMeshes.values()) this.scene.remove(m);
        this.speedGateMeshes.clear();
        for (const m of this.pulseRingMeshes.values()) {
          this.scene.remove(m);
          m.material.dispose();
        }
        this.pulseRingMeshes.clear();
        for (const m of this.skidMeshes.values()) {
          this.scene.remove(m);
          m.material.dispose();
        }
        this.skidMeshes.clear();
        this.rebuildWorld();
      }
      clearWorldGroup() {
        this.worldGroup.traverse((obj) => {
          if(obj.isInstancedMesh)obj.dispose();
          if (obj.isMesh) {
            const mesh = obj;
            mesh.geometry?.dispose();
            const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            for (const mat of mats) {
              if (mat) {
                const mAny = mat;
                if (mAny.map && mAny.map !== this.checkTex && mAny.map !== this.turnLeftTex && mAny.map !== this.turnRightTex && mAny.map !== this.contactShadowTex && mAny.map !== this.boostPadTex && mAny.map !== this.slipstreamTex) {
                  mAny.map.dispose();
                }
                mat.dispose();
              }
            }
          }
        });
        this.worldGroup.clear();
        this.cornerGuide=null;
        this.animatedScenery = [];
        this.steamVentVisuals = [];
        this.seaTexture = null;
      }
      rebuildWorld() {
        this.clearWorldGroup();
        const p = this.track.meta.palette;
        this.scene.background = new THREE.Color(p.skyMid);
        this.scene.fog = new THREE.Fog(p.fogColor, p.fogNear, p.fogFar);
        this.hemiLight.color.set(p.hemiSky);
        this.hemiLight.groundColor.set(p.hemiGround);
        this.hemiLight.intensity = p.hemiIntensity;
        this.sunLight.color.set(p.sunColor);
        this.sunLight.intensity = p.sunIntensity;
        this.roadClearance=raceClearance(this.track);
        this.buildEnvironment();
        this.buildTrackMeshes();
        for(const d of this.track.links)this.buildDockCut(d);
        this.buildSurfacePatches();
        this.buildBoostStrips();
        this.buildSteamVents();
        this.buildTurnSigns();
        this.cameraHazards=[];
        this.district=buildDistrict(this.track,this.worldGroup,this.roadClearance,this.cameraHazards);
        this.quality=0;this.detailProps=[];this.buildScenery();
      }
      toonMat(color) {
        return new THREE.MeshToonMaterial({
          color,
          gradientMap: this.gradientMap
        });
      }
      addOutline(mesh, thickness = 1.06) {
        const outlineMat = new THREE.MeshBasicMaterial({
          color: OUTLINE_COLOR,
          side: THREE.BackSide
        });
        const outline = new THREE.Mesh(mesh.geometry, outlineMat);
        outline.scale.setScalar(thickness);
        mesh.add(outline);
      }
      buildEnvironment() {
        const p = this.track.meta.palette;
        this.seaTexture = makeWaterTexture(p);
        const seaGeo = new THREE.PlaneGeometry(1600, 1600);
        const seaMat = new THREE.MeshBasicMaterial({ map: this.seaTexture });
        const sea = new THREE.Mesh(seaGeo, seaMat);
        sea.rotation.x = -Math.PI / 2;
        sea.position.y = this.track.waterLevel;
        this.worldGroup.add(sea);horizon(this,sea);
        for (const isl of this.track.islandSpecs) {
          const mesh = new THREE.Mesh(
            new THREE.CylinderGeometry(isl.rTop, isl.rBot, isl.h, 28),
            this.toonMat(isl.color)
          );
          mesh.position.set(isl.x, this.roadClearance.islandCenterY(isl), isl.z);
          mesh.receiveShadow = true;
          this.worldGroup.add(mesh);
        }
        const sunColor = this.track.id === "neon_pier" ? "#FF7AE5" : this.track.id === "slush_cavern" ? "#A8F5FF" : this.track.id === "sunset_orchard" ? "#FFAA4C" : "#FFE66D";
        const sunRadius = this.track.id === "sunset_orchard" ? 32 : 18;
        const sun = new THREE.Mesh(
          new THREE.SphereGeometry(sunRadius, 16, 16),
          new THREE.MeshBasicMaterial({ color: sunColor })
        );
        sun.position.set(p.sunDir.x * 2.2, p.sunDir.y * 1.15, p.sunDir.z * 2.2);
        this.worldGroup.add(sun);
        const cloudColor = this.track.id === "neon_pier" ? "#68559E" : this.track.id === "sunset_orchard" ? "#FFD4A3" : this.track.id === "slush_cavern" ? "#7EC8E3" : "#FFFFFF";
        const cloudMat = new THREE.MeshBasicMaterial({ color: cloudColor });
        const cloudPositions = [
          [-90, 82, -180, 1.4],
          [90, 88, -230, 1.8],
          [270, 76, -140, 1.5],
          [340, 84, 60, 1.6],
          [110, 82, 210, 1.4],
          [-140, 76, 90, 1.5]
        ];
        for (const [cx, cy, cz, sc] of cloudPositions) {
          const g = new THREE.Group();
          for (const [ox, oy, oz, r] of [
            [0, 0, 0, 10],
            [-9, -2, 1, 7.5],
            [9, -1.5, -1, 8],
            [3, 4, 0, 6.5]
          ]) {
            const puff = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 10), cloudMat);
            puff.position.set(ox, oy, oz);
            g.add(puff);
          }
          g.position.set(cx, cy, cz);
          g.scale.setScalar(sc);
          this.worldGroup.add(g);
        }
      }
      buildTrackMeshes() {
        const p = this.track.meta.palette;
        const roadTex = makeRoadTexture(p, false);
        const dirtTex = makeRoadTexture(p, true);
        const bridgeTex = makeBridgeTexture();
        const samples = this.track.samples;
        const n = samples.length;
        const buildRibbon = (kind) => {
          const positions = [];
          const normals = [];
          const uvs = [];
          const indices = [];
          let vCount = 0;
          for (let i = 0; i < n; i++) {
            const a = samples[i];
            const b = samples[(i + 1) % n];
            const segKind = a.zone === "bridge" ? "bridge" : a.surface === "dirt" ? "dirt" : "asphalt";
            if (segKind !== kind) continue;
            const wA = a.halfWidth;
            const wB = b.halfWidth;
            const aL = {
              x: a.pos.x - a.right.x * wA + a.up.x * 0.04,
              y: a.pos.y - a.right.y * wA + a.up.y * 0.04,
              z: a.pos.z - a.right.z * wA + a.up.z * 0.04
            };
            const aR = {
              x: a.pos.x + a.right.x * wA + a.up.x * 0.04,
              y: a.pos.y + a.right.y * wA + a.up.y * 0.04,
              z: a.pos.z + a.right.z * wA + a.up.z * 0.04
            };
            const bL = {
              x: b.pos.x - b.right.x * wB + b.up.x * 0.04,
              y: b.pos.y - b.right.y * wB + b.up.y * 0.04,
              z: b.pos.z - b.right.z * wB + b.up.z * 0.04
            };
            const bR = {
              x: b.pos.x + b.right.x * wB + b.up.x * 0.04,
              y: b.pos.y + b.right.y * wB + b.up.y * 0.04,
              z: b.pos.z + b.right.z * wB + b.up.z * 0.04
            };
            const vA = a.s / 14;
            const vB = (a.s + this.track.sampleStep) / 14;
            positions.push(
              aL.x,
              aL.y,
              aL.z,
              aR.x,
              aR.y,
              aR.z,
              bL.x,
              bL.y,
              bL.z,
              bR.x,
              bR.y,
              bR.z
            );
            normals.push(
              a.up.x,
              a.up.y,
              a.up.z,
              a.up.x,
              a.up.y,
              a.up.z,
              b.up.x,
              b.up.y,
              b.up.z,
              b.up.x,
              b.up.y,
              b.up.z
            );
            uvs.push(0, vA, 1, vA, 0, vB, 1, vB);
            indices.push(vCount, vCount + 1, vCount + 2, vCount + 1, vCount + 3, vCount + 2);
            vCount += 4;
          }
          if (vCount === 0) return;
          const geo = new THREE.BufferGeometry();
          geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
          geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
          geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
          geo.setIndex(indices);
          const map = kind === "bridge" ? bridgeTex : kind === "dirt" ? dirtTex : roadTex;
          const wet=["rainspill_run","neon_pier","slush_cavern"].includes(this.track.id);
          const mat = new THREE.MeshStandardMaterial({map,roughness:wet?.24:.8,metalness:wet?.22:.025});
          if(wet)wetRoad(mat,this.track.id==="neon_pier");
          const mesh = new THREE.Mesh(geo, mat);
          mesh.receiveShadow = true;
          this.worldGroup.add(mesh);
        };
        buildRibbon("asphalt");
        buildRibbon("bridge");
        buildRibbon("dirt");
        this.build3DCurbsAndRails();
        const postMat = this.toonMat("#8B5A2B");
        const railMat = this.toonMat("#D89B5C");
        const postGeo = new THREE.BoxGeometry(0.45, 2.2, 0.45);
        const pilingGeo = new THREE.CylinderGeometry(0.5, 0.55, 10, 8);
        for (let i = 0; i < n; i += 4) {
          const sp = samples[i];
          if (sp.zone !== "bridge") continue;
          for (const side of [-1, 1]) {
            const px = sp.pos.x + sp.right.x * side * (sp.halfWidth + 0.35);
            const pz = sp.pos.z + sp.right.z * side * (sp.halfWidth + 0.35);
            const post = new THREE.Mesh(postGeo, postMat);
            post.position.set(px, sp.pos.y + 0.9, pz);
            this.worldGroup.add(post);
            if (i % 12 === 0) {
              const piling = new THREE.Mesh(pilingGeo, railMat);
              piling.position.set(px, sp.pos.y - 4.6, pz);
              this.worldGroup.add(piling);
            }
          }
        }
        const startSp = sampleTrack(this.track, 0);
        const checkMesh = new THREE.Mesh(
          new THREE.PlaneGeometry(startSp.halfWidth * 1.9, 3.2),
          new THREE.MeshBasicMaterial({ map: this.checkTex })
        );
        checkMesh.rotation.x = -Math.PI / 2;
        checkMesh.rotation.z = -Math.atan2(startSp.tangent.x, startSp.tangent.z);
        checkMesh.position.set(startSp.pos.x, startSp.pos.y + 0.11, startSp.pos.z);
        this.worldGroup.add(checkMesh);
      }
      buildDockCut(d) {
        if (!d) return;
        const rows = d.samples.filter((_, i) => i % 2 === 0);
        const positions = [], uvs = [], indices = [];
        const lip = [], lipIndices = [];
        for (let i = 0; i < rows.length; i++) {
          const s = rows[i].s;
          for (const sign of [-1, 1]) {
            const deck2 = racingWorld(this.track, s, d.lane + sign * d.halfWidth, 0.075, true);
            positions.push(deck2.x, deck2.y, deck2.z);
            uvs.push((sign + 1) / 2, i * 0.3);
            const t = i / (rows.length - 1);
            if (i > 0 && i < rows.length - 1) {
              const fade = Math.min(1, Math.min(t, 1 - t) * 16);
              for (const h of [0.14, 0.14 + 0.6 * fade]) {
                const edge = racingWorld(this.track, s, d.lane + sign * (d.halfWidth + 0.08), h, true);
                lip.push(edge.x, edge.y, edge.z);
              }
            }
          }
          if (i < rows.length - 1) {
            const j = i * 2;
            indices.push(j, j + 1, j + 2, j + 1, j + 3, j + 2);
          }
          if (i > 0 && i < rows.length - 2) {
            const j = (i - 1) * 4;
            for (const p of [j, j + 2]) lipIndices.push(p, p + 1, p + 4, p + 1, p + 5, p + 4);
          }
        }
        const deck = new THREE.BufferGeometry();
        deck.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
        deck.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
        deck.setIndex(indices);
        deck.computeVertexNormals();
        const timber = makeBridgeTexture();
        timber.wrapT = THREE.RepeatWrapping;
        const deckMesh = new THREE.Mesh(deck, new THREE.MeshToonMaterial({ map: timber, gradientMap: this.gradientMap, side: THREE.DoubleSide }));
        deckMesh.receiveShadow = true;
        this.worldGroup.add(deckMesh);
        const rail = new THREE.BufferGeometry();
        rail.setAttribute("position", new THREE.Float32BufferAttribute(lip, 3));
        rail.setIndex(lipIndices);
        rail.computeVertexNormals();
        this.worldGroup.add(new THREE.Mesh(rail, new THREE.MeshBasicMaterial({ color: "#30e4bd", side: THREE.DoubleSide })));
        const inst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.28, 0.36, 5, 6), this.toonMat("#523846"), 10);
        const dummy = new THREE.Object3D();
        for (let i = 0; i < 10; i++) {
          const s = d.sStart + (d.sEnd - d.sStart) * (1 + Math.floor(i / 2)) / 6;
          const v = racingWorld(this.track, s, d.lane + (i % 2 ? 1 : -1) * (d.halfWidth - 0.42), -2.56, true);
          dummy.position.set(v.x, v.y, v.z);
          dummy.updateMatrix();
          inst.setMatrixAt(i, dummy.matrix);
        }
        inst.instanceMatrix.needsUpdate = true;
        this.worldGroup.add(inst);
      }
      build3DCurbsAndRails() {
        const p = this.track.meta.palette;
        const samples = this.track.samples;
        const n = samples.length;
        for (const side of [-1, 1]) {
          const railPos = [];
          const railIdx = [];
          const curbPos = [];
          const curbIdx = [];
          let rv = 0;
          let cv = 0;
          for (let i = 0; i < n; i++) {
            const a = samples[i];
            const b = samples[(i + 1) % n];
            const cut=this.track.linkAt(a.s);
            if(cut && side===Math.sign(cut.lane) && a.s>cut.sStart && a.s<cut.sEnd)continue;
            const cwA = a.halfWidth + 0.1;
            const cwB = b.halfWidth + 0.1;
            const aC0 = {
              x: a.pos.x + a.right.x * side * cwA,
              y: a.pos.y + a.right.y * side * cwA + 0.24,
              z: a.pos.z + a.right.z * side * cwA
            };
            const aC1 = {
              x: a.pos.x + a.right.x * side * (cwA + 0.55),
              y: a.pos.y + a.right.y * side * (cwA + 0.55) - 0.15,
              z: a.pos.z + a.right.z * side * (cwA + 0.55)
            };
            const bC0 = {
              x: b.pos.x + b.right.x * side * cwB,
              y: b.pos.y + b.right.y * side * cwB + 0.24,
              z: b.pos.z + b.right.z * side * cwB
            };
            const bC1 = {
              x: b.pos.x + b.right.x * side * (cwB + 0.55),
              y: b.pos.y + b.right.y * side * (cwB + 0.55) - 0.15,
              z: b.pos.z + b.right.z * side * (cwB + 0.55)
            };
            curbPos.push(
              aC0.x,
              aC0.y,
              aC0.z,
              aC1.x,
              aC1.y,
              aC1.z,
              bC0.x,
              bC0.y,
              bC0.z,
              bC1.x,
              bC1.y,
              bC1.z
            );
            curbIdx.push(cv, cv + 1, cv + 2, cv + 1, cv + 3, cv + 2);
            cv += 4;
            const rwA = a.halfWidth + 0.45;
            const rwB = b.halfWidth + 0.45;
            const aBot = {
              x: a.pos.x + a.right.x * side * rwA,
              y: a.pos.y + a.right.y * side * rwA + 0.42,
              z: a.pos.z + a.right.z * side * rwA
            };
            const aTop = { x: aBot.x, y: aBot.y + 0.62, z: aBot.z };
            const bBot = {
              x: b.pos.x + b.right.x * side * rwB,
              y: b.pos.y + b.right.y * side * rwB + 0.42,
              z: b.pos.z + b.right.z * side * rwB
            };
            const bTop = { x: bBot.x, y: bBot.y + 0.62, z: bBot.z };
            railPos.push(
              aBot.x,
              aBot.y,
              aBot.z,
              aTop.x,
              aTop.y,
              aTop.z,
              bBot.x,
              bBot.y,
              bBot.z,
              bTop.x,
              bTop.y,
              bTop.z
            );
            railIdx.push(rv, rv + 1, rv + 2, rv + 1, rv + 3, rv + 2);
            rv += 4;
          }
          const cGeo = new THREE.BufferGeometry();
          cGeo.setAttribute("position", new THREE.Float32BufferAttribute(curbPos, 3));
          cGeo.setIndex(curbIdx);
          cGeo.computeVertexNormals();
          const cMesh = new THREE.Mesh(
            cGeo,
            new THREE.MeshToonMaterial({
              color: p.curbPrimary,
              gradientMap: this.gradientMap,
              side: THREE.DoubleSide
            })
          );
          this.worldGroup.add(cMesh);
          const rGeo = new THREE.BufferGeometry();
          rGeo.setAttribute("position", new THREE.Float32BufferAttribute(railPos, 3));
          rGeo.setIndex(railIdx);
          rGeo.computeVertexNormals();
          const rMesh = new THREE.Mesh(
            rGeo,
            new THREE.MeshToonMaterial({
              color: p.railColor,
              gradientMap: this.gradientMap,
              side: THREE.DoubleSide
            })
          );
          this.worldGroup.add(rMesh);
        }
        const postCount = Math.floor(n / 6) * 2;
        const postGeo = new THREE.BoxGeometry(0.32, 1.25, 0.32);
        const postMat = this.toonMat(p.railAccent);
        const posts = new THREE.InstancedMesh(postGeo, postMat, postCount);
        const dummy = new THREE.Object3D();
        let idx = 0;
        for (let i = 0; i < n && idx < postCount; i += 6) {
          const sp = samples[i];
          for (const side of [-1, 1]) {
            if (idx >= postCount) break;
            const rw = sp.halfWidth + 0.52;
            dummy.position.set(
              sp.pos.x + sp.right.x * side * rw,
              sp.pos.y + sp.right.y * side * rw + 0.58,
              sp.pos.z + sp.right.z * side * rw
            );
            dummy.rotation.set(0, Math.atan2(sp.tangent.x, sp.tangent.z), 0);
            dummy.updateMatrix();
            posts.setMatrixAt(idx++, dummy.matrix);
          }
        }
        posts.instanceMatrix.needsUpdate = true;
        this.worldGroup.add(posts);
      }
      buildSurfacePatches() {
        const samples = this.track.samples;
        const n = samples.length;
        const buildPatchLayer = (surf, color, opacity) => {
          const positions = [];
          const indices = [];
          let vCount = 0;
          for (const patch of this.track.surfacePatches) {
            if (patch.surface !== surf) continue;
            for (let i = 0; i < n; i++) {
              const a = samples[i];
              if (a.s < patch.sStart || a.s > patch.sEnd) continue;
              const b = samples[(i + 1) % n];
              const aMin = a.halfWidth * patch.latMin;
              const aMax = a.halfWidth * patch.latMax;
              const bMin = b.halfWidth * patch.latMin;
              const bMax = b.halfWidth * patch.latMax;
              const lift = 0.095;
              positions.push(
                a.pos.x + a.right.x * aMin + a.up.x * lift,
                a.pos.y + a.right.y * aMin + a.up.y * lift,
                a.pos.z + a.right.z * aMin + a.up.z * lift,
                a.pos.x + a.right.x * aMax + a.up.x * lift,
                a.pos.y + a.right.y * aMax + a.up.y * lift,
                a.pos.z + a.right.z * aMax + a.up.z * lift,
                b.pos.x + b.right.x * bMin + b.up.x * lift,
                b.pos.y + b.right.y * bMin + b.up.y * lift,
                b.pos.z + b.right.z * bMin + b.up.z * lift,
                b.pos.x + b.right.x * bMax + b.up.x * lift,
                b.pos.y + b.right.y * bMax + b.up.y * lift,
                b.pos.z + b.right.z * bMax + b.up.z * lift
              );
              indices.push(vCount, vCount + 1, vCount + 2, vCount + 1, vCount + 3, vCount + 2);
              vCount += 4;
            }
          }
          if (vCount === 0) return;
          const geo = new THREE.BufferGeometry();
          geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
          geo.setIndex(indices);
          geo.computeVertexNormals();
          const mat = new THREE.MeshStandardMaterial({
            color,
            roughness: surf === "wet" ? 0.12 : surf === "ice" ? 0.16 : 0.9,
            metalness: surf === "wet" ? 0.35 : surf === "ice" ? 0.15 : 0,
            transparent: opacity < 1,
            opacity,
            side: THREE.DoubleSide
          });
          const mesh = new THREE.Mesh(geo, mat);
          this.worldGroup.add(mesh);
        };
        buildPatchLayer("wet", "#45C8F5", 0.62);
        buildPatchLayer("ice", "#A8F5FF", 0.78);
        buildPatchLayer("dirt", "#BA7F48", 0.88);
      }
      buildBoostStrips() {
        const samples = this.track.samples;
        const n = samples.length;
        const buildStripLayer = (kind) => {
          const positions = [];
          const uvs = [];
          const indices = [];
          let vCount = 0;
          for (const strip of this.track.boostStrips) {
            if (strip.kind !== kind) continue;
            for (let i = 0; i < n; i++) {
              const a = samples[i];
              if (a.s < strip.sStart || a.s > strip.sEnd) continue;
              const b = samples[(i + 1) % n];
              const aMin = a.halfWidth * strip.latMin;
              const aMax = a.halfWidth * strip.latMax;
              const bMin = b.halfWidth * strip.latMin;
              const bMax = b.halfWidth * strip.latMax;
              const lift = 0.115;
              const vA = a.s / 10;
              const vB = (a.s + this.track.sampleStep) / 10;
              positions.push(
                a.pos.x + a.right.x * aMin + a.up.x * lift,
                a.pos.y + a.right.y * aMin + a.up.y * lift,
                a.pos.z + a.right.z * aMin + a.up.z * lift,
                a.pos.x + a.right.x * aMax + a.up.x * lift,
                a.pos.y + a.right.y * aMax + a.up.y * lift,
                a.pos.z + a.right.z * aMax + a.up.z * lift,
                b.pos.x + b.right.x * bMin + b.up.x * lift,
                b.pos.y + b.right.y * bMin + b.up.y * lift,
                b.pos.z + b.right.z * bMin + b.up.z * lift,
                b.pos.x + b.right.x * bMax + b.up.x * lift,
                b.pos.y + b.right.y * bMax + b.up.y * lift,
                b.pos.z + b.right.z * bMax + b.up.z * lift
              );
              uvs.push(0, vA, 1, vA, 0, vB, 1, vB);
              indices.push(vCount, vCount + 1, vCount + 2, vCount + 1, vCount + 3, vCount + 2);
              vCount += 4;
            }
          }
          if (vCount === 0) return;
          const geo = new THREE.BufferGeometry();
          geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
          geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
          geo.setIndex(indices);
          geo.computeVertexNormals();
          const mat = new THREE.MeshBasicMaterial({
            map: kind === "boost_pad" ? this.boostPadTex : this.slipstreamTex,
            transparent: true,
            opacity: kind === "boost_pad" ? 0.96 : 0.85,
            side: THREE.DoubleSide
          });
          const mesh = new THREE.Mesh(geo, mat);
          this.worldGroup.add(mesh);
        };
        buildStripLayer("slipstream_lane");
        buildStripLayer("boost_pad");
      }
      buildSteamVents() {
        if (this.track.steamVents.length === 0) return;
        const grateGeo = new THREE.CylinderGeometry(1.9, 2, 0.16, 14);
        const grateMat = this.toonMat("#2B303A");
        const rimGeo = new THREE.TorusGeometry(2.05, 0.22, 8, 18);
        const plumeMat = new THREE.MeshBasicMaterial({
          color: "#FFFDF7",
          transparent: true,
          opacity: 0.78,
          depthWrite: false
        });
        for (const vent of this.track.steamVents) {
          const g = new THREE.Group();
          g.position.set(vent.pos.x, vent.pos.y + 0.06, vent.pos.z);
          const grate = new THREE.Mesh(grateGeo, grateMat);
          g.add(grate);
          const warnRing = new THREE.Mesh(
            rimGeo,
            new THREE.MeshBasicMaterial({ color: "#FFB703" })
          );
          warnRing.rotation.x = Math.PI / 2;
          warnRing.position.y = 0.12;
          g.add(warnRing);
          const plumeGroup = new THREE.Group();
          for (let i = 0; i < 4; i++) {
            const puff = new THREE.Mesh(
              new THREE.SphereGeometry(0.9 + i * 0.22, 8, 8),
              plumeMat
            );
            puff.position.set(i % 2 === 0 ? -0.2 : 0.2, 1 + i * 1.1, 0);
            plumeGroup.add(puff);
          }
          plumeGroup.visible = false;
          g.add(plumeGroup);
          this.worldGroup.add(g);
          this.steamVentVisuals.push({ ventId: vent.id, warnRing, plumeGroup });
        }
      }
      buildTurnSigns() {
        const postMat = this.toonMat("#14284B");
        const boardGeo = new THREE.BoxGeometry(2.9, 2.3, 0.25);
        const postGeo = new THREE.CylinderGeometry(0.18, 0.18, 3.4, 8);
        for (const sign of this.track.turnSigns) {
          const g = new THREE.Group();
          const post = new THREE.Mesh(postGeo, postMat);
          post.position.y = 1.7;
          g.add(post);
          const faceMat = new THREE.MeshBasicMaterial({
            map: sign.dir > 0 ? this.turnRightTex : this.turnLeftTex
          });
          const sideMat = this.toonMat("#14284B");
          const board = new THREE.Mesh(boardGeo, [
            sideMat,
            sideMat,
            sideMat,
            sideMat,
            faceMat,
            faceMat
          ]);
          board.position.y = 3.6;
          g.add(board);
          g.position.set(sign.pos.x, sign.pos.y, sign.pos.z);
          g.rotation.y = sign.yaw + Math.PI;
          this.worldGroup.add(g);
        }
      }
      buildScenery() {
        for (const prop of this.track.scenery) {
          const mesh = this.createSceneryMesh(prop);
          mesh.position.set(prop.pos.x, prop.pos.y, prop.pos.z);
          mesh.rotation.y = prop.yaw;
          mesh.scale.setScalar(prop.scale);
          mesh.userData.sceneryKind=prop.kind;
          if(prop.kind==="dock_portal")mesh.scale.y*=1.47;
          const spanning=["gantry","dock_portal","neon_arch","cave_arch","quarry_arch","drain_arch","steam_pipe","sky_pylon"];
          if(spanning.includes(prop.kind)){
            // Widen the existing structure rather than moving its entrance.
            // The deck fork can pass under the edge of the main road arch.
            const supports=mesh.children.filter(part=>part.position.y>1&&part.position.y<6.5&&Math.abs(part.position.x)>1);
            const bounds=new THREE.Box3();
            for(let extra=0;supports.length&&extra<8;extra++){
              mesh.updateMatrixWorld(true);
              if(!supports.some(part=>this.roadClearance.intersects(bounds.setFromObject(part))))break;
              mesh.scale.x+=.14*prop.scale;
            }
          }else{
            mesh.updateMatrixWorld(true);
            const shift=this.roadClearance.relocate(new THREE.Box3().setFromObject(mesh));
            if(!shift){
              this.animatedScenery=this.animatedScenery.filter(x=>!mesh.getObjectById(x.part.id));
              this.disposeMeshes(mesh);
              continue;
            }
            mesh.position.x+=shift.x;mesh.position.z+=shift.z;
          }
          this.detailProps.push(mesh);
          this.worldGroup.add(mesh);
        }
      }
      createSceneryMesh(prop) {
        const g = new THREE.Group();
        const darkMat = this.toonMat("#14284B");
        if (prop.kind === "gantry") {
          const pillarMat = this.toonMat(prop.color);
          const beamMat = this.toonMat(prop.accent || "#FFD93D");
          const checkMat = new THREE.MeshBasicMaterial({ map: this.checkTex });
          for (const side of [-1, 1]) {
            const p = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.9, 10.5, 10), pillarMat);
            p.position.set(side * 9.8, 5.2, 0);
            this.addOutline(p, 1.07);
            g.add(p);
          }
          const beam = new THREE.Mesh(new THREE.BoxGeometry(21.4, 2.3, 1.4), beamMat);
          beam.position.set(0, 9.6, 0);
          this.addOutline(beam, 1.04);
          g.add(beam);
          const banner = new THREE.Mesh(new THREE.PlaneGeometry(18.5, 1.6), checkMat);
          banner.position.set(0, 9.6, 0.74);
          g.add(banner);
          const bannerBack = banner.clone();
          bannerBack.position.z = -0.74;
          bannerBack.rotation.y = Math.PI;
          g.add(bannerBack);
        } else if (prop.kind === "bay_flags") {
          const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.11, 5.25, 6), darkMat);
          mast.position.set(-0.18, 2.55, 0);
          g.add(mast);
          const bunting = new THREE.BufferGeometry();
          bunting.setAttribute("position", new THREE.Float32BufferAttribute([0, 5, 0, 1.7, 4.6, 0.25, 0, 4.05, 0], 3));
          bunting.computeVertexNormals();
          g.add(new THREE.Mesh(bunting, new THREE.MeshBasicMaterial({ color: prop.color, side: THREE.DoubleSide })));
          const cap = new THREE.Mesh(new THREE.SphereGeometry(0.18, 7, 5), this.toonMat(prop.accent || "#FFFDF7"));
          cap.position.set(-0.18, 5.27, 0);
          g.add(cap);
        } else if (prop.kind === "dock_portal") {
          const teal = this.toonMat(prop.color);
          // Local +X is negative track lateral. Anchor on the outer
          // shortcut shoulder instead of between the fork and main road.
          const outside=this.track.dockCut?.lane<0?1:-1;
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.43, 4.95, 0.46), teal);
          post.position.set(outside*4.82, 2.45, 0);
          g.add(post);
          const topBrace = new THREE.Mesh(new THREE.BoxGeometry(8.1, 0.23, 0.25), teal);
          topBrace.position.set(outside*.9, 5.23, 0);
          g.add(topBrace);
          const header = new THREE.Mesh(new THREE.BoxGeometry(6.4, 1.02, 0.56), darkMat);
          header.position.y = 4.69;
          g.add(header);
          const board = document.createElement("canvas");
          board.width = 256;
          board.height = 64;
          const ctx = board.getContext("2d");
          ctx.fillStyle = "#18344b";
          ctx.fillRect(0, 0, 256, 64);
          ctx.fillStyle = "#6bffe0";
          ctx.textAlign = "center";
          ctx.font = "bold 34px system-ui";
          ctx.fillText("\u25C6  SHORTCUT", 128, 42);
          const tex = new THREE.CanvasTexture(board);
          tex.colorSpace = THREE.SRGBColorSpace;
          const sign = new THREE.Mesh(new THREE.PlaneGeometry(6.14, 0.92), new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide }));
          sign.position.set(0, 4.69, -0.3);
          sign.rotation.y = Math.PI;
          g.add(sign);
        } else if (prop.kind === "factory") {
          const wall = new THREE.Mesh(new THREE.BoxGeometry(16, 11, 12), this.toonMat(prop.color));
          wall.position.y = 5.5;
          this.addOutline(wall, 1.03);
          g.add(wall);
          const roof = new THREE.Mesh(new THREE.BoxGeometry(17, 2, 13), this.toonMat(prop.accent || "#38D9C0"));
          roof.position.y = 11.6;
          this.addOutline(roof, 1.03);
          g.add(roof);
          const bottle = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 2.1, 7.5, 12), this.toonMat("#38D9C0"));
          bottle.position.set(0, 15.2, 0);
          bottle.rotation.z = -0.25;
          this.addOutline(bottle, 1.06);
          g.add(bottle);
          const cap = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.8, 12), this.toonMat("#FF6B4A"));
          cap.position.set(1, 18.8, 0);
          cap.rotation.z = -0.25;
          g.add(cap);
        } else if (prop.kind === "soda_tank") {
          const tank = new THREE.Mesh(new THREE.CylinderGeometry(3.5, 3.5, 10, 14), this.toonMat(prop.color));
          tank.position.y = 5;
          this.addOutline(tank, 1.04);
          g.add(tank);
          const dome = new THREE.Mesh(new THREE.SphereGeometry(3.5, 14, 10), this.toonMat(prop.accent || "#FFD93D"));
          dome.position.y = 10;
          g.add(dome);
        } else if (prop.kind === "lighthouse") {
          const redMat = this.toonMat("#FF5E4D");
          const whiteMat = this.toonMat("#FFFDF7");
          for (let i = 0; i < 5; i++) {
            const rBot = 4.2 - i * 0.45;
            const rTop = 4.2 - (i + 1) * 0.45;
            const seg = new THREE.Mesh(
              new THREE.CylinderGeometry(rTop, rBot, 4.4, 14),
              i % 2 === 0 ? whiteMat : redMat
            );
            seg.position.y = 2.2 + i * 4.4;
            this.addOutline(seg, 1.04);
            g.add(seg);
          }
          const lantern = new THREE.Mesh(
            new THREE.CylinderGeometry(2, 2, 2.6, 12),
            new THREE.MeshBasicMaterial({ color: "#FFE66D" })
          );
          lantern.position.y = 23.4;
          g.add(lantern);
          const cap = new THREE.Mesh(new THREE.ConeGeometry(2.6, 3, 12), redMat);
          cap.position.y = 26;
          this.addOutline(cap, 1.06);
          g.add(cap);
        } else if (prop.kind === "palm") {
          const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.85, 8.5, 8), this.toonMat("#C68642"));
          trunk.position.y = 4.2;
          trunk.rotation.z = 0.12;
          g.add(trunk);
          const leafMat = this.toonMat("#2ECC71");
          const leafTopMat = this.toonMat("#58E888");
          for (let tier = 0; tier < 2; tier++) {
            for (let i = 0; i < 6; i++) {
              const frond = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.24, 4.4 - tier * 1.1), tier === 0 ? leafMat : leafTopMat);
              const ang = i / 6 * Math.PI * 2 + tier * 0.5;
              frond.position.set(Math.sin(ang) * (2 - tier * 0.4) - 0.4, 8.3 + tier * 0.5, Math.cos(ang) * (2 - tier * 0.4));
              frond.rotation.y = ang;
              frond.rotation.x = 0.36 - tier * 0.15;
              g.add(frond);
            }
          }
        } else if (prop.kind === "crane") {
          const towerMat = this.toonMat(prop.color);
          const boomMat = this.toonMat(prop.accent || "#00F0FF");
          const tower = new THREE.Mesh(new THREE.BoxGeometry(2.4, 21, 2.4), towerMat);
          tower.position.y = 10.5;
          this.addOutline(tower, 1.04);
          g.add(tower);
          const cab = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.6, 3.4), this.toonMat("#FFD93D"));
          cab.position.set(0, 18.5, 0);
          this.addOutline(cab, 1.05);
          g.add(cab);
          const boomPivot = new THREE.Group();
          boomPivot.position.set(0, 20.5, 0);
          const boom = new THREE.Mesh(new THREE.BoxGeometry(2, 1.4, 24), boomMat);
          boom.position.set(0, 0, 8.5);
          this.addOutline(boom, 1.04);
          boomPivot.add(boom);
          const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 5, 6), darkMat);
          cable.position.set(0, -2.6, 15);
          boomPivot.add(cable);
          const cargo = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.2, 5.2), this.toonMat("#FF6B4A"));
          cargo.position.set(0, -5.8, 15);
          this.addOutline(cargo, 1.05);
          boomPivot.add(cargo);
          g.add(boomPivot);
          this.animatedScenery.push({ kind: "crane", part: boomPivot, phase: prop.animPhase ?? 0 });
        } else if (prop.kind === "container") {
          const box = new THREE.Mesh(new THREE.BoxGeometry(4.4, 4.2, 9.6), this.toonMat(prop.color));
          box.position.y = 2.1;
          this.addOutline(box, 1.04);
          g.add(box);
          const topBox = new THREE.Mesh(new THREE.BoxGeometry(4.2, 3.6, 8.4), this.toonMat("#FFD93D"));
          topBox.position.set(0.2, 5.9, -0.3);
          this.addOutline(topBox, 1.04);
          g.add(topBox);
        } else if (prop.kind === "neon_arch") {
          const glowMat = new THREE.MeshBasicMaterial({ color: prop.color });
          for (const side of [-1, 1]) {
            const leg = new THREE.Mesh(new THREE.BoxGeometry(1.1, 10.2, 1.1), darkMat);
            leg.position.set(side * 9, 5.1, 0);
            g.add(leg);
            const strip = new THREE.Mesh(new THREE.BoxGeometry(0.35, 9.4, 1.25), glowMat);
            strip.position.set(side * 8.4, 5.1, 0);
            g.add(strip);
          }
          const topBar = new THREE.Mesh(new THREE.BoxGeometry(19.5, 1.3, 1.2), darkMat);
          topBar.position.set(0, 10.2, 0);
          g.add(topBar);
          const neonTop = new THREE.Mesh(new THREE.BoxGeometry(18.2, 0.55, 1.35), glowMat);
          neonTop.position.set(0, 10.2, 0);
          g.add(neonTop);
        } else if (prop.kind === "lamp_post") {
          const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 7.2, 8), darkMat);
          pole.position.y = 3.6;
          g.add(pole);
          const lamp = new THREE.Mesh(
            new THREE.SphereGeometry(0.65, 10, 10),
            new THREE.MeshBasicMaterial({ color: prop.accent || "#00F0FF" })
          );
          lamp.position.set(0, 7.4, 0);
          g.add(lamp);
        } else if (prop.kind === "pine") {
          const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.65, 3.2, 8), this.toonMat("#7F4F24"));
          trunk.position.y = 1.6;
          g.add(trunk);
          const c1 = new THREE.Mesh(new THREE.ConeGeometry(3.2, 4.4, 9), this.toonMat(prop.color));
          c1.position.y = 4.6;
          this.addOutline(c1, 1.05);
          g.add(c1);
          const c2 = new THREE.Mesh(new THREE.ConeGeometry(2.5, 3.8, 9), this.toonMat(prop.accent || "#52B788"));
          c2.position.y = 7.2;
          this.addOutline(c2, 1.05);
          g.add(c2);
          const c3 = new THREE.Mesh(new THREE.ConeGeometry(1.7, 3, 9), this.toonMat(prop.color));
          c3.position.y = 9.4;
          g.add(c3);
        } else if (prop.kind === "citrus_tree") {
          const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.72, 4.2, 8), this.toonMat("#8B5A2B"));
          trunk.position.y = 2.1;
          g.add(trunk);
          const crown1 = new THREE.Mesh(new THREE.SphereGeometry(2.8, 12, 10), this.toonMat(prop.color));
          crown1.position.y = 5.4;
          this.addOutline(crown1, 1.05);
          g.add(crown1);
          const crown2 = new THREE.Mesh(new THREE.SphereGeometry(2, 10, 8), this.toonMat("#80ED99"));
          crown2.position.set(1.2, 6.4, 0.8);
          g.add(crown2);
          const fruitMat = this.toonMat(prop.accent || "#FF9F1C");
          for (const [fx, fy, fz] of [
            [1.8, 5.2, 1.5],
            [-1.7, 5.6, 1.4],
            [0.4, 6.8, -1.6],
            [-1.2, 4.5, -1.4]
          ]) {
            const fruit = new THREE.Mesh(new THREE.SphereGeometry(0.45, 8, 8), fruitMat);
            fruit.position.set(fx, fy, fz);
            g.add(fruit);
          }
        } else if (prop.kind === "cliff") {
          const base = new THREE.Mesh(new THREE.DodecahedronGeometry(4.8, 0), this.toonMat(prop.color));
          base.position.y = 3.2;
          base.scale.set(1.25, 1.35, 1.1);
          this.addOutline(base, 1.04);
          g.add(base);
          const cap = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 4.4, 1.2, 8), this.toonMat(prop.accent || "#69C259"));
          cap.position.y = 6.8;
          g.add(cap);
        } else if (prop.kind === "lookout") {
          const deck = new THREE.Mesh(new THREE.BoxGeometry(9.5, 1.2, 7.5), this.toonMat("#C68642"));
          deck.position.y = 0.6;
          this.addOutline(deck, 1.04);
          g.add(deck);
          for (const [px, pz] of [[-3.8, -2.8], [3.8, -2.8], [-3.8, 2.8], [3.8, 2.8]]) {
            const p = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 5.6, 8), this.toonMat("#FFFDF7"));
            p.position.set(px, 3.6, pz);
            g.add(p);
          }
          const roof = new THREE.Mesh(new THREE.ConeGeometry(6.8, 3.4, 4), this.toonMat(prop.accent || "#9CE62E"));
          roof.position.y = 8;
          roof.rotation.y = Math.PI * 0.25;
          this.addOutline(roof, 1.05);
          g.add(roof);
        } else if (prop.kind === "crystal") {
          const outerMat = new THREE.MeshStandardMaterial({
            color: prop.color,
            emissive: prop.color,
            emissiveIntensity: 0.35,
            roughness: 0.12,
            metalness: 0.2,
            transparent: true,
            opacity: 0.82
          });
          const coreMat = new THREE.MeshBasicMaterial({ color: "#FFFFFF" });
          const shards = [
            [0, 3.4, 0, 1.4, 7.2, 0.08],
            [-1.6, 2.3, 0.8, 1, 4.8, 0.28],
            [1.5, 2.6, -0.6, 1.05, 5.4, -0.24]
          ];
          for (const [sx, sy, sz, sr, sh, rz] of shards) {
            const shard = new THREE.Mesh(new THREE.ConeGeometry(sr, sh, 6), outerMat);
            shard.position.set(sx, sy, sz);
            shard.rotation.z = rz;
            this.addOutline(shard, 1.06);
            g.add(shard);
            const core = new THREE.Mesh(new THREE.ConeGeometry(sr * 0.42, sh * 0.65, 5), coreMat);
            core.position.set(sx, sy - 0.4, sz);
            core.rotation.z = rz;
            g.add(core);
          }
        } else if (prop.kind === "cave_arch") {
          const rockMat = this.toonMat(prop.color);
          const glowMat = new THREE.MeshBasicMaterial({ color: prop.accent || "#7DF9FF" });
          const arch = new THREE.Mesh(new THREE.TorusGeometry(12.2, 2.1, 8, 18, Math.PI), rockMat);
          arch.position.y = 0.5;
          this.addOutline(arch, 1.04);
          g.add(arch);
          for (let i = 0; i < 5; i++) {
            const ang = 0.35 + i / 4 * (Math.PI - 0.7);
            const icicle = new THREE.Mesh(new THREE.ConeGeometry(0.65, 2.4, 6), glowMat);
            icicle.position.set(Math.cos(ang) * 10.6, Math.sin(ang) * 10.6 - 0.5, 0);
            icicle.rotation.z = Math.PI;
            g.add(icicle);
          }
        } else if (prop.kind === "ice_pillar") {
          const pMat = new THREE.MeshStandardMaterial({
            color: prop.color,
            emissive: "#38BDF8",
            emissiveIntensity: 0.28,
            roughness: 0.15
          });
          const pillar = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 2.2, 13, 8), pMat);
          pillar.position.y = 6.5;
          this.addOutline(pillar, 1.05);
          g.add(pillar);
        } else if (prop.kind === "barn") {
          const wall = new THREE.Mesh(new THREE.BoxGeometry(12, 8, 10), this.toonMat(prop.color));
          wall.position.y = 4;
          this.addOutline(wall, 1.04);
          g.add(wall);
          const roof = new THREE.Mesh(new THREE.ConeGeometry(9.2, 4.8, 4), this.toonMat(prop.accent || "#FFD275"));
          roof.position.y = 10.4;
          roof.rotation.y = Math.PI * 0.25;
          this.addOutline(roof, 1.04);
          g.add(roof);
        } else if (prop.kind === "windmill") {
          const tower = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 3.6, 14, 10), this.toonMat(prop.color));
          tower.position.y = 7;
          this.addOutline(tower, 1.04);
          g.add(tower);
          const cap = new THREE.Mesh(new THREE.ConeGeometry(2.6, 2.6, 10), this.toonMat(prop.accent || "#FF9F43"));
          cap.position.y = 15.2;
          g.add(cap);
          const blades = new THREE.Group();
          blades.position.set(0, 12.2, 2.5);
          const bladeMat = this.toonMat("#FF9F43");
          for (let i = 0; i < 4; i++) {
            const b = new THREE.Mesh(new THREE.BoxGeometry(1.2, 6.2, 0.25), bladeMat);
            const ang = i / 4 * Math.PI * 2;
            b.position.set(Math.sin(ang) * 3.1, Math.cos(ang) * 3.1, 0);
            b.rotation.z = -ang;
            this.addOutline(b, 1.06);
            blades.add(b);
          }
          g.add(blades);
          this.animatedScenery.push({ kind: "windmill", part: blades, phase: prop.animPhase ?? 0 });
        } else if (prop.kind === "fence_post") {
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.45, 2.2, 0.45), this.toonMat(prop.color));
          post.position.y = 1.1;
          g.add(post);
          const rail = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.3, 4.6), this.toonMat(prop.accent || "#FFD275"));
          rail.position.y = 1.6;
          g.add(rail);
        } else if (prop.kind === "umbrella") {
          const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 4.2, 8), darkMat);
          pole.position.y = 2.1;
          g.add(pole);
          const canopy = new THREE.Mesh(new THREE.ConeGeometry(3, 1.4, 8), this.toonMat(prop.color));
          canopy.position.y = 4.3;
          this.addOutline(canopy, 1.05);
          g.add(canopy);
        } else if (prop.kind === "hut") {
          const base = new THREE.Mesh(new THREE.BoxGeometry(5.5, 4.8, 5.2), this.toonMat(prop.color));
          base.position.y = 2.4;
          this.addOutline(base, 1.05);
          g.add(base);
          const roof = new THREE.Mesh(new THREE.ConeGeometry(4.4, 2.8, 4), this.toonMat(prop.accent || "#FF6B4A"));
          roof.position.y = 6.2;
          roof.rotation.y = Math.PI * 0.25;
          this.addOutline(roof, 1.05);
          g.add(roof);
        } else if (prop.kind === "crate") {
          const box = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.6, 2.6), this.toonMat(prop.color));
          box.position.y = 1.3;
          this.addOutline(box, 1.06);
          g.add(box);
        } else if (prop.kind === "buoy") {
          const base = new THREE.Mesh(new THREE.SphereGeometry(1.4, 10, 10), this.toonMat(prop.color));
          base.position.y = 0.6;
          g.add(base);
          const top = new THREE.Mesh(new THREE.ConeGeometry(0.8, 2, 8), this.toonMat(prop.accent || "#FFFFFF"));
          top.position.y = 2.2;
          g.add(top);
        } else if (prop.kind === "rock") {
          const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(3.2, 0), this.toonMat(prop.color));
          rock.position.y = 1.6;
          rock.scale.set(1.2, 0.8, 1);
          this.addOutline(rock, 1.05);
          g.add(rock);
        } else if (prop.kind === "sky_pylon") {
          const cap = new THREE.Mesh(new THREE.BoxGeometry(11.5, 1.1, 2.4), this.toonMat(prop.accent || "#00B4D8"));
          cap.position.y = -0.85;
          g.add(cap);
          const col = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.9, 17, 10), this.toonMat(prop.color));
          col.position.y = -9.6;
          this.addOutline(col, 1.04);
          g.add(col);
        } else if (prop.kind === "balloon") {
          const env = new THREE.Mesh(new THREE.SphereGeometry(4.2, 14, 12), this.toonMat(prop.color));
          env.scale.set(1, 1.18, 1);
          env.position.y = 4.6;
          this.addOutline(env, 1.04);
          g.add(env);
          const stripe = new THREE.Mesh(new THREE.TorusGeometry(4.15, 0.42, 8, 18), this.toonMat(prop.accent || "#FFFDF7"));
          stripe.rotation.x = Math.PI / 2;
          stripe.position.y = 4.6;
          g.add(stripe);
          const basket = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.4, 1.8), this.toonMat("#C68642"));
          basket.position.y = -1.2;
          g.add(basket);
          this.animatedScenery.push({ kind: "balloon", part: g, phase: prop.animPhase ?? 0, baseY: prop.pos.y });
        } else if (prop.kind === "quarry_arch") {
          const arch = new THREE.Mesh(new THREE.TorusGeometry(11.4, 1.8, 8, 18, Math.PI), this.toonMat(prop.color));
          arch.position.y = 0.5;
          this.addOutline(arch, 1.04);
          g.add(arch);
          const gemMat = new THREE.MeshBasicMaterial({ color: prop.accent || "#FF70A6" });
          for (const side of [-1, 1]) {
            const gem = new THREE.Mesh(new THREE.ConeGeometry(1.1, 3.6, 6), gemMat);
            gem.position.set(side * 9.5, 6.2, 0);
            gem.rotation.z = side * 0.45;
            g.add(gem);
          }
        } else if (prop.kind === "drain_arch") {
          const concrete = this.toonMat(prop.color);
          const stripeMat = this.toonMat(prop.accent || "#F59E0B");
          for (const side of [-1, 1]) {
            const wall = new THREE.Mesh(new THREE.BoxGeometry(1.8, 9.6, 2.2), concrete);
            wall.position.set(side * 10.2, 4.8, 0);
            this.addOutline(wall, 1.04);
            g.add(wall);
          }
          const beam = new THREE.Mesh(new THREE.BoxGeometry(22.4, 2, 2.4), concrete);
          beam.position.set(0, 9.6, 0);
          this.addOutline(beam, 1.04);
          g.add(beam);
          const warn = new THREE.Mesh(new THREE.BoxGeometry(20, 0.55, 2.52), stripeMat);
          warn.position.set(0, 8.8, 0);
          g.add(warn);
        } else if (prop.kind === "boiler_tower") {
          const body = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.8, 12, 12), this.toonMat(prop.color));
          body.position.y = 6;
          this.addOutline(body, 1.04);
          g.add(body);
          const band = new THREE.Mesh(new THREE.TorusGeometry(3.6, 0.35, 8, 16), this.toonMat(prop.accent || "#FFE066"));
          band.rotation.x = Math.PI / 2;
          band.position.y = 7.5;
          g.add(band);
          const chimney = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.4, 5.5, 10), darkMat);
          chimney.position.set(1.2, 14.2, 0);
          g.add(chimney);
        } else if (prop.kind === "steam_pipe") {
          const pipeMat = this.toonMat(prop.color);
          const ringMat = this.toonMat(prop.accent || "#FFE066");
          for (const side of [-1, 1]) {
            const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.1, 9.8, 10), pipeMat);
            leg.position.set(side * 10, 4.9, 0);
            this.addOutline(leg, 1.05);
            g.add(leg);
          }
          const top = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 20.6, 10), pipeMat);
          top.rotation.z = Math.PI / 2;
          top.position.set(0, 9.8, 0);
          this.addOutline(top, 1.04);
          g.add(top);
          const collar = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 1.4, 10), ringMat);
          collar.rotation.z = Math.PI / 2;
          collar.position.set(0, 9.8, 0);
          g.add(collar);
        }
        return g;
      }
      // ---------------------------------------------------------------------------
      // UPGRADED 3D BOTTLE-CAP KART & SCULPTED ANIMAL DRIVERS
      // ---------------------------------------------------------------------------
      getOrCreateKart(r) {
        const existing = this.kartVisuals.get(r.id);
        const skin=r.config.isPlayer?[settings.paint,settings.trim,settings.helmet,settings.tyre,settings.body,settings.wing,settings.outfit,settings.camo,settings.decals,settings.rim].join("/"): "";
        if (existing) {
          if (existing.driverId === r.config.driverId && existing.skin===skin) return existing;
          this.scene.remove(existing.root);
          this.disposeMeshes(existing.root);
          this.kartVisuals.delete(r.id);
        }
        const root = new THREE.Group();
        const bodyGroup = new THREE.Group();
        root.add(bodyGroup);
        const cfg = r.config;
        const primaryMat = this.toonMat((r.config.isPlayer && [null,"#ff426c","#58deff","#946cff","#ffdc52"][settings.paint])||cfg.primaryColor);
        const secondaryMat = this.toonMat(cfg.secondaryColor);
        const accentMat = this.toonMat((r.config.isPlayer&&[null,"#e4ff43","#ef80ff"][settings.trim])||cfg.accentColor);
        const darkMat = this.toonMat("#14284B");
        const tireMat = this.toonMat("#1F2A3E");
        const rimMat = this.toonMat(cfg.isPlayer?["#fffdf7","#ff3760","#1b2948","#ffd654"][settings.rim]:"#FFFDF7");
        const chromeMat = new THREE.MeshStandardMaterial({color:"#e0edfa",metalness:.56,roughness:.28});
        const shadowPlane = new THREE.Mesh(
          new THREE.PlaneGeometry(3.2, 3.8),
          new THREE.MeshBasicMaterial({
            map: this.contactShadowTex,
            transparent: true,
            depthWrite: false
          })
        );
        shadowPlane.rotation.x = -Math.PI / 2;
        shadowPlane.position.y = 0.06;
        root.add(shadowPlane);
        const lowerHull = new THREE.Mesh(new THREE.CylinderGeometry(1.14, 1.2, 0.36, 18), secondaryMat);
        lowerHull.position.set(0, 0.48, 0);
        lowerHull.scale.set(0.95, 1, 1.28);
        lowerHull.castShadow = true;
        this.addOutline(lowerHull, 1.06);
        bodyGroup.add(lowerHull);
        const upperDeck = new THREE.Mesh(new THREE.CylinderGeometry(1.04, 1.15, 0.34, 18), primaryMat);
        upperDeck.position.set(0, 0.78, 0);
        upperDeck.scale.set(0.95, 1, 1.26);
        upperDeck.castShadow = true;
        this.addOutline(upperDeck, 1.06);
        bodyGroup.add(upperDeck);suit(cfg,bodyGroup,primaryMat,accentMat);
        const crimpGeo = new THREE.CylinderGeometry(0.11, 0.14, 0.44, 6);
        for (let i = 0; i < 16; i++) {
          const ang = i / 16 * Math.PI * 2;
          const crimp = new THREE.Mesh(crimpGeo, primaryMat);
          crimp.position.set(Math.sin(ang) * 1.06, 0.62, Math.cos(ang) * 1.4);
          bodyGroup.add(crimp);
        }
        const rim = new THREE.Mesh(new THREE.TorusGeometry(1, 0.11, 8, 20), accentMat);
        rim.rotation.x = Math.PI / 2;
        rim.scale.set(0.94, 1.24, 1);
        rim.position.set(0, 0.94, 0);
        bodyGroup.add(rim);
        const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.12, 2.35), accentMat);
        stripe.position.set(0, 0.95, 0.08);
        bodyGroup.add(stripe);
        const nose = new THREE.Mesh(new THREE.SphereGeometry(0.55, 12, 10), primaryMat);
        nose.scale.set(1.2, 0.52, 0.95);
        nose.position.set(0, 0.64, 1.38);
        this.addOutline(nose, 1.07);
        bodyGroup.add(nose);
        const headlightLensMat = new THREE.MeshBasicMaterial({ color: "#FFF8B8" });
        for (const side of [-1, 1]) {
          const bezel = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.14, 12), darkMat);
          bezel.rotation.x = Math.PI / 2;
          bezel.position.set(side * 0.56, 0.72, 1.48);
          bodyGroup.add(bezel);
          const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.16, 12), headlightLensMat);
          lens.rotation.x = Math.PI / 2;
          lens.position.set(side * 0.56, 0.72, 1.5);
          bodyGroup.add(lens);
        }
        for (const [fx, fz] of [[-1.02, 0.86], [1.02, 0.86], [-1.06, -0.86], [1.06, -0.86]]) {
          const fender = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.09, 6, 12, Math.PI), secondaryMat);
          fender.rotation.y = Math.PI / 2;
          fender.position.set(fx, 0.54, fz);
          bodyGroup.add(fender);
        }
        const engineBlock = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.46, 0.52), chromeMat);
        engineBlock.position.set(0, 0.96, -1.24);
        this.addOutline(engineBlock, 1.07);
        bodyGroup.add(engineBlock);
        const kit=cfg.isPlayer?settings.body:({crab:1,seagull:1,seal:2,puffer:2}[cfg.driverId]||0);
        if(kit){
          const part=(geo,mat,x,y,z)=>{
            const mesh=new THREE.Mesh(geo,mat);mesh.position.set(x,y,z);bodyGroup.add(mesh);
            return mesh;
          };
          if(kit===1){
            for(const side of [-1,1]){
              part(new THREE.BoxGeometry(.12,.65,.24),darkMat,side*.62,1.25,-1.2);
              part(new THREE.BoxGeometry(.11,.44,.58),accentMat,side*1.1,1.59,-1.23);
            }
            part(new THREE.BoxGeometry(2.25,.14,.49),primaryMat,0,1.56,-1.23).rotation.x=.18;
          }else{
            for(const side of [-1,1]){
              part(new THREE.CylinderGeometry(.21,.16,2.85,12),accentMat,side*.89,.8,0).rotation.x=Math.PI/2;
              part(new THREE.SphereGeometry(.23,10,8),secondaryMat,side*.89,.8,-1.4);
            }
            nose.scale.set(1.62,.65,1.16);
          }
        }
        for (const side of [-1, 1]) {
          const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.36, 10), accentMat);
          cyl.position.set(side * 0.25, 1.24, -1.22);
          bodyGroup.add(cyl);
          const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.62, 10), darkMat);
          pipe.rotation.x = Math.PI * 0.42;
          pipe.position.set(side * 0.32, 0.72, -1.56);
          bodyGroup.add(pipe);
        }
        const brakeLightMat = new THREE.MeshBasicMaterial({ color: "#7A1C1C" });
        const brakeBar = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.16, 0.12), brakeLightMat);
        brakeBar.position.set(0, 0.64, -1.52);
        bodyGroup.add(brakeBar);
        const steerCol = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.68, 8), darkMat);
        steerCol.rotation.x = -0.58;
        steerCol.position.set(0, 1.08, 0.65);
        bodyGroup.add(steerCol);
        const steerWheelGroup = new THREE.Group();
        steerWheelGroup.position.set(0, 1.28, 0.48);
        steerWheelGroup.rotation.x = -0.45;
        const swRing = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.055, 8, 16), darkMat);
        steerWheelGroup.add(swRing);
        const swHub = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.08, 10), accentMat);
        swHub.rotation.x = Math.PI / 2;
        steerWheelGroup.add(swHub);
        bodyGroup.add(steerWheelGroup);
        const wheels = [];
        const frontSteerPivots = [];
        const wheelOffsets = [
          [-1.08, 0.42, 0.86, true],
          [1.08, 0.42, 0.86, true],
          [-1.12, 0.46, -0.86, false],
          [1.12, 0.46, -0.86, false]
        ];
        for (const [wx, wy, wz, isFront] of wheelOffsets) {
          const pivot = new THREE.Group();
          pivot.position.set(wx, wy, wz);
          root.add(pivot);
          if (isFront) frontSteerPivots.push(pivot);
          const spinGroup = new THREE.Group();
          pivot.add(spinGroup);
          const radius = isFront ? 0.41 : 0.46;
          const width = isFront ? 0.34 : 0.42;
          const tire = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, width, 14), tireMat);
          tire.rotation.z = Math.PI / 2;
          tire.castShadow = true;
          spinGroup.add(tire);
          for (let t = 0; t < 6; t++) {
            const ang = t / 6 * Math.PI * 2;
            const rib = new THREE.Mesh(new THREE.BoxGeometry(width + 0.02, 0.08, 0.09), darkMat);
            rib.position.set(0, Math.sin(ang) * radius, Math.cos(ang) * radius);
            rib.rotation.x = -ang;
            spinGroup.add(rib);
          }
          const hub = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.52, radius * 0.52, width + 0.04, 12), rimMat);
          hub.rotation.z = Math.PI / 2;
          spinGroup.add(hub);
          const spoke = new THREE.Mesh(new THREE.BoxGeometry(width + 0.06, radius * 0.85, 0.08), accentMat);
          spinGroup.add(spoke);
          wheels.push(spinGroup);
        }
        const { driverGroup, swayPart, eyeGroups } = this.createAnimalDriver(
          cfg.species,
          cfg.animalColor,
          cfg.animalBelly,
          (r.config.isPlayer&&[null,"#ff5355","#34ebbe"][settings.outfit])||cfg.secondaryColor,
          (r.config.isPlayer && [null,"#eb4477","#ffd44c"][settings.helmet])||cfg.helmetColor
        );
        driverGroup.position.set(0, 0.92, -0.06);
        bodyGroup.add(driverGroup);
        const shieldMesh = new THREE.Mesh(
          new THREE.SphereGeometry(2, 18, 16),
          new THREE.MeshBasicMaterial({
            color: "#6CF5E8",
            transparent: true,
            opacity: 0.36,
            depthWrite: false
          })
        );
        shieldMesh.position.set(0, 1.15, 0);
        shieldMesh.visible = false;
        root.add(shieldMesh);
        const lemonRing = new THREE.Mesh(
          new THREE.TorusGeometry(1.75, 0.14, 8, 22),
          new THREE.MeshBasicMaterial({
            color: "#CCFF33",
            transparent: true,
            opacity: 0.82
          })
        );
        lemonRing.rotation.x = Math.PI / 2;
        lemonRing.position.set(0, 0.25, 0);
        lemonRing.visible = false;
        root.add(lemonRing);
        const foamRing = new THREE.Mesh(
          new THREE.TorusGeometry(1.9, 0.24, 10, 22),
          new THREE.MeshBasicMaterial({
            color: "#FF70A6",
            transparent: true,
            opacity: 0.72
          })
        );
        foamRing.rotation.x = Math.PI / 2;
        foamRing.position.set(0, 0.82, 0);
        foamRing.visible = false;
        root.add(foamRing);
        const driftAuraGroup = new THREE.Group();
        const driftAuraMat = new THREE.MeshBasicMaterial({
          color: "#38D9C0",
          transparent: true,
          opacity: 0.85
        });
        for (let i = 0; i < 6; i++) {
          const ang = i / 6 * Math.PI * 2;
          const b = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), driftAuraMat);
          b.position.set(Math.cos(ang) * 0.72, Math.sin(ang) * 0.42, 0);
          driftAuraGroup.add(b);
        }
        driftAuraGroup.position.set(0, 0.75, -1.75);
        driftAuraGroup.visible = false;
        bodyGroup.add(driftAuraGroup);
        const boostJetMat = new THREE.MeshBasicMaterial({ color: "#FFF6E0", transparent: true, opacity: 0.9 });
        const boostJet = new THREE.Mesh(new THREE.ConeGeometry(0.48, 2.3, 10), boostJetMat);
        boostJet.rotation.x = -Math.PI / 2;
        boostJet.position.set(0, 0.7, -2.55);
        boostJet.visible = false;
        bodyGroup.add(boostJet);
        this.scene.add(root);
        const vis = {
          skin,primaryMat,
          driverId: cfg.driverId,
          root,
          bodyGroup,
          driverGroup,
          steerWheelGroup,
          frontSteerPivots,
          wheels,
          eyeGroups,
          swayPart,
          brakeLightMat,
          shieldMesh,
          lemonRing,
          foamRing,
          driftAuraGroup,
          driftAuraMat,
          boostJet,
          boostJetMat
        };
        this.kartVisuals.set(r.id, vis);
        return vis;
      }
      createAnimalDriver(species, bodyColor, bellyColor, accentColor, helmetColor) {
        const driverGroup = new THREE.Group();
        const swayPart = new THREE.Group();
        const eyeGroups = [];
        const furMat = this.toonMat(bodyColor);
        const bellyMat = this.toonMat(bellyColor);
        const accentMat = this.toonMat(accentColor);
        const helmetMat = this.toonMat(helmetColor);
        const darkMat = this.toonMat("#14284B");
        const whiteMat = this.toonMat("#FFFFFF");
        const gloveMat = this.toonMat("#FFFDF7");
        const torso = new THREE.Mesh(new THREE.SphereGeometry(0.52, 14, 12), furMat);
        torso.position.set(0, 0.34, 0);
        torso.scale.set(1.02, 0.94, 0.92);
        this.addOutline(torso, 1.08);
        driverGroup.add(torso);
        const chest = new THREE.Mesh(new THREE.SphereGeometry(0.38, 10, 10), bellyMat);
        chest.position.set(0, 0.32, 0.25);
        chest.scale.set(0.92, 0.85, 0.6);
        driverGroup.add(chest);
        for (const side of [-1, 1]) {
          const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.13, 0.56, 8), furMat);
          arm.rotation.x = Math.PI * 0.42;
          arm.rotation.z = side * 0.35;
          arm.position.set(side * 0.42, 0.42, 0.34);
          driverGroup.add(arm);
          const glove = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 10), gloveMat);
          glove.position.set(side * 0.27, 0.42, 0.56);
          this.addOutline(glove, 1.12);
          driverGroup.add(glove);
        }
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.54, 16, 14), furMat);
        head.position.set(0, 0.96, 0.04);
        this.addOutline(head, 1.08);
        driverGroup.add(head);
        const helmetShell = new THREE.Mesh(
          new THREE.SphereGeometry(0.585, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.58),
          helmetMat
        );
        helmetShell.position.set(0, 1, 0.02);
        helmetShell.rotation.x = -0.25;
        this.addOutline(helmetShell, 1.05);
        driverGroup.add(helmetShell);
        const helmetStripe = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.95), whiteMat);
        helmetStripe.position.set(0, 1.52, -0.02);
        driverGroup.add(helmetStripe);
        if (species !== "crab") {
          for (const side of [-1, 1]) {
            const eyeG = new THREE.Group();
            eyeG.position.set(side * 0.21, 1.02, 0.48);
            const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 10), whiteMat);
            sclera.scale.set(1, 1.12, 0.65);
            eyeG.add(sclera);
            const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), darkMat);
            pupil.position.set(0, 0, 0.06);
            eyeG.add(pupil);
            const glint = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 6), new THREE.MeshBasicMaterial({ color: "#FFFFFF" }));
            glint.position.set(side * 0.03, 0.04, 0.11);
            eyeG.add(glint);
            driverGroup.add(eyeG);
            eyeGroups.push(eyeG);
          }
        }
        swayPart.position.set(0, 0.98, 0.04);
        driverGroup.add(swayPart);
        if (species === "otter") {
          const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 10), bellyMat);
          muzzle.scale.set(1.15, 0.85, 0.95);
          muzzle.position.set(0, 0.84, 0.45);
          driverGroup.add(muzzle);
          const nose = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), darkMat);
          nose.scale.set(1.2, 0.8, 0.8);
          nose.position.set(0, 0.91, 0.68);
          driverGroup.add(nose);
          const strap = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.06, 8, 18), darkMat);
          strap.rotation.x = Math.PI / 2;
          strap.position.set(0, 1.2, 0.04);
          driverGroup.add(strap);
          const lensMat = new THREE.MeshBasicMaterial({ color: "#7DF9FF" });
          for (const side of [-1, 1]) {
            const frame = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.14, 12), accentMat);
            frame.rotation.x = Math.PI / 2;
            frame.position.set(side * 0.22, 1.24, 0.45);
            driverGroup.add(frame);
            const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.16, 12), lensMat);
            lens.rotation.x = Math.PI / 2;
            lens.position.set(side * 0.22, 1.24, 0.47);
            driverGroup.add(lens);
          }
          for (const side of [-1, 1]) {
            const ear = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), furMat);
            ear.position.set(side * 0.48, 0.36, -0.04);
            this.addOutline(ear, 1.14);
            swayPart.add(ear);
          }
          const scarf = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.12, 0.78), this.toonMat("#FFD93D"));
          scarf.position.set(0, -0.44, -0.58);
          this.addOutline(scarf, 1.08);
          swayPart.add(scarf);
        } else if (species === "crab") {
          for (const side of [-1, 1]) {
            const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.36, 8), furMat);
            stalk.position.set(side * 0.24, 0.6, 0.12);
            swayPart.add(stalk);
            const eyeG = new THREE.Group();
            eyeG.position.set(side * 0.24, 0.78, 0.16);
            const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 10), whiteMat);
            eyeG.add(sclera);
            const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), darkMat);
            pupil.position.set(0, 0, 0.09);
            eyeG.add(pupil);
            swayPart.add(eyeG);
            eyeGroups.push(eyeG);
            const claw = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 10), furMat);
            claw.scale.set(1.25, 0.85, 1.1);
            claw.position.set(side * 0.72, -0.08, 0.15);
            this.addOutline(claw, 1.12);
            swayPart.add(claw);
          }
        } else if (species === "seagull") {
          const beak = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.56, 8), this.toonMat("#FFB800"));
          beak.rotation.x = Math.PI / 2;
          beak.position.set(0, 0.9, 0.68);
          this.addOutline(beak, 1.1);
          driverGroup.add(beak);
          for (const side of [-1, 1]) {
            const wing = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.15, 0.38), bellyMat);
            wing.position.set(side * 0.66, -0.45, -0.05);
            this.addOutline(wing, 1.08);
            swayPart.add(wing);
          }
        } else if (species === "seal") {
          const snout = new THREE.Mesh(new THREE.SphereGeometry(0.26, 10, 10), bellyMat);
          snout.scale.set(1.2, 0.85, 0.9);
          snout.position.set(0, 0.84, 0.46);
          driverGroup.add(snout);
          const nose = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), darkMat);
          nose.position.set(0, 0.9, 0.68);
          driverGroup.add(nose);
          for (const side of [-1, 1]) {
            const flipper = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.15, 0.34), furMat);
            flipper.position.set(side * 0.6, -0.46, 0.05);
            swayPart.add(flipper);
          }
        } else if (species === "puffer") {
          head.scale.set(1.18, 1.12, 1.12);
          for (let i = 0; i < 6; i++) {
            const ang = i / 6 * Math.PI * 2;
            const spike = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.32, 6), accentMat);
            spike.position.set(Math.cos(ang) * 0.58, 0.1 + Math.sin(ang) * 0.35, -0.05);
            spike.rotation.z = ang - Math.PI / 2;
            swayPart.add(spike);
          }
        } else {
          const beak = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.36, 0.72), this.toonMat("#FF8C42"));
          beak.position.set(0, 0.82, 0.64);
          this.addOutline(beak, 1.1);
          driverGroup.add(beak);
        }
        return { driverGroup, swayPart, eyeGroups };
      }
      getOrCreateItemBox(id, pos) {
        const existing = this.itemBoxMeshes.get(id);
        if (existing) return existing;
        const g = new THREE.Group();
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.94, 0.34, 14), this.toonMat("#FFD93D"));
        cap.rotation.x = Math.PI * 0.38;
        this.addOutline(cap, 1.09);
        g.add(cap);
        const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.38, 0), this.toonMat("#FF6B4A"));
        star.position.y = 0.05;
        g.add(star);
        g.position.set(pos.x, pos.y, pos.z);
        this.scene.add(g);
        this.itemBoxMeshes.set(id, g);
        return g;
      }
      createTrapMesh(pos, kind) {
        const g = new THREE.Group();
        if (kind === "sticky_soda") {
          const puddleMat = new THREE.MeshBasicMaterial({
            color: "#9B5DE5",
            transparent: true,
            opacity: 0.84
          });
          const sheenMat = new THREE.MeshBasicMaterial({ color: "#FFD166", transparent: true, opacity: 0.8 });
          const disc = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.3, 0.1, 14), puddleMat);
          disc.position.y = 0.05;
          g.add(disc);
          for (const [ox, oz, r] of [[-0.8, 0.5, 0.45], [0.9, -0.4, 0.38], [0.2, 0.9, 0.32]]) {
            const blob = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 8), sheenMat);
            blob.scale.set(1, 0.38, 1);
            blob.position.set(ox, 0.14, oz);
            g.add(blob);
          }
        } else {
          const mat = new THREE.MeshBasicMaterial({
            color: "#5CEEE6",
            transparent: true,
            opacity: 0.82
          });
          const whiteMat = new THREE.MeshBasicMaterial({ color: "#FFFFFF" });
          const offsets = [
            [0, 0.25, 0, 0.62],
            [-0.48, 0.1, 0.32, 0.42],
            [0.45, 0.15, -0.25, 0.46],
            [0.12, 0.58, 0.1, 0.32]
          ];
          for (const [x, y, z, r] of offsets) {
            const b = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 10), mat);
            b.position.set(x, y, z);
            g.add(b);
          }
          const spec = new THREE.Mesh(new THREE.SphereGeometry(0.16, 6, 6), whiteMat);
          spec.position.set(0.22, 0.55, 0.25);
          g.add(spec);
        }
        g.position.set(pos.x, pos.y, pos.z);
        this.scene.add(g);
        return g;
      }
      createSpeedGateMesh(pos, yaw) {
        const g = new THREE.Group();
        const archMat = new THREE.MeshBasicMaterial({
          color: "#38D9C0",
          transparent: true,
          opacity: 0.88
        });
        const innerMat = new THREE.MeshBasicMaterial({
          color: "#FFD93D",
          transparent: true,
          opacity: 0.65
        });
        const arch = new THREE.Mesh(new THREE.TorusGeometry(2.5, 0.26, 8, 18, Math.PI), archMat);
        arch.position.y = 0.2;
        g.add(arch);
        const inner = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.14, 8, 16, Math.PI), innerMat);
        inner.position.y = 0.2;
        g.add(inner);
        g.position.set(pos.x, pos.y, pos.z);
        g.rotation.y = yaw;
        this.scene.add(g);
        return g;
      }
      resize(width, height) {
        const w = Math.max(1, width);
        const h = Math.max(1, height);
        this.camera.aspect = w / h;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(w, h, false);
      }
      setTrialMarkers(id) {
        if (this.trialId === id) return;
        this.trialId = id;
        this.disposeMeshes(this.trialMarkers);
        if (!id) return;
        const trial = CHALLENGES[id];
        const addLine = (fraction, color, finish) => {
          const s = fraction * this.track.length, sp = sampleTrack(this.track, s);
          const flag = new THREE.Group();
          flag.position.set(sp.pos.x, sp.pos.y + 0.075, sp.pos.z);
          flag.rotation.y = Math.atan2(sp.tangent.x, sp.tangent.z);
          flag.rotation.z = -sp.camber;
          const width = 2 * sp.halfWidth - 0.65;
          const stripe = new THREE.Mesh(
            new THREE.PlaneGeometry(width, finish ? 1.9 : 0.65),
            new THREE.MeshBasicMaterial({ color: finish ? "#ffffff" : color, map: finish ? this.checkTex : null, side: THREE.DoubleSide })
          );
          stripe.rotation.x = -Math.PI / 2;
          flag.add(stripe);
          if (finish) for (const side of [-1, 1]) {
            const post = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, 3.4, 8), new THREE.MeshBasicMaterial({ color: "#173354" }));
            post.position.set(side * width / 2, 1.7, 0);
            const lamp = new THREE.Mesh(new THREE.OctahedronGeometry(0.66), new THREE.MeshBasicMaterial({ color }));
            lamp.position.set(side * width / 2, 3.5, 0);
            flag.add(post, lamp);
          }
          this.trialMarkers.add(flag);
        };
        addLine(trial.start, trial.color, false);
        addLine(trial.end, trial.color, true);
      }
      disposeMeshes(group) {
        const materials = /* @__PURE__ */ new Set();
        group.traverse((obj) => {
          if (!(obj instanceof THREE.Mesh)) return;
          obj.geometry.dispose();
          for (const m of Array.isArray(obj.material) ? obj.material : [obj.material]) materials.add(m);
        });
        materials.forEach((m) => {if(m.map?.userData.decal)m.map.dispose();m.dispose()});
        group.clear();
      }
      makeGhost() {
        const root = new THREE.Group();
        const blue = new THREE.MeshBasicMaterial({ color: GHOST_COLOR, transparent: true, opacity: 0.48, depthWrite: false });
        const gleam = new THREE.MeshBasicMaterial({ color: "#e8fcff", transparent: true, opacity: 0.62, depthWrite: false });
        const foam = new THREE.MeshBasicMaterial({ color: "#298aca", transparent: true, opacity: 0.46, depthWrite: false });
        const shell = new THREE.Mesh(new THREE.CapsuleGeometry(0.78, 1.38, 5, 14), blue);
        shell.rotation.x = Math.PI / 2;
        shell.scale.set(1, 1, 0.48);
        shell.position.y = 0.49;
        const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.44, 14, 10), gleam);
        helmet.position.set(0, 1.14, -0.25);
        const halo = new THREE.Mesh(new THREE.RingGeometry(1.19, 1.27, 32), blue);
        halo.rotation.x = -Math.PI / 2;
        halo.position.y = 0.095;
        const marker = new THREE.Mesh(new THREE.OctahedronGeometry(0.23), new THREE.MeshBasicMaterial({
          color: "#e2fbff",
          transparent: true,
          opacity: 0.88,
          depthWrite: false
        }));
        marker.position.y = 1.94;
        root.add(shell, helmet, halo, marker);
        for (const x of [-0.87, 0.87]) for (const z of [-0.91, 0.91]) {
          const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.31, 0.23, 10), foam);
          wheel.rotation.z = Math.PI / 2;
          wheel.position.set(x, 0.31, z);
          root.add(wheel);
        }
        this.scene.add(root);
        return root;
      }
      updateCornerGuide(state) {
        const show=Boolean(isCornerGuideVisible(settings.cornerGuide,season,state,true));
        if(!this.cornerGuide && show){
          const vertices=cornerGuideGeometry(this.track);
          const markers=new THREE.Group();
          markers.name="Corner guide";
          for(const [name,points,color] of [
            ["Brake bars",vertices.braking,"#ffc473"],
            ["Corner arrows",vertices.turning,"#88ffe2"]
          ]){
            if(!points.length)continue;
            const g=new THREE.BufferGeometry();
            g.setAttribute("position",new THREE.Float32BufferAttribute(points,3));
            const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color,side:THREE.DoubleSide,transparent:true,opacity:.86,depthWrite:false,toneMapped:false}));
            m.name=name;
            m.renderOrder=2;
            markers.add(m);
          }
          this.cornerGuide=markers;
          this.worldGroup.add(markers);
        }
        if(this.cornerGuide)this.cornerGuide.visible=show;
      }
      render(state, dt, alpha = 1) {
        this.updateCornerGuide(state);
        advanceDistrict(this.district,state);
        quality(this,dt,state);
        const a = Math.max(0, Math.min(1, alpha));
        const lerpAngle = (from, to, t) => {
          let diff = (to - from + Math.PI) % (Math.PI * 2) - Math.PI;
          if (diff < -Math.PI) diff += Math.PI * 2;
          return from + diff * t;
        };
        const trial = state.challenge;
        this.setTrialMarkers(trial?.id ?? null);
        const pose = trial?.ghostPose ?? state.ghostPose;
        const showGhost = !!pose && (state.screen === "playing" || state.screen === "paused");
        if (showGhost && pose) {
          const ghost = this.ghostKart ?? (this.ghostKart = this.makeGhost());
          const player2 = state.racers[0];
          ghost.position.set(pose.x, pose.y, pose.z);
          ghost.rotation.y = pose.yaw;
          ghost.visible = Math.hypot(pose.x - player2.pos.x, pose.z - player2.pos.z) > 0.65;
        } else if (this.ghostKart) this.ghostKart.visible = false;
        if (this.seaTexture && this.track.meta.palette.hasWater) {
          this.seaTexture.offset.x = state.time * 0.03 % 1;
          this.seaTexture.offset.y = state.time * 0.02 % 1;
        }
        this.boostPadTex.offset.y = -(state.time * 1.8) % 1;
        this.slipstreamTex.offset.y = -(state.time * 0.9) % 1;
        for (const anim of this.animatedScenery) {
          if (anim.kind === "crane") {
            anim.part.rotation.y = Math.sin(state.time * 0.55 + anim.phase) * 0.42;
          } else if (anim.kind === "windmill") {
            anim.part.rotation.z = -state.time * 0.85 + anim.phase;
          } else if (anim.kind === "balloon" && anim.baseY !== void 0) {
            anim.part.position.y = anim.baseY + Math.sin(state.time * 1.1 + anim.phase) * 1.6;
          }
        }
        for (let i = 0; i < this.steamVentVisuals.length; i++) {
          const sv = this.steamVentVisuals[i];
          const vent = this.track.steamVents[i];
          if (!vent) continue;
          const phase = getSteamVentPhase(vent, state.time);
          const ringMat = sv.warnRing.material;
          if (phase === "idle") {
            ringMat.color.set("#475569");
            sv.warnRing.scale.setScalar(1);
            sv.plumeGroup.visible = false;
          } else if (phase === "telegraph") {
            const pulse = 0.5 + 0.5 * Math.sin(state.time * 22);
            ringMat.color.set(pulse > 0.5 ? "#FFB703" : "#FF5A36");
            sv.warnRing.scale.setScalar(1 + pulse * 0.12);
            sv.plumeGroup.visible = false;
          } else {
            ringMat.color.set("#FF5A36");
            sv.warnRing.scale.setScalar(1.1);
            sv.plumeGroup.visible = true;
            const bob = 0.9 + Math.sin(state.time * 18 + vent.id) * 0.14;
            sv.plumeGroup.scale.set(bob, 1 + Math.cos(state.time * 14 + vent.id) * 0.15, bob);
          }
        }
        for (const [id, vis] of this.kartVisuals) vis.root.visible = !!state.racers.find(r=>r.id===id&&!r.out);
        if (!state.itemBoxes.length) for (const box of this.itemBoxMeshes.values()) box.visible = false;
        for (const r of state.racers) {
          const vis = this.getOrCreateKart(r);
          if(r.out)continue;
          if(r.config.isPlayer&&settings.camo)vis.primaryMat.color.setHSL(settings.camo===1?state.time*.15%1:.51+.1*Math.sin(state.time*2),.82,.58);
          const bounce=(r.hop>0?Math.sin(r.hop/.19*Math.PI)*.23:0)+(r.spring||0)+(r.wobble||0)*.45+.012*Math.sin(r.bouncePhase);
          const ix = r.prevPos.x + (r.pos.x - r.prevPos.x) * a;
          const iy = r.prevPos.y + (r.pos.y - r.prevPos.y) * a;
          const iz = r.prevPos.z + (r.pos.z - r.prevPos.z) * a;
          const iyaw = lerpAngle(r.prevYaw, r.yaw, a);
          const ipitch = r.prevPitch + (r.pitch - r.prevPitch) * a;
          const iroll = r.prevRoll + (r.roll - r.prevRoll) * a;
          const ibodyPitch = r.prevBodyPitch + (r.bodyPitch - r.prevBodyPitch) * a;
          vis.root.position.set(ix, iy, iz);
          vis.root.rotation.set(0, iyaw, 0);
          vis.bodyGroup.position.y = bounce;
          vis.bodyGroup.rotation.x = -ipitch + ibodyPitch+(r.air?r.airPitch||0:0);
          if(r.air && r.trick)vis.bodyGroup.rotation.x+=Math.PI*2*clamp((6.8-r.vy)/13.6,0,1);
          if(state.screen==="gameover"&&r.config.isPlayer)vis.driverGroup.rotation.y=Math.sin(state.time*6)*(.3+settings.pose*.4);
          vis.bodyGroup.rotation.z = iroll;
          vis.driverGroup.rotation.z = -r.steerVisual * 0.2;
          vis.steerWheelGroup.rotation.z = -r.wheelSteerAngle * 1.6;
          for (const eyeG of vis.eyeGroups) {
            eyeG.scale.y = r.isBlinking ? 0.12 : 1;
          }
          vis.swayPart.rotation.z = r.earSway;
          vis.swayPart.rotation.x = -Math.min(0.28, r.speed * 5e-3);
          for (const pivot of vis.frontSteerPivots) {
            pivot.rotation.y = -r.wheelSteerAngle;
          }
          for (const w of vis.wheels) {
            w.rotation.x = r.wheelSpin;
            const mount=w.parent.position;
            const offset=r.wheels16?.find(w=>w.side===Math.sign(mount.x)&&w.axle===Math.sign(mount.z))?.z||0;
            w.position.y=offset-mount.z*Math.sin(ipitch)+.23*(mount.x*iroll-mount.z*ibodyPitch);
          }
          vis.brakeLightMat.color.set(r.brakeAmount > 0.2 ? "#FF3B30" : "#6A1C1C");
          vis.shieldMesh.visible = r.shieldTimer > 0;
          if (r.shieldTimer > 0) {
            vis.shieldMesh.scale.setScalar(1 + Math.sin(state.time * 10) * 0.04);
          }
          vis.lemonRing.visible = r.lemonGripTimer > 0;
          if (vis.lemonRing.visible) {
            vis.lemonRing.rotation.z = state.time * 6;
          }
          vis.foamRing.visible = r.foamBumperTimer > 0;
          if (vis.foamRing.visible) {
            vis.foamRing.scale.setScalar(1 + Math.sin(state.time * 12) * 0.08);
          }
          vis.driftAuraGroup.visible = r.drifting && r.driftCharge > 0.05;
          if (vis.driftAuraGroup.visible) {
            const s = 0.55 + r.driftCharge * 0.75;
            vis.driftAuraGroup.scale.setScalar(s);
            vis.driftAuraGroup.rotation.z = state.time * 8;
            if(r.driftCharge>=.995)vis.driftAuraMat.color.setHSL(state.time*2%1,1,.65);else vis.driftAuraMat.color.set(DRIFT_COLORS[driftTier(r.driftCharge)]);
          }
          const isBoosting = r.boostTimer > 0 || r.driftBoostTimer > 0 || r.draftTimer > 0;
          vis.boostJet.visible = isBoosting;
          if (isBoosting) {
            vis.boostJetMat.color.set(r.draftTimer > 0 && r.boostTimer <= 0 ? "#67E8F9" : "#FFF6E0");
            const flicker = 0.85 + Math.sin(state.time * 42) * 0.22;
            vis.boostJet.scale.set(flicker, flicker, 1 + Math.sin(state.time * 30) * 0.25);
          }
        }
        const activeSkids = /* @__PURE__ */ new Set();
        for (const sk of state.skids) {
          activeSkids.add(sk.id);
          let m = this.skidMeshes.get(sk.id);
          if (!m) {
            const mat = new THREE.MeshBasicMaterial({
              color: sk.color,
              transparent: true,
              opacity: sk.alpha,
              depthWrite: false
            });
            m = new THREE.Mesh(this.skidGeo, mat);
            m.position.set(sk.x, sk.y + 0.04, sk.z);
            m.rotation.y = sk.yaw;
            m.scale.set(sk.width, 1, sk.length);
            this.scene.add(m);
            this.skidMeshes.set(sk.id, m);
          } else {
            m.material.opacity = sk.alpha;
          }
        }
        for (const [id, m] of this.skidMeshes.entries()) {
          if (!activeSkids.has(id)) {
            this.scene.remove(m);
            m.material.dispose();
            this.skidMeshes.delete(id);
          }
        }
        for (const box of state.itemBoxes) {
          const m = this.getOrCreateItemBox(box.id, box.pos);
          m.visible = box.active;
          if (box.active) {
            m.rotation.y = state.time * 2.8 + box.id;
            m.position.y = box.pos.y + Math.sin(state.time * 3.5 + box.id) * 0.22;
          }
        }
        const activeTrapIds = /* @__PURE__ */ new Set();
        for (const trap of state.traps) {
          activeTrapIds.add(trap.id);
          let mesh = this.trapMeshes.get(trap.id);
          if (!mesh) {
            mesh = this.createTrapMesh(trap.pos, trap.kind);
            this.trapMeshes.set(trap.id, mesh);
          }
          if (trap.kind === "trap") {
            const wob = 1 + Math.sin(state.time * 9 + trap.id) * 0.09;
            mesh.scale.set(wob, 1 / wob, wob);
          }
        }
        for (const [id, mesh] of this.trapMeshes.entries()) {
          if (!activeTrapIds.has(id)) {
            this.scene.remove(mesh);
            this.trapMeshes.delete(id);
          }
        }
        const activeGateIds = /* @__PURE__ */ new Set();
        for (const gate of state.speedGates) {
          activeGateIds.add(gate.id);
          let mesh = this.speedGateMeshes.get(gate.id);
          if (!mesh) {
            mesh = this.createSpeedGateMesh(gate.pos, gate.yaw);
            this.speedGateMeshes.set(gate.id, mesh);
          }
          const pulse = 1 + Math.sin(state.time * 8 + gate.id) * 0.04;
          mesh.scale.setScalar(pulse);
        }
        for (const [id, mesh] of this.speedGateMeshes.entries()) {
          if (!activeGateIds.has(id)) {
            this.scene.remove(mesh);
            this.speedGateMeshes.delete(id);
          }
        }
        const activePulseIds = /* @__PURE__ */ new Set();
        for (const ring of state.pulseRings) {
          activePulseIds.add(ring.id);
          let mesh = this.pulseRingMeshes.get(ring.id);
          if (!mesh) {
            const mat = new THREE.MeshBasicMaterial({
              color: ring.phase === "telegraph" ? "#FFB703" : "#FF5A36",
              transparent: true,
              opacity: ring.phase === "telegraph" ? 0.65 : 0.85,
              side: THREE.DoubleSide,
              depthWrite: false
            });
            mesh = new THREE.Mesh(new THREE.RingGeometry(0.84, 1, 28), mat);
            mesh.rotation.x = -Math.PI / 2;
            this.scene.add(mesh);
            this.pulseRingMeshes.set(ring.id, mesh);
          }
          mesh.position.set(ring.pos.x, ring.pos.y, ring.pos.z);
          mesh.scale.setScalar(ring.radius);
          const fade = Math.max(0.15, ring.life / Math.max(0.01, ring.maxLife));
          mesh.material.opacity = ring.phase === "telegraph" ? 0.65 : fade * 0.85;
        }
        for (const [id, mesh] of this.pulseRingMeshes.entries()) {
          if (!activePulseIds.has(id)) {
            this.scene.remove(mesh);
            mesh.material.dispose();
            this.pulseRingMeshes.delete(id);
          }
        }
        for (const ev of state.particles) {
          for (let i = 0; i < ev.count; i++) {
            if (this.particles.length > this.quality*36) break;
            const m = (this.recycled??=[]).pop()??new THREE.Mesh(
              this.particleGeo,
              new THREE.MeshBasicMaterial({ color: ev.color, transparent: true, opacity: 0.9 })
            );
            m.material.color.set(ev.color);m.material.opacity=.9;
            m.position.set(
              ev.pos.x + (Math.random() - 0.5) * 0.8,
              ev.pos.y + (Math.random() - 0.5) * 0.5,
              ev.pos.z + (Math.random() - 0.5) * 0.8
            );
            this.scene.add(m);
            this.particles.push({
              mesh: m,
              vx: (Math.random() - 0.5) * 6,
              vy: 2.5 + Math.random() * 4.5,
              vz: (Math.random() - 0.5) * 6,
              life: 0.45 + Math.random() * 0.25,
              maxLife: 0.65,
              startScale: 0.7 + Math.random() * 0.8
            });
          }
        }
        for (let i = this.particles.length - 1; i >= 0; i--) {
          const pt = this.particles[i];
          pt.life -= dt;
          if (pt.life <= 0) {
            this.scene.remove(pt.mesh);
            this.recycled.push(pt.mesh);
            this.particles.splice(i, 1);
            continue;
          }
          pt.mesh.position.x += pt.vx * dt;
          pt.mesh.position.y += pt.vy * dt;
          pt.mesh.position.z += pt.vz * dt;
          pt.vy -= 5.5 * dt;
          const t = pt.life / pt.maxLife;
          pt.mesh.scale.setScalar(pt.startScale * t);
        }
        this.updateCamera(state, dt, a);
        const player = state.racers[0];
        if (player) {
          const sd = this.track.meta.palette.sunDir;
          const px = player.prevPos.x + (player.pos.x - player.prevPos.x) * a;
          const py = player.prevPos.y + (player.pos.y - player.prevPos.y) * a;
          const pz = player.prevPos.z + (player.pos.z - player.prevPos.z) * a;
          this.sunLight.position.set(px + sd.x * 0.7, py + Math.max(60, sd.y * 0.7), pz + sd.z * 0.7);
          this.sunLight.target.position.set(px, py, pz);
        }
        this.sky.position.copy(this.camera.position);this.renderer.render(this.scene,this.camera);labels(this.camera,state);
      }
      updateCamera(state, dt, alpha) {
        const player = state.racers[0];
        if (!player) return;
        const px = player.prevPos.x + (player.pos.x - player.prevPos.x) * alpha;
        const py = player.prevPos.y + (player.pos.y - player.prevPos.y) * alpha;
        const pz = player.prevPos.z + (player.pos.z - player.prevPos.z) * alpha;
        const len = this.track.length;
        let ds = player.s - player.prevS;
        if (ds > len * 0.5) ds -= len;
        else if (ds < -len * 0.5) ds += len;
        const interpS = player.prevS + ds * alpha;
        const interpLat = player.prevLateral + (player.lateral - player.prevLateral) * alpha;
        const sp = sampleRacingTrack(this.track, interpS, player.onDockCut);
        if(state.screen==="countdown"&&state.countdownTimer>1.65&&!state.challenge){
          const t=Math.min(1,(state.countdownTimer-1.65)/1.55);
          const a=trackToWorld(this.track,interpS-7-t*15,interpLat+Math.sin(t*2.6)*8,4+t*11);
          this.camera.position.copy(a);this.camera.lookAt(px,py+1,pz);this.camInitialized=false;return;
        }
        if(state.screen==="title" && season.preview&&!season.garage){
          const s=this.track.length*((state.time*.028+.1)%1);
          const anchor=trackToWorld(this.track,s,0,5.8);
          const ahead=trackToWorld(this.track,s+25,0,1.1);
          this.camInitialized=false;this.camera.position.copy(anchor);this.camera.lookAt(ahead.x,ahead.y,ahead.z);
          return;
        }
        if (state.screen==="gameover"&&!state.challenge) {
          const angle=player.yaw+.55+Math.sin(state.time*.58)*.43;
          this.camera.position.set(px+Math.sin(angle)*6.3,py+2.5,pz+Math.cos(angle)*6.3);
          this.camera.lookAt(px,py+1,pz);this.camInitialized=false;
          return;
        }
        if (state.screen === "title") {
          const ang = season.garage?(season.spin||0)+.6:Math.sin(state.time*.45)*.34+.58;
          const dist = this.camera.aspect<.7 ? 6.7 : 5.4;
          const targetPos = new THREE.Vector3(
            px + Math.sin(player.yaw + ang) * dist,
            py + 2.35,
            pz + Math.cos(player.yaw + ang) * dist
          );
          const targetLook = new THREE.Vector3(px, py + 1.1, pz);
          if(season.garage){
            if(this.camera.aspect<.95)targetLook.y-=1.7;
            else{
              targetLook.x-=Math.cos(player.yaw+ang)*dist*.37;
              targetLook.z+=Math.sin(player.yaw+ang)*dist*.37;
            }
          }
          const titleBlend = this.camInitialized ? 1 - Math.exp(-6 * dt) : 1;
          this.camPos.lerp(targetPos, titleBlend);
          this.camLook.lerp(targetLook, titleBlend);
          this.camInitialized = true;
          this.camera.fov = season.garage?62:52;
          this.camera.updateProjectionMatrix();
          this.camera.position.copy(this.camPos);
          this.camera.lookAt(this.camLook);
          return;
        }
        const backDist = (this.camera.aspect<1?9.4:7.3)+state.fovKick*1.35;
        const height=(this.camera.aspect<1?5.4:4.25)+Math.min(1,player.air||0)*.4;
        const driftCamOffset = player.driftDir * player.driftSlip * 0.55;
        const velLatLead = Math.max(-0.55, Math.min(0.55, -player.lateralVel * 0.075));
        const lateralCamOffset = driftCamOffset + velLatLead;
        const lane = player.onDockCut ? this.track.linkAt(interpS)?.lane ?? 0 : 0;
        const rearS = interpS - backDist;
        const rearLane = player.onDockCut ? this.track.linkAt(rearS)?.lane ?? lane : 0;
        const rear = racingWorld(this.track,rearS,rearLane+(interpLat-lane)*.48+lateralCamOffset,0,player.onDockCut);
        const desiredPos = new THREE.Vector3(rear.x,Math.max(py+height-sp.tangent.y*1.4,rear.y+height*.94),rear.z);
        const ahead = racingWorld(this.track,interpS+clamp(12+player.speed*.32-Math.abs(sp.curvature)*105,14,28),lane+(interpLat-lane)*.52,1.35,player.onDockCut);
        const focus = new THREE.Vector3(px,py+1.2,pz);
        const desiredLook = focus.clone().lerp(ahead,safeLookWeight(this.camera.aspect,sp.curvature,player.onDockCut));
        const snap = !this.camInitialized || this.camPos.distanceTo(desiredPos) > 28;
        const posBlend = snap ? 1 : 1 - Math.exp(-12 * dt);
        const lookBlend = snap ? 1 : 1 - Math.exp(-11 * dt);
        this.camPos.lerp(desiredPos, posBlend);
        this.camLook.lerp(desiredLook, lookBlend);
        this.camInitialized = true;
        const shakeX = state.cameraShake > 0 ? (Math.random() - 0.5) * state.cameraShake * 0.42 : 0;
        const shakeY = state.cameraShake > 0 ? (Math.random() - 0.5) * state.cameraShake * 0.32 : 0;
        const targetFov=58+state.fovKick*10+clamp(player.speed/42,0,1.4)*11;
        if (Math.abs(this.camera.fov - targetFov) > 0.05) {
          this.camera.fov += (targetFov - this.camera.fov) * (1 - Math.exp(-8 * dt));
          this.camera.updateProjectionMatrix();
        }
        this.camera.position.set(this.camPos.x + shakeX, this.camPos.y + shakeY, this.camPos.z);
        this.camera.lookAt(this.camLook);
        this.camera.updateMatrixWorld();
        const screen=focus.clone().project(this.camera);
        const overflow=Math.max(Math.abs(screen.x)/.67,Math.abs(screen.y)/.64);
        const aim=screen.z<0?.75:clamp((overflow-.85)*.72,0,.84);
        if(aim>0)this.camera.lookAt(this.camLook.clone().lerp(focus,aim));
        this.uncoverRaceHazards(focus,dt);
      }
      uncoverRaceHazards(focus,dt) {
        if(!this.cameraHazards.length)return;
        const eye=this.camera.position;
        const line=focus.clone().sub(eye),len=line.length();
        const ray=new THREE.Ray(eye,line.normalize()),box=new THREE.Box3(),hit=new THREE.Vector3();
        for(const hazard of this.cameraHazards){
          const mat=hazard.material;
          const near=hazard.visible&&Math.abs(hazard.position.x-eye.x)<len+5&&Math.abs(hazard.position.z-eye.z)<len+5;
          let blocks=false;
          if(near){
            hazard.updateWorldMatrix(true,false);
            box.copy(hazard.geometry.boundingBox).applyMatrix4(hazard.matrixWorld).expandByScalar(.70);
            blocks=box.containsPoint(eye)||(ray.intersectBox(box,hit)!==null&&eye.distanceToSquared(hit)<len*len);
          }
          // Obstacles still move and collide normally. Only the one between
          // the player and lens becomes translucent, then fades back in.
          const opacity=blocks?.20:Math.min(1,mat.opacity+Math.max(0,dt)*4.8);
          mat.opacity=opacity;mat.transparent=opacity<1;mat.depthWrite=opacity===1;
        }
      }
      dispose() {
        for(const m of this.recycled||[])m.material.dispose();
        this.clearWorldGroup();
        this.disposeMeshes(this.trialMarkers);
        if (this.ghostKart) this.disposeMeshes(this.ghostKart);
        this.renderer.dispose();
      }
    };
  }
});

// src/ui.ts
function formatTime(sec, withTenths = false) {
  const clamped = Math.max(0, sec);
  const mins = Math.floor(clamped / 60);
  const secs = Math.floor(clamped % 60);
  if (withTenths) {
    const tenths = Math.floor(clamped % 1 * 10);
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}.${tenths}`;
  }
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
function buildCourseThumbSvg(courseId) {
  const meta = getCourseMeta(courseId);
  const pts = getCourseMinimapPoints(courseId, 44);
  const d = pts.map((p, i) => `${i === 0 ? "M" : "L"}${(10 + p.x * 76).toFixed(1)},${(8 + p.y * 38).toFixed(1)}`).join(" ") + " Z";
  return `
    <svg class="course-thumb-svg" viewBox="0 0 96 54" aria-hidden="true">
      <defs>
        <linearGradient id="bg-${courseId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${meta.palette.skyTop}"/>
          <stop offset="60%" stop-color="${meta.palette.skyMid}"/>
          <stop offset="100%" stop-color="${meta.palette.hasWater ? meta.palette.waterColor : meta.palette.groundColor}"/>
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="96" height="54" rx="10" fill="url(#bg-${courseId})"/>
      <path d="${d}" fill="none" stroke="#14284B" stroke-width="7.5" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="${d}" fill="none" stroke="${meta.accentColor}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
      <circle cx="${(10 + pts[0].x * 76).toFixed(1)}" cy="${(8 + pts[0].y * 38).toFixed(1)}" r="3.6" fill="#FFD93D" stroke="#14284B" stroke-width="1.6"/>
    </svg>
  `;
}
function formatDelta(delta) {
  return Math.abs(delta) < 5e-3 ? "\xB10.00s" : `${delta < 0 ? "\u2212" : "+"}${Math.abs(delta).toFixed(2)}s`;
}
var DRIVER_FACE_SVG, SVG_ICONS, ITEM_SVG, GameUI;
var init_ui = __esm({
  "src/ui.ts"() {
    init_challenge();
    init_drift();
    init_input();
    init_sim();
    init_track();
    DRIVER_FACE_SVG = {
      otter: `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><circle cx="11" cy="13" r="5" fill="#8B5A2B" stroke="#14284B" stroke-width="2.5"/><circle cx="29" cy="13" r="5" fill="#8B5A2B" stroke="#14284B" stroke-width="2.5"/><circle cx="20" cy="21" r="12" fill="#8B5A2B" stroke="#14284B" stroke-width="2.5"/><path d="M9 17a11 11 0 0 1 22 0" fill="#38D9C0" stroke="#14284B" stroke-width="2.5"/><ellipse cx="20" cy="26" rx="6.5" ry="4.5" fill="#F4DFC8"/><circle cx="15" cy="17" r="3" fill="#7DF9FF" stroke="#14284B" stroke-width="2"/><circle cx="25" cy="17" r="3" fill="#7DF9FF" stroke="#14284B" stroke-width="2"/><ellipse cx="20" cy="24.5" rx="2.5" ry="1.8" fill="#14284B"/></svg>`,
      puffer: `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M20 5l2.5 4h-5L20 5ZM7 20l4-2.5v5L7 20ZM33 20l-4-2.5v5L33 20Z" fill="#FF6B4A" stroke="#14284B" stroke-width="1.8"/><circle cx="20" cy="21" r="12" fill="#FFBE0B" stroke="#14284B" stroke-width="2.5"/><path d="M9 17a11 11 0 0 1 22 0" fill="#00B4D8" stroke="#14284B" stroke-width="2.5"/><ellipse cx="20" cy="27" rx="7" ry="4" fill="#FFF3B0"/><circle cx="15.5" cy="21" r="2.2" fill="#14284B"/><circle cx="24.5" cy="21" r="2.2" fill="#14284B"/><circle cx="20" cy="26" r="2" fill="#FF6B4A"/></svg>`,
      seal: `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><circle cx="20" cy="21" r="12" fill="#7C9EB2" stroke="#14284B" stroke-width="2.5"/><path d="M9 17a11 11 0 0 1 22 0" fill="#FF9F43" stroke="#14284B" stroke-width="2.5"/><ellipse cx="20" cy="26" rx="7.5" ry="4.5" fill="#D5E5EE"/><circle cx="15.5" cy="20.5" r="2.1" fill="#14284B"/><circle cx="24.5" cy="20.5" r="2.1" fill="#14284B"/><ellipse cx="20" cy="24.5" rx="2.5" ry="1.8" fill="#14284B"/></svg>`,
      crab: `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M14 14V8M26 14V8" stroke="#14284B" stroke-width="2.8" stroke-linecap="round"/><circle cx="14" cy="8" r="3" fill="#FFFDF7" stroke="#14284B" stroke-width="2"/><circle cx="26" cy="8" r="3" fill="#FFFDF7" stroke="#14284B" stroke-width="2"/><circle cx="14" cy="8" r="1.2" fill="#14284B"/><circle cx="26" cy="8" r="1.2" fill="#14284B"/><ellipse cx="20" cy="23" rx="12" ry="10" fill="#FF5A36" stroke="#14284B" stroke-width="2.5"/><path d="M10 20a10 8 0 0 1 20 0" fill="#FFD93D" stroke="#14284B" stroke-width="2.3"/><path d="M15 27c2 2 8 2 10 0" stroke="#14284B" stroke-width="2.2" stroke-linecap="round"/></svg>`,
      pelican: `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><circle cx="20" cy="19" r="11" fill="#FFF1D0" stroke="#14284B" stroke-width="2.5"/><path d="M10 16a10 9 0 0 1 20 0" fill="#52D1A0" stroke="#14284B" stroke-width="2.5"/><circle cx="15.5" cy="19" r="2" fill="#14284B"/><circle cx="24.5" cy="19" r="2" fill="#14284B"/><path d="M13 23h14l-2 9a5 5 0 0 1-10 0l-2-9Z" fill="#FF8C42" stroke="#14284B" stroke-width="2.3" stroke-linejoin="round"/></svg>`,
      seagull: `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><circle cx="20" cy="20" r="11.5" fill="#F7FAFC" stroke="#14284B" stroke-width="2.5"/><path d="M9.5 16.5a10.5 9.5 0 0 1 21 0" fill="#FF6B4A" stroke="#14284B" stroke-width="2.5"/><circle cx="15.5" cy="20" r="2.1" fill="#14284B"/><circle cx="24.5" cy="20" r="2.1" fill="#14284B"/><path d="M16 24h8l-4 7-4-7Z" fill="#FFB800" stroke="#14284B" stroke-width="2.2" stroke-linejoin="round"/></svg>`
    };
    SVG_ICONS = {
      trophy: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><path d="M10 6h16v9a8 8 0 0 1-16 0V6Z" fill="#FFD93D" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/><path d="M10 9H5.5a3.5 3.5 0 0 0 3.5 6h1M26 9h4.5a3.5 3.5 0 0 1-3.5 6h-1" stroke="#14284B" stroke-width="3" stroke-linecap="round"/><path d="M18 23v5M12 28h12v3H12z" fill="#FF6B4A" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/></svg>`,
      flag: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><path d="M8 6v24" stroke="#14284B" stroke-width="3.5" stroke-linecap="round"/><path d="M9 7h19l-3 7 3 7H9V7Z" fill="#FFFDF7" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/><path d="M9 7h6v7H9zM21 7h6v7h-6zM15 14h6v7h-6z" fill="#14284B"/></svg>`,
      clock: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><circle cx="18" cy="19" r="11" fill="#FFFDF7" stroke="#14284B" stroke-width="3"/><path d="M18 13v6l4 3" stroke="#FF6B4A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 5h8" stroke="#14284B" stroke-width="3" stroke-linecap="round"/></svg>`,
      pause: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><rect x="9" y="7" width="6.5" height="22" rx="3" fill="#FFFDF7" stroke="#14284B" stroke-width="3"/><rect x="20.5" y="7" width="6.5" height="22" rx="3" fill="#FFFDF7" stroke="#14284B" stroke-width="3"/></svg>`,
      play: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><path d="M11 7.5 28 18 11 28.5V7.5Z" fill="#FFFDF7" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/></svg>`,
      next: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><path d="M8 8l13 10L8 28V8Z" fill="#FFFDF7" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/><rect x="23" y="8" width="5" height="20" rx="2" fill="#FFFDF7" stroke="#14284B" stroke-width="3"/></svg>`,
      settings: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><circle cx="18" cy="18" r="5" fill="#FFD93D" stroke="#14284B" stroke-width="3"/><path d="M18 5v4M18 27v4M5 18h4M27 18h4M8.8 8.8l2.8 2.8M24.4 24.4l2.8 2.8M27.2 8.8l-2.8 2.8M11.6 24.4l-2.8 2.8" stroke="#14284B" stroke-width="3.2" stroke-linecap="round"/></svg>`,
      soundOn: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><path d="M7 14h6l7-6v20l-7-6H7v-8Z" fill="#FFFDF7" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/><path d="M24 13.5a6 6 0 0 1 0 9M27.5 10a10.5 10.5 0 0 1 0 16" stroke="#14284B" stroke-width="3" stroke-linecap="round"/></svg>`,
      soundOff: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><path d="M7 14h6l7-6v20l-7-6H7v-8Z" fill="#FFFDF7" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/><path d="M24 14l7 8M31 14l-7 8" stroke="#FF5A36" stroke-width="3.2" stroke-linecap="round"/></svg>`,
      replay: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><path d="M27.5 18a9.5 9.5 0 1 1-2.8-6.7" stroke="#FFFDF7" stroke-width="4" stroke-linecap="round"/><path d="M27.5 18a9.5 9.5 0 1 1-2.8-6.7" stroke="#14284B" stroke-width="2.6" stroke-linecap="round"/><path d="M21 7.5h6.5V14" stroke="#14284B" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      courses: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><rect x="6" y="7" width="10" height="9" rx="2.5" fill="#FFD93D" stroke="#14284B" stroke-width="2.8"/><rect x="20" y="7" width="10" height="9" rx="2.5" fill="#38D9C0" stroke="#14284B" stroke-width="2.8"/><rect x="6" y="20" width="10" height="9" rx="2.5" fill="#FF6B4A" stroke="#14284B" stroke-width="2.8"/><rect x="20" y="20" width="10" height="9" rx="2.5" fill="#FFFDF7" stroke="#14284B" stroke-width="2.8"/></svg>`,
      arrowLeft: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><path d="M23 7 11 18l12 11V7Z" fill="#FFFDF7" stroke="#14284B" stroke-width="3.2" stroke-linejoin="round"/></svg>`,
      arrowRight: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><path d="M13 7l12 11-12 11V7Z" fill="#FFFDF7" stroke="#14284B" stroke-width="3.2" stroke-linejoin="round"/></svg>`,
      drift: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><path d="M9 28c2-8 6-14 14-18M17 29c2-7 6-12 11-15" stroke="#14284B" stroke-width="4" stroke-linecap="round" stroke-dasharray="5 4"/><circle cx="25" cy="11" r="4" fill="#FFD93D" stroke="#14284B" stroke-width="2.5"/></svg>`,
      brake: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><rect x="9" y="8" width="18" height="20" rx="5" fill="#FF6B4A" stroke="#14284B" stroke-width="3"/><path d="M13 14h10M13 19h10M13 24h10" stroke="#FFFDF7" stroke-width="2.5" stroke-linecap="round"/></svg>`,
      gas: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><path d="M18 7l10 14h-6v8h-8v-8H8L18 7Z" fill="#9CE62E" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/></svg>`,
      capBtn: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><circle cx="18" cy="18" r="12" fill="#FFD93D" stroke="#14284B" stroke-width="3.2"/><circle cx="18" cy="18" r="6.5" fill="#FF6B4A" stroke="#14284B" stroke-width="2.5"/></svg>`
    };
    ITEM_SVG = {
      none: `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><circle cx="20" cy="20" r="13" stroke="#14284B" stroke-width="3" stroke-dasharray="5 4" opacity="0.45"/><circle cx="20" cy="20" r="7" fill="#14284B" opacity="0.18"/></svg>`,
      boost: `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M16 7h8l1 5 4 5v15a3 3 0 0 1-3 3H14a3 3 0 0 1-3-3V17l4-5 1-5Z" fill="#FF6B4A" stroke="#14284B" stroke-width="3" stroke-linejoin="round"/><rect x="15" y="5" width="10" height="4" rx="1.5" fill="#FFD93D" stroke="#14284B" stroke-width="2.5"/><path d="M15 22h10l-3 7 2-5h-7l2-6" fill="#FFD93D"/></svg>`,
      shield: `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><circle cx="20" cy="20" r="14" fill="#6CF5E8" fill-opacity="0.78" stroke="#14284B" stroke-width="3.2"/><circle cx="15" cy="14" r="3.5" fill="#FFFFFF"/><circle cx="26" cy="25" r="2" fill="#FFFFFF" opacity="0.8"/></svg>`,
      trap: `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><circle cx="15" cy="24" r="7" fill="#38D9C0" stroke="#14284B" stroke-width="3"/><circle cx="26" cy="23" r="6.5" fill="#38D9C0" stroke="#14284B" stroke-width="3"/><circle cx="20" cy="14" r="7.5" fill="#6CF5E8" stroke="#14284B" stroke-width="3"/><circle cx="18" cy="11.5" r="2.2" fill="#FFFFFF"/></svg>`,
      fizz_burst: `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><rect x="8" y="13" width="10" height="19" rx="3" fill="#FFD93D" stroke="#14284B" stroke-width="2.8"/><rect x="22" y="11" width="10" height="21" rx="3" fill="#FF6B4A" stroke="#14284B" stroke-width="2.8"/><path d="M13 7l2 4h-4l2-4ZM27 5l2 4h-4l2-4Z" fill="#00E5FF" stroke="#14284B" stroke-width="1.8"/></svg>`,
      lemon_grip: `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><circle cx="20" cy="20" r="13.5" fill="#CCFF33" stroke="#14284B" stroke-width="3"/><circle cx="20" cy="20" r="9.5" fill="#FFFDF7" stroke="#14284B" stroke-width="2"/><path d="M20 11v18M11 20h18M13.5 13.5l13 13M26.5 13.5l-13 13" stroke="#70E000" stroke-width="2.2"/></svg>`,
      straw_draft: `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M28 8l-9 4-5 21" stroke="#FF6B4A" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M28 8l-9 4-5 21" stroke="#FFFDF7" stroke-width="2.2" stroke-dasharray="4 4" stroke-linecap="round"/><path d="M8 14c4-3 8-3 12 0M7 22c4-3 8-3 12 0" stroke="#00B4D8" stroke-width="3" stroke-linecap="round"/></svg>`,
      ginger_pulse: `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><circle cx="20" cy="20" r="14" stroke="#FF922B" stroke-width="3.2" stroke-dasharray="6 3"/><circle cx="20" cy="20" r="8.5" fill="#FFB703" stroke="#14284B" stroke-width="2.8"/><circle cx="20" cy="20" r="3.5" fill="#FF5A36"/></svg>`,
      sticky_soda: `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M8 25c0-6 6-10 12-10s12 4 12 10c0 5-5 8-12 8S8 30 8 25Z" fill="#9B5DE5" stroke="#14284B" stroke-width="3"/><circle cx="15" cy="22" r="3" fill="#FFD166"/><circle cx="24" cy="26" r="2.2" fill="#FFD166"/></svg>`,
      bubble_gate: `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M8 31V19a12 12 0 0 1 24 0v12" stroke="#14284B" stroke-width="6.5" stroke-linecap="round"/><path d="M8 31V19a12 12 0 0 1 24 0v12" stroke="#38D9C0" stroke-width="3.4" stroke-linecap="round"/><path d="M16 25l4-5 4 5" stroke="#FFD93D" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      recarb_bottle: `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><rect x="13" y="10" width="14" height="23" rx="5" fill="#38BDF8" stroke="#14284B" stroke-width="3"/><rect x="16" y="5" width="8" height="5" rx="1.5" fill="#FFFDF7" stroke="#14284B" stroke-width="2.5"/><path d="M20 16v10M15 21h10" stroke="#FFFDF7" stroke-width="3.4" stroke-linecap="round"/></svg>`,
      foam_bumper: `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><circle cx="20" cy="20" r="13.5" stroke="#14284B" stroke-width="6"/><circle cx="20" cy="20" r="13.5" stroke="#FF70A6" stroke-width="3.4"/><circle cx="20" cy="20" r="5" fill="#FFD93D" stroke="#14284B" stroke-width="2.4"/></svg>`
    };
    GameUI = class {
      constructor(root, input, callbacks) {
        __publicField(this, "root");
        __publicField(this, "callbacks");
        __publicField(this, "input");
        // Overlays
        __publicField(this, "titleOverlay");
        __publicField(this, "hudOverlay");
        __publicField(this, "pauseOverlay");
        __publicField(this, "finishOverlay");
        __publicField(this, "settingsPopover");
        __publicField(this, "countdownEl");
        __publicField(this, "keyHintEl");
        __publicField(this, "touchControlsEl");
        __publicField(this, "touchGasBtn");
        // Dynamic text / icon nodes
        __publicField(this, "hudDriverIconEl");
        __publicField(this, "hudDriverNameEl");
        __publicField(this, "rankValEl");
        __publicField(this, "lapValEl");
        __publicField(this, "timerValEl");
        __publicField(this, "speedValEl");
        __publicField(this, "surfaceTagEl");
        __publicField(this, "driftBottle");
        __publicField(this, "driftFill");
        __publicField(this, "itemSlotBtn");
        __publicField(this, "itemNameTagEl");
        __publicField(this, "hudToastEl");
        __publicField(this, "muteTitleBtn");
        __publicField(this, "muteHudBtn");
        __publicField(this, "finishRankEl");
        __publicField(this, "finishCourseEl");
        __publicField(this, "finishTimeEl");
        __publicField(this, "finishBestEl");
        __publicField(this, "touchItemBtn");
        __publicField(this, "autoAccelTitleBtn");
        __publicField(this, "autoAccelPauseBtn");
        __publicField(this, "courseCards", /* @__PURE__ */ new Map());
        __publicField(this, "courseBestEls", /* @__PURE__ */ new Map());
        __publicField(this, "driverCards", /* @__PURE__ */ new Map());
        __publicField(this, "lastScreen", null);
        __publicField(this, "lastCourseId", null);
        __publicField(this, "lastDriverId", null);
        __publicField(this, "lastItemKey", "");
        __publicField(this, "lastMuted", null);
        __publicField(this, "lastAutoAccel", null);
        __publicField(this, "lastCountdown", -1);
        __publicField(this, "lastSurface", null);
        __publicField(this, "lastToast", "");
        __publicField(this, "settingsOpen", false);
        __publicField(this, "thumb", new ThumbSteering());
        __publicField(this, "steerMode", "swipe");
        __publicField(this, "resetTouch", () => {
        });
        __publicField(this, "chooserOpen", false);
        this.root = root;
        this.input = input;
        this.callbacks = callbacks;
        const driverCardsHtml = DRIVER_PROFILES.map(
          (d) => `
        <button
          type="button"
          class="driver-card"
          data-driver="${d.id}"
          aria-pressed="false"
          aria-label="${d.nameZh} ${d.nameEn} ${d.traitZh}"
        >
          <span class="driver-face">${DRIVER_FACE_SVG[d.id]}</span>
          <span class="driver-info">
            <span class="driver-name">${d.nameZh}</span>
            <span class="driver-stat">${d.traitIcon} ${d.traitZh}</span>
          </span>
        </button>
      `
        ).join("");
        const courseCardsHtml = COURSE_LIST.map(
          (c) => `
        <button
          type="button"
          class="course-card"
          data-course="${c.id}"
          aria-pressed="false"
          aria-label="${c.numLabel} ${c.nameZh} ${c.nameEn}"
        >
          <span class="course-num" style="background:${c.badgeColor}">${c.numLabel}</span>
          ${buildCourseThumbSvg(c.id)}
          <span class="course-name-zh">${c.nameZh}</span>
          <span class="course-name-en">${c.nameEn}</span>
          <span class="course-best" data-best="${c.id}"></span>
        </button>
      `
        ).join("");
        this.root.innerHTML = `
      <div id="title-overlay" class="overlay title-overlay">
        <div class="title-top-right">
          <button id="btn-settings-title" class="cartoon-btn icon-btn small-btn" aria-label="\u8A2D\u5B9A Settings">${SVG_ICONS.settings}</button>
          <button id="btn-mute-title" class="cartoon-btn icon-btn small-btn" aria-label="\u97F3\u6548 Sound">${SVG_ICONS.soundOn}</button>
        </div>

        <div id="settings-popover" class="settings-popover hidden">
          <div class="settings-row">
            <span class="settings-label">\u81EA\u52D5\u52A0\u901F <small>Auto-Gas</small></span>
            <button id="btn-autoaccel-title" class="cartoon-btn toggle-pill on" type="button">ON</button>
          </div>
          <div class="settings-row">
            <span class="settings-label">\u624B\u6A5F\u8F49\u5411 <small>Touch steering</small></span>
            <button id="btn-steer-title" class="cartoon-btn steer-mode-btn" type="button" aria-label="\u5207\u63DB\u624B\u6A5F\u8F49\u5411 Change touch steering">\u6ED1\u52D5 Swipe</button>
          </div>
        </div>

        <div class="title-header">
          <h1 class="game-title">\u6C7D\u6C34\u7063\u98DB\u8ECA</h1>
          <div class="game-subtitle">SODA BAY RACERS \xB7 v16</div>
        </div>

        <div class="title-bottom-stack">
          <div class="driver-picker" role="group" aria-label="\u9078\u64C7\u8ECA\u624B Select Driver">
            ${driverCardsHtml}
          </div>
          <div class="course-picker" role="group" aria-label="\u9078\u64C7\u8CFD\u9053 Select Course">
            ${courseCardsHtml}
          </div>
          <div class="title-bottom">
            <button id="btn-corners" class="cartoon-btn corner-btn" type="button" aria-label="\u4E00\u5F4E\u6311\u6230 Corner Lab">\u2301 \u4E00\u5F4E\u6311\u6230 <small>CORNER LAB</small></button>
            <button id="btn-start" class="cartoon-btn primary-btn" aria-label="\u958B\u8DD1 Race">\u958B\u8DD1 <span class="btn-sub">RACE</span></button>
          </div>
        </div>
      </div>

      <div id="corner-overlay" class="overlay modal-overlay hidden" role="dialog" aria-modal="true" aria-labelledby="corner-heading">
        <div class="modal-card corner-picker">
          <div class="modal-title" id="corner-heading">\u4E00\u5F4E\u6311\u6230 <small>CORNER LAB</small></div>
          <div class="corner-grid">${CHALLENGE_IDS.map((id) => {
          const c = CHALLENGES[id];
          return `<button class="cartoon-btn corner-card" type="button" data-corner="${id}" aria-label="${c.name} ${c.en}" style="--corner-accent:${c.color}">
              <svg viewBox="0 0 28 28" width="44" height="44" aria-hidden="true"><path d="${c.icon}" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>
              <b>${c.name}</b><small>${c.en}</small><span data-corner-pb="${id}" class="corner-pb">\u2014</span>
            </button>`;
        }).join("")}</div>
          <button id="btn-corners-back" class="cartoon-btn corner-back" type="button" aria-label="\u8FD4\u56DE Back">\u2190 \u8FD4\u56DE <small>BACK</small></button>
        </div>
      </div>

      <div id="hud-overlay" class="overlay hud-overlay hidden">
        <div class="hud-top">
          <div class="hud-left">
            <div class="hud-pill hud-driver-pill" aria-label="\u8ECA\u624B">
              <span id="hud-driver-icon" class="hud-icon">${DRIVER_FACE_SVG.otter}</span>
              <span id="hud-driver-name" class="hud-driver-name">\u963F\u6C7D</span>
            </div>
            <div class="hud-pill" aria-label="\u540D\u6B21">
              <span class="hud-icon">${SVG_ICONS.trophy}</span>
              <span id="hud-rank" class="hud-num">4/6</span>
            </div>
            <div class="hud-pill" aria-label="\u5708\u6578">
              <span class="hud-icon">${SVG_ICONS.flag}</span>
              <span id="hud-lap" class="hud-num">1/3</span>
            </div>
            <div class="hud-pill hud-timer-pill" aria-label="\u8A08\u6642">
              <span class="hud-icon">${SVG_ICONS.clock}</span>
              <span id="hud-timer" class="hud-num hud-mono">00:00.0</span>
            </div>
          </div>

          <div class="hud-center">
            <div id="corner-hud" class="corner-hud hidden">
              <div class="corner-hud-row"><strong id="corner-label"></strong><span id="corner-delta" aria-label="Time versus best"></span></div>
              <div class="corner-meter" aria-hidden="true"><i id="corner-fill"></i><i id="corner-notch"></i></div>
              <small id="corner-tip"></small>
            </div>
            <button id="hud-item-slot" class="cartoon-btn item-slot" aria-label="\u9053\u5177">${ITEM_SVG.none}</button>
            <div id="hud-item-name" class="item-name-tag hidden"></div>
            <div id="hud-toast" class="hud-toast hidden"></div>
          </div>

          <div class="hud-right">
            <div class="hud-pill hud-speed-pill" aria-label="\u8ECA\u901F">
              <span id="hud-speed" class="hud-num hud-mono">0</span>
              <span class="hud-unit">km/h</span>
              <span id="hud-surface" class="surface-tag hidden">WET</span>
            </div>
            <button id="btn-mute-hud" class="cartoon-btn icon-btn small-btn" aria-label="\u97F3\u6548">${SVG_ICONS.soundOn}</button>
            <button id="btn-pause" class="cartoon-btn icon-btn small-btn" aria-label="\u66AB\u505C">${SVG_ICONS.pause}</button>
          </div>
        </div>

        <div id="drift-bottle" class="drift-bottle hidden" aria-hidden="true" style="--mini-stop: ${100 * MINI_POP_CHARGE}%">
          <span class="bottle-cap">\u25B0</span><span class="bottle-body"><i></i><b></b></span>
        </div>
        <div id="countdown-banner" class="countdown-banner hidden">3</div>

        <div id="key-hints" class="key-hints" aria-hidden="true">
          <span class="keycap">\u2190</span>
          <span class="keycap">\u2192</span>
          <span class="keycap">\u2193</span>
          <span class="keycap wide">\u23B5 \u98C4\u79FB</span>
          <span class="keycap">E \u9053\u5177</span>
        </div>

        <div id="touch-controls" class="touch-controls">
          <div class="touch-left">
            <div id="touch-swipe" class="cartoon-btn touch-swipe" role="img" aria-label="\u5411\u5DE6\u53F3\u6ED1\u52D5\u8F49\u5411 Slide left or right to steer">
              <span aria-hidden="true">\u2039</span><span class="thumb-knob" aria-hidden="true">\u25CF</span><span aria-hidden="true">\u203A</span>
            </div>
            <button id="touch-left" class="cartoon-btn touch-btn" aria-label="\u5DE6\u8F49">${SVG_ICONS.arrowLeft}</button>
            <button id="touch-right" class="cartoon-btn touch-btn" aria-label="\u53F3\u8F49">${SVG_ICONS.arrowRight}</button>
          </div>
          <div class="touch-right">
            <button id="touch-brake" class="cartoon-btn touch-btn brake-touch-btn" aria-label="\u715E\u8ECA">${SVG_ICONS.brake}</button>
            <button id="touch-gas" class="cartoon-btn touch-btn gas-touch-btn hidden" aria-label="\u6CB9\u9580">${SVG_ICONS.gas}</button>
            <button id="touch-item" class="cartoon-btn touch-btn item-touch-btn" aria-label="\u9053\u5177">${SVG_ICONS.capBtn}</button>
            <button id="touch-drift" class="cartoon-btn touch-btn drift-touch-btn" aria-label="\u98C4\u79FB">${SVG_ICONS.drift}</button>
          </div>
        </div>
      </div>

      <div id="pause-overlay" class="overlay modal-overlay hidden">
        <div class="modal-card">
          <div class="modal-title">\u66AB\u505C <small>PAUSED</small></div>
          <div class="settings-row">
            <span class="settings-label">\u81EA\u52D5\u52A0\u901F <small>Auto-Gas</small></span>
            <button id="btn-autoaccel-pause" class="cartoon-btn toggle-pill on" type="button">ON</button>
          </div>
          <div class="settings-row">
            <span class="settings-label">\u624B\u6A5F\u8F49\u5411 <small>Touch steering</small></span>
            <button id="btn-steer-pause" class="cartoon-btn steer-mode-btn" type="button" aria-label="\u5207\u63DB\u624B\u6A5F\u8F49\u5411 Change touch steering">\u6ED1\u52D5 Swipe</button>
          </div>
          <div class="modal-actions">
            <button id="btn-resume" class="cartoon-btn labeled-action-btn play-btn" aria-label="\u7E7C\u7E8C">
              <span class="action-icon">${SVG_ICONS.play}</span>
              <span class="action-text">\u7E7C\u7E8C</span>
            </button>
            <button id="btn-pause-replay" class="cartoon-btn labeled-action-btn" aria-label="\u91CD\u73A9">
              <span class="action-icon">${SVG_ICONS.replay}</span>
              <span class="action-text">\u91CD\u73A9</span>
            </button>
            <button id="btn-pause-home" class="cartoon-btn labeled-action-btn" aria-label="\u9078\u8CFD\u9053">
              <span class="action-icon">${SVG_ICONS.courses}</span>
              <span class="action-text">\u9078\u8CFD\u9053</span>
            </button>
          </div>
        </div>
      </div>

      <div id="finish-overlay" class="overlay modal-overlay hidden">
        <div class="modal-card finish-card">
          <div class="finish-trophy">${SVG_ICONS.trophy}</div>
          <div id="finish-course" class="finish-course">01 \u6C7D\u6C34\u6D77\u7063 \xB7 Soda Bay</div>
          <div id="finish-rank" class="finish-rank">1/6</div>
          <div class="finish-time-row">
            <div id="finish-time" class="finish-time">01:28.4</div>
            <div id="finish-best" class="finish-best hidden">NEW BEST!</div>
          </div>
          <div class="modal-actions">
            <button id="btn-finish-next" class="cartoon-btn labeled-action-btn next-btn" aria-label="\u4E0B\u4E00\u95DC Next Race">
              <span class="action-icon">${SVG_ICONS.next}</span>
              <span class="action-text">\u4E0B\u4E00\u95DC<small>NEXT</small></span>
            </button>
            <button id="btn-finish-replay" class="cartoon-btn labeled-action-btn play-btn" aria-label="\u91CD\u73A9 Replay">
              <span class="action-icon">${SVG_ICONS.replay}</span>
              <span class="action-text">\u91CD\u73A9<small>REPLAY</small></span>
            </button>
            <button id="btn-finish-home" class="cartoon-btn labeled-action-btn" aria-label="\u9078\u8CFD\u9053 Select Course">
              <span class="action-icon">${SVG_ICONS.courses}</span>
              <span class="action-text">\u9078\u8CFD\u9053<small>COURSES</small></span>
            </button>
          </div>
        </div>
      </div>
    `;
        this.titleOverlay = root.querySelector("#title-overlay");
        this.hudOverlay = root.querySelector("#hud-overlay");
        this.pauseOverlay = root.querySelector("#pause-overlay");
        this.finishOverlay = root.querySelector("#finish-overlay");
        this.settingsPopover = root.querySelector("#settings-popover");
        this.countdownEl = root.querySelector("#countdown-banner");
        this.keyHintEl = root.querySelector("#key-hints");
        this.touchControlsEl = root.querySelector("#touch-controls");
        this.touchGasBtn = root.querySelector("#touch-gas");
        this.hudDriverIconEl = root.querySelector("#hud-driver-icon");
        this.hudDriverNameEl = root.querySelector("#hud-driver-name");
        this.rankValEl = root.querySelector("#hud-rank");
        this.lapValEl = root.querySelector("#hud-lap");
        this.timerValEl = root.querySelector("#hud-timer");
        this.speedValEl = root.querySelector("#hud-speed");
        this.surfaceTagEl = root.querySelector("#hud-surface");
        this.driftBottle = root.querySelector("#drift-bottle");
        this.driftFill = this.driftBottle.querySelector("i");
        this.itemSlotBtn = root.querySelector("#hud-item-slot");
        this.itemNameTagEl = root.querySelector("#hud-item-name");
        this.hudToastEl = root.querySelector("#hud-toast");
        this.muteTitleBtn = root.querySelector("#btn-mute-title");
        this.muteHudBtn = root.querySelector("#btn-mute-hud");
        this.finishRankEl = root.querySelector("#finish-rank");
        this.finishCourseEl = root.querySelector("#finish-course");
        this.finishTimeEl = root.querySelector("#finish-time");
        this.finishBestEl = root.querySelector("#finish-best");
        this.touchItemBtn = root.querySelector("#touch-item");
        this.autoAccelTitleBtn = root.querySelector("#btn-autoaccel-title");
        this.autoAccelPauseBtn = root.querySelector("#btn-autoaccel-pause");
        for (const c of COURSE_LIST) {
          const card = root.querySelector(`.course-card[data-course="${c.id}"]`);
          const best = root.querySelector(`[data-best="${c.id}"]`);
          if (card) this.courseCards.set(c.id, card);
          if (best) this.courseBestEls.set(c.id, best);
        }
        for (const d of DRIVER_PROFILES) {
          const card = root.querySelector(`.driver-card[data-driver="${d.id}"]`);
          if (card) this.driverCards.set(d.id, card);
        }
        this.bindButtons();
        this.bindTouchControls();
        this.setSteerMode("swipe");
      }
      setChooser(open, restoreFocus = true) {
        this.chooserOpen = open;
        const modal = this.root.querySelector("#corner-overlay");
        modal.classList.toggle("hidden", !open);
        this.titleOverlay.inert = open;
        if (open) {
          this.settingsOpen = false;
          this.settingsPopover.classList.add("hidden");
          for (const id of CHALLENGE_IDS) {
            const best = this.callbacks.getChallengeBest(id);
            modal.querySelector(`[data-corner-pb="${id}"]`).textContent = best === null ? "\u2014" : `\u2605 ${best.toFixed(2)}s`;
          }
          modal.querySelector(".corner-card")?.focus();
        } else if (restoreFocus) {
          this.root.querySelector("#btn-corners")?.focus();
        }
      }
      bindButtons() {
        const onTap = (selector, fn) => {
          const el = this.root.querySelector(selector);
          el?.addEventListener("click", (e) => {
            e.stopPropagation();
            fn();
          });
        };
        onTap("#btn-corners", () => this.setChooser(true));
        onTap("#btn-corners-back", () => this.setChooser(false));
        for (const id of CHALLENGE_IDS) onTap(`[data-corner="${id}"]`, () => {
          this.setChooser(false, false);
          this.callbacks.onChallenge(id);
        });
        this.root.querySelector("#corner-overlay")?.addEventListener("keydown", (e) => {
          const key = e;
          if (key.key === "Escape") {
            key.preventDefault();
            key.stopPropagation();
            this.setChooser(false);
          } else if (key.key === "Tab") {
            const buttons = Array.from(this.root.querySelectorAll("#corner-overlay button"));
            if (key.shiftKey && document.activeElement === buttons[0]) {
              key.preventDefault();
              buttons.at(-1)?.focus();
            }
            if (!key.shiftKey && document.activeElement === buttons.at(-1)) {
              key.preventDefault();
              buttons[0]?.focus();
            }
          }
        });
        onTap("#btn-start", () => {
          this.settingsOpen = false;
          this.settingsPopover.classList.add("hidden");
          this.callbacks.onStart();
        });
        onTap("#btn-settings-title", () => {
          this.settingsOpen = !this.settingsOpen;
          this.settingsPopover.classList.toggle("hidden", !this.settingsOpen);
        });
        onTap("#btn-autoaccel-title", () => this.callbacks.onAutoAccelToggle());
        onTap("#btn-autoaccel-pause", () => this.callbacks.onAutoAccelToggle());
        for (const id of ["#btn-steer-title", "#btn-steer-pause"]) onTap(id, () => this.callbacks.onSteerToggle());
        onTap("#btn-pause", () => this.callbacks.onPauseToggle());
        onTap("#btn-resume", () => this.callbacks.onPauseToggle());
        onTap("#btn-pause-replay", () => this.callbacks.onRestart());
        onTap("#btn-pause-home", () => this.callbacks.onHome());
        onTap("#btn-finish-next", () => this.callbacks.onNextRace());
        onTap("#btn-finish-replay", () => this.callbacks.onRestart());
        onTap("#btn-finish-home", () => this.callbacks.onHome());
        onTap("#btn-mute-title", () => this.callbacks.onMuteToggle());
        onTap("#btn-mute-hud", () => this.callbacks.onMuteToggle());
        onTap("#hud-item-slot", () => this.callbacks.onItemTap());
        for (const [cid, btn] of this.courseCards.entries()) {
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            this.callbacks.onSelectCourse(cid);
          });
        }
        for (const [did, btn] of this.driverCards.entries()) {
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            this.callbacks.onSelectDriver(did);
          });
        }
      }
      setSteerMode(mode) {
        this.resetTouch();
        this.steerMode = mode;
        this.root.querySelector("#touch-swipe")?.classList.toggle("hidden", mode !== "swipe");
        for (const id of ["#touch-left", "#touch-right"]) {
          this.root.querySelector(id)?.classList.toggle("hidden", mode !== "buttons");
        }
        for (const id of ["#btn-steer-title", "#btn-steer-pause"]) {
          const btn = this.root.querySelector(id);
          if (btn) btn.textContent = mode === "swipe" ? "\u6ED1\u52D5 Swipe" : "\u65B9\u5411\u63A3 Buttons";
        }
      }
      bindTouchControls() {
        const isCoarse = window.matchMedia?.("(pointer: coarse)").matches || "ontouchstart" in window;
        if (isCoarse) {
          this.touchControlsEl.classList.add("touch-visible");
        }
        window.addEventListener(
          "touchstart",
          () => {
            this.touchControlsEl.classList.add("touch-visible");
          },
          { once: true, passive: true }
        );
        const swipe = this.root.querySelector("#touch-swipe");
        const knob = swipe.querySelector(".thumb-knob");
        const reflectThumb = () => {
          this.input.setTouchSteer(this.thumb.axis);
          knob.style.transform = `translateX(${this.thumb.axis * 32}px)`;
        };
        swipe.addEventListener("pointerdown", (e) => {
          if (this.steerMode !== "swipe" || e.pointerType === "mouse" && e.button !== 0) return;
          if (!this.thumb.start(e.pointerId, e.clientX)) return;
          e.preventDefault();
          e.stopPropagation();
          try {
            swipe.setPointerCapture(e.pointerId);
          } catch {
          }
          swipe.classList.add("is-pressed");
          reflectThumb();
        });
        swipe.addEventListener("pointermove", (e) => {
          if (this.thumb.move(e.pointerId, e.clientX)) reflectThumb();
        });
        const releaseThumb = (event) => {
          if (!this.thumb.end(event.pointerId)) return;
          swipe.classList.remove("is-pressed");
          reflectThumb();
        };
        for (const name of ["pointerup", "pointercancel", "lostpointercapture"]) {
          swipe.addEventListener(name, releaseThumb);
        }
        const resetters = [() => {
          this.thumb.reset();
          swipe.classList.remove("is-pressed");
          reflectThumb();
        }];
        const bindMultiTouch = (id, control) => {
          const btn = this.root.querySelector(id);
          if (!btn) return;
          const activePointers = /* @__PURE__ */ new Set();
          const clearBtn = () => {
            activePointers.clear();
            btn.classList.remove("is-pressed");
            this.input.setTouch(control, false);
          };
          resetters.push(clearBtn);
          const press = (e) => {
            e.preventDefault();
            e.stopPropagation();
            try {
              btn.setPointerCapture?.(e.pointerId);
            } catch {
            }
            activePointers.add(e.pointerId);
            btn.classList.add("is-pressed");
            this.input.setTouch(control, true);
          };
          const release = (e) => {
            if (!activePointers.has(e.pointerId)) return;
            activePointers.delete(e.pointerId);
            try {
              if (btn.hasPointerCapture?.(e.pointerId)) {
                btn.releasePointerCapture?.(e.pointerId);
              }
            } catch {
            }
            if (activePointers.size === 0) {
              btn.classList.remove("is-pressed");
              this.input.setTouch(control, false);
            }
          };
          btn.addEventListener("pointerdown", press);
          btn.addEventListener("pointerup", release);
          btn.addEventListener("pointercancel", release);
          btn.addEventListener("lostpointercapture", release);
        };
        bindMultiTouch("#touch-left", "left");
        bindMultiTouch("#touch-right", "right");
        bindMultiTouch("#touch-brake", "brake");
        bindMultiTouch("#touch-gas", "throttle");
        bindMultiTouch("#touch-drift", "drift");
        bindMultiTouch("#touch-item", "useItem");
        const resetAllTouch = () => {
          for (const fn of resetters) fn();
        };
        this.resetTouch = resetAllTouch;
        window.addEventListener("blur", resetAllTouch);
        document.addEventListener("visibilitychange", () => {
          if (document.hidden) resetAllTouch();
        });
      }
      syncChallenge(state) {
        const trial = state.challenge;
        const q = (id) => this.root.querySelector(id);
        const active = !!trial;
        this.hudOverlay.classList.toggle("is-corner", active);
        q("#corner-hud").classList.toggle("hidden", !active);
        this.root.querySelector("#btn-finish-next").classList.toggle("hidden", active);
        if (!trial) return;
        const c = CHALLENGES[trial.id];
        q("#corner-label").textContent = c.name;
        q("#corner-fill").style.transform = `scaleX(${trial.progress})`;
        q("#corner-notch").style.left = `${100 * (c.featured - c.start) / (c.end - c.start)}%`;
        const tip = q("#corner-tip");
        tip.textContent = c.tip;
        tip.title = c.hint;
        tip.classList.toggle("hidden", state.raceTime > 4.5);
        const split = q("#corner-delta");
        const delta = trial.delta ?? 0;
        split.dataset.ahead = String(delta < -5e-3);
        split.textContent = trial.best === null ? "\u25F7" : trial.delta === null ? "\u25C7 PB" : formatDelta(delta);
        this.timerValEl.textContent = `${state.raceTime.toFixed(2)}s`;
      }
      sync(state) {
        if (state.driverId !== this.lastDriverId) {
          this.lastDriverId = state.driverId;
          for (const d of DRIVER_PROFILES) {
            const btn = this.driverCards.get(d.id);
            const isSel = d.id === state.driverId;
            if (btn) {
              btn.classList.toggle("is-selected", isSel);
              btn.setAttribute("aria-pressed", isSel ? "true" : "false");
            }
          }
          const prof = getDriverProfile(state.driverId);
          this.hudDriverIconEl.innerHTML = DRIVER_FACE_SVG[prof.id];
          this.hudDriverNameEl.textContent = prof.nameZh;
        }
        if (state.courseId !== this.lastCourseId || state.screen === "title") {
          this.lastCourseId = state.courseId;
          for (const c of COURSE_LIST) {
            const btn = this.courseCards.get(c.id);
            const isSel = c.id === state.courseId;
            if (btn) {
              btn.classList.toggle("is-selected", isSel);
              btn.setAttribute("aria-pressed", isSel ? "true" : "false");
            }
            const bestEl = this.courseBestEls.get(c.id);
            if (bestEl) {
              const bt = state.bestTimes[c.id];
              bestEl.textContent = bt !== void 0 ? `\u2605 ${formatTime(bt, true)}` : "";
            }
          }
        }
        if (state.screen !== this.lastScreen) {
          this.lastScreen = state.screen;
          if (state.screen !== "playing" && state.screen !== "countdown") this.resetTouch();
          this.titleOverlay.classList.toggle("hidden", state.screen !== "title");
          if (state.screen !== "title" && this.chooserOpen) this.setChooser(false, false);
          const showHud = state.screen === "countdown" || state.screen === "playing" || state.screen === "paused";
          this.hudOverlay.classList.toggle("hidden", !showHud);
          this.pauseOverlay.classList.toggle("hidden", state.screen !== "paused");
          this.finishOverlay.classList.toggle("hidden", state.screen !== "gameover");
          if (state.screen !== "title") {
            this.settingsOpen = false;
            this.settingsPopover.classList.add("hidden");
          }
          if (state.screen === "gameover" && state.challenge) {
            const trial = state.challenge;
            const c = CHALLENGES[trial.id];
            this.finishCourseEl.textContent = `${c.name} \xB7 ${c.en}`;
            this.finishRankEl.textContent = trial.expired ? "\u8D85\u6642 TIME UP" : trial.delta === null ? "\u2301" : formatDelta(trial.delta);
            this.finishTimeEl.textContent = `${state.playerFinishTime.toFixed(2)}s`;
            this.finishBestEl.textContent = state.isNewBest ? "\u2605 \u65B0\u7D00\u9304 NEW BEST!" : trial.best === null ? "" : `\u2605 PB ${trial.best.toFixed(2)}s`;
            this.finishBestEl.classList.toggle("hidden", this.finishBestEl.textContent === "");
            this.root.querySelector("#btn-finish-replay")?.focus({ preventScroll: true });
          } else if (state.screen === "gameover") {
            const meta = getCourseMeta(state.courseId);
            const prof = getDriverProfile(state.driverId);
            this.finishCourseEl.textContent = `${meta.numLabel} ${meta.nameZh} \xB7 ${prof.nameZh}`;
            this.finishRankEl.textContent = state.racers.length===1?"完成":`${state.playerRank}/${state.racers.length}`;
            this.finishTimeEl.textContent = formatTime(state.playerFinishTime, true);
            const best = state.bestTimes[state.courseId];
            if (state.isNewBest) {
              this.finishBestEl.textContent = "\u2605 \u65B0\u7D00\u9304 NEW BEST!";
              this.finishBestEl.classList.remove("hidden");
            } else if (best !== void 0) {
              this.finishBestEl.textContent = `BEST ${formatTime(best, true)}`;
              this.finishBestEl.classList.remove("hidden");
            } else {
              this.finishBestEl.classList.add("hidden");
            }
          }
        }
        if (state.muted !== this.lastMuted) {
          this.lastMuted = state.muted;
          const svg = state.muted ? SVG_ICONS.soundOff : SVG_ICONS.soundOn;
          this.muteTitleBtn.innerHTML = svg;
          this.muteHudBtn.innerHTML = svg;
        }
        if (state.autoAccel !== this.lastAutoAccel) {
          this.lastAutoAccel = state.autoAccel;
          const txt = state.autoAccel ? "ON" : "OFF";
          for (const b of [this.autoAccelTitleBtn, this.autoAccelPauseBtn]) {
            b.textContent = txt;
            b.classList.toggle("on", state.autoAccel);
          }
        }
        this.touchGasBtn.classList.toggle("hidden",state.autoAccel&&state.screen!=="countdown");
        if (state.screen === "title") return;
        this.syncChallenge(state);
        const player = state.racers[0];
        const chargeVisible = state.screen === "playing" && player.drifting;
        this.driftBottle.classList.toggle("hidden", !chargeVisible);
        if (chargeVisible) {
          this.driftBottle.dataset.tier = String(driftTier(player.driftCharge));
          this.driftFill.style.transform = `scaleX(${player.driftCharge.toFixed(3)})`;
        }
        this.rankValEl.textContent = `${state.playerRank}/${state.racers.length}`;
        this.lapValEl.textContent = `${state.playerLap}/${state.totalLaps}`;
        if (!state.challenge) this.timerValEl.textContent = formatTime(state.raceTime, true);
        this.speedValEl.textContent = String(Math.round(Math.max(0, player.speed * 3.6)));
        if (player.surface !== this.lastSurface) {
          this.lastSurface = player.surface;
          if (player.surface === "asphalt") {
            this.surfaceTagEl.classList.add("hidden");
          } else {
            this.surfaceTagEl.classList.remove("hidden");
            this.surfaceTagEl.className = `surface-tag surf-${player.surface}`;
            this.surfaceTagEl.textContent = player.surface === "wet" ? "\u6FD5\u6ED1 WET" : player.surface === "ice" ? "\u7D50\u51B0 ICE" : "\u788E\u77F3 DIRT";
          }
        }
        if (state.screen === "countdown") {
          this.countdownEl.classList.remove("hidden");
          if (state.countdownStage !== this.lastCountdown) {
            this.lastCountdown = state.countdownStage;
            this.countdownEl.textContent = state.countdownStage > 0 ? String(state.countdownStage) : "\u885D!";
          }
        } else {
          this.countdownEl.classList.add("hidden");
          this.lastCountdown = -1;
        }
        if (state.screen === "playing" && state.keyHintTimer > 0) {
          const alpha = Math.min(1, state.keyHintTimer / 1.2);
          this.keyHintEl.style.opacity = String(alpha);
          this.keyHintEl.classList.remove("hidden");
        } else {
          this.keyHintEl.classList.add("hidden");
        }
        if (state.hudToastText !== this.lastToast) {
          this.lastToast = state.hudToastText;
          if (state.hudToastText) {
            this.hudToastEl.textContent = state.hudToastText;
            this.hudToastEl.classList.remove("hidden");
          } else {
            this.hudToastEl.classList.add("hidden");
          }
        }
        let displayItem = player.item;
        if (player.itemRouletteTimer > 0) {
          displayItem = ALL_USABLE_ITEMS[Math.floor(state.time * 18) % ALL_USABLE_ITEMS.length];
        }
        const charges = player.item === "fizz_burst" && player.itemRouletteTimer <= 0 ? player.itemCharges : 0;
        const itemKey = `${displayItem}:${player.itemRouletteTimer > 0 ? 1 : 0}:${charges}`;
        if (itemKey !== this.lastItemKey) {
          this.lastItemKey = itemKey;
          const badge = charges > 0 ? `<span class="item-charge-badge">\xD7${charges}</span>` : "";
          this.itemSlotBtn.innerHTML = (ITEM_SVG[displayItem] ?? ITEM_SVG.none) + badge;
          const ready = displayItem !== "none" && player.itemRouletteTimer <= 0;
          this.itemSlotBtn.classList.toggle("has-item", ready);
          this.touchItemBtn.classList.toggle("has-item", player.item !== "none" && player.itemRouletteTimer <= 0);
          if (ready) {
            this.itemNameTagEl.textContent = ITEM_LABELS[displayItem].zh;
            this.itemNameTagEl.classList.remove("hidden");
          } else {
            this.itemNameTagEl.classList.add("hidden");
          }
        }
      }
    };
  }
});

// src/main.ts
var require_main = __commonJS({
  "src/main.ts"() {
    init_challenge();
    init_audio();
    init_input();
    init_platform();
    init_renderer2d();
    init_renderer3d();
    init_sim();
    init_track();
    init_ui();
    function canCreateWebGL(canvas) {
      try {
        const gl = canvas.getContext("webgl2", { antialias: true }) || canvas.getContext("webgl", { antialias: true });
        return Boolean(gl);
      } catch {
        return false;
      }
    }
    async function boot() {
      const stageEl = document.getElementById("game-stage");
      const webglCanvas = document.getElementById("webgl-canvas");
      const fallbackCanvas = document.getElementById("fallback-canvas");
      const uiRoot = document.getElementById("ui-root");
      const trackCache = /* @__PURE__ */ new Map();
      const getTrack = (id) => {
        let t = trackCache.get(id+season.reverse);
        if (!t) {
          t = buildTrack(id,season.reverse);
          trackCache.set(id+season.reverse, t);
        }
        return t;
      };
      let currentCourse = "soda_bay";
      let currentDriver = "otter";
      let touchSteer = "swipe";
      let track = getTrack(currentCourse);
      const sound = new SoundEngine();
      const input = new InputManager();
      const params = new URLSearchParams(window.location.search);
      const force2D = params.get("renderer") === "2d";
      let activeRenderer;
      const activateCanvas2D = () => {
        webglCanvas.style.display = "none";
        fallbackCanvas.style.display = "block";
        const r2d = new Renderer2D(fallbackCanvas, track);
        const rect = stageEl.getBoundingClientRect();
        r2d.resize(rect.width || window.innerWidth, rect.height || window.innerHeight);
        return {
          mode: "canvas2d",canvas:fallbackCanvas,
          setTrack: (t) => r2d.setTrack(t),
          resize: (w, h) => r2d.resize(w, h),
          render: (st, dt, alpha) => r2d.render(st, dt, alpha)
        };
      };
      const tryActivateWebGL = () => {
        if (force2D || !canCreateWebGL(webglCanvas)) {
          return activateCanvas2D();
        }
        try {
          fallbackCanvas.style.display = "none";
          webglCanvas.style.display = "block";
          const r3d = new Renderer3D(webglCanvas, track);
          const rect = stageEl.getBoundingClientRect();
          r3d.resize(rect.width || window.innerWidth, rect.height || window.innerHeight);
          return {
            mode: "webgl",canvas:webglCanvas,
            setTrack: (t) => r3d.setTrack(t),
            resize: (w, h) => r3d.resize(w, h),
            render: (st, dt, alpha) => r3d.render(st, dt, alpha),
            dispose: () => r3d.dispose()
          };
        } catch {
          return activateCanvas2D();
        }
      };
      activeRenderer = tryActivateWebGL();
      const saveAll = () => {
        persistSaveData({
          bestTimes: { ...sim.state.bestTimes },
          muted: sound.isMuted(),
          autoAccel: sim.state.autoAccel,
          selectedCourse: currentCourse,
          selectedDriver: currentDriver,
          touchSteer
        });
      };
      const ghostCache = /* @__PURE__ */ new Map();
      const browserStorage = () => {
        try {
          return window.localStorage;
        } catch {
          return null;
        }
      };
      const ghostFor = (id, driver) => ghostCache.get(`${id}:${driver}`) ?? readGhost(browserStorage(), id, driver);
      const sim = new RaceSimulation(track, sound, activeRenderer.mode, {}, false, true, currentDriver, {
        getGhost: ghostFor,
        saveGhost: (id, driver, run) => {
          ghostCache.set(`${id}:${driver}`, run);
          storeGhost(browserStorage(), id, driver, run);
        },
        onBestTime: () => {
          saveAll();
        }
      });
      const chooseStage = (t) => {
        if (track !== t) {
          track = t;
          sim.setTrack(track);
          activeRenderer.setTrack(track);
        }
      };
      const goHome = () => {
        season.reverse=false;
        input.clearAll();
        chooseStage(getTrack(currentCourse));
        sim.goHome();
      };
      const switchCourse = (id, autoStart = false) => {
        currentCourse = id;
        chooseStage(getTrack(id));
        if (autoStart) {
          sim.startRace();
        } else {
          sim.goHome();
        }
        input.clearAll();
        saveAll();
        syncWindowHandle();
        ui.sync(sim.state);
        activeRenderer.render(sim.state, 1 / 60);
      };
      const switchDriver = (id) => {
        currentDriver = id;
        sim.setDriver(id);
        if (sim.state.screen !== "title") {
          sim.goHome();
        }
        input.clearAll();
        saveAll();
        syncWindowHandle();
        ui.sync(sim.state);
        activeRenderer.render(sim.state, 1 / 60);
      };
      loadSaveData().then((saved) => {
        touchSteer = saved.touchSteer;
        ui.setSteerMode(touchSteer);
        sim.state.bestTimes = { ...saved.bestTimes };
        sim.state.muted = saved.muted;
        sim.state.autoAccel = saved.autoAccel;
        sound.setMuted(saved.muted);
        let dirty = false;
        if (saved.selectedDriver !== currentDriver && sim.state.screen === "title") {
          currentDriver = saved.selectedDriver;
          sim.setDriver(currentDriver);
          dirty = true;
        }
        if (saved.selectedCourse !== currentCourse && sim.state.screen === "title") {
          currentCourse = saved.selectedCourse;
          track = getTrack(currentCourse);
          sim.setTrack(track);
          activeRenderer.setTrack(track);
          dirty = true;
        }
        syncWindowHandle();
        ui.sync(sim.state);
        if (dirty) {
          activeRenderer.render(sim.state, 1 / 60);
        }
      });
      webglCanvas.addEventListener("webglcontextlost", (e) => {
        e.preventDefault();
        if (activeRenderer.mode === "webgl") {
          activeRenderer.dispose?.();
          activeRenderer = activateCanvas2D();
          sim.state.rendererMode = "canvas2d";
        }
      });
      const ui = new GameUI(uiRoot, input, {
        onStart: () => {
          sound.unlock();
          sound.playClick();
          input.clearAll();
          season.prepare();
          sim.startRace();
        },
        onChallenge: (id) => {
          sound.unlock();
          sound.playClick();
          input.clearAll();
          season.reverse=false;
          chooseStage(getTrack("soda_bay"));
          sim.startChallenge(id);
          syncWindowHandle();
          ui.sync(sim.state);
        },
        getChallengeBest: (id) => ghostFor(id, currentDriver)?.time ?? null,
        onSelectCourse: (id) => {
          sound.unlock();
          sound.playClick();
          switchCourse(id, false);
        },
        onSelectDriver: (id) => {
          sound.unlock();
          sound.playClick();
          switchDriver(id);
        },
        onNextRace: () => {
          sound.unlock();
          sound.playClick();
          if(season.next())return;
          switchCourse(getNextCourseId(currentCourse), true);
        },
        onPauseToggle: () => {
          sound.unlock();
          sound.playClick();
          input.clearAll();
          sim.togglePause();
        },
        onRestart: () => {
          sound.unlock();
          sound.playClick();
          if(season.mode==="cup" && sim.state.screen==="gameover")return;
          input.clearAll();
          sim.restartRace();
        },
        onHome: () => {
          sound.unlock();
          sound.playClick();
          goHome();
        },
        onMuteToggle: () => {
          sound.unlock();
          const nextMuted = !sound.isMuted();
          sound.setMuted(nextMuted);
          sim.state.muted = nextMuted;
          if (!nextMuted) sound.playClick();
          saveAll();
        },
        onAutoAccelToggle: () => {
          sound.unlock();
          sound.playClick();
          sim.state.autoAccel = !sim.state.autoAccel;
          saveAll();
          syncWindowHandle();
          ui.sync(sim.state);
        },
        onSteerToggle: () => {
          touchSteer = touchSteer === "swipe" ? "buttons" : "swipe";
          ui.setSteerMode(touchSteer);
          sound.playClick();
          saveAll();
        },
        onItemTap: () => {
          sound.unlock();
          input.setTouch("useItem", true);
          setTimeout(() => input.setTouch("useItem", false), 60);
        }
      });
      input.attach(
        () => {
          if (sim.state.screen === "playing" || sim.state.screen === "countdown" || sim.state.screen === "paused") {
            sound.playClick();
            input.clearAll();
            sim.togglePause();
          }
        },
        () => sound.unlock()
      );
      const handleResize = () => {
        const rect = stageEl.getBoundingClientRect();
        activeRenderer.resize(rect.width || window.innerWidth, rect.height || window.innerHeight);
      };
      window.addEventListener("resize", handleResize);
      handleResize();
      const FIXED_DT = 1 / 60;
      const MAX_SUBSTEPS = 6;
      const MAX_FRAME_DELTA = FIXED_DT * MAX_SUBSTEPS;
      let accumulator = 0;
      let lastTime = performance.now();
      document.addEventListener("visibilitychange", () => {
        accumulator = 0;
        lastTime = performance.now();
      });
      const syncWindowHandle = () => {
        const p = sim.state.racers[0];
        const mappedScreen = sim.state.screen === "title" ? "title" : sim.state.screen === "gameover" ? "gameover" : "playing";
        handle.state.screen = mappedScreen;
        handle.state.subScreen = sim.state.screen;
        handle.state.courseId = sim.state.courseId;
        handle.state.driverId = sim.state.driverId;
        handle.state.challenge = sim.state.challenge ? { ...sim.state.challenge } : null;
        handle.state.rendererMode = sim.state.rendererMode;
        handle.state.score = Math.round(Math.max(0, p.totalDist));
        handle.state.lives = p.shieldTimer > 0 || p.foamBumperTimer > 0 ? 2 : 1;
        handle.state.rank = sim.state.playerRank;
        handle.state.lap = sim.state.playerLap;
        handle.state.totalLaps = sim.state.totalLaps;
        handle.state.raceTime = Number(sim.state.raceTime.toFixed(2));
        handle.state.item = p.item;
        handle.state.itemCharges = p.itemCharges;
        handle.state.speed = Number(p.speed.toFixed(1));
        handle.state.lateralVel = Number(p.lateralVel.toFixed(2));
        handle.state.steerFiltered = Number(p.steerFiltered.toFixed(3));
        handle.state.headingOffset = Number(p.headingOffset.toFixed(4));
        handle.state.surface = p.surface;
        handle.state.drifting = p.drifting;
        handle.state.driftBoost = Number(p.driftBoostTimer.toFixed(2));
        handle.state.onDockCut = p.onDockCut;
        handle.state.driftCharge = Number(p.driftCharge.toFixed(2));
        handle.state.checkpointIndex = p.checkpointIndex;
        handle.state.autoAccel = sim.state.autoAccel;
        handle.state.muted = sim.state.muted;
        handle.state.bestTimes = { ...sim.state.bestTimes };
        handle.state.activeEffects = {
          boost: Number(p.boostTimer.toFixed(2)),
          shield: Number(p.shieldTimer.toFixed(2)),
          lemonGrip: Number(p.lemonGripTimer.toFixed(2)),
          draft: Number(p.draftTimer.toFixed(2)),
          pulseTelegraph: Number(p.pulseTelegraphTimer.toFixed(2)),
          sticky: Number(p.stickyTimer.toFixed(2)),
          foamBumper: Number(p.foamBumperTimer.toFixed(2)),
          recarbStable: Number(p.recarbStableTimer.toFixed(2))
        };
        handle.state.racers = sim.state.racers.map((r) => ({
          id: r.id,
          driverId: r.config.driverId,
          isPlayer: r.config.isPlayer,
          rank: r.rank,
          lap: r.lap
        }));
        handle.state.player = {
          x: Number(p.pos.x.toFixed(2)),
          y: Number(p.pos.y.toFixed(2)),
          z: Number(p.pos.z.toFixed(2)),
          s: Number(p.s.toFixed(2)),
          lateral: Number(p.lateral.toFixed(2))
        };
      };
      const handle = {
        state: {
          screen: "title",
          subScreen: "title",
          challenge: null,
          courseId: currentCourse,
          driverId: currentDriver,
          rendererMode: activeRenderer.mode,
          score: 0,
          lives: 1,
          rank: 4,
          lap: 1,
          totalLaps: sim.state.totalLaps,
          raceTime: 0,
          item: "none",
          itemCharges: 0,
          speed: 0,
          lateralVel: 0,
          steerFiltered: 0,
          headingOffset: 0,
          surface: "asphalt",
          drifting: false,
          driftCharge: 0,
          driftBoost: 0,
          onDockCut: false,
          checkpointIndex: 0,
          autoAccel: true,
          muted: false,
          bestTimes: {},
          activeEffects: {
            boost: 0,
            shield: 0,
            lemonGrip: 0,
            draft: 0,
            pulseTelegraph: 0,
            sticky: 0,
            foamBumper: 0,
            recarbStable: 0
          },
          racers: [],
          player: { x: 0, y: 2, z: 0, s: 0, lateral: 0 }
        },
        sim(seconds) {
          const steps = Math.max(1, Math.round(seconds / FIXED_DT));
          const inp = pilotInput(input.sample());
          for (let i = 0; i < steps; i++) {
            stepClient(sim,FIXED_DT,inp);
          inp.pop="";
          }
          syncWindowHandle();
          ui.sync(sim.state);
          updateRace(sim);
          activeRenderer.render(sim.state, FIXED_DT, 1);
          captureFinish(sim.state,activeRenderer.canvas);
        },
        pause() {
          if (sim.state.screen === "playing" || sim.state.screen === "countdown") {
            input.clearAll();
            sim.togglePause();
            syncWindowHandle();
            ui.sync(sim.state);
          }
        },
        resume() {
          if (sim.state.screen === "paused") {
            sim.togglePause();
            syncWindowHandle();
            ui.sync(sim.state);
          }
        },
        startRace() {
          input.clearAll();
          chooseStage(getTrack(currentCourse));
          sim.startRace();
          syncWindowHandle();
          ui.sync(sim.state);
          activeRenderer.render(sim.state, FIXED_DT, 1);
        },
        restartRace() {
          input.clearAll();
          sim.restartRace();
          syncWindowHandle();
          ui.sync(sim.state);
          activeRenderer.render(sim.state, FIXED_DT, 1);
        },
        goHome() {
          goHome();
          syncWindowHandle();
          ui.sync(sim.state);
          activeRenderer.render(sim.state, FIXED_DT, 1);
        },
        selectCourse(id) {
          switchCourse(id, false);
        },
        selectDriver(id) {
          switchDriver(id);
        },
        nextCourse() {
          switchCourse(getNextCourseId(currentCourse), true);
        },
        setAutoAccel(enabled) {
          sim.state.autoAccel = enabled;
          saveAll();
          syncWindowHandle();
          ui.sync(sim.state);
        },
        setRenderer(mode) {
          if (mode === activeRenderer.mode) return;
          activeRenderer.dispose?.();
          if (mode === "canvas2d") {
            activeRenderer = activateCanvas2D();
          } else {
            activeRenderer = tryActivateWebGL();
          }
          sim.state.rendererMode = activeRenderer.mode;
          syncWindowHandle();
          activeRenderer.render(sim.state, FIXED_DT, 1);
        }
      };
      window.game = handle;
      install({sim,game:handle,input,sound,ui,tracks:COURSE_LIST,drivers:DRIVER_PROFILES,switchCourse,switchDriver,buildCourseThumbSvg,buildTrack});
      syncWindowHandle();
      ui.sync(sim.state);
          updateRace(sim);
      let deadline=0;
      const frame = (now) => {
        const period=1000/settings.fps;
        if(now+.85<deadline){requestAnimationFrame(frame);return}
        deadline=Math.max(deadline+period,now+period*.48);
        const dt = Math.min(MAX_FRAME_DELTA, Math.max(0, (now - lastTime) / 1e3));
        sound.lastLap=sim.state.playerLap===3;
        const lastStretch=sim.state.racers[0].totalDist>track.length*3-7;
        const cinematic=lastStretch&&sim.state.screen==="playing"&&["race","cup"].includes(season.mode);
        lastTime = now;
        accumulator += dt*(cinematic?.48:1);
        const inp = accumulator>=FIXED_DT ? pilotInput(input.sample()) : null;
        let substeps = 0;
        while (accumulator >= FIXED_DT && substeps < MAX_SUBSTEPS) {
          stepClient(sim,FIXED_DT,inp);
          inp.pop="";
          accumulator -= FIXED_DT;
          substeps++;
        }
        if (substeps === MAX_SUBSTEPS && accumulator > FIXED_DT) {
          accumulator = 0;
        }
        const alpha = Math.max(0, Math.min(1, accumulator / FIXED_DT));
        if (substeps > 0) {
          syncWindowHandle();
          ui.sync(sim.state);
          updateRace(sim);
        }
        try {
          const view=replayState(sim.state,now);
          activeRenderer.render(view,sim.state.screen==="paused"?0:dt,alpha);
          captureFinish(view,activeRenderer.canvas);
        } catch {
          if (activeRenderer.mode === "webgl") {
            activeRenderer.dispose?.();
            activeRenderer = activateCanvas2D();
            sim.state.rendererMode = "canvas2d";
            activeRenderer.render(sim.state, dt, alpha);
          }
        }
        requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    }
    boot();
  }
});
export default require_main();
