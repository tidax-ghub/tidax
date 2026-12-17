#!/usr/bin/env python3
"""Design sonore original de l'intro logo « m » (tout est synthétisé ici, aucun droit tiers).

Calé sur index.html : sol 0,15 s · faisceaux 0,45 s · piliers 0,95 s ·
arches 1,75 s · impact 2,25 s · reflet 2,75 s · fondu 4,4 s.
Usage : python3 audio.py  ->  assets/audio/son.wav (48 kHz, stéréo)
"""
import wave
from pathlib import Path

import numpy as np
from scipy.signal import butter, fftconvolve, sosfilt

SR = 48000
DUR = 5.0
rng = np.random.default_rng(42)
N = int(DUR * SR)
out = np.zeros((2, N))


def lp(x, fc): return sosfilt(butter(2, fc, "low", fs=SR, output="sos"), x)
def hp(x, fc): return sosfilt(butter(2, fc, "high", fs=SR, output="sos"), x)
def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], "band", fs=SR, output="sos"), x)
def tt(d): return np.arange(int(d * SR)) / SR


def place(sig, at, gain=1.0, pan=0.0):
    sig = np.atleast_2d(sig)
    if sig.shape[0] == 1:
        sig = np.vstack([sig[0] * (1 - pan) ** 0.5, sig[0] * (1 + pan) ** 0.5]) / 2 ** 0.5
    i = int(at * SR)
    n = min(sig.shape[1], N - i)
    out[:, i:i + n] += gain * sig[:, :n]


def ir(dur=2.6, decay=0.7):
    t = tt(dur)
    r = np.vstack([lp(rng.uniform(-1, 1, len(t)) * np.exp(-t / decay), 6000) for _ in range(2)])
    return r / np.sqrt(np.sum(r[0] ** 2))


IR = ir()


def verb(x, wet=0.35):
    x = np.atleast_2d(x)
    if x.shape[0] == 1:
        x = np.vstack([x[0], x[0]])
    w = np.vstack([fftconvolve(x[c], IR[c])[: x.shape[1] + len(IR[c]) - 1] for c in range(2)])
    d = np.zeros_like(w); d[:, : x.shape[1]] = x
    return (1 - wet) * d + wet * w


# 1) nappe grave qui s'installe (bourdon sombre)
t = tt(DUR)
drone = (np.sin(2 * np.pi * 41 * t) + 0.5 * np.sin(2 * np.pi * 61.5 * t + 0.4)) * np.clip(t / 1.6, 0, 1) * np.clip((DUR - t) / 0.7, 0, 1)
place(lp(drone, 180), 0, 0.10)

# 2) ouverture du sol : souffle filtré court
t = tt(0.8)
place(verb(bp(rng.normal(0, 1, len(t)), 800, 4000) * np.sin(np.pi * t / 0.8) ** 2, 0.25), 0.12, 0.10)

# 3) faisceaux : trois « zips » montants
for i, at in enumerate([0.45, 0.59, 0.73]):
    t = tt(0.4)
    f = 300 + 2400 * (t / 0.4) ** 1.5
    z = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 6) + 0.3 * hp(rng.normal(0, 1, len(t)), 3000) * np.exp(-t * 14)
    place(verb(z, 0.4), at, 0.16, pan=[-0.5, 0, 0.5][i])

# 4) montée (riser) jusqu'à l'impact
t = tt(1.3)
k = (t / 1.3) ** 2
riser = bp(rng.normal(0, 1, len(t)), 400, 7000) * k + 0.4 * np.sin(2 * np.pi * np.cumsum(90 + 260 * k) / SR) * k
place(np.vstack([riser, np.roll(riser, 240)]), 0.95, 0.20)

# 5) piliers : trois coups sourds de construction
for i, at in enumerate([0.95, 1.06, 1.17]):
    t = tt(0.5)
    thud = np.sin(2 * np.pi * np.cumsum(110 * np.exp(-t * 10) + 55) / SR) * np.exp(-t * 9)
    place(verb(thud, 0.3), at + 0.55, 0.35, pan=[-0.4, 0, 0.4][i])

# 6) aspiration inversée juste avant l'impact
t = tt(0.35)
suck = bp(rng.normal(0, 1, len(t)), 1500, 9000) * (t / 0.35) ** 3
place(suck, 2.25 - 0.35, 0.22)

# 7) IMPACT : sub drop + corps + éclat, avec grande réverbération
HIT = 2.25
t = tt(2.6)
sub = np.sin(2 * np.pi * np.cumsum(38 + 70 * np.exp(-t * 6)) / SR) * np.exp(-t * 1.3)
body = lp(rng.normal(0, 1, len(t)), 900) * np.exp(-t * 7)
crack = hp(rng.normal(0, 1, len(t)), 2500) * np.exp(-t * 30)
chord = sum(np.sin(2 * np.pi * f * t) for f in (82.4, 123.5, 164.8, 247)) * np.exp(-t * 1.1) * 0.25
hit = np.tanh(1.6 * (1.0 * sub + 0.55 * body + 0.35 * crack + chord))
place(verb(hit, 0.38), HIT, 0.75)

# 8) reflet : scintillement cristallin qui traverse le stéréo
t = tt(1.2)
sh = sum(np.sin(2 * np.pi * f * t + p) for f, p in ((2637, 0), (3136, 1), (3951, 2), (5274, 3))) * np.exp(-t * 3.2) * np.sin(np.pi * np.clip(t / 0.15, 0, 0.5))
pan = np.clip(-0.8 + 1.6 * t / 0.85, -0.8, 0.8)
place(verb(np.vstack([sh * np.sqrt((1 - pan) / 2), sh * np.sqrt((1 + pan) / 2)]), 0.55), 2.75, 0.05)

# master : fondu final, normalisation
fade = np.ones(N); n0 = int((DUR - 0.6) * SR); fade[n0:] = np.linspace(1, 0, N - n0) ** 1.5
out *= fade
out = np.tanh(out / np.max(np.abs(out)) * 1.1) * 0.89

dst = Path(__file__).resolve().parent / "assets/audio/son.wav"
dst.parent.mkdir(parents=True, exist_ok=True)
with wave.open(str(dst), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((out.T * 32767).astype("<i2").tobytes())
print("ok", dst)
