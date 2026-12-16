#!/usr/bin/env python3
"""Médicis Grand Prix : assemble les plans du teaser (univers F1, charte Médicis).

Usage : python3 build.py            (tous les plans)
        python3 build.py 02-circuit (un seul plan)

Chaque plan vit dans son dossier (projet HyperFrames autonome) ; son
src/template.html reçoit ici le découpage (__T__), la durée (__END__)
et le logo Médicis en SVG inline (__LOGO__).
Plans resserrés (16/12/2026) : 5 s et 7 s, son = effets seuls (pas de musique).
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent

TIMINGS = {
    "01-indicateurs": {
        "hud": 0.05,
        "ind": [0.25, 0.85, 1.45],  # un indicateur toutes les 0,6 s
        "lock": 2.6,  # balayage final qui « verrouille » les trois indicateurs
        "end": 5.0,  # la dernière demi-seconde reste fixe
        "agences": [],
    },
    "02-circuit": {
        "track": 0.1,  # le circuit se dessine
        "trackDur": 1.4,
        "dots": 1.5,  # les commerciaux apparaissent
        "dotStep": 0.1,
        "lights": [3.0, 3.35, 3.7, 4.05, 4.4],  # feux de départ
        "go": 5.0,  # extinction des feux : la course part
        "end": 7.0,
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
