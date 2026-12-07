/**
 * Captures de PyCraft pour l'étude de cas (hors production) → public/projects/pycraft/.
 *
 * 1. Lancer PyCraft avec une sauvegarde où tous les niveaux sont ouverts
 *    ({"version":1,"xp":0,"levels":{},"rewards":[],"admin":{"all_unlocked":true}}) :
 *      python3 run.py --no-browser --port 8765 --save /tmp/pycraft-save.json
 * 2. Un niveau, une étape, l'état du programme à la fin de la démo :
 *      node pycraft.cjs r2l1 demo out.png                     (écran complet)
 *      LAYOUT=world CLIP="#world-wrap" node pycraft.cjs r4l1 demo out.png   (monde seul)
 *      H=1000 CLIP=".overlay-box" node pycraft.cjs r2l3 mastery out.png end lesson "window.pycraft.showMap()"
 * 3. Recadrer / convertir en WebP (interface 2400 px, cover 1200 px, scènes 1500×1000, carte 1800 px).
 * Images utilisées : 4.1 (interface, objets), 6.1 (héritage), 11.4 (sets/listes), carte du monde.
 */

const { chromium } = require("/opt/npm-tools/node_modules/playwright");
const [level, step, out, idx = "end", tab = "lesson", extra = ""] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--use-gl=swiftshader","--enable-unsafe-swiftshader"] });
  const p = await b.newPage({ viewport: { width: Number(process.env.W||1600), height: Number(process.env.H||900) }, deviceScaleFactor: 2 });
  const errs = []; p.on("pageerror", e => errs.push(String(e)));
  await p.addInitScript(() => { localStorage.setItem("pycraft.welcomed","1"); localStorage.setItem("pycraft.trailer.seen","1"); });
  await p.goto("http://127.0.0.1:8765/?intro=0&quality=high");
  await p.waitForFunction(() => window.pycraft && window.pycraft.level);
  await p.addStyleTag({ content: "#toasts{display:none!important}" });
  await p.waitForTimeout(800);
  await p.evaluate(() => { document.getElementById("overlay").classList.add("hidden"); });
  await p.evaluate(async ([level, step]) => {
    const a = window.pycraft;
    await a.openLevel(level);
    if (a.world.cinematic) a.world.cinematic.stop();
    await a.goStep(step);
  }, [level, step]);
  await p.waitForTimeout(2500);
  await p.evaluate(([idx]) => {
    const a = window.pycraft; a.pause();
    if (a.model) a.goto(idx === "end" ? a.model.count - 1 : Number(idx), false);
  }, [idx]);
  if (tab !== "lesson") await p.click(`.tab[data-tab="${tab}"]`);
  const L = process.env.LAYOUT;
  if (L) {
    await p.addStyleTag({ content: L === "world"
      ? "#layout{--col-l:0px;--col-r:0px}#left,#right,.gutter{display:none!important}#layout{grid-template-columns:1fr!important}#center{grid-column:1!important}#timeline,#event-log,#zone-legend,.cam{display:none!important}"
      : "#layout{grid-template-columns:38% 6px 1fr 0 0!important}#right{display:none!important}" });
    await p.evaluate(() => { window.dispatchEvent(new Event("resize")); });
    await p.waitForTimeout(500);
    await p.evaluate(() => window.pycraft.recenter());
  }
  if (extra) await p.evaluate(extra);
  await p.waitForTimeout(2500);
  if (process.env.CLIP) await p.locator(process.env.CLIP).screenshot({ path: out });
  else await p.screenshot({ path: out });
  console.log(out, "errors:", errs.slice(0,3));
  await b.close();
})();
