#!/usr/bin/env python3
"""Médicis Grand Prix : assemble les plans du teaser (univers F1, charte Médicis).

Usage : python3 build.py            (tous les plans)
        python3 build.py 02-circuit (un seul plan)

Chaque plan vit dans son dossier (projet HyperFrames autonome) ; son
src/template.html reçoit ici le découpage (__T__), la durée (__END__)
et le logo Médicis en SVG inline (__LOGO__).
Tempo commun : 120 BPM (un temps = 0,5 s), pour caler musique et images.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent

TIMINGS = {
    "01-indicateurs": {
        "hud": 0.15,
        "ind": [0.5, 1.5, 2.5],  # un indicateur toutes les deux temps
        "lock": 4.0,  # balayage final qui « verrouille » les trois indicateurs
        "end": 6.5,  # la dernière demi-seconde reste fixe
        "agences": [],
    },
    "02-circuit": {
        "track": 0.3,  # le circuit se dessine
        "dots": 2.5,  # les commerciaux apparaissent
        "lights": [4.5, 5.0, 5.5, 6.0, 6.5],  # feux de départ, un par temps
        "go": 7.0,  # extinction des feux : la course part
        "end": 8.5,
        # étiquettes d'agence (anonymes, sans noms) : agences du classement de septembre
        "agences": ["LYON", "MARSEILLE", "MONTPELLIER", "NANTES", "TOULOUSE", "BORDEAUX",
                    "LILLE", "BREST", "RENNES", "CAEN", "ANNECY", "GRENOBLE"],
    },
}


def logo_svg(path, cls):
    src = path.read_text()
    groups = re.findall(r"<g>(.*?)</g>", src, re.S)
    small = re.findall(r'd="([^"]+)"', groups[0])
    big = re.findall(r'd="([^"]+)"', groups[1])
    dots = re.findall(r"<rect[^>]*/>", src)
    swoosh = re.search(r'<path class="st0" d="([^"]+)"', src).group(1)
    parts = [f'<svg class="logo {cls}" viewBox="0 0 452.23 166.12" aria-label="Médicis Immobilier Neuf">']
    parts += [f'<path class="lg-l" fill="#fff" d="{d}"/>' for d in big]
    parts += [re.sub(r'class="st1"', 'class="lg-dot" fill="#fff"', d) for d in dots]
    parts.append(f'<path class="lg-sw" fill="#ea653d" d="{swoosh}"/>')
    parts += [f'<path class="lg-s" fill="#fff" d="{d}"/>' for d in small]
    parts.append("</svg>")
    return "".join(parts)


def build(name):
    here = ROOT / name
    T = TIMINGS[name]
    (here / "timing.json").write_text(json.dumps(T, ensure_ascii=False, indent=1))
    html = (here / "src/template.html").read_text()
    html = html.replace("__T__", json.dumps(T, ensure_ascii=False)).replace("__END__", str(T["end"]))
    html = html.replace("__LOGO__", logo_svg(here / "assets/logo/medicis-blanc-orange.svg", "logo-hud"))
    assert "__" not in re.sub(r"__timelines|__hfForceTimelineRebind", "", html), "placeholder oublié"
    (here / "index.html").write_text(html)
    print("ok", name, T["end"], "s")


if __name__ == "__main__":
    for n in (sys.argv[1:] or TIMINGS):
        build(n)
