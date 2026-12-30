// Assemble dist/Medicis-Trophee.jsx : logo converti en courbes AE, accents en \u (sans souci d'encodage).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import svgpath from "svgpath";
import { parse } from "acorn";
const here = path.dirname(fileURLToPath(import.meta.url));
const r2 = (n) => Math.round(n * 1000) / 1000;

function curves(d) {
  const out = []; let cur, x = 0, y = 0;
  svgpath(d).abs().unshort().unarc().iterate((s) => {
    const [c, ...a] = s;
    const add = (px, py) => { cur.v.push([px, py]); cur.i.push([0, 0]); cur.o.push([0, 0]); x = px; y = py; };
    if (c === "M") { cur = { v: [], i: [], o: [] }; out.push(cur); add(a[0], a[1]); }
    else if (c === "L") add(a[0], a[1]);
    else if (c === "H") add(a[0], y);
    else if (c === "V") add(x, a[0]);
    else if (c === "C") {
      cur.o[cur.o.length - 1] = [a[0] - x, a[1] - y];
      add(a[4], a[5]); cur.i[cur.i.length - 1] = [a[2] - a[4], a[3] - a[5]];
    } else if (c === "Z" || c === "z") { [x, y] = cur.v[0]; }
    else throw new Error("commande SVG non gérée : " + c);
  });
  return out.map((k) => {
    const n = k.v.length - 1; // point final confondu avec le départ
    if (n > 0 && Math.hypot(k.v[0][0] - k.v[n][0], k.v[0][1] - k.v[n][1]) < 0.02) {
      k.i[0] = k.i[n]; k.v.pop(); k.i.pop(); k.o.pop();
    }
    return [k.v, k.i, k.o].map((l) => l.map((p) => p.map(r2)));
  });
}
const svg = fs.readFileSync(path.join(here, "assets/logo/medicis-blanc-orange.svg"), "utf8");
const logo = [];
for (const m of svg.matchAll(/<(path|rect) ([^>]*)\/>/g)) {
  const at = (k) => (m[2].match(new RegExp(`(?:^|\\s)${k}="([^"]*)"`)) || [])[1];
  let d = at("d");
  if (m[1] === "rect") {
    const [x, y, w, h] = ["x", "y", "width", "height"].map((k) => +at(k));
    // points du « i » : rayon = demi-côté, donc des ellipses
    const [a, b] = [w / 2, h / 2], [p, q] = [a * 0.5523, b * 0.5523];
    d = `M${x},${y + b}c0,${-q} ${a - p},${-b} ${a},${-b}s${a},${b - q} ${a},${b}s${p - a},${b} ${-a},${b}s${-a},${q - b} ${-a},${-b}Z`;
  }
  if (at("transform")) d = svgpath(d).transform(at("transform")).toString();
  logo.push({ n: "Tracé " + (logo.length + 1), o: at("class") === "st0" ? 1 : 0, c: curves(d) });
}
fs.mkdirSync(path.join(here, "dist"), { recursive: true });
for (const [from, to] of [["trophee.jsx", "Medicis-Trophee.jsx"], ["bandeau.jsx", "Medicis-Bandeau-Trophee.jsx"]]) {
  let src = fs.readFileSync(path.join(here, "src", from), "utf8");
  src = src.replace("/*__LOGO__*/null", JSON.stringify(logo).replace(/"(n|o|c)":/g, "$1:"));
  src = src.replace(/[^\x00-\x7f]/g, (c) => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0"));
  parse(src, { ecmaVersion: 3 }); // ExtendScript = ES3
  fs.writeFileSync(path.join(here, "dist", to), src);
  console.log("ok", to, (src.length / 1024).toFixed(0), "Ko");
}
