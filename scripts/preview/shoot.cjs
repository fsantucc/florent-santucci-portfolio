/**
 * Captures Playwright + contrôles automatiques (débordement horizontal, erreurs console).
 * Usage : node scripts/preview/shoot.cjs [chemin…]  (serveur statique sur :4173)
 */
const { chromium } = require("playwright");
const { mkdirSync } = require("node:fs");
const { join } = require("node:path");

const base = "http://127.0.0.1:4173";
const outDir = join(__dirname, "shots");
mkdirSync(outDir, { recursive: true });

const args = process.argv.slice(2);
const full = !args.includes("--viewport");
const reduced = args.includes("--reduced");
const paths = args.filter((a) => !a.startsWith("--"));
const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844, isMobile: true, hasTouch: true },
];

(async () => {
  const browser = await chromium.launch();
  const report = [];
  for (const vp of viewports) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 1,
      isMobile: !!vp.isMobile,
      hasTouch: !!vp.hasTouch,
      reducedMotion: reduced ? "reduce" : "no-preference",
    });
    for (const path of paths) {
      const page = await context.newPage();
      const errors = [];
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      page.on("pageerror", (e) => errors.push(String(e)));
      await page.goto(base + path + "/", { waitUntil: "load" });
      await page.waitForTimeout(Number((args.find((a) => a.startsWith("--wait=")) ?? "--wait=4500").slice(7)));
      const overflow = await page.evaluate(() => {
        const w = document.documentElement.clientWidth;
        const offenders = [];
        document.querySelectorAll("body *").forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.right > w + 1 && r.width > 0 && getComputedStyle(el).position !== "fixed") {
            offenders.push(`${el.tagName.toLowerCase()}.${String(el.className).split(" ")[0]} → ${Math.round(r.right)}`);
          }
        });
        return { scroll: document.documentElement.scrollWidth, width: w, offenders: offenders.slice(0, 6) };
      });
      const file = join(outDir, `${vp.name}${path.replace(/\//g, "_")}${reduced ? "_reduced" : ""}.png`);
      await page.screenshot({ path: file, fullPage: full });
      report.push({ vp: vp.name, path, overflow: overflow.scroll > overflow.width ? overflow : null, errors });
      await page.close();
    }
    await context.close();
  }
  await browser.close();
  for (const r of report) {
    const flags = [r.overflow ? `OVERFLOW ${JSON.stringify(r.overflow)}` : "", r.errors.length ? `ERRORS ${r.errors.slice(0, 3).join(" | ")}` : ""].filter(Boolean);
    console.log(`${r.vp.padEnd(8)} ${r.path.padEnd(34)} ${flags.join("  ") || "ok"}`);
  }
})();
