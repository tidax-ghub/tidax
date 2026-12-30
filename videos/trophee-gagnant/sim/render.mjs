// Exécute dist/Medicis-Trophee.jsx dans le simulateur et rend l'aperçu.
//   node sim/render.mjs                      -> aperçus MP4 (4x5 et 16x9) dans renders/
//   node sim/render.mjs 4x5 0.9,1.4,7        -> images fixes
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { spawn, execSync } from "node:child_process";
import { fileURLToPath } from "node:url";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let pw; try { pw = createRequire(import.meta.url)("playwright"); } catch { pw = createRequire(execSync("npm root -g").toString().trim() + "/x.js")("playwright"); }
const [, , only, times] = process.argv;
const out = path.join(root, "renders"); fs.mkdirSync(out, { recursive: true });
const font = (w, f) => `@font-face{font-family:Poppins;font-weight:${w};src:url(data:font/ttf;base64,${fs.readFileSync(path.join(root, "assets/fonts", f)).toString("base64")})}`;
const b = await pw.chromium.launch(), page = await b.newPage();
page.on("pageerror", (e) => console.error("PAGE", e));
await page.setContent(`<style>${font(400, "Poppins_400Regular.ttf")}${font(500, "Poppins_500Medium.ttf")}</style>`);
await page.evaluate(() => Promise.all([document.fonts.load("400 20px Poppins"), document.fonts.load("500 20px Poppins")]));
await page.addScriptTag({ path: path.join(root, "sim/ae-sim.js") });
// BG=scène.png PHOTO=portrait.png : maquette d'incrustation avec de vraies images
for (const k of ["BG", "PHOTO"]) if (process.env[k]) await page.evaluate(async ([k, u]) => { const i = new Image(); i.src = u; await i.decode(); window[k] = i; }, [k, "data:image/png;base64," + fs.readFileSync(process.env[k]).toString("base64")]);
const code = fs.readFileSync(path.join(root, "dist/Medicis-Trophee.jsx"), "utf8");
const base = { nom: "Camille Durand", agence: "Agence de Lyon", chiffre: "22", legende: "contacts pour une VB", photo: null };
const jobs = [["4x5", "Félicitations"], ["16x9", "Gagnant"], ["incrustation", "Félicitations"]].filter((j) => !only || j[0] === only);
for (const [f, titre] of jobs) {
  const data = process.env.DATA ? JSON.parse(process.env.DATA) : {};
  const info = await page.evaluate(([code, d]) => {
    sim.comps.length = 0; sim.alerts.length = 0; runJsx(code, d); const c = sim.comps.find((c) => c.name.startsWith("TROPH")); window.C = c;
    return { alerts: sim.alerts, egp: c && c.egp, w: c && c.width, h: c && c.height };
  }, [code, process.env.DIALOG ? null : { ...base, titre, formats: [f], ...data }]);
  console.log(f, JSON.stringify(info)); if (info.alerts.length) process.exit(1);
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
  if (times) { for (const t of times.split(",")) fs.writeFileSync(path.join(out, `${f}-${t}.png`), await grab(+t, 12)); continue; }
  const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", "30", "-c:v", "mjpeg", "-i", "-", "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-c:v", "libx264", "-crf", "15", "-preset", "slow", "-movflags", "+faststart", path.join(out, `apercu-${f}.mp4`)], { stdio: ["pipe", "inherit", "inherit"] });
  let last;
  for (let i = 0; i < 240; i++) { if (i <= 211) last = await grab(i / 30, i < 165 ? 12 : 2, true); if (!ff.stdin.write(last)) await new Promise((r) => ff.stdin.once("drain", r)); }
  ff.stdin.end(); await new Promise((r) => ff.on("close", r)); console.log("ok", f);
}
await b.close();
