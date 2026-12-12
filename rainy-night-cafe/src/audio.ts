import { readCafeSetting, writeCafeSetting } from './playgama';
import type { KitchenStationId } from './types';
export type SfxName =
  | 'bell'
  | 'order'
  | 'cook_start'
  | 'ready'
  | 'pickup'
  | 'serve_good'
  | 'serve_tip'
  | 'wrong'
  | 'discard'
  | 'angry_leave'
  | 'ui_click'
  | 'night_end';

const SFX_FILES: Record<SfxName, { file: string; volume: number }> = {
  bell: { file: 'assets/audio/bell.wav', volume: 0.62 },
  order: { file: 'assets/audio/order.wav', volume: 0.65 },
  cook_start: { file: 'assets/audio/cook_start.wav', volume: 0.55 },
  ready: { file: 'assets/audio/ready.wav', volume: 0.68 },
  pickup: { file: 'assets/audio/pickup.wav', volume: 0.62 },
  serve_good: { file: 'assets/audio/serve_good.wav', volume: 0.72 },
  serve_tip: { file: 'assets/audio/serve_tip.wav', volume: 0.78 },
  wrong: { file: 'assets/audio/wrong.wav', volume: 0.65 },
  discard: { file: 'assets/audio/discard.wav', volume: 0.58 },
  angry_leave: { file: 'assets/audio/angry_leave.wav', volume: 0.62 },
  ui_click: { file: 'assets/audio/ui_click.wav', volume: 0.45 },
  night_end: { file: 'assets/audio/night_end.wav', volume: 0.68 },
};

export class AudioManager {
  private ctx: AudioContext | null = null;
  private buffers = new Map<SfxName, AudioBuffer>();
  private loadingBuffers = false;
  private bgmEl: HTMLAudioElement | null = null;
  private rainEl: HTMLAudioElement | null = null;
  private unlocked = false;
  private muted = readCafeSetting('hk_cafe_audio_v1') === 'muted';
  private platformMuted = false;
  private effects: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  private speaking = false;
  private lastLine = -Infinity;
  private voiceOn = readCafeSetting('hk_cafe_voice') === 'on';

  get voice() { return this.voiceOn; }
  set voice(value: boolean) {
    this.voiceOn = value;
    writeCafeSetting('hk_cafe_voice',value ? 'on' : 'off');
    if (value) this.say('開檔喇！', true);
    else this.hush();
  }

  private hush() {
    if (this.speaking) window.speechSynthesis?.cancel();
    this.speaking = false;
  }

  public say(line: string, force = false) {
    if (!this.voiceOn || this.muted || this.platformMuted || this.paused || typeof window === 'undefined') return;
    const synth = window.speechSynthesis;
    if (!synth || synth.speaking || (!force && performance.now() - this.lastLine < 4500)) return;
    // Only use an installed Cantonese voice. Never fall back to a Mandarin or English reading.
    const voice = synth.getVoices().find(v => /^(yue|zh[-_]HK)/i.test(v.lang) && v.localService);
    if (!voice) return;
    const request = new SpeechSynthesisUtterance(line);
    request.lang = voice.lang;
    request.voice = voice;
    request.volume = .74;
    request.rate = 1.06;
    request.onend = request.onerror = () => { this.speaking = false; };
    this.speaking = true;
    this.lastLine = performance.now();
    synth.speak(request);
  }

  // Short, filtered bursts layered on the existing samples, shared by all stations.
  private burst(frequency: number, volume: number, duration: number, delay = 0, noisy = false) {
    const c = this.ctx;
    if (!c || !this.effects || this.paused || this.muted || this.platformMuted) return;
    const start = c.currentTime + delay;
    const gain = c.createGain();
    gain.connect(this.effects);
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(volume, start + .009);
    gain.gain.exponentialRampToValueAtTime(.0001, start + duration);
    if (noisy) {
      if (!this.noise) {
        this.noise = c.createBuffer(1, c.sampleRate, c.sampleRate);
        const samples = this.noise.getChannelData(0);
        for (let i=0; i<samples.length; i++) samples[i] = 2*Math.random()-1;
      }
      const source = c.createBufferSource();
      source.buffer = this.noise;
      source.loop = true;
      const filter = c.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = frequency;
      source.connect(filter).connect(gain);
      source.start(start);
      source.stop(start+duration);
    } else {
      const tone = c.createOscillator();
      tone.frequency.value = frequency;
      tone.connect(gain);
      tone.start(start);
      tone.stop(start+duration);
    }
  }

  public kitchen(id: KitchenStationId, seconds: number) {
    if (!this.ctx || this.platformMuted || this.muted) return;
    if (id === 'griddle') {
      this.burst(5100,.23,seconds,0,true);
      for (let i=0; i<10; i++) this.burst(3400+Math.random()*2700,.12,.07,i*seconds/11,true);
    } else if (id === 'prep' || id === 'bakery') {
      for (const t of [0,.14,.31]) {
        this.burst(245,.09,.09,t);
        this.burst(1750,.13,.06,t,true);
      }
    } else if (id === 'ice') {
      for (const t of [0,.08,.19,.32]) this.burst(1520+Math.random()*880,.036,.22,t);
    } else {
      this.burst(id === 'espresso' ? 3800 : 1050,.15,seconds,0,true);
      const freq = id === 'stove' || id === 'curry' ? 220 : 480;
      for (let i=0; i<7; i++) this.burst(freq*(1+i*.09+Math.random()*.35),.025,.085,i*seconds/9);
    }
  }

  public setPlatformSilent(silent: boolean) {
    this.platformMuted = silent;
    this.syncVolumes();
    if (this.ctx && this.unlocked) void (silent ? this.ctx.suspend() : this.ctx.resume()).catch(()=>{});
  }
  private paused = false;
  private rush = false;

  public setRush(on: boolean): void { this.rush = on; this.syncVolumes(); }

  public unlock(): void {
    if (!this.unlocked) {
      this.unlocked = true;
      try {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (AudioCtx && !this.ctx) {
          this.ctx = new AudioCtx();
          this.effects = this.ctx.createGain();
          this.effects.connect(this.ctx.destination);
          window.speechSynthesis?.getVoices();
        }
        if (!this.platformMuted && this.ctx && this.ctx.state === 'suspended') {
          void this.ctx.resume().catch(() => {});
        }
      } catch {
        // AudioContext unavailable
      }

      try {
        if (!this.bgmEl) {
          this.bgmEl = new Audio('assets/audio/bgm_rainy_cafe.mp3');
          this.bgmEl.loop = true;
        }
        if (!this.rainEl) {
          this.rainEl = new Audio('assets/audio/rain_loop.mp3');
          this.rainEl.loop = true;
        }
        this.syncVolumes();
        if (!this.muted && !this.platformMuted) {
          void this.bgmEl.play().catch(() => {});
          void this.rainEl.play().catch(() => {});
        }
      } catch {
        // Ignore media autoplay rejection
      }

      if (!this.loadingBuffers) {
        this.loadingBuffers = true;
        void this.preloadSfxBuffers();
      }
    } else if (!this.platformMuted && this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
  }

  private async preloadSfxBuffers(): Promise<void> {
    if (!this.ctx) return;
    const entries = Object.entries(SFX_FILES) as Array<[SfxName, { file: string; volume: number }]>;
    await Promise.all(
      entries.map(async ([name, cfg]) => {
        try {
          const res = await fetch(cfg.file);
          if (!res.ok) return;
          const arr = await res.arrayBuffer();
          if (!this.ctx) return;
          const decoded = await this.ctx.decodeAudioData(arr);
          this.buffers.set(name, decoded);
        } catch {
          // Ignore individual SFX load failure
        }
      })
    );
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    writeCafeSetting('hk_cafe_audio_v1',muted ? 'muted' : 'unmuted');
    this.syncVolumes();
  }

  public toggleMute(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  public setPaused(paused: boolean): void {
    this.paused = paused;
    this.syncVolumes();
  }

  private syncVolumes(): void {
    if (this.muted || this.platformMuted || this.paused) this.hush();
    if (this.effects) this.effects.gain.value = this.muted || this.platformMuted ? 0 : this.paused ? .25 : 1;
    if (this.bgmEl) {
      this.bgmEl.muted = this.muted || this.platformMuted;
      this.bgmEl.playbackRate = this.rush ? 1.18 : 1;
      this.bgmEl.volume = this.paused ? 0.14 : 0.34;
      if (!this.muted && !this.platformMuted && this.unlocked && this.bgmEl.paused) {
        void this.bgmEl.play().catch(() => {});
      }
    }
    if (this.rainEl) {
      this.rainEl.muted = this.muted || this.platformMuted;
      this.rainEl.volume = this.paused ? 0.12 : 0.24;
      if (!this.muted && !this.platformMuted && this.unlocked && this.rainEl.paused) {
        void this.rainEl.play().catch(() => {});
      }
    }
  }

  public playSfx(name: SfxName): void {
    if (this.muted || this.platformMuted || !this.unlocked || !this.ctx) return;
    try {
      if (name === 'order') { this.burst(2600,.10,.28,0,true); this.say('老細，唔該落單！'); }
      if (name === 'bell') this.say('有位，入嚟坐！');
      if (name === 'serve_good' || name === 'serve_tip') {
        this.burst(1150,.035,.18);
        this.burst(1770,.03,.25,.08);
        this.say(name === 'serve_tip' ? '好味呀，多謝晒！' : '唔該晒！');
      }
      if (name === 'angry_leave') this.say('趕時間，下次先啦！');
      if (name === 'night_end') this.say('收工喇，聽日見！');
      const buf = this.buffers.get(name);
      if (!buf) return;
      const src = this.ctx.createBufferSource();
      const gain = this.ctx.createGain();
      gain.gain.value = SFX_FILES[name].volume;
      src.buffer = buf;
      src.connect(gain);
      gain.connect(this.effects ?? this.ctx.destination);
      src.start(0);
    } catch {
      // Ignore playback errors
    }
  }
}
