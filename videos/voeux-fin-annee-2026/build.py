#!/usr/bin/env python3
"""Assemble index.html (src/template.html + logo Médicis inline).

Usage : python3 build.py
"""
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent

# Découpage (secondes), calé sur un tempo de 120 BPM (temps = 0,5 s).
T = {
    "wipe": 0.1,  # volets jaune / orange / bleu d'ouverture
    "flake": 0.8,  # le flocon géométrique se dessine
    "line1": 1.0,  # « Excellentes »
    "line2": 1.5,  # « fêtes »
    "line3": 2.0,  # « de fin d'année »
    "line4": 2.5,  # « à toutes et à tous ! »
    "logo": 3.0,
    "end": 10.0,  # la dernière seconde reste fixe (raccord montage)
}


def logo_svg(cls):
    src = (HERE / "assets/logo/medicis-blanc-orange.svg").read_text()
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


def main():
    (HERE / "timing.json").write_text(json.dumps(T, indent=1))
    html = (HERE / "src/template.html").read_text()
    html = html.replace("__T__", json.dumps(T)).replace("__END__", str(T["end"]))
    html = html.replace("__LOGO__", logo_svg("logo-main"))
    assert "__" not in re.sub(r"__timelines|__hfForceTimelineRebind", "", html), "placeholder oublié"
    (HERE / "index.html").write_text(html)
    print("ok", T["end"], "s")


if __name__ == "__main__":
    main()
