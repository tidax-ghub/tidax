#!/usr/bin/env python3
"""Bande-son originale des plans Médicis Grand Prix (ambiance « Drive to Survive »).

120 BPM, ré mineur : tic-tac de chrono, basse pulsée, ostinato tendu, impacts
graves, montées, bips de télémétrie, et moteurs au départ de la course.
Tout est synthétisé ici (aucun droit tiers). Chaque plan reçoit son fichier
<plan>/assets/audio/son.wav, calé sur son timing.json (écrit par build.py).

Usage : python3 audio.py
"""
import json
import wave
from pathlib import Path

import numpy as np
from scipy.signal import butter, sosfilt

ROOT = Path(__file__).resolve().parent
SR = 48000
BEAT = 0.5
rng = np.random.default_rng(16)


def midi(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def lp(x, fc, order=2):
    return sosfilt(butter(order, fc, "low", fs=SR, output="sos"), x)


def hp(x, fc, order=2):
    return sosfilt(butter(order, fc, "high", fs=SR, output="sos"), x)


def bp(x, lo, hi, order=2):
    return sosfilt(butter(order, [lo, hi], "band", fs=SR, output="sos"), x)


def saw(f, dur, detune=(0.0,), harm=30):
    t = np.arange(int(dur * SR)) / SR
    out = np.zeros_like(t)
    for d in detune:
        ff = f * 2 ** (d / 1200)
        ph = rng.uniform(0, 6.28)
        for k in range(1, int(min(harm, (SR / 2.2) / ff)) + 1):
            out += np.sin(2 * np.pi * k * ff * t + k * ph) / k
    return out / (len(detune) * 1.6)


class Mix:
    def __init__(self, dur):
        self.dur = dur
        self.buf = np.zeros((2, int(dur * SR)))

    def add(self, x, at, gain=1.0, pan=0.0):
        i = int(round(at * SR))
        if i >= self.buf.shape[1] or i < 0:
            return
        n = min(len(x), self.buf.shape[1] - i)
        l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
        self.buf[0, i:i + n] += x[:n] * gain * l * 1.414
        self.buf[1, i:i + n] += x[:n] * gain * r * 1.414

    def add_stereo(self, lr, at, gain=1.0):
        i = int(round(at * SR))
        n = min(lr.shape[1], self.buf.shape[1] - i)
        self.buf[:, i:i + n] += lr[:, :n] * gain

    def write(self, path, fade_end, silence_from):
        t = np.arange(self.buf.shape[1]) / SR
        x = self.buf * np.clip((silence_from - t) / max(1e-3, silence_from - fade_end), 0, 1)
        x = np.tanh(x * 1.1)
        x *= 0.89 / np.max(np.abs(x))
        path.parent.mkdir(parents=True, exist_ok=True)
        pcm = (np.clip(x.T, -1, 1) * 32767).astype("<i2")
        with wave.open(str(path), "wb") as w:
            w.setnchannels(2)
            w.setsampwidth(2)
            w.setframerate(SR)
            w.writeframes(pcm.tobytes())


# ---------- instruments ----------
def tick(dur=0.05, accent=False):
    n = int(dur * SR)
    t = np.arange(n) / SR
    click = hp(rng.uniform(-1, 1, n), 5000, 4) * np.exp(-t * (90 if accent else 140))
    tone = np.sin(2 * np.pi * 3200 * t) * np.exp(-t * 200) * 0.4
    return click + tone


def kick(dur=0.4):
    t = np.arange(int(dur * SR)) / SR
    f = 45 + 90 * np.exp(-t * 28)
    return np.tanh(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7) * 1.6)


def bass(m, dur=0.24):
    f = midi(m)
    t = np.arange(int(dur * SR)) / SR
    x = lp(saw(f, dur, (0, 7), 20), 500) + 0.6 * np.sin(2 * np.pi * f * t)
    return x * np.exp(-t * 6) * np.clip(t / 0.004, 0, 1)


def stab(ms, dur=0.2, cutoff=2400):
    x = sum(saw(midi(m), dur, (-10, 10), 24) for m in ms) / len(ms)
    t = np.arange(len(x)) / SR
    return lp(x, cutoff) * np.exp(-t * 14) * np.clip(t / 0.003, 0, 1)


def braam(ms, dur=2.0):
    """Gros accord grave de cuivres synthétiques, filtre qui s'ouvre puis se referme."""
    x = sum(saw(midi(m), dur, (-14, 0, 14), 30) for m in ms) / len(ms)
    t = np.arange(len(x)) / SR
    chunks = 40
    out = np.zeros_like(x)
    for c in range(chunks):
        a, b = c * len(x) // chunks, (c + 1) * len(x) // chunks
        u = c / chunks
        fc = 300 + 2200 * np.exp(-u * 3.5) * min(1, u * 8)
        out[a:b] = lp(x[max(0, a - 2000):b], fc)[-(b - a):]
    return np.tanh(out * 1.8) * np.exp(-t * 1.4) * np.clip(t / 0.02, 0, 1)


def impact(dur=1.6):
    t = np.arange(int(dur * SR)) / SR
    f = 32 + 70 * np.exp(-t * 14)
    boom = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2.8)
    crack = lp(rng.uniform(-1, 1, len(t)), 3500) * np.exp(-t * 18)
    return np.tanh((boom * 1.3 + crack * 0.5) * 1.5)


def riser(dur, lo=300, hi=9000):
    n = int(dur * SR)
    t = np.arange(n) / SR
    noise = rng.uniform(-1, 1, n)
    out = np.zeros(n)
    for c in range(50):
        a, b = c * n // 50, (c + 1) * n // 50
        fc = lo * (hi / lo) ** (c / 50)
        out[a:b] = bp(noise[max(0, a - 1500):b], fc * 0.7, min(fc * 1.4, 20000))[-(b - a):]
    f = 110 * 2 ** (3 * t / dur)
    sweep = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.3
    return (out * 1.5 + sweep) * (t / dur) ** 2


def whoosh(dur=0.5):
    n = int(dur * SR)
    t = np.arange(n) / SR
    noise = rng.uniform(-1, 1, n)
    out = np.zeros(n)
    for c in range(24):
        a, b = c * n // 24, (c + 1) * n // 24
        fc = 400 * (7000 / 400) ** (np.sin(np.pi * c / 24))
        out[a:b] = bp(noise[max(0, a - 1500):b], fc * 0.6, min(fc * 1.6, 20000))[-(b - a):]
    return out * np.sin(np.pi * t / dur) ** 2 * 2


def beep(f=1760, dur=0.09):
    t = np.arange(int(dur * SR)) / SR
    x = np.sign(np.sin(2 * np.pi * f * t)) * 0.3 + np.sin(2 * np.pi * f * t) * 0.7
    return lp(x, 6000) * np.clip(t / 0.003, 0, 1) * np.clip((dur - t) / 0.01, 0, 1)


def drone(m, dur):
    x = saw(midi(m), dur, (-6, 6), 12)
    t = np.arange(len(x)) / SR
    return lp(x, 380) * np.clip(t / 1.0, 0, 1)


def engine(dur, f0=70, f1=330, seed=0):
    """Moteur qui monte en régime (série harmonique rugueuse)."""
    r = np.random.default_rng(seed)
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = f0 + (f1 - f0) * (1 - np.exp(-t * 2.2))
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = sum(np.sin(k * ph + r.uniform(0, 6)) / k ** 0.8 for k in range(1, 14))
    x *= 1 + 0.35 * np.sin(2 * np.pi * (25 + r.uniform(0, 15)) * t)
    x = lp(x, 3500) + 0.2 * bp(r.uniform(-1, 1, n), 800, 3000)
    return x * np.clip(t / 0.05, 0, 1)


def panned(x, p0, p1):
    pan = np.linspace(p0, p1, len(x))
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    return np.vstack([x * l, x * r]) * 1.414


def groove(mix, t0, t1, chords, ticks=True, kick_on=True, bass_on=True, stabs=True):
    for b in range(int(t0 / BEAT * 4), int(t1 / BEAT * 4)):
        at = b * BEAT / 4
        beat_i, sub = divmod(b, 4)
        root, ch = chords[(beat_i // 4) % len(chords)]
        if ticks:
            mix.add(tick(accent=sub == 0), at, 0.14 if sub == 0 else 0.07, 0.3 if sub % 2 else -0.3)
        if sub == 0 and kick_on and beat_i % 2 == 0:
            mix.add(kick(), at, 0.55)
        if bass_on and sub in (0, 2):
            mix.add(bass(root), at, 0.32)
        if stabs and sub == 3 and beat_i % 2 == 1:
            mix.add(stab(ch), at, 0.12, 0.2)


CHORDS = [(38, [62, 65, 69]), (34, [58, 62, 65]), (36, [60, 64, 67]), (33, [57, 61, 64])]  # Dm – Bb – C – A


def plan_indicateurs():
    T = json.loads((ROOT / "01-indicateurs/timing.json").read_text())
    END = T["end"]
    m = Mix(END)
    m.add(drone(26, END), 0, 0.22)
    groove(m, 0.0, T["lock"], CHORDS, kick_on=True, bass_on=True, stabs=True)
    groove(m, T["lock"] + 0.5, END - 0.75, CHORDS, ticks=True, kick_on=True, bass_on=True, stabs=False)
    m.add(whoosh(0.5), T["hud"] - 0.1, 0.12)
    for i, at in enumerate(T["ind"]):
        m.add(braam([38 + [0, -4, -2][i], 50 + [0, -4, -2][i], 57 + [0, -4, -2][i]], 1.8), at, 0.36)
        m.add(impact(1.2), at, 0.28)
        m.add(whoosh(0.45), at - 0.18, 0.18, -0.6)
        for k in range(4):  # bips de télémétrie
            m.add(beep(1760 + 220 * k, 0.06), at + 0.45 + k * 0.09, 0.05, 0.5)
    m.add(riser(1.0), T["lock"] - 1.0, 0.3)
    m.add(impact(1.8), T["lock"] + 0.3, 0.42)
    m.add(braam([26, 38, 45, 50], 2.4), T["lock"] + 0.3, 0.42)
    m.write(ROOT / "01-indicateurs/assets/audio/son.wav", END - 0.9, END - 0.55)


def plan_circuit():
    T = json.loads((ROOT / "02-circuit/timing.json").read_text())
    END, GO = T["end"], T["go"]
    m = Mix(END)
    m.add(drone(26, GO), 0, 0.22)
    # le circuit se trace : montée douce + tic-tac seul
    groove(m, 0.0, T["dots"], CHORDS, kick_on=False, bass_on=False, stabs=False)
    m.add(riser(2.0, 200, 4000), T["track"], 0.16)
    # les pilotes apparaissent : la basse entre, un blip par pilote (de plus en plus aigu)
    groove(m, T["dots"], T["lights"][0], CHORDS, kick_on=True, bass_on=True, stabs=True)
    for i in range(len(T["agences"])):
        m.add(beep(880 * 2 ** (i / 12), 0.07), T["dots"] + i * 0.16 + 0.02, 0.06, -0.5 + i / len(T["agences"]))
    # feux : tout se tend, un coup grave par feu, montée vers l'extinction
    groove(m, T["lights"][0], GO - 0.25, CHORDS, ticks=True, kick_on=False, bass_on=False, stabs=False)
    for k, at in enumerate(T["lights"]):
        m.add(kick(0.5), at, 0.6)
        m.add(stab([50 + k, 57 + k, 62 + k], 0.35, 1800), at, 0.16)
    m.add(riser(GO - T["lights"][0] - 0.2, 300, 10000), T["lights"][0], 0.22)
    # extinction des feux : silence d'un instant, puis impact + moteurs + musique pleine
    m.add(impact(2.0), GO, 0.5)
    m.add(braam([26, 38, 45, 50, 57], 2.2), GO, 0.4)
    for c in range(6):
        e = engine(END - GO, 60 + c * 6, 300 + c * 22, seed=c)
        m.add_stereo(panned(e, -0.8 + c * 0.25, 0.8 - c * 0.2), GO + c * 0.06, 0.06)
    groove(m, GO + 0.5, END - 0.2, CHORDS, ticks=True, kick_on=True, bass_on=True, stabs=True)
    m.write(ROOT / "02-circuit/assets/audio/son.wav", END - 0.4, END - 0.05)


if __name__ == "__main__":
    plan_indicateurs()
    plan_circuit()
    print("ok")
