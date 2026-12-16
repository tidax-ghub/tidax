#!/usr/bin/env python3
"""Design sonore des plans Médicis Grand Prix : effets seuls, façon bande-annonce.

Pas de musique (demande du 16/12/2026) : impacts lourds avec réverbération,
chutes de basse (sub drop), aspirations inversées avant chaque impact,
sifflements, montées, glitchs de télémétrie, radio de course et moteurs.
Tout est synthétisé ici (aucun droit tiers). Chaque plan reçoit
<plan>/assets/audio/son.wav, calé sur son timing.json (écrit par build.py).

Usage : python3 audio.py
"""
import json
import wave
from pathlib import Path

import numpy as np
from scipy.signal import butter, fftconvolve, sosfilt

ROOT = Path(__file__).resolve().parent
SR = 48000
rng = np.random.default_rng(16)


def lp(x, fc, order=2):
    return sosfilt(butter(order, fc, "low", fs=SR, output="sos"), x)


def hp(x, fc, order=2):
    return sosfilt(butter(order, fc, "high", fs=SR, output="sos"), x)


def bp(x, lo, hi, order=2):
    return sosfilt(butter(order, [lo, hi], "band", fs=SR, output="sos"), x)


def env_t(dur):
    return np.arange(int(dur * SR)) / SR


# réponse impulsionnelle synthétique (grande salle sombre), stéréo décorrélée
def make_ir(dur=2.2, decay=0.55, seed=3):
    r = np.random.default_rng(seed)
    t = env_t(dur)
    irs = []
    for _ in range(2):
        n = r.uniform(-1, 1, len(t)) * np.exp(-t / decay)
        irs.append(lp(n, 5000))
    ir = np.vstack(irs)
    return ir / np.sqrt(np.sum(ir[0] ** 2))  # énergie unitaire : la queue reste dosée


IR = make_ir()


def verb(x, wet=0.35):
    """Mono → stéréo avec queue de réverbération."""
    out = np.vstack([fftconvolve(x, IR[0])[: len(x) + len(IR[0]) - 1], fftconvolve(x, IR[1])[: len(x) + len(IR[1]) - 1]])
    out *= wet
    dry = np.zeros_like(out)
    dry[:, : len(x)] = x
    return dry + out


class Mix:
    def __init__(self, dur):
        self.buf = np.zeros((2, int(dur * SR)))

    def add(self, x, at, gain=1.0, pan=0.0):
        if x.ndim == 1:
            l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
            x = np.vstack([x * l, x * r]) * 1.414
        i = int(round(at * SR))
        if i >= self.buf.shape[1]:
            return
        j = max(0, -i)
        i = max(0, i)
        n = min(x.shape[1] - j, self.buf.shape[1] - i)
        self.buf[:, i:i + n] += x[:, j:j + n] * gain

    def write(self, path, silence_from):
        t = np.arange(self.buf.shape[1]) / SR
        x = self.buf * np.clip((silence_from - t) / 0.35, 0, 1)
        x = x / np.max(np.abs(x))
        x = np.tanh(x * 1.6) / np.tanh(1.6)  # saturation douce : densité « trailer »
        x *= 0.89
        path.parent.mkdir(parents=True, exist_ok=True)
        pcm = (np.clip(x.T, -1, 1) * 32767).astype("<i2")
        with wave.open(str(path), "wb") as w:
            w.setnchannels(2)
            w.setsampwidth(2)
            w.setframerate(SR)
            w.writeframes(pcm.tobytes())


# ---------- effets ----------
def hit(power=1.0, metal=True, dur=2.6):
    """Impact de bande-annonce : sub, coup de grosse caisse, claquement, métal, réverbération."""
    t = env_t(dur)
    f = 28 + 62 * np.exp(-t * 9)
    sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 1.6)
    punch = np.sin(2 * np.pi * np.cumsum(60 + 140 * np.exp(-t * 40)) / SR) * np.exp(-t * 14)
    crack = lp(rng.uniform(-1, 1, len(t)), 6000) * np.exp(-t * 22)
    x = sub * 1.4 + punch * 1.0 + crack * 0.7
    if metal:
        for fr, a, d in ((182, 0.5, 3.0), (437, 0.35, 4.5), (673, 0.28, 6), (1131, 0.2, 8), (1789, 0.12, 11)):
            x += a * np.sin(2 * np.pi * fr * t + rng.uniform(0, 6)) * np.exp(-t * d) * 0.7
    x = np.tanh(x * 1.6 * power)
    return verb(x, 0.42)


def subdrop(dur=1.8, f0=90, f1=24):
    t = env_t(dur)
    f = f1 + (f0 - f1) * np.exp(-t * 2.5)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.clip(t / 0.01, 0, 1) * np.exp(-t * 1.2)


def swell(dur=0.6):
    """Aspiration inversée (cymbale à l'envers) qui finit pile sur l'impact."""
    t = env_t(dur)
    n = hp(rng.uniform(-1, 1, len(t)), 2500) * (t / dur) ** 3
    tone = np.sin(2 * np.pi * np.cumsum(200 + 1800 * (t / dur) ** 2) / SR) * (t / dur) ** 4 * 0.25
    x = verb(n + tone, 0.5)[:, : len(t)]
    return x


def whoosh(dur=0.45, lo=250, hi=9000, power=1.0):
    t = env_t(dur)
    noise = rng.uniform(-1, 1, len(t))
    out = np.zeros(len(t))
    for c in range(30):
        a, b = c * len(t) // 30, (c + 1) * len(t) // 30
        fc = lo * (hi / lo) ** np.sin(np.pi * c / 30)
        out[a:b] = bp(noise[max(0, a - 1500):b], fc * 0.6, min(fc * 1.6, 20000))[-(b - a):]
    return out * np.sin(np.pi * t / dur) ** 2 * 2.6 * power


def riser(dur, lo=200, hi=12000):
    t = env_t(dur)
    noise = rng.uniform(-1, 1, len(t))
    out = np.zeros(len(t))
    for c in range(60):
        a, b = c * len(t) // 60, (c + 1) * len(t) // 60
        fc = lo * (hi / lo) ** (c / 60)
        out[a:b] = bp(noise[max(0, a - 1500):b], fc * 0.7, min(fc * 1.4, 20000))[-(b - a):]
    tone = sum(np.sin(2 * np.pi * np.cumsum(f0 * 2 ** (3 * t / dur)) / SR) for f0 in (110, 166, 220)) * 0.15
    return (out * 1.6 + tone) * (t / dur) ** 2.5


def glitch(n=6, f=2200, step=0.035):
    """Rafale de données numériques (bips carrés écrasés)."""
    out = np.zeros(int((n * step + 0.05) * SR))
    for k in range(n):
        d = 0.022
        t = env_t(d)
        ff = f * (1 + 0.35 * ((k * 7) % 5))
        sq = np.sign(np.sin(2 * np.pi * ff * t))
        sq = np.round(sq * 4) / 4
        i = int(k * step * SR)
        out[i:i + len(t)] += sq * np.clip((d - t) / 0.004, 0, 1)
    return lp(out, 9000)


def radio(dur=0.32):
    """Radio de course : clic, souffle filtré, petit bip de fin."""
    t = env_t(dur)
    hiss = bp(rng.uniform(-1, 1, len(t)), 1200, 3800, 3) * np.exp(-t * 6)
    click = np.zeros(len(t)); click[:240] = rng.uniform(-1, 1, 240)
    b = env_t(0.05)
    bip = np.zeros(len(t)); s = int((dur - 0.07) * SR)
    bip[s:s + len(b)] = np.sin(2 * np.pi * 1450 * b) * 0.6
    return hiss + click + bip


def thud(power=1.0):
    """Coup grave sourd (allumage d'un feu)."""
    t = env_t(1.2)
    f = 40 + 70 * np.exp(-t * 25)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 5)
    x += 0.25 * bp(rng.uniform(-1, 1, len(t)), 2000, 6000) * np.exp(-t * 60)  # relais électrique
    return verb(np.tanh(x * 1.8 * power), 0.45)


def blip(f=1200):
    t = env_t(0.08)
    x = np.sin(2 * np.pi * np.cumsum(f * (1 + 0.6 * np.exp(-t * 60))) / SR) * np.exp(-t * 40)
    x += hp(rng.uniform(-1, 1, len(t)), 6000) * np.exp(-t * 200) * 0.5
    return x


def engine(dur, f0=70, f1=340, seed=0):
    r = np.random.default_rng(seed)
    t = env_t(dur)
    f = f0 + (f1 - f0) * (1 - np.exp(-t * 2.6))
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = sum(np.sin(k * ph + r.uniform(0, 6)) / k ** 0.75 for k in range(1, 16))
    x *= 1 + 0.4 * np.sin(2 * np.pi * (28 + r.uniform(0, 14)) * t)
    x = lp(x, 4200) + 0.25 * bp(r.uniform(-1, 1, len(t)), 800, 3200)
    return x * np.clip(t / 0.03, 0, 1)


def pan_move(x, p0, p1):
    pan = np.linspace(p0, p1, len(x))
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    return np.vstack([x * l, x * r]) * 1.414


def drone_tension(dur):
    """Grondement grave non musical (bruit filtré très bas) qui installe la tension."""
    t = env_t(dur)
    x = lp(rng.uniform(-1, 1, len(t)), 90, 4) * 6
    return x * np.clip(t / 0.4, 0, 1)


# ---------- plans ----------
def plan_indicateurs():
    T = json.loads((ROOT / "01-indicateurs/timing.json").read_text())
    END = T["end"]
    m = Mix(END)
    m.add(drone_tension(T["lock"] + 0.2), 0, 0.2)
    m.add(radio(), 0.0, 0.35, -0.3)
    m.add(whoosh(0.4), T["hud"], 0.3, 0.2)
    for i, at in enumerate(T["ind"]):
        m.add(swell(0.35), at - 0.35, 0.5)
        m.add(hit(power=1.0 + 0.15 * i), at, 0.7 + 0.08 * i)
        m.add(subdrop(1.2), at, 0.35)
        m.add(pan_move(whoosh(0.4, 400, 11000), -0.8, 0.6), at - 0.1, 0.45)
        m.add(glitch(6, 2000 + 300 * i), at + 0.22, 0.16, 0.5)
    m.add(riser(T["lock"] + 0.2 - (T["ind"][-1] + 0.5)), T["ind"][-1] + 0.5, 0.3)
    m.add(swell(0.5), T["lock"] + 0.2 - 0.5, 0.6)
    m.add(hit(power=1.4, dur=3.0), T["lock"] + 0.2, 1.0)
    m.add(subdrop(2.2, 110, 20), T["lock"] + 0.2, 0.6)
    m.add(pan_move(whoosh(0.5, 300, 12000), 0.8, -0.8), T["lock"], 0.4)
    m.write(ROOT / "01-indicateurs/assets/audio/son.wav", END - 0.1)


def plan_circuit():
    T = json.loads((ROOT / "02-circuit/timing.json").read_text())
    END, GO = T["end"], T["go"]
    m = Mix(END)
    m.add(drone_tension(GO - 0.2), 0, 0.55)
    # le circuit s'allume : montée électrique + impact à la fin du tracé
    m.add(radio(), 0.0, 0.35, 0.3)
    m.add(riser(T["trackDur"], 300, 8000), T["track"], 0.35)
    m.add(hit(power=0.9), T["track"] + T["trackDur"], 0.6)
    # les pilotes : un blip sec chacun, de plus en plus aigu
    for i in range(len(T["agences"])):
        m.add(blip(900 * 2 ** (i / 10)), T["dots"] + i * T["dotStep"], 0.28, -0.6 + 1.2 * i / len(T["agences"]))
    m.add(glitch(8, 2400), T["dots"] + len(T["agences"]) * T["dotStep"], 0.14)
    # feux : coups graves de plus en plus lourds
    for k, at in enumerate(T["lights"]):
        m.add(thud(1.0 + 0.12 * k), at, 0.55 + 0.06 * k)
    # aspiration jusqu'au départ, une fraction de silence, puis tout explose
    m.add(riser(GO - T["lights"][0] - 0.15, 200, 14000), T["lights"][0], 0.35)
    m.add(swell(0.6), GO - 0.65, 0.7)
    m.add(hit(power=1.5, dur=3.0), GO, 1.1)
    m.add(subdrop(2.4, 120, 20), GO, 0.7)
    for c in range(6):
        e = engine(END - GO, 60 + c * 7, 320 + c * 25, seed=c)
        m.add(pan_move(e, -0.9 + c * 0.3, 0.9 - c * 0.25), GO + 0.02 + c * 0.05, 0.11)
    m.add(pan_move(whoosh(0.7, 200, 9000, 1.3), -0.9, 0.9), GO + 0.4, 0.45)
    m.add(pan_move(whoosh(0.6, 200, 9000, 1.2), 0.9, -0.9), GO + 1.0, 0.35)
    m.write(ROOT / "02-circuit/assets/audio/son.wav", END - 0.05)


if __name__ == "__main__":
    plan_indicateurs()
    plan_circuit()
    print("ok")
