// Mini After Effects : juste ce qu'utilise trophee.jsx. Tout nom de propriété inconnu lève une erreur.
(() => {
  const PVT = { OneD: 1, TwoD: 2, ThreeD: 3, TwoD_SPATIAL: 4, ThreeD_SPATIAL: 5, COLOR: 6, SHAPE: 7, TEXT: 8 };
  class Prop {
    constructor(name, type, value, layer) { Object.assign(this, { matchName: name, propertyValueType: type, v: value, layer, keys: [], expression: "" }); }
    get value() { return this.propertyValueType === PVT.TEXT ? Object.assign(Object.create(TextDoc), this.v) : this.v; }
    chk(v) {
      const n = { 1: 0, 2: 2, 3: 2, 4: 2, 5: 2, 6: 3 }[this.propertyValueType];
      if (n === 0 && typeof v !== "number") throw Error(this.matchName + " attend un nombre");
      if (n && (!Array.isArray(v) || v.length < n || v.some((x) => !Number.isFinite(x)))) throw Error(this.matchName + " valeur invalide " + JSON.stringify(v));
      return v;
    }
    setValue(v) { if (this.keys.length) throw Error("setValue sur propriété animée"); this.v = this.chk(v); }
    setValueAtTime(t, v) { this.keys.push({ t, v: this.chk(v) }); this.keys.sort((a, b) => a.t - b.t); }
    get numKeys() { return this.keys.length; }
    setInterpolationTypeAtKey() {}
    setTemporalEaseAtKey(k, i, o) {
      const n = this.propertyValueType === PVT.TwoD ? 2 : this.propertyValueType === PVT.ThreeD ? 3 : 1;
      if (i.length !== n || o.length !== n) throw Error("dimension d'ease");
      this.keys[k - 1].i = i[0]; this.keys[k - 1].o = o[0];
    }
    addToMotionGraphicsTemplateAs(c, n) { c.egp.push(n); return true; }
    at(t) {
      if (this.expression) return runExpr(this, t);
      return this.raw(t);
    }
    raw(t) {
      const K = this.keys; if (!K.length) return this.v;
      if (t <= K[0].t) return K[0].v; if (t >= K[K.length - 1].t) return K[K.length - 1].v;
      const j = K.findIndex((k) => k.t > t), a = K[j - 1], b = K[j];
      const x = (t - a.t) / (b.t - a.t), x1 = a.o.influence / 100, x2 = 1 - b.i.influence / 100;
      let lo = 0, hi = 1; for (let n = 0; n < 40; n++) { const u = (lo + hi) / 2, X = 3 * (1 - u) ** 2 * u * x1 + 3 * (1 - u) * u * u * x2 + u ** 3; X < x ? (lo = u) : (hi = u); }
      return lerp(a.v, b.v, 3 * (1 - lo) * lo * lo + lo ** 3);
    }
  }
  const lerp = (a, b, y) => typeof a === "number" ? a + (b - a) * y : Array.isArray(a) ? a.map((q, i) => lerp(q, b[i], y))
    : { vertices: lerp(a.vertices, b.vertices, y), inTangents: lerp(a.inTangents, b.inTangents, y), outTangents: lerp(a.outTangents, b.outTangents, y) };
  class Group {
    constructor(mn, layer, children = [], factory = null) { Object.assign(this, { matchName: mn, name: mn, layer, ch: children, factory }); }
    property(n) {
      const r = typeof n === "number" ? this.ch[n - 1] : this.ch.find((c) => c.matchName === n || (this.factory && c.name === n));
      if (!r) throw Error(`propriété inconnue « ${n} » dans ${this.matchName}`); return r;
    }
    addProperty(mn) {
      if (!this.factory || !this.factory[mn]) throw Error(`ajout impossible « ${mn} » dans ${this.matchName}`);
      const g = this.factory[mn](this.layer); this.ch.push(g); return g;
    }
  }
  const P = (n, t, v) => (l) => new Prop(n, t, v, l);
  const G = (n, kids, fac) => (l) => new Group(n, l, kids.map((k) => k(l)), fac);
  const EFFECTS = {
    "ADBE Ramp": [["pt", [0, 0]], ["c", [0, 0, 0]], ["pt", [0, 0]], ["c", [1, 1, 1]], [1, 1], [1, 0], [1, 0]],
    "ADBE Fill": [[1, 0], ["c", [1, 0, 0]], [1, 0], [1, 0], [1, 1], [1, 0], [1, 0]],
    "ADBE Tint": [["c", [0, 0, 0]], ["c", [1, 1, 1]], [1, 100]],
    "ADBE Gaussian Blur 2": [[1, 0], [1, 1], [1, 0]],
    "ADBE Slider Control": [[1, 0]], "ADBE Checkbox Control": [[1, 0]], "ADBE Color Control": [["c", [1, 0, 0]]],
  };
  const effFac = {};
  for (const [mn, ps] of Object.entries(EFFECTS)) effFac[mn] = G(mn, ps.map(([t, v], i) => P(`${mn}-000${i + 1}`, t === "pt" ? PVT.TwoD_SPATIAL : t === "c" ? PVT.COLOR : PVT.OneD, v)));
  const maskFac = { "ADBE Mask Atom": G("ADBE Mask Atom", [P("ADBE Mask Shape", PVT.SHAPE, null), P("ADBE Mask Feather", PVT.TwoD, [0, 0])]) };
  const vecFac = {
    "ADBE Vector Shape - Group": G("ADBE Vector Shape - Group", [P("ADBE Vector Shape", PVT.SHAPE, null)]),
    "ADBE Vector Graphic - Fill": G("ADBE Vector Graphic - Fill", [P("ADBE Vector Fill Color", PVT.COLOR, [1, 0, 0]), P("ADBE Vector Fill Rule", PVT.OneD, 1)]),
  };
  const grpFac = { "ADBE Vector Group": G("ADBE Vector Group", [G("ADBE Vectors Group", [], vecFac)]) };
  const selFac = { "ADBE Text Selector": G("ADBE Text Selector", [P("ADBE Text Percent Start", 1, 0), P("ADBE Text Percent End", 1, 100), P("ADBE Text Percent Offset", 1, 0), G("ADBE Text Range Advanced", [P("ADBE Text Range Shape", 1, 1)])]) };
  const animFac = { "ADBE Text Animator": G("ADBE Text Animator", [G("ADBE Text Selectors", [], selFac), G("ADBE Text Animator Properties", [], { "ADBE Text Position 3D": P("ADBE Text Position 3D", PVT.ThreeD_SPATIAL, [0, 0, 0]) })]) };
  const TextDoc = { resetCharStyle() {} };

  const meas = document.createElement("canvas").getContext("2d");
  const WEIGHT = { "Poppins-Regular": 400, "Poppins-Medium": 500, "Poppins-SemiBold": 600, "Poppins-Bold": 700 };
  function setFont(ctx, d) { if (!WEIGHT[d.font]) throw Error("police " + d.font); ctx.font = `${WEIGHT[d.font]} ${d.fontSize}px Poppins`; ctx.fontKerning = "normal"; }
  function glyphs(d) { // positions avec crénage + approche
    setFont(meas, d); const s = [...d.text], tr = (d.tracking / 1000) * d.fontSize, xs = s.map((_, i) => meas.measureText(s.slice(0, i + 1).join("")).width - meas.measureText(s[i]).width + i * tr);
    const w = meas.measureText(d.text).width + (s.length - 1) * tr, off = d.justification === "R" ? -w : d.justification === "L" ? 0 : -w / 2;
    return { s, xs: xs.map((x) => x + off), w };
  }

  class Layer {
    constructor(comp, kind, name, w, h, src) {
      Object.assign(this, { comp, kind, name, width: w, height: h, source: src, inPoint: 0, outPoint: comp.duration, startTime: 0, enabled: true, blendingMode: "source-over", motionBlur: false, _parent: null });
      const pos = [comp.width / 2, comp.height / 2], anc = kind === "solid" || kind === "comp" ? [w / 2, h / 2] : [0, 0];
      const kids = [
        G("ADBE Transform Group", [P("ADBE Anchor Point", PVT.ThreeD_SPATIAL, anc), P("ADBE Position", PVT.ThreeD_SPATIAL, pos), P("ADBE Scale", PVT.ThreeD, [100, 100, 100]), P("ADBE Rotate Z", 1, 0), P("ADBE Opacity", 1, 100)]),
        G("ADBE Effect Parade", [], effFac), G("ADBE Mask Parade", [], maskFac)];
      if (kind === "text") kids.push(G("ADBE Text Properties", [P("ADBE Text Document", PVT.TEXT, { text: src }), G("ADBE Text Animators", [], animFac)]));
      if (kind === "shape") kids.push(G("ADBE Root Vectors Group", [], grpFac));
      this.root = new Group("layer", this, kids.map((k) => k(this)));
    }
    property(n) { return this.root.property(n); }
    set parent(p) { this._parent = p; } // le parent est à l'identité au moment du lien
    moveToBeginning() { const L = this.comp.L; L.splice(L.indexOf(this), 1); L.push(this); }
  }
  class Comp {
    constructor(name, w, h, d, fps) {
      if (w % 1 || h % 1) throw Error("dimensions non entières");
      Object.assign(this, { name, width: w, height: h, duration: d, frameRate: fps, L: [], egp: [] });
      const add = (...a) => { const l = new Layer(this, ...a); this.L.push(l); return l; };
      this.layers = {
        addSolid: (c, n, w, h) => { if (w % 1 || h % 1) throw Error("solide non entier"); return add("solid", n, w, h); },
        addNull: () => add("null", "null", 100, 100), addShape: () => add("shape", "shape", w, h),
        addText: (t) => add("text", t, 0, 0, t), add: (s) => add("comp", s.name, s.width, s.height, s),
      };
    }
    layer(n) { const l = this.L.find((x) => x.name === n); if (!l) throw Error("calque introuvable « " + n + " »"); return l; }
    openInViewer() {} openInEssentialGraphics() {}
  }
  function runExpr(p, t) {
    const wrapL = (l) => ({ width: l.width, height: l.height,
      effect: (n) => (i) => l.property("ADBE Effect Parade").property(n).property(i).at(t),
      sourceRectAtTime: () => ({ width: glyphs(l.property("ADBE Text Properties").property("ADBE Text Document").v).w }) });
    const c = p.layer.comp, comp = { width: c.width, height: c.height, duration: c.duration, layer: (n) => wrapL(c.layer(n)) };
    const me = wrapL(p.layer);
    const lines = p.expression.trim().split("\n"), last = lines.pop();
    return new Function("thisComp", "thisLayer", "effect", lines.join("\n") + "\nreturn (" + last.replace(/;$/, "") + ")")(comp, me, me.effect);
  }

  // ---------------------------------------------------------------- rendu
  const cv = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c.getContext("2d", { willReadFrequently: false }); };
  const rgb = (c) => `rgb(${c.slice(0, 3).map((x) => x * 255).join(",")})`;
  function pathOf(s, p = new Path2D()) {
    const V = s.vertices, I = s.inTangents, O = s.outTangents, n = V.length; p.moveTo(...V[0]);
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; p.bezierCurveTo(V[i][0] + O[i][0], V[i][1] + O[i][1], V[j][0] + I[j][0], V[j][1] + I[j][1], V[j][0], V[j][1]); }
    p.closePath(); return p;
  }
  function matrix(l, t) {
    const T = l.property("ADBE Transform Group"), g = (n) => T.property("ADBE " + n).at(t);
    const [ax, ay] = g("Anchor Point"), [x, y] = g("Position"), [sx, sy] = g("Scale");
    const m = new DOMMatrix().translate(x, y).rotate(g("Rotate Z")).scale(sx / 100, sy / 100).translate(-ax, -ay);
    return l._parent ? matrix(l._parent, t).multiply(m) : m;
  }
  function ramp(ctx, e, t) {
    const g = (i) => e.property(i).at(t), a = g(1), b = g(3);
    const gr = g(5) === 2 ? ctx.createRadialGradient(...a, 0, ...a, Math.hypot(b[0] - a[0], b[1] - a[1])) : ctx.createLinearGradient(...a, ...b);
    gr.addColorStop(0, rgb(g(2))); gr.addColorStop(1, rgb(g(4))); return gr;
  }
  function render(comp, t, base) {
    const out = cv(comp.width, comp.height);
    if (base) { out.fillStyle = "#000"; out.fillRect(0, 0, comp.width, comp.height); }
    for (const l of comp.L) {
      if (!l.enabled || l.kind === "null" || t < l.inPoint || t < l.startTime || t >= l.outPoint) continue;
      const op = l.property("ADBE Transform Group").property("ADBE Opacity").at(t) / 100; if (op <= 0) continue;
      const o = cv(comp.width, comp.height), fx = l.property("ADBE Effect Parade").ch, ms = l.property("ADBE Mask Parade").ch;
      o.imageSmoothingQuality = "high"; o.setTransform(matrix(l, t));
      let feather = 0;
      if (ms.length) { const clip = new Path2D(); for (const m of ms) { if (m.maskMode === 2) { o.clip(pathOf(m.property("ADBE Mask Shape").at(t))); continue; } pathOf(m.property("ADBE Mask Shape").at(t), clip); feather = m.property("ADBE Mask Feather").at(t)[0]; }
        if (!feather) o.clip(clip); else l._clip = clip; }
      const fill = fx.find((e) => e.matchName === "ADBE Fill"), fc = fill && rgb(fill.property(2).at(t));
      if (l.adjustmentLayer) { // flou gaussien de tout ce qui est dessous, limité au masque
        o.filter = `blur(${fx[0].property(1).at(t) * 0.4}px)`; o.drawImage(out.canvas, 0, 0); o.filter = "none";
      } else if (l.kind === "solid") {
        const r = fx.find((e) => e.matchName === "ADBE Ramp"); o.fillStyle = r ? ramp(o, r, t) : fc || "#000";
        if (feather) { o.filter = `blur(${feather / 3}px)`; o.fill(l._clip); o.filter = "none"; } else o.fillRect(0, 0, l.width, l.height);
      } else if (l.kind === "comp") {
        const im = l.source.img, s = typeof im === 'function' ? im(t - l.startTime) : im || render(l.source, t), ti = fx.find((e) => e.matchName === "ADBE Tint");
        if (ti) { const k = ti.property(3).at(t) / 100, b = ti.property(1).at(t), w = ti.property(2).at(t), g = cv(l.width, l.height);
          g.drawImage(s.canvas, 0, 0); const F = (op, c) => { g.globalCompositeOperation = op; g.fillStyle = c; g.fillRect(0, 0, l.width, l.height); };
          F("saturation", "#808080"); F("multiply", rgb(w.map((x, i) => x - b[i]))); F("lighter", rgb(b));
          s.globalAlpha = k; s.drawImage(g.canvas, 0, 0); }
        o.drawImage(s.canvas, 0, 0);
      } else if (l.kind === "shape") {
        const gs = l.property("ADBE Root Vectors Group").ch;
        for (const g of [...gs].reverse()) { const p = new Path2D(); let col, rule;
          for (const q of g.property("ADBE Vectors Group").ch) { if (q.matchName.includes("Shape")) pathOf(q.property(1).at(t), p); else { col = q.property(1).at(t); rule = q.property(2).at(t); } }
          o.fillStyle = rgb(col); o.fill(p, rule === 2 ? "evenodd" : "nonzero"); }
      } else {
        const d = l.property("ADBE Text Properties").property("ADBE Text Document").v, G2 = glyphs(d), an = l.property("ADBE Text Properties").property("ADBE Text Animators").ch;
        setFont(o, d); o.fillStyle = fc || rgb(d.fillColor); const chars = G2.s.length;
        G2.s.forEach((ch, i) => { let dy = 0; const p = (i + 0.5) / chars;
          for (const a of an) { const s = a.property("ADBE Text Selectors").ch[0], of = s.property("ADBE Text Percent Offset").at(t) / 100; dy += Math.min(1, Math.max(0, p - of)) * a.property("ADBE Text Animator Properties").property("ADBE Text Position 3D").at(t)[1]; }
          o.fillText(ch, G2.xs[i], dy); });
      }
      out.globalAlpha = op; out.globalCompositeOperation = l.blendingMode; out.drawImage(o.canvas, 0, 0);
      out.globalAlpha = 1; out.globalCompositeOperation = "source-over";
    }
    return out;
  }

  // ---------------------------------------------------------------- objets globaux d'ExtendScript
  const comps = [];
  const items = { addComp: (n, w, h, pa, d, f) => { const c = new Comp(n, w, h, d, f); comps.push(c); return c; }, addFolder: (name) => ({ name }) };
  // photo factice (mire) pour tester le recadrage
  const asItem = (i) => { const g = cv(i.width, i.height); g.drawImage(i, 0, 0); return { name: 'media', width: i.width, height: i.height, img: g }; };
  const importFile = (o) => { if (o.f === 'KO') throw Error('format'); if (o.f.chemin) { const k = o.f.chemin.match(/(arriere|avant)_0000/)[1]; return { name: 'cotillons', width: 1920, height: 1080, duration: 10, mainSource: { hasAlpha: true }, img: (t) => { const g = cv(1920, 1080); cotillons.dessiner(g, k, t); return g; } }; } if (o.f === 'SCENE') return asItem(BG); if (window.PHOTO) { const g = cv(PHOTO.width, PHOTO.height); g.drawImage(PHOTO, 0, 0); return { name: 'photo', width: PHOTO.width, height: PHOTO.height, img: g }; } const [w, h] = o.f, g = cv(w, h); for (let y = 0; y < h; y += 100) for (let x = 0; x < w; x += 100) { g.fillStyle = (x + y) % 200 ? '#e8a' : '#48c'; g.fillRect(x, y, 100, 100); } g.fillStyle = '#fff'; g.beginPath(); g.arc(w / 2, h / 2, 200, 0, 7); g.fill(); return { name: 'photo', width: w, height: h, img: g }; };
  window.sim = { comps, render, alerts: [] };
  const Any = () => { const o = { preferredSize: {}, add: () => Any() }; return o; }; // dialogue ScriptUI factice
  window.runJsx = (code, data) => {
    const env = {
      $: { fileName: '/x/y.jsx', global: { MEDICIS_TROPHEE: data, MEDICIS_BANDEAU: data } }, alert: (m) => sim.alerts.push(m), app: { project: { items, importFile, bitsPerChannel: 8 }, beginUndoGroup() {}, endUndoGroup() {} },
      Shape: class { }, KeyframeEase: class { constructor(s, i) { if (i < 0.1 || i > 100) throw Error("influence"); this.speed = s; this.influence = i; } },
      KeyframeInterpolationType: { BEZIER: 1 }, PropertyValueType: PVT, MaskMode: { ADD: 1, INTERSECT: 2 }, BlendingMode: { SCREEN: "screen", MULTIPLY: "multiply", ADD: "lighter" },
      ParagraphJustification: { RIGHT_JUSTIFY: "R", CENTER_JUSTIFY: "C", LEFT_JUSTIFY: "L" },
      Window: class { constructor() { return { add: (type, b, txt) => mk(txt), show: () => 1 }; } }, AlphaMode: { STRAIGHT: 1 }, File: class { constructor(p) { this.chemin = p; this.exists = true; this.parent = { fsName: '/x' }; } }, ImportOptions: class { constructor(f) { this.f = f; } },
    };
    const mk = (text) => ({ text, value: false, preferredSize: {}, add: (ty, b, tx) => mk(tx) });
    new Function(...Object.keys(env), code)(...Object.values(env));
  };
})();
