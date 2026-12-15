#!/usr/bin/env python3
"""Musique de Noël originale (120 BPM, do majeur) calée sur timing.json :
célesta, grelots, basse pizzicato, nappe douce, glissando sur l'étoile.
Sortie : assets/audio/voeux.wav. Tout est synthétisé ici, aucun droit tiers.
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


def lp(x, fc):
    return sosfilt(butter(2, fc, "low", fs=SR, output="sos"), x)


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


def celesta(m, dur=1.2):
    f = midi(m)
    t = np.arange(int(dur * SR)) / SR
    x = (np.sin(2 * np.pi * f * t) * np.exp(-t * 3.2)
         + 0.35 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 6)
         + 0.18 * np.sin(2 * np.pi * 3.01 * f * t) * np.exp(-t * 9)
         + 0.10 * np.sin(2 * np.pi * 4.2 * f * t) * np.exp(-t * 14))
    x *= np.clip(t / 0.003, 0, 1)
    return x


def bell(f, dur=2.0):
    t = np.arange(int(dur * SR)) / SR
    return 0.5 * sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * d) for r, a, d in
                     ((1, 1, 2.2), (2.76, 0.45, 4), (5.4, 0.22, 7), (0.5, 0.3, 1.8)))


def jingle(seed):
    """Un coup de grelots : grappe de petits partiels métalliques + souffle aigu."""
    r = np.random.default_rng(seed)
    n = int(0.22 * SR)
    t = np.arange(n) / SR
    x = np.zeros(n)
    for _ in range(7):
        f = r.uniform(4200, 9800)
        d = r.uniform(18, 40)
        off = r.uniform(0, 0.025)
        x += np.sin(2 * np.pi * f * (t - off)) * np.exp(-np.clip(t - off, 0, None) * d) * (t >= off)
    x += bp(r.uniform(-1, 1, n), 6000, 12000) * np.exp(-t * 30) * 1.5
    return x * 0.25


def pizz(m, dur=0.6):
    f = midi(m)
    t = np.arange(int(dur * SR)) / SR
    x = np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 8)
    return lp(x * np.exp(-t * 6) * np.clip(t / 0.004, 0, 1), 1800)


def pad(ms, dur):
    t = np.arange(int(dur * SR)) / SR
    x = np.zeros_like(t)
    for m in ms:
        f = midi(m)
        for d in (-7, 0, 7):
            ff = f * 2 ** (d / 1200)
            for k in range(1, 9):
                x += np.sin(2 * np.pi * k * ff * t + rng.uniform(0, 6.28)) / k
    x = lp(x / (len(ms) * 3), 1300)
    return x * np.clip(t / 0.5, 0, 1) * np.clip((dur - t) / 0.6, 0, 1)


mix = np.zeros((2, N))
# progression : do – la mineur – fa – sol, une mesure (2 s) chacun, puis do final
CHORDS = [([60, 64, 67], 36), ([57, 60, 64], 45), ([53, 57, 60], 41), ([55, 59, 62], 43)]
for i, (ch, root) in enumerate(CHORDS):
    t0 = i * 4 * BEAT
    place(mix, pad(ch, 2.3), t0, 0.07)
    for b in range(4):
        place(mix, pizz(root if b % 2 == 0 else root + 7), t0 + b * BEAT, 0.28)

# mélodie originale au célesta : (temps, note, durée en temps)
MELODY = [
    (0, 79, 1), (1, 76, .5), (1.5, 79, .5), (2, 84, 1), (3, 83, .5), (3.5, 81, .5),
    (4, 79, 1), (5, 76, .5), (5.5, 77, .5), (6, 79, 1.5), (7.5, 76, .5),
    (8, 77, 1), (9, 81, .5), (9.5, 84, .5), (10, 86, 1), (11, 84, .5), (11.5, 81, .5),
    (12, 79, .5), (12.5, 81, .5), (13, 83, .5), (13.5, 86, .5), (14, 88, 1), (15, 86, 1),
]
for b, m, d in MELODY:
    place(mix, celesta(m, 1.0 + d), b * BEAT, 0.22, 0.15)
    place(mix, celesta(m - 12, 0.8), b * BEAT, 0.06, -0.2)

# grelots en croches, accent sur les temps
for k in range(int(8.0 / (BEAT / 2))):
    at = k * BEAT / 2
    g = (0.55 if k % 2 == 0 else 0.32) * min(1, 0.4 + at / 1.0)
    place(mix, jingle(k), at, g, 0.35 if k % 2 else -0.35)

# glissando sur l'apparition de l'étoile, petite cloche sur le texte et le logo
for i, m in enumerate([72, 76, 79, 84, 88, 91, 96, 100]):
    place(mix, celesta(m, 0.9), T["star"] + i * 0.035, 0.12, -0.6 + i * 0.15)
place(mix, bell(1567.98, 1.8), T["line1"], 0.07, 0.3)
place(mix, bell(2093.0, 1.8), T["logo"] + 0.5, 0.06, -0.3)

# accord final de do qui résonne, grelots secoués, puis silence avant la dernière image
FIN = 16 * BEAT
place(mix, pad([48, 60, 64, 67, 72], END - FIN), FIN, 0.08)
place(mix, pizz(36, 1.5), FIN, 0.35)
for i, m in enumerate([72, 76, 79, 84, 88]):
    place(mix, celesta(m, 2.2), FIN + i * 0.06, 0.16, -0.4 + i * 0.2)
place(mix, bell(1046.5, 2.0), FIN, 0.12)
for k in range(6):
    place(mix, jingle(500 + k), FIN + k * 0.05, 0.4 * (1 - k / 7), 0.2 if k % 2 else -0.2)

t = np.arange(N) / SR
mix *= np.clip((END - 0.35 - t) / 1.4, 0, 1)
mix = np.tanh(mix * 1.2)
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
