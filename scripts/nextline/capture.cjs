/**
 * Captures de nextline.ch pour l'étude de cas → public/projects/nextline/.
 * À relancer quand nextline.ch change, puis :
 *   - mettre à jour NEXTLINE_CAPTURED_ON dans src/components/visuals/NextLine.tsx ;
 *   - vérifier les dimensions affichées ci-dessous (width/height dans ce même fichier) ;
 *   - mettre à jour les dates dans les légendes (src/content/projects/nextline/fr.ts et en.ts).
 *
 *   node scripts/nextline/capture.cjs
 *
 * Le bandeau de cookies est refusé (« Tout refuser ») avant chaque capture.
 * Nécessite Playwright (npm i -D playwright && npx playwright install chromium) et sharp (installé avec Next.js).
 * Option : CHROME=/chemin/vers/chrome.
 */
const path = require("node:path");

let chromium;
let sharp;
try {
  ({ chromium } = require("playwright"));
  sharp = require("sharp");
} catch {
  console.error("Il faut Playwright et sharp : npm i -D playwright && npx playwright install chromium");
  process.exit(1);
}

const URL = "https://www.nextline.ch/";
const OUT = path.join(__dirname, "..", "..", "public", "projects", "nextline");

async function open(browser, options) {
  const page = await browser.newPage(options);
  await page.goto(URL, { waitUntil: "networkidle" });
  const refuse = page.getByRole("button", { name: /tout refuser/i });
  if (await refuse.isVisible().catch(() => false)) await refuse.click();
  await page.waitForTimeout(600);
  return page;
}

/** La section qui contient ce titre, capturée seule. */
async function section(page, heading) {
  const title = page.getByRole("heading", { name: heading }).first();
  await title.scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  const box = await title.evaluate((el) => {
    const s = el.closest("section") || el.parentElement;
    const r = s.getBoundingClientRect();
    return { x: r.left + window.scrollX, y: r.top + window.scrollY, width: r.width, height: r.height };
  });
  return page.screenshot({ clip: box, fullPage: true });
}

async function save(png, file, width) {
  const image = sharp(png).resize({ width, withoutEnlargement: true });
  const info = await image.webp({ quality: 84 }).toFile(path.join(OUT, file));
  console.log(`${file}  ${info.width} × ${info.height}`);
}

(async () => {
  const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});

  // Bureau : le premier écran, puis deux sections
  const desktop = await open(browser, { viewport: { width: 1376, height: 868 } });
  await save(await desktop.screenshot(), "accueil.webp", 1376);
  await save(await section(desktop, /deux façons de travailler/i), "offre.webp", 1308);
  await save(await section(desktop, /un beau site/i), "technique.webp", 1308);

  // Téléphone : le premier écran, en haute densité
  const phone = await open(browser, { viewport: { width: 485, height: 900 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await save(await phone.screenshot(), "accueil-mobile.webp", 970);

  await browser.close();
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
