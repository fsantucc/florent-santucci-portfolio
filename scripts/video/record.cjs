/**
 * Capture de la bande-annonce de PyCraft, image par image (hors production).
 *
 * 1. Lancer PyCraft avec une sauvegarde vierge :
 *      python3 run.py --no-browser --port 8765 --save /tmp/pycraft-save.json
 * 2. Depuis scripts/video/ : OUT=frames node record.cjs   (Playwright + Chrome)
 *    clock.js remplace l'horloge du navigateur : le jeu n'avance que d'1/30 s entre
 *    deux captures, donc la vidéo est fluide même sur une machine lente.
 * 3. Assembler (les dernières images après la fin de l'aperçu sont à retirer) :
 *      ffmpeg -framerate 30 -i frames/%05d.jpg -vf scale=1600:900:flags=lanczos \
 *        -c:v libx264 -preset veryfast -crf 23 -pix_fmt yuv420p -movflags +faststart -an \
 *        ../../public/video/pycraft-apercu.mp4
 */
const { chromium } = require("/opt/npm-tools/node_modules/playwright");
const fs = require("fs");
const FPS = Number(process.env.FPS || 30);
const W = Number(process.env.W || 1920), H = Number(process.env.H || 1080);
const OUT = process.env.OUT || "frames";
(async () => {
  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT);
  const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  const errs = []; p.on("pageerror", (e) => errs.push(String(e))); p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
  await p.addInitScript({ path: "clock.js" });
  await p.goto("http://127.0.0.1:8765/?quality=high", { waitUntil: "load" });
  // Le jeu démarre : on fait avancer l'horloge jusqu'à la carte de départ, puis 6 s de préchargement.
  let steps = 0;
  while (!(await p.locator(".tr-start button").count()) && steps < 600) { await p.evaluate(() => window.__step(1000 / 30)); steps++; }
  for (let i = 0; i < 180; i++) await p.evaluate(() => window.__step(1000 / 30));
  await p.addStyleTag({ content: ".cine-controls{display:none!important}" });
  console.log("carte de départ après", steps, "pas ; erreurs:", errs.length);
  await p.locator(".tr-start button").first().click();
  const t0 = await p.evaluate(() => window.__vt());
  let i = 0;
  for (; i < (Number(process.env.MAXF) || FPS * 33); i++) {
    await p.evaluate((ms) => window.__step(ms), 1000 / FPS);
    await p.screenshot({ path: `${OUT}/${String(i).padStart(5, "0")}.jpg`, type: "jpeg", quality: 94 });
    const on = await p.evaluate(() => document.body.classList.contains("trailer-on"));
    if (!on && i > FPS) break;
    if (i % FPS === 0) process.stdout.write(`${i / FPS}s `);
  }
  const t1 = await p.evaluate(() => window.__vt());
  console.log(`\n${i + 1} images, ${(t1 - t0) / 1000} s d'horloge, erreurs:`, errs.slice(0, 5));
  await b.close();
})();
