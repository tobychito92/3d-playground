import { readCafeSetting, writeCafeSetting } from './playgama';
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
      const buf = this.buffers.get(name);
      if (!buf) return;
      const src = this.ctx.createBufferSource();
      const gain = this.ctx.createGain();
      gain.gain.value = SFX_FILES[name].volume;
      src.buffer = buf;
      src.connect(gain);
      gain.connect(this.ctx.destination);
      src.start(0);
    } catch {
      // Ignore playback errors
    }
  }
}
