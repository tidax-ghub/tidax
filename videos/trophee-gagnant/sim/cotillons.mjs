// Exporte les cotillons en ProRes 4444 à fond transparent : node sim/cotillons.mjs [arriere|avant]
import fs from "node:fs"; import os from "node:os"; import path from "node:path";
import { createRequire } from "node:module"; import { execSync, execFileSync } from "node:child_process"; import { fileURLToPath } from "node:url";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const pw = createRequire(execSync("npm root -g").toString().trim() + "/x.js")("playwright");
const W = Math.max(1, Math.min(4, os.cpus().length)), N = 300;
for (const c of process.argv[2] ? [process.argv[2]] : ["arriere", "avant"]) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "cot-"));
  await Promise.all([...Array(W).keys()].map(async (k) => {
    const b = await pw.chromium.launch(), p = await b.newPage(); await p.addScriptTag({ path: path.join(root, "sim/cotillons.js") });
    if (!k) console.log(c, await p.evaluate(() => cotillons.n));
    for (let i = k; i < N; i += W) { const [col, al] = await p.evaluate(([c, t, n]) => cotillons.image(c, t, n), [c, i / 30, i < 45 ? 12 : 5]);
      const f = String(i).padStart(4, "0"); fs.writeFileSync(`${tmp}/c${f}.jpg`, Buffer.from(col, "base64")); fs.writeFileSync(`${tmp}/a${f}.png`, Buffer.from(al, "base64")); }
    await b.close();
  }));
  fs.mkdirSync(path.join(root, "renders"), { recursive: true });
  const out = path.join(root, `renders/Cotillons-${c}.mov`);
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", "30", "-i", `${tmp}/c%04d.jpg`, "-framerate", "30", "-i", `${tmp}/a%04d.png`, "-filter_complex", "[0]scale=in_range=pc:in_color_matrix=bt601:out_color_matrix=bt709:out_range=tv,format=yuv444p10le[c];[1]format=gray10le[a];[c][a]alphamerge,format=yuva444p10le", "-c:v", "prores_ks", "-profile:v", "4444", "-alpha_bits", "8", "-qscale:v", c === "avant" ? "20" : "28", "-vendor", "apl0", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv", out], { stdio: "inherit" });
  fs.rmSync(tmp, { recursive: true }); console.log("ok", out, (fs.statSync(out).size / 1e6).toFixed(1), "Mo");
}
