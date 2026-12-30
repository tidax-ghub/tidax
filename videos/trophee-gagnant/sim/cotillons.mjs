// Exporte les cotillons en séquence PNG à fond transparent : node sim/cotillons.mjs arriere|avant [navigateurs]
import fs from "node:fs"; import path from "node:path";
import { createRequire } from "node:module"; import { execSync } from "node:child_process"; import { fileURLToPath } from "node:url";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const pw = createRequire(execSync("npm root -g").toString().trim() + "/x.js")("playwright");
const c = process.argv[2], W = +process.argv[3] || 2, N = 300;
if (!["arriere", "avant"].includes(c)) throw Error("couche : arriere ou avant");
const out = path.join(root, "renders/cotillons", c); fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
await Promise.all([...Array(W).keys()].map(async (k) => {
  const b = await pw.chromium.launch(), p = await b.newPage(); await p.addScriptTag({ path: path.join(root, "sim/cotillons.js") });
  for (let i = k; i < N; i += W) fs.writeFileSync(path.join(out, `${c}_${String(i).padStart(4, "0")}.png`), Buffer.from(await p.evaluate(([c, t, n]) => cotillons.image(c, t, n), [c, i / 30, i < 45 ? 12 : 5]), "base64"));
  await b.close();
}));
console.log("ok", c);
