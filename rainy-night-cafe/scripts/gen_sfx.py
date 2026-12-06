import os
import wave
import numpy as np

SAMPLE_RATE = 44100
OUT_DIR = "assets/audio"
os.makedirs(OUT_DIR, exist_ok=True)


def save_wav(name: str, samples: np.ndarray) -> None:
    samples = np.clip(samples, -1.0, 1.0)
    pcm = (samples * 32767.0).astype(np.int16)
    path = os.path.join(OUT_DIR, name)
    with wave.open(path, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        wf.writeframes(pcm.tobytes())
    print(f"Wrote {path} ({len(samples)/SAMPLE_RATE:.2f}s)")


def env_exp(t: np.ndarray, attack: float, decay: float) -> np.ndarray:
    a = np.minimum(1.0, t / max(attack, 1e-4))
    d = np.exp(-t / max(decay, 1e-4))
    return a * d


def synth_bell() -> np.ndarray:
    dur = 0.9
    t = np.linspace(0, dur, int(SAMPLE_RATE * dur), endpoint=False)
    sig = np.zeros_like(t)
    for start, freq, amp in [(0.0, 1318.5, 0.45), (0.16, 1046.5, 0.50)]:
        mask = t >= start
        lt = t[mask] - start
        tone = (
            np.sin(2 * np.pi * freq * lt) * 0.65
            + np.sin(2 * np.pi * freq * 2.0 * lt) * 0.25
            + np.sin(2 * np.pi * freq * 3.01 * lt) * 0.10
        ) * env_exp(lt, 0.005, 0.24)
        sig[mask] += tone * amp
    return sig


def synth_order() -> np.ndarray:
    dur = 0.38
    t = np.linspace(0, dur, int(SAMPLE_RATE * dur), endpoint=False)
    sig = np.zeros_like(t)
    for start, freq in [(0.0, 523.25), (0.08, 783.99)]:
        mask = t >= start
        lt = t[mask] - start
        tone = (np.sin(2 * np.pi * freq * lt) + 0.3 * np.sin(4 * np.pi * freq * lt)) * env_exp(lt, 0.005, 0.09)
        sig[mask] += tone * 0.35
    return sig


def synth_cook_start() -> np.ndarray:
    dur = 0.45
    t = np.linspace(0, dur, int(SAMPLE_RATE * dur), endpoint=False)
    rng = np.random.default_rng(42)
    noise = rng.normal(0, 1, len(t))
    kernel = np.ones(6) / 6.0
    soft_noise = np.convolve(noise, kernel, mode="same")
    whoosh = soft_noise * env_exp(t, 0.03, 0.16) * 0.28
    click = np.sin(2 * np.pi * 320 * t) * env_exp(t, 0.002, 0.03) * 0.35
    return whoosh + click


def synth_ready() -> np.ndarray:
    dur = 0.65
    t = np.linspace(0, dur, int(SAMPLE_RATE * dur), endpoint=False)
    f1, f2 = 987.77, 1975.53
    sig = (
        0.65 * np.sin(2 * np.pi * f1 * t) * env_exp(t, 0.003, 0.22)
        + 0.30 * np.sin(2 * np.pi * f2 * t) * env_exp(t, 0.003, 0.12)
        + 0.15 * np.sin(2 * np.pi * 2963.0 * t) * env_exp(t, 0.002, 0.06)
    )
    return sig * 0.55


def synth_pickup() -> np.ndarray:
    dur = 0.22
    t = np.linspace(0, dur, int(SAMPLE_RATE * dur), endpoint=False)
    sig = (
        0.5 * np.sin(2 * np.pi * 1480 * t) * env_exp(t, 0.002, 0.045)
        + 0.35 * np.sin(2 * np.pi * 2217 * t) * env_exp(t, 0.002, 0.035)
    )
    return sig * 0.45


def synth_serve_good() -> np.ndarray:
    dur = 0.55
    t = np.linspace(0, dur, int(SAMPLE_RATE * dur), endpoint=False)
    sig = np.zeros_like(t)
    for start, freq in [(0.0, 523.25), (0.06, 659.25), (0.12, 783.99)]:
        mask = t >= start
        lt = t[mask] - start
        sig[mask] += (
            0.7 * np.sin(2 * np.pi * freq * lt) + 0.25 * np.sin(4 * np.pi * freq * lt)
        ) * env_exp(lt, 0.004, 0.14) * 0.32
    return sig


def synth_serve_tip() -> np.ndarray:
    dur = 0.70
    t = np.linspace(0, dur, int(SAMPLE_RATE * dur), endpoint=False)
    sig = np.zeros_like(t)
    for start, freq in [(0.0, 523.25), (0.055, 659.25), (0.11, 783.99), (0.17, 1046.50)]:
        mask = t >= start
        lt = t[mask] - start
        sig[mask] += (
            0.7 * np.sin(2 * np.pi * freq * lt) + 0.3 * np.sin(4 * np.pi * freq * lt)
        ) * env_exp(lt, 0.004, 0.16) * 0.30
    return sig


def synth_wrong() -> np.ndarray:
    dur = 0.34
    t = np.linspace(0, dur, int(SAMPLE_RATE * dur), endpoint=False)
    sig = np.zeros_like(t)
    for start, freq in [(0.0, 220.0), (0.13, 185.0)]:
        mask = t >= start
        lt = t[mask] - start
        tone = (0.7 * np.sin(2 * np.pi * freq * lt) + 0.3 * np.sin(2 * np.pi * freq * 1.5 * lt))
        sig[mask] += tone * env_exp(lt, 0.005, 0.06) * 0.35
    return sig


def synth_discard() -> np.ndarray:
    dur = 0.22
    t = np.linspace(0, dur, int(SAMPLE_RATE * dur), endpoint=False)
    freq = 160.0 * np.exp(-t * 8.0) + 60.0
    phase = 2 * np.pi * np.cumsum(freq) / SAMPLE_RATE
    return np.sin(phase) * env_exp(t, 0.003, 0.06) * 0.5


def synth_angry_leave() -> np.ndarray:
    dur = 0.55
    t = np.linspace(0, dur, int(SAMPLE_RATE * dur), endpoint=False)
    freq = 330.0 * np.exp(-t * 1.3)
    phase = 2 * np.pi * np.cumsum(freq) / SAMPLE_RATE
    return (0.7 * np.sin(phase) + 0.25 * np.sin(2 * phase)) * env_exp(t, 0.02, 0.18) * 0.35


def synth_ui_click() -> np.ndarray:
    dur = 0.08
    t = np.linspace(0, dur, int(SAMPLE_RATE * dur), endpoint=False)
    return np.sin(2 * np.pi * 680 * t) * env_exp(t, 0.002, 0.02) * 0.35


def synth_night_end() -> np.ndarray:
    dur = 1.3
    t = np.linspace(0, dur, int(SAMPLE_RATE * dur), endpoint=False)
    sig = np.zeros_like(t)
    for i, freq in enumerate([349.23, 440.00, 523.25, 659.25]):
        start = i * 0.07
        mask = t >= start
        lt = t[mask] - start
        sig[mask] += np.sin(2 * np.pi * freq * lt) * env_exp(lt, 0.01, 0.42) * 0.24
    return sig


def main() -> None:
    save_wav("bell.wav", synth_bell())
    save_wav("order.wav", synth_order())
    save_wav("cook_start.wav", synth_cook_start())
    save_wav("ready.wav", synth_ready())
    save_wav("pickup.wav", synth_pickup())
    save_wav("serve_good.wav", synth_serve_good())
    save_wav("serve_tip.wav", synth_serve_tip())
    save_wav("wrong.wav", synth_wrong())
    save_wav("discard.wav", synth_discard())
    save_wav("angry_leave.wav", synth_angry_leave())
    save_wav("ui_click.wav", synth_ui_click())
    save_wav("night_end.wav", synth_night_end())


if __name__ == "__main__":
    main()
