// Exécute dist/Medicis-Trophee.jsx dans le simulateur et rend l'aperçu.
//   node sim/render.mjs                      -> aperçus MP4 (4x5 et 16x9) dans renders/
//   node sim/render.mjs 4x5 0.9,1.4,7        -> images fixes
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { spawn, execSync } from "node:child_process";
import { fileURLToPath } from "node:url";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let pw; try { pw = createRequire(import.meta.url)("playwright"); } catch { pw = createRequire(execSync("npm root -g").toString().trim() + "/x.js")("playwright"); }
const [, , only, times] = process.argv;
const out = path.join(root, "renders"); fs.mkdirSync(out, { recursive: true });
const font = (w, f) => `@font-face{font-family:Poppins;font-weight:${w};src:url(data:font/ttf;base64,${fs.readFileSync(path.join(root, "assets/fonts", f)).toString("base64")})}`;
const code = fs.readFileSync(path.join(root, process.env.JSX || "dist/Medicis-Trophee.jsx"), "utf8");
const base = { nom: "Camille Durand", agence: "Agence de Lyon", chiffre: "22", legende: "contacts pour une VB", photo: null };
const NB = Math.round(30 * (process.env.DUREE || 8)), FIXE = process.env.DUREE ? NB - 1 : 211; // sans cotillons, l'image est fixe après 7 s

async function ouvrir(f, titre) {
  const b = await pw.chromium.launch(), page = await b.newPage();
  page.on("pageerror", (e) => console.error("PAGE", e));
  await page.setContent(`<style>${font(400, "Poppins_400Regular.ttf")}${font(500, "Poppins_500Medium.ttf")}${font(600, "Poppins_600SemiBold.ttf")}${font(700, "Poppins_700Bold.ttf")}</style>`);
  await page.evaluate(() => Promise.all([400, 500, 600, 700].map((w) => document.fonts.load(w + " 20px Poppins"))));
  await page.addScriptTag({ path: path.join(root, "sim/ae-sim.js") });
  await page.addScriptTag({ path: path.join(root, "sim/cotillons.js") });
  // BG=scène.png PHOTO=portrait.png : maquette avec de vraies images
  for (const k of ["BG", "PHOTO"]) if (process.env[k]) await page.evaluate(async ([k, u]) => { const i = new Image(); i.src = u; await i.decode(); window[k] = i; }, [k, "data:image/png;base64," + fs.readFileSync(process.env[k]).toString("base64")]);
  const data = process.env.DATA ? JSON.parse(process.env.DATA) : {};
  const info = await page.evaluate(([code, d]) => {
    runJsx(code, d); const c = sim.comps.find((c) => /^(TROPH|BANDEAU)/.test(c.name)); window.C = c;
    return { alerts: sim.alerts, comps: sim.comps.map((c) => c.name), egp: c && c.egp, w: c && c.width, h: c && c.height };
  }, [code, process.env.DIALOG ? null : { ...base, titre, formats: [f], ...data }]);
  if (info.alerts.some((a) => !/^Bandeau créé[^\n]*$/.test(a)) && !process.env.ALERTES) { console.error(info.alerts); process.exit(1); }
  // flou de mouvement : moyenne de sous-images sur 180° d'obturateur, puis tramage léger
  await page.evaluate(() => {
    const n = 1 << 16, noise = new Float32Array(n); let s = 7; for (let i = 0; i < n; i++) { s = (s * 16807) % 2147483647; noise[i] = s / 2147483647 - 0.5; }
    window.frame = (t, N, q) => {
      const { width: w, height: h } = C, S = new Float32Array(w * h * 4); let ctx;
      for (let k = 0; k < N; k++) { ctx = sim.render(C, t + (k / N - 0.5) * (0.5 / 30) * (N > 1), true); const D = ctx.getImageData(0, 0, w, h).data; for (let i = 0; i < S.length; i++) S[i] += D[i]; }
      const im = ctx.createImageData(w, h); for (let i = 0; i < S.length; i++) im.data[i] = i % 4 === 3 ? 255 : S[i] / N + noise[(i * 7 + (i >> 9)) & (n - 1)];
      ctx.putImageData(im, 0, 0); return ctx.canvas.toDataURL(q ? "image/jpeg" : "image/png", 0.97).split(",")[1];
    };
  });
  const grab = async (t, N, q) => Buffer.from(await page.evaluate(([t, N, q]) => frame(t, N, q), [t, N, q]), "base64");
  return { b, grab, info };
}

for (const [f, titre] of [["4x5", "Félicitations"], ["16x9", "Gagnant"], ["bandeau", "Félicitations"]].filter((j) => !only || j[0] === only)) {
  if (times) {
    const { b, grab, info } = await ouvrir(f, titre); console.log(f, JSON.stringify(info));
    for (const t of times.split(",")) fs.writeFileSync(path.join(out, `${f}${process.env.SUF || ""}-${t}.png`), await grab(+t, 12));
    await b.close(); continue;
  }
  const images = [], W = Math.max(1, Math.min(4, os.cpus().length));
  await Promise.all([...Array(W).keys()].map(async (k) => {
    const { b, grab } = await ouvrir(f, titre);
    for (let i = k; i <= FIXE; i += W) images[i] = await grab(i / 30, i < 140 ? (process.env.DUREE ? 5 : 8) : process.env.DUREE ? 2 : 1, true);
    await b.close();
  }));
  const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", "30", "-c:v", "mjpeg", "-i", "-", "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-c:v", "libx264", "-crf", "15", "-preset", "medium", "-movflags", "+faststart", path.join(out, `apercu-${f}.mp4`)], { stdio: ["pipe", "inherit", "inherit"] });
  for (let i = 0; i < NB; i++) if (!ff.stdin.write(images[Math.min(i, FIXE)])) await new Promise((r) => ff.stdin.once("drain", r));
  ff.stdin.end(); await new Promise((r) => ff.on("close", r)); console.log("ok", f);
}
