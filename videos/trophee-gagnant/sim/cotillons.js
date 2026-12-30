// Cotillons Médicis : positions en formule fermée (aucune simulation pas à pas), donc rendu exact à tout instant.
(() => {
  const DUREE = 10, W = 1920, H = 1080;
  let s = 20261230;
  const rnd = () => ((s = (s * 48271) % 2147483647) / 2147483647), R = (a, b) => a + (b - a) * rnd(), gauss = () => (rnd() + rnd() + rnd() - 1.5) / 1.5;
  const COUL = [[226, 222, 62], [226, 222, 62], [55, 97, 173], [84, 132, 214], [234, 101, 61], [255, 255, 255], [176, 197, 234]];
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  // canons : x, y, angle (degrés), ouverture, retard, vitesse, poids
  const ARR = [[225, 930, -76, 24, 0, 1, 5], [960, 930, -92, 26, 0.03, 1, 5], [1990, 1130, -118, 20, 0.16, 1.12, 4]];
  const AV = [[-60, 1150, -66, 14, 0.02, 1.15, 1], [1240, 1180, -84, 20, 0.05, 1.05, 2], [1990, 1160, -112, 16, 0.18, 1.1, 1]];

  function piece(canons, z, ruban) {
    let k = rnd() * canons.reduce((n, c) => n + c[6], 0), c = canons.find((c) => (k -= c[6]) <= 0) || canons[0];
    const a = ((c[2] + gauss() * c[3]) * Math.PI) / 180, v = (900 + 2700 * Math.pow(rnd(), 0.8)) * c[5] * (0.7 + 0.3 * z);
    return { z, ruban, x: c[0] + gauss() * 40, y: c[1] + gauss() * 25, vx: Math.cos(a) * v, vy: Math.sin(a) * v,
      k: ruban ? R(1.7, 2.1) : R(1.9, 2.7), vent: R(4, 34) * z, chute: (ruban ? R(150, 205) : R(120, 215)) * (0.55 + 0.45 * z),
      t0: c[4] + rnd() * 0.12, am: R(12, 46) * z, w: R(1.6, 3.4), ph: R(0, 6.28), rot: R(0, 6.28), vr: R(-2.2, 2.2),
      tilt: R(0, 6.28), vt: R(3.5, 9) * (rnd() < 0.5 ? -1 : 1), c: pick(COUL), forme: rnd() < 0.62 ? 0 : rnd() < 0.55 ? 1 : 2,
      l: R(15, 25) * z, h: R(8, 13) * z, long: R(130, 230) * z, tours: R(2.6, 4.2), fin: R(8.7, 9.75) };
  }
  function pos(p, t) {
    const e = Math.exp(-p.k * t), g = (1 - e) / p.k, m = 1 - Math.exp(-0.9 * t);
    return [p.x + p.vent * t + (p.vx - p.vent) * g + p.am * m * Math.sin(p.w * t + p.ph), p.y + p.chute * t + (p.vy - p.chute) * g + p.am * 0.25 * m * Math.cos(2 * p.w * t + p.ph)];
  }
  const arriere = [], avant = [];
  for (let i = 0; i < 470; i++) arriere.push(piece(ARR, 0.5 + 0.6 * Math.pow(rnd(), 1.2), false));
  // premier plan : on écarte les trajectoires qui masqueraient les textes, le logo, le drapeau ou un visage
  const zones = [[70, 700, 1110, 1030], [70, 40, 380, 190], [1000, 230, 1440, 440], [1520, 330, 1690, 480]];
  const degage = (p, m, Z) => { for (let t = 0.1; t < 9.8; t += 0.05) { const [x, y] = pos(p, t); if (Z.some((z) => x > z[0] - m && x < z[2] + m && y > z[1] - m && y < z[3] + m)) return false; } return true; };
  // serpentins : jamais devant le texte du drapeau ni le visage
  for (let n = 0, e = 0; n < 24 && e < 20000; e++) { const p = piece(ARR, R(0.7, 1.1), true); if (degage(p, p.long * 0.45, zones.slice(2))) { arriere.push(p); n++; } }
  arriere.sort((a, b) => a.z - b.z);
  for (let e = 0; avant.length < 26 && e < 20000; e++) { const p = piece(AV, R(1.7, 2.6), rnd() < 0.08); if (degage(p, p.ruban ? p.long * 0.5 : 34, zones)) avant.push(p); }

  const L = [0.52, -0.42, 0.74]; // soleil rasant, à droite, comme dans la scène
  const teinte = (c, lum, z) => { // chaud à la lumière, bleuté à l'ombre, voile atmosphérique au loin
    const br = Math.max(0, lum - 1), f = Math.min(1, lum), ch = [1.03, 0.99, 0.9], fr = [0.86, 0.93, 1.1], q = Math.max(0, 0.75 - z) * 0.5;
    return c.map((v, i) => { let x = v * f * (fr[i] + (ch[i] - fr[i]) * f); x += (255 - x) * br; return Math.max(0, Math.min(255, x + ([226, 205, 200][i] - x) * q)); });
  };
  const css = (c) => `rgb(${c.map(Math.round).join(",")})`;

  // ctx : destination ; marge > 0 : version élargie servant de fond de couleur sous l'alpha
  function dessiner(ctx, couche, t, marge = 0) {
    for (const p of couche === "avant" ? avant : arriere) {
      const u = t - p.t0; if (u < 0) continue;
      const [x, y] = pos(p, u), d = p.ruban ? p.long : 40 * p.z;
      if (x < -d || x > W + d || y < -d || y > H + d) continue;
      const al = Math.min(1, u / 0.04) * Math.min(1, Math.max(0, (p.fin - t) / 0.7)); if (al <= 0) continue;
      ctx.save(); ctx.globalAlpha = marge ? 1 : al; ctx.translate(x, y);
      if (couche === "avant" && !marge) ctx.filter = `blur(${(1.2 + (p.z - 1.7) * 2.6).toFixed(2)}px)`;
      const ti = p.tilt + p.vt * (u + 0.5 * (1 - Math.exp(-2 * u))), ro = p.rot + p.vr * u;
      if (p.ruban) {
        ctx.rotate(ro * 0.35); const n = 64, larg = 9 * p.z, et = 1 - 0.65 * Math.exp(-1.6 * u);
        const P = (i) => { const q = i / n, a = q * p.tours * 6.283 + ti * 0.5; return [Math.sin(a) * 17 * p.z * (0.6 + 0.4 * q) + Math.sin(q * 3 + u * 1.7) * 12 * p.z, (q - 0.5) * p.long * et, Math.cos(a)]; };
        for (const face of [-1, 1]) for (let i = 0; i < n; i++) { const a = P(i), b = P(i + 1); if ((a[2] >= 0 ? 1 : -1) !== face) continue;
          ctx.fillStyle = ctx.strokeStyle = css(teinte(p.c, face > 0 ? 0.82 + 0.28 * a[2] : 0.6 + 0.1 * a[2], p.z)); ctx.lineWidth = marge * 2 + 0.6; ctx.lineJoin = "round";
          ctx.beginPath(); ctx.moveTo(a[0], a[1] - larg / 2); ctx.lineTo(b[0], b[1] - larg / 2); ctx.lineTo(b[0], b[1] + larg / 2); ctx.lineTo(a[0], a[1] + larg / 2); ctx.closePath(); ctx.fill(); ctx.stroke(); }
      } else {
        const ct = Math.cos(ti), st = Math.sin(ti), n = [-Math.sin(ro) * st, Math.cos(ro) * st, ct], dl = Math.abs(n[0] * L[0] + n[1] * L[1] + n[2] * L[2]);
        let lum = 0.64 + 0.42 * dl; if (ct < 0) lum *= 0.88; lum += 0.75 * Math.pow(dl, 26); // reflet bref face au soleil
        ctx.rotate(ro); ctx.fillStyle = ctx.strokeStyle = css(teinte(p.c, lum, p.z)); ctx.lineWidth = marge * 2;
        const hh = Math.max(0.09, Math.abs(ct)), l = p.l / 2, h = p.h / 2; ctx.beginPath();
        if (p.forme === 0) { const g = p.h * 0.22 * st; ctx.moveTo(-l, -h * hh); ctx.quadraticCurveTo(0, -h * hh + g, l, -h * hh); ctx.lineTo(l, h * hh); ctx.quadraticCurveTo(0, h * hh + g, -l, h * hh); ctx.closePath(); }
        else if (p.forme === 1) ctx.ellipse(0, 0, h * 1.15, h * 1.15 * hh, 0, 0, 7);
        else { ctx.moveTo(-l * 0.95, -h * 0.5 * hh); ctx.lineTo(l * 0.95, -h * 0.5 * hh); ctx.lineTo(l * 0.95, h * 0.5 * hh); ctx.lineTo(-l * 0.95, h * 0.5 * hh); ctx.closePath(); }
        ctx.fill(); if (marge) ctx.stroke();
      }
      ctx.restore();
    }
  }

  // Image prête à exporter : couleur « directe » (non mêlée au noir) + alpha, avec flou de mouvement.
  const mk = () => { const c = document.createElement("canvas"); c.width = W; c.height = H; return c.getContext("2d", { willReadFrequently: true }); };
  let A, F, O;
  function image(couche, t, N) {
    A = A || mk(); F = F || mk(); O = O || mk();
    const S = new Float32Array(W * H * 4);
    F.fillStyle = "rgb(200,195,150)"; F.fillRect(0, 0, W, H);
    for (let k = 0; k < N; k++) {
      const q = t + ((k + 0.5) / N - 0.5) * (0.5 / 30); A.clearRect(0, 0, W, H); dessiner(A, couche, q); dessiner(F, couche, q, couche === "avant" ? 16 : 7);
      const D = A.getImageData(0, 0, W, H).data; for (let i = 0; i < S.length; i += 4) { const a = D[i + 3]; if (a) { S[i] += D[i] * a; S[i + 1] += D[i + 1] * a; S[i + 2] += D[i + 2] * a; S[i + 3] += a; } }
    }
    const c = F.getImageData(0, 0, W, H), m = O.createImageData(W, H);
    for (let i = 0; i < S.length; i += 4) { const a = S[i + 3]; if (a > 6 * N) for (let j = 0; j < 3; j++) c.data[i + j] = S[i + j] / a; m.data[i] = m.data[i + 1] = m.data[i + 2] = a / N; m.data[i + 3] = 255; }
    F.putImageData(c, 0, 0); const col = F.canvas.toDataURL("image/jpeg", 0.98); O.putImageData(m, 0, 0);
    return [col.split(",")[1], O.canvas.toDataURL("image/png").split(",")[1]];
  }
  window.cotillons = { dessiner, image, DUREE, n: [arriere.length, avant.length] };
})();
