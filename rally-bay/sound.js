// Short, original, procedurally generated court and interface sound effects.
// One reusable buffer of noise; each impact gets its own envelope and filter.
export function courtSound() {
  let ctx,
    out,
    noise,
    enabled = true;
  function unlock() {
    if (!enabled || !window.AudioContext) return;
    if (!ctx) {
      ctx = new AudioContext();
      out = ctx.createGain();
      out.gain.value = 0.38;
      out.connect(ctx.destination);
      noise = ctx.createBuffer(
        1,
        Math.floor(ctx.sampleRate * 0.35),
        ctx.sampleRate,
      );
      const data = noise.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    }
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
  }
  function burst(hz, end, level, length, band, delay = 0) {
    if (!enabled || !ctx || ctx.state !== "running") return;
    const t = ctx.currentTime + delay;
    const gain = ctx.createGain();
    const s = band ? ctx.createBufferSource() : ctx.createOscillator();
    if (band) {
      s.buffer = noise;
      const f = ctx.createBiquadFilter();
      f.type = "bandpass";
      f.Q.value = band;
      f.frequency.setValueAtTime(hz, t);
      f.frequency.exponentialRampToValueAtTime(end, t + length);
      s.connect(f);
      f.connect(gain);
    } else {
      s.frequency.setValueAtTime(hz, t);
      s.frequency.exponentialRampToValueAtTime(end, t + length);
      s.connect(gain);
    }
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(level, t + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
    gain.connect(out);
    s.start(t);
    s.stop(t + length + 0.01);
  }
  function play(what, m) {
    if (what === "hit") {
      const scale = m.receiving ? 0.67 : 1,
        force = (0.64 + m.power * 0.38) * scale;
      const base = m.type === "smash" ? 710 : m.type === "drop" ? 1040 : 840;
      burst(4200, 1920, force, 0.046, 1.1);
      burst(base, base * 0.68, force * 0.66, 0.083);
      burst(base * 1.49, base * 1.41, force * 0.24, 0.059);
      if (m.type === "smash" || m.type === "spin")
        burst(1300, 240, 0.43, 0.18, 0.53);
    } else if (what === "bounce") {
      burst(478, 249, 0.34, 0.084);
      burst(2130, 820, 0.28, 0.069, 0.77);
    } else if (what === "cord") burst(260, 92, 0.73, 0.155, 0.88);
    else if (what === "point") {
      if (m.shots > 4 || m.over) burst(1100, 480, 0.24, 0.76, 0.68, 0.04);
      burst(m.lastWon ? 510 : 294, m.lastWon ? 1010 : 103, 0.18, 0.21, 0, 0.06);
    } else if (what === "miss") burst(1440, 280, 0.34, 0.157, 0.55);
    else burst(690, 412, 0.23, 0.069);
  }
  return {
    unlock,
    play,
    set(v) {
      enabled = v;
      if (out) out.gain.value = v ? 0.38 : 0;
    },
  };
}
