/** Tests fonctionnels sur la prévisualisation (Playwright). */
const { chromium } = require("playwright");
const { readdirSync, readFileSync, statSync, existsSync } = require("node:fs");
const { join } = require("node:path");
const base = "http://127.0.0.1:4173";
const results = [];
const check = (name, ok, info = "") => results.push(`${ok ? "PASS" : "FAIL"}  ${name}${info ? "  — " + info : ""}`);

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();

  // 1. Formulaire : validation client
  await page.goto(base + "/fr/contact/");
  await page.click(".cf button[type=submit]");
  await page.waitForTimeout(200);
  const summary = await page.locator(".cf__summary li").count();
  const focused = await page.evaluate(() => document.activeElement?.className);
  check("contact: résumé d'erreurs sur envoi vide", summary === 4, `${summary} erreurs, focus=${focused}`);
  const invalid = await page.locator("#cf-email[aria-invalid=true]").count();
  check("contact: aria-invalid + aria-describedby", invalid === 1);

  // 2. Formulaire : envoi valide → le serveur statique ne gère pas POST → échec affiché, jamais de faux succès
  await page.fill("#cf-name", "Camille Test");
  await page.fill("#cf-email", "camille@example.com");
  await page.fill("#cf-subject", "Test de formulaire");
  await page.fill("#cf-message", "Ceci est un message de test assez long pour passer.");
  await page.waitForTimeout(3100);
  await page.click(".cf button[type=submit]");
  await page.waitForSelector(".cf__error, .cf__success", { timeout: 5000 });
  const success = await page.locator(".cf__success").count();
  const errText = await page.locator(".cf__error").textContent().catch(() => "");
  check("contact: pas de succès simulé sans backend", success === 0, errText.trim().slice(0, 70));

  // 3. Sélecteur de langue : traduit l'URL
  await page.goto(base + "/fr/projets/nexus/");
  const switchHref = await page.getAttribute(".lang-switch", "href");
  check("langue: /fr/projets/nexus → /en/work/nexus", switchHref === "/en/work/nexus", switchHref);
  await page.click(".lang-switch");
  await page.waitForLoadState("load");
  const cookie = (await ctx.cookies()).find((c) => c.name === "fs_locale");
  check("langue: cookie de préférence posé", cookie?.value === "en");
  check("langue: page anglaise chargée", (await page.getAttribute("html", "lang")) === "en");

  // 4. Filtre de la page Projets
  await page.goto(base + "/fr/projets/");
  await page.click(".work__filter:has-text('SEO')");
  const rows = await page.locator(".work__row").count();
  const count = await page.textContent(".work__count");
  check("projets: filtre SEO", rows === 2, `${rows} lignes, « ${count} »`);
  const empty = await page.locator(".work__filter", { hasText: "Expériences" }).count();
  check("projets: catégorie vide masquée", empty === 0);
  const visible = await page.locator('.work__preview-item[data-visible="true"]').count();
  check("projets: une seule vignette d'aperçu visible", visible === 1, `${visible}`);

  // 5. Accordéon expertise (accueil)
  await page.goto(base + "/fr/");
  const btns = page.locator(".xp__button");
  await btns.nth(2).click();
  const expanded = await btns.nth(2).getAttribute("aria-expanded");
  const firstClosed = await btns.nth(0).getAttribute("aria-expanded");
  check("expertise: accordéon", expanded === "true" && firstClosed === "false");

  // 6. Easter egg « sort »
  await page.click("body", { position: { x: 5, y: 880 } }).catch(() => {});
  await page.keyboard.type("sort");
  const egg = await page.waitForSelector(".egg", { timeout: 2000 }).then(() => true).catch(() => false);
  check("easter egg: taper « sort »", egg);

  // 7. Signature : bouton Mélanger + statut
  await page.click(".sortfield__shuffle");
  await page.waitForTimeout(300);
  const status = await page.textContent(".sortfield__status");
  check("signature: bouton Mélanger relance le tri", /tri en cours|trié/.test(status), status);

  // 8. Prototype Nexus : changement de période
  await page.goto(base + "/fr/projets/nexus/");
  const kpiBefore = await page.locator(".cb--visual .nx__kpi b").first().textContent();
  await page.locator(".cb--visual .nx__seg button", { hasText: "90" }).click();
  const kpiAfter = await page.locator(".cb--visual .nx__kpi b").first().textContent();
  check("nexus: période 90 j met à jour les indicateurs", kpiBefore !== kpiAfter, `${kpiBefore} → ${kpiAfter}`);

  // 9. Menu mobile : ouverture, Échap, retour du focus
  const m = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const mp = await m.newPage();
  await mp.goto(base + "/fr/");
  await mp.click(".nav__toggle");
  await mp.waitForTimeout(950);
  const open = await mp.getAttribute(".menu", "data-open");
  const focusInMenu = await mp.evaluate(() => !!document.activeElement?.closest(".menu"));
  await mp.keyboard.press("Escape");
  await mp.waitForTimeout(200);
  const closed = await mp.getAttribute(".menu", "data-open");
  const focusBack = await mp.evaluate(() => document.activeElement?.classList.contains("nav__toggle"));
  check("menu mobile: ouverture + focus dans le menu", open === "true" && focusInMenu);
  check("menu mobile: Échap ferme et rend le focus", closed === "false" && focusBack);

  // 9b. SEO : un seul « Florent Santucci » dans le H1, expertise présente dans le HTML
  await page.goto(base + "/fr/");
  const h1 = await page.evaluate(() => document.querySelector("h1")?.textContent ?? "");
  check("seo: H1 sans doublon", (h1.match(/Florent/g) ?? []).length === 1, h1.trim().slice(0, 80));
  const hiddenAttr = await page.locator(".xp__panel[hidden]").count();
  const skills = await page.locator(".xp__skill").count();
  check("seo: compétences de l'expertise dans le HTML", hiddenAttr === 0 && skills >= 25, `${skills} compétences`);

  // 9c. Étude de cas : sommaire + progression
  await page.goto(base + "/fr/projets/nexus/");
  const tocLinks = await page.locator(".cs-toc__link").count();
  await page.mouse.wheel(0, 3000);
  await page.waitForTimeout(400);
  const bar = await page.$eval(".cs-progress__bar", (el) => getComputedStyle(el).transform);
  check("étude de cas: sommaire + barre de progression", tocLinks >= 6 && bar !== "matrix(0, 0, 0, 1, 0, 0)", `${tocLinks} liens, ${bar}`);

  // 9d. Accueil : NextLine en direct au clic seulement
  await page.goto(base + "/fr/");
  await page.locator(".nextline-band").scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  const iframes = await page.locator(".nextline-band iframe").count();
  check("accueil: iframe NextLine non chargée sans clic", iframes === 0);

  // 10. Clavier : lien d'évitement en premier
  await page.goto(base + "/fr/");
  await page.keyboard.press("Tab");
  const first = await page.evaluate(() => document.activeElement?.className);
  check("clavier: premier Tab = lien d'évitement", first === "skip-link");

  await browser.close();

  // 11. Liens internes : chaque href interne pointe vers une page rendue
  const site = join(__dirname, "out/site");
  const pages = [];
  const walk = (d) => readdirSync(d).forEach((f) => { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : f === "index.html" && pages.push(p); });
  walk(site);
  const broken = new Set();
  let total = 0;
  for (const p of pages) {
    for (const [, h] of readFileSync(p, "utf8").matchAll(/href="([^"]+)"/g)) {
      if (!h.startsWith("/") || h.startsWith("//") || /\.(css|js|xml|pdf|jpg|png|svg|webp)$/.test(h)) continue;
      total++;
      const path = h.split("#")[0];
      if (!existsSync(join(site, path, "index.html"))) broken.add(`${h} (dans ${p.replace(site, "")})`);
    }
  }
  check(`liens internes (${total} vérifiés)`, broken.size === 0, [...broken].slice(0, 5).join(", "));

  console.log(results.join("\n"));
})();
