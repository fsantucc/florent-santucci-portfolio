// Rend un fichier HTML en PNG 1200×630 (usage : node render.cjs in.html out.png)
const { chromium } = require("playwright");
(async () => {
  const [, , input, output] = process.argv;
  const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.goto("file://" + require("path").resolve(input));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  await page.screenshot({ path: output });
  await browser.close();
})();
