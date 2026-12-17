/**
 * CV complet en PDF (A4, deux pages, texte sélectionnable et balisé) + les deux
 * aperçus affichés sur la page À propos → public/cv/.
 *
 * 1. Lancer le site :      npm run build && npm start      (ou npm run dev)
 * 2. Dans un autre terminal : npm run cv:pdf
 *
 * Options : BASE=http://localhost:3000 (adresse du site), CHROME=/chemin/vers/chrome.
 * Nécessite Playwright, une seule fois : npm i -D playwright && npx playwright install chromium
 * (sharp, pour les aperçus WebP, est déjà installé avec Next.js).
 */
const fs = require("node:fs");
const path = require("node:path");

let chromium;
try {
  ({ chromium } = require("playwright"));
} catch {
  console.error("Playwright est introuvable : npm i -D playwright && npx playwright install chromium");
  process.exit(1);
}

const BASE = (process.env.BASE || "http://localhost:3000").replace(/\/$/, "");
const OUT = path.join(__dirname, "..", "..", "public", "cv");

const JOBS = [
  {
    route: "/fr/cv-pdf",
    file: "florent-santucci-cv.pdf",
    preview: "apercu-fr",
    title: "CV — Florent Santucci, Designer UX/UI & stratégie digitale",
  },
  {
    route: "/en/cv-pdf",
    file: "florent-santucci-resume.pdf",
    preview: "apercu-en",
    title: "CV — Florent Santucci, UX/UI Designer & Digital Strategist",
  },
];

(async () => {
  const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  // 794 px = largeur d'une feuille A4 à 96 dpi ; ×1,058 → aperçus de 840 px de large
  const page = await browser.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 840 / 794 });
  fs.mkdirSync(OUT, { recursive: true });

  for (const job of JOBS) {
    const response = await page.goto(BASE + job.route, { waitUntil: "networkidle" });
    if (!response || !response.ok()) throw new Error(`${BASE + job.route} : ${response ? response.status() : "pas de réponse"}`);
    await page.emulateMedia({ media: "print" });
    await page.evaluate(() => document.fonts.ready);
    // Le titre du document devient celui du PDF (métadonnées, onglet du lecteur PDF)
    await page.evaluate((title) => {
      document.title = title;
    }, job.title);

    await page.pdf({
      path: path.join(OUT, job.file),
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
      tagged: true,
    });
    console.log(`PDF      public/cv/${job.file}`);

    // Aperçus : chaque feuille A4, telle qu'imprimée
    let sharp = null;
    try {
      sharp = require("sharp");
    } catch {
      console.warn("sharp introuvable : aperçus non régénérés.");
    }
    if (sharp) {
      const sheets = page.locator(".cvd-page");
      const count = await sheets.count();
      for (let i = 0; i < count; i++) {
        const png = await sheets.nth(i).screenshot({ animations: "disabled" });
        const file = `${job.preview}-${i + 1}.webp`;
        await sharp(png).resize({ width: 840, height: 1188, fit: "cover", position: "top" }).webp({ quality: 82 }).toFile(path.join(OUT, file));
        console.log(`Aperçu   public/cv/${file}`);
      }
    }
    await page.emulateMedia({ media: "screen" });
  }

  await browser.close();
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
