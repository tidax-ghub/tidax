#!/usr/bin/env python3
"""Habillage sonore original des vœux (120 BPM, ré majeur), calé sur timing.json :
souffle d'ouverture, nappe d'accords enrichis, arpège pluck, basse ronde,
pulsation légère et cloches cristallines. Sortie : assets/audio/voeux.wav.
Tout est synthétisé ici, aucun droit tiers.
"""
import json
import wave
from pathlib import Path

import numpy as np
from scipy.signal import butter, sosfilt

HERE = Path(__file__).resolve().parent
T = json.loads((HERE / "timing.json").read_text())
SR = 48000
END = T["end"]
N = int(END * SR)
BEAT = 0.5
rng = np.random.default_rng(1225)


def midi(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def lp(x, fc, order=2):
    return sosfilt(butter(order, fc, "low", fs=SR, output="sos"), x)


def hp(x, fc, order=2):
    return sosfilt(butter(order, fc, "high", fs=SR, output="sos"), x)


def bp(x, lo, hi):
    return sosfilt(butter(2, [lo, hi], "band", fs=SR, output="sos"), x)


def place(buf, x, at, gain=1.0, pan=0.0):
    i = int(round(at * SR))
    if i >= buf.shape[1]:
        return
    n = min(len(x), buf.shape[1] - i)
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    buf[0, i:i + n] += x[:n] * gain * l * 1.414
    buf[1, i:i + n] += x[:n] * gain * r * 1.414


def saw(f, dur, detune=(0.0,), harm=24):
    t = np.arange(int(dur * SR)) / SR
    out = np.zeros_like(t)
    for d in detune:
        ff = f * 2 ** (d / 1200)
        ph = rng.uniform(0, 6.28)
        for k in range(1, int(min(harm, (SR / 2.2) / ff)) + 1):
            out += np.sin(2 * np.pi * k * ff * t + k * ph) / k
    return out / (len(detune) * 1.6)


def pad(ms, dur, cutoff=1500):
    x = sum(saw(midi(m), dur, (-8, 0, 8), 16) for m in ms) / len(ms)
    t = np.arange(len(x)) / SR
    return lp(x, cutoff) * np.clip(t / 0.8, 0, 1) * np.clip((dur - t) / 0.7, 0, 1)


def pluck(m, dur=0.4):
    x = lp(saw(midi(m), dur, (-5, 5), 20), 2600)
    t = np.arange(len(x)) / SR
    return x * np.exp(-t * 9) * np.clip(t / 0.003, 0, 1)


def sub(m, dur):
    t = np.arange(int(dur * SR)) / SR
    return np.sin(2 * np.pi * midi(m) * t) * np.clip(t / 0.05, 0, 1) * np.clip((dur - t) / 0.3, 0, 1)


def bell(f, dur=2.2):
    t = np.arange(int(dur * SR)) / SR
    return 0.5 * sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * d) for r, a, d in
                     ((1, 1, 2.0), (2.76, 0.4, 3.6), (5.4, 0.18, 6), (0.5, 0.25, 1.6)))


def kick():
    n = int(0.35 * SR)
    t = np.arange(n) / SR
    f = 48 + 70 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)


def shaker():
    n = int(0.08 * SR)
    t = np.arange(n) / SR
    return hp(rng.uniform(-1, 1, n), 7000, 4) * np.exp(-t * 55)


def whoosh(dur, lo=200, hi=7000):
    n = int(dur * SR)
    t = np.arange(n) / SR
    noise = rng.uniform(-1, 1, n)
    out = np.zeros(n)
    for c in range(30):
        a, b = c * n // 30, (c + 1) * n // 30
        fc = lo * (hi / lo) ** (c / 30)
        out[a:b] = bp(noise[max(0, a - 1500):b], fc * 0.6, min(fc * 1.6, 20000))[-(b - a):]
    return out * np.sin(np.pi * t / dur) ** 2 * 2.0


def boom(dur=1.6):
    t = np.arange(int(dur * SR)) / SR
    f = 36 + 40 * np.exp(-t * 10)
    return np.tanh(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2.6) * 1.5)


mix = np.zeros((2, N))
# accords : Dmaj7 – Bm9 – Gmaj7 – A6/9, une mesure (2 s) chacun, puis Dmaj9 final
CHORDS = [([62, 66, 69, 73], 38), ([59, 62, 66, 69, 73], 35), ([55, 59, 62, 66], 31), ([57, 61, 64, 66, 71], 33)]
for i, (ch, root) in enumerate(CHORDS):
    t0 = i * 4 * BEAT
    place(mix, pad(ch, 2.4, 1200 + 300 * i), t0, 0.16 if i else 0.10)
    if t0 + 0.0 >= T["line1"] - 1.0:
        place(mix, sub(root + 12, 2.0), t0, 0.22)
# arpège pluck en croches à partir du texte, avec écho
arp = np.zeros((2, N))
for k in range(int((16 * BEAT - T["line1"]) / (BEAT / 2))):
    at = T["line1"] + k * BEAT / 2
    ch, _ = CHORDS[min(3, int(at // 2))]
    notes = [n + 12 for n in ch]
    m = notes[(k * 2 + (k // 4)) % len(notes)]
    place(arp, pluck(m), at, 0.10 if k % 2 else 0.13, 0.4 if k % 2 else -0.4)
d = int(0.375 * SR)
arp[:, d:] += 0.35 * arp[::-1, :-d]  # écho ping-pong
mix += arp
# pulsation légère : kick feutré sur les temps 1 et 3, shaker en contretemps
for b in range(int(T["line1"] / BEAT), 16):
    at = b * BEAT
    if b % 2 == 0:
        place(mix, kick(), at, 0.35)
    place(mix, shaker(), at + BEAT / 2, 0.06, 0.3)
# ouverture : souffle des volets, impact doux à l'arrivée du titre
place(mix, whoosh(0.9), T["wipe"] - 0.05, 0.2)
place(mix, boom(), T["line1"], 0.32)
# cloches cristallines : pointes du flocon, « fêtes », logo
for i, m in enumerate([86, 90, 93, 98, 102, 105]):
    place(mix, bell(midi(m), 1.6), T["flake"] + 1.2 + i * 0.07, 0.05, -0.5 + i * 0.2)
place(mix, bell(midi(93), 2.0), T["line2"], 0.07, 0.3)
place(mix, bell(midi(98), 2.2), T["logo"] + 0.5, 0.07, -0.3)
# accord final qui s'éteint avant la dernière image
FIN = 16 * BEAT
place(mix, pad([50, 62, 66, 69, 73, 76], END - FIN, 1600), FIN, 0.17)
place(mix, sub(50, END - FIN), FIN, 0.25)
place(mix, kick(), FIN, 0.3)
for i, m in enumerate([74, 78, 81, 85, 88]):
    place(mix, pluck(m, 1.2), FIN + i * 0.08, 0.09, -0.4 + i * 0.2)
place(mix, bell(midi(86), 2.0), FIN + 0.1, 0.06)

t = np.arange(N) / SR
mix *= np.clip((END - 0.35 - t) / 1.4, 0, 1)
mix = np.tanh(mix * 1.15)
mix *= 0.85 / np.max(np.abs(mix))

out = HERE / "assets/audio/voeux.wav"
out.parent.mkdir(parents=True, exist_ok=True)
pcm = (np.clip(mix.T, -1, 1) * 32767).astype("<i2")
with wave.open(str(out), "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(pcm.tobytes())
print("ok", END, "s")
