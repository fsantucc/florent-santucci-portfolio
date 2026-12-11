# florentsantucci.ch

Portfolio de **Florent Santucci** — Digital Designer & Creative Developer.
Direction artistique « **Tri** » : trier le complexe, dessiner l'essentiel.

- **Framework** : Next.js (App Router) · React · TypeScript strict
- **Styles** : CSS structuré + design tokens (variables CSS), aucune bibliothèque UI
- **Animation** : CSS + un seul composant Canvas 2D (élément signature). Ni GSAP, ni Framer Motion, ni three.js — voir « Choix techniques »
- **Langues** : français (défaut, `/fr`) et anglais (`/en`), URLs traduites
- **Déploiement** : Vercel
- **Dépendances de production** : `next`, `react`, `react-dom` — c'est tout

---

## Démarrer

```bash
npm install
npm run dev          # http://localhost:3000 → redirige vers /fr
```

| Commande            | Rôle                                         |
| ------------------- | -------------------------------------------- |
| `npm run dev`       | serveur de développement                     |
| `npm run build`     | build de production                          |
| `npm run start`     | sert le build de production                  |
| `npm run typecheck` | `tsc --noEmit`                               |
| `npm run lint`      | ESLint (config Next.js core-web-vitals + TS) |
| `npm run check`     | typecheck + lint + build (aussi lancé par GitHub Actions à chaque push, `.github/workflows/check.yml`) |

Node.js ≥ 20.9 requis.

---

## Variables d'environnement

Copier `.env.example` en `.env.local` :

| Variable               | Obligatoire | Rôle                                                          |
| ---------------------- | ----------- | ------------------------------------------------------------- |
| `RESEND_API_KEY`       | pour le formulaire | clé API Resend                                         |
| `CONTACT_TO_EMAIL`     | pour le formulaire | adresse qui reçoit les messages — `stc.flo@gmail.com`  |
| `CONTACT_FROM_EMAIL`   | pour le formulaire | expéditeur sur un domaine vérifié dans Resend (ex. `formulaire@florentsantucci.ch` ; une adresse Gmail ne peut pas servir d'expéditeur) |
| `NEXT_PUBLIC_SITE_URL` | non (défaut `https://www.florentsantucci.ch`) | canonical, sitemap, hreflang, Open Graph — doit être le domaine principal de Vercel |

**Sans ces variables, le site fonctionne entièrement** ; seul le formulaire répond
« service non configuré » et propose l'e-mail direct. Aucun envoi n'est simulé.

### Configurer l'envoi du formulaire (Resend)

1. Créer un compte sur [resend.com](https://resend.com).
2. *Domains* → ajouter `florentsantucci.ch` → copier les enregistrements DNS (SPF, DKIM) chez le registraire → attendre la vérification.
3. *API Keys* → créer une clé avec la permission « Sending access ».
4. Renseigner les trois variables dans Vercel (*Project → Settings → Environment Variables*), puis redéployer.
5. Tester depuis `/fr/contact` : le message doit arriver dans `CONTACT_TO_EMAIL`.

Protection anti-spam en place : champ piège invisible, délai minimal de remplissage (3 s),
limitation à 5 envois / 10 min par IP (en mémoire, par instance), validation côté client **et** serveur.

---

## Modifier le contenu

Tout le contenu est séparé de la présentation, dans `src/content/` :

| Fichier                              | Contenu                                                   |
| ------------------------------------ | --------------------------------------------------------- |
| `site.ts`                            | e-mail affiché partout (`stc.flo@gmail.com`), **disponibilité** (phrase « ce que je cherche », `null` = masquée), liens LinkedIn/GitHub (`null` = masqués), adresse légale, chemin du CV |
| `dictionaries/fr.ts`, `en.ts`        | tous les textes d'interface (mêmes clés dans les deux langues — TypeScript le vérifie) |
| `projects/<projet>/meta.ts`          | slug, année, statut (`real` / `concept`), catégories, couleurs |
| `projects/<projet>/fr.ts`, `en.ts`   | étude de cas, en blocs typés (`text`, `list`, `flow`, `table`, `code`…) |
| `projects/index.ts`                  | ordre d'affichage des projets                             |
| `skills.ts`                          | compétences et projets qui les prouvent                   |
| `experiments.ts`                     | entrées du Playground (ajouter un objet = ajouter une entrée) |
| `cv.ts`                              | tout le CV : formation, expériences, langues (`rank` = niveau CECR 1–6, barres du PDF), outils, certifications ; `essentials` = les trois pièces de la page CV (chiffre, légende, trois ou quatre points, sans dates) ; `updated` = date « Mis à jour » du PDF |
| `legal.ts`                           | mentions légales, confidentialité (nLPD), accessibilité   |

### Disponibilité (à remplir en priorité)

Dans `src/content/site.ts`, renseigner `availability` en français et en anglais :

```ts
availability: {
  fr: "Ouvert à un poste UX/UI ou web design dans la région lausannoise, et à des mandats freelance.",
  en: "Open to a UX/UI or web design role in the Lausanne area, and to freelance work.",
},
```

La phrase apparaît en haut de l'accueil, sur la page CV et sur la page Contact. `null` = rien n'est affiché.

### Images de partage

`public/og.png` pour les pages générales, `public/og/<slug>.png` pour chaque étude de cas
(1200 × 630). Pour un nouveau projet, créer aussi `public/og/<slug>.png`, sinon son lien de
partage pointera vers une image manquante.

Gabarit des images d'étude de cas : `scripts/og/` (recalé au pixel près sur les images
existantes). Exemple : `python3 scripts/og/template.py scripts/og/pycraft.json /tmp/og.html`
puis `node scripts/og/render.cjs /tmp/og.html public/og/pycraft.png` (Playwright). Le
numéro « 0X / 06 » en haut à gauche est à mettre à jour sur toutes les images quand on
ajoute un projet.

### Vidéo d'en-tête d'une étude de cas

Un projet peut afficher une vraie vidéo en tête de son étude de cas : `coverVideo` dans
son `meta.ts` (fichiers dans `public/video/`) et les textes `coverVideo` dans `fr.ts` / `en.ts`.
La vidéo est muette, en boucle, lancée seulement à l'écran, jamais automatiquement si le
visiteur préfère réduire les animations, avec un bouton Pause / Lecture.

PyCraft utilise sa bande-annonce, capturée dans le vrai jeu avec `scripts/video/` (mode
d'emploi en tête de `record.cjs`). Viser 1600 × 900 et moins de 5 Mo.

### Page CV et CV complet (PDF)

La page CV est volontairement courte : trois pièces sans dates (Bachelor, Com'Si,
NextLine, dans `essentials` de `cv.ts`), puis le bandeau des certifications Google.
Tout le détail est dans le PDF à télécharger : **`public/cv/florent-santucci-cv.pdf`**
(FR) et **`public/cv/florent-santucci-resume.pdf`** (EN). Le bouton « Télécharger le CV »
n'apparaît que si le fichier existe (vérifié au build) ; sinon, « Imprimer le CV complet ».

Le PDF n'est pas fait à la main : c'est l'impression de la page CV. À l'écran, la page
montre l'essentiel ; à l'impression, elle laisse place au CV complet sur deux feuilles A4
(`src/components/cv/CvDocument.tsx`, styles en fin de `cv.css`), construit depuis `cv.ts`,
`skills.ts` et les projets. Après une modification du contenu :

1. ouvrir `/fr/cv` (puis `/en/resume`) dans Chrome, `Ctrl/Cmd + P` ;
2. destination « Enregistrer au format PDF », format A4, marges « Aucune »,
   « Graphiques d'arrière-plan » coché ;
3. remplacer les deux PDF dans `public/cv/` ;
4. refaire les aperçus `public/cv/apercu-{fr,en}-{1,2}.webp` (840 × 1188, une image par
   page), affichés en éventail dans le bandeau « CV complet ».

Le document doit tenir en deux pages : si un ajout le fait déborder, raccourcir un texte
plutôt que réduire la taille des caractères.

### Portrait

`public/portrait.jpg` (1087 × 1447, recadré en 4:5 par le CSS). Pour le changer : remplacer le fichier et
mettre à jour `portrait.width/height` dans `src/content/site.ts`.

### NextLine : le vrai site, défilable, dans le portfolio

Partout où NextLine apparaît avec son visuel (carte « Six projets » de l'accueil, page
Projets, étude de cas), c'est **le vrai nextline.ch** dans une fenêtre de navigateur qu'on
fait défiler (iframe, chargée à l'approche de la fenêtre ; sur téléphone, au toucher).
Sur la carte de l'accueil, PyCraft montre de même sa vidéo (`coverVideo` du projet).

**Condition : nextline.ch doit accepter d'être affiché sur florentsantucci.ch.** Le
portfolio le vérifie tout seul (`src/lib/embeddable.ts`, en-têtes relus au build puis au
plus toutes les heures). Tant que nextline.ch l'interdit, la fenêtre montre un aperçu
défilable de sa page d'accueil (`NextLinePage`, `src/styles/nextline.css`).

En décembre 2026, nextline.ch envoie `X-Frame-Options: SAMEORIGIN` : il refuse tout
affichage hors de nextline.ch. **À changer dans le projet NextLine** (`next.config.ts`,
tableau des en-têtes de sécurité) :

```ts
// À retirer :
{ key: "X-Frame-Options", value: "SAMEORIGIN" },
// À mettre à la place :
{
  key: "Content-Security-Policy",
  value: "frame-ancestors 'self' https://florentsantucci.ch https://www.florentsantucci.ch",
},
```

(Si une `Content-Security-Policy` existe déjà, y ajouter seulement la directive
`frame-ancestors`.) Une fois nextline.ch redéployé, le vrai site apparaît dans le
portfolio dans l'heure, sans rien toucher ici (ou tout de suite après un redéploiement).
La protection contre le « clickjacking » reste entière : seuls nextline.ch et ce
portfolio peuvent l'afficher.

### Ajouter un projet

1. Créer `src/content/projects/<slug>/{meta,fr,en}.ts` (copier un projet existant).
2. L'ajouter au tableau de `src/content/projects/index.ts`.
3. Si besoin d'un visuel propre : un composant dans `src/components/visuals/` + une clé dans `VisualKey` (`src/content/types.ts`) + une entrée dans `ProjectVisual.tsx`.

Les URLs, le sitemap, les hreflang et la navigation précédent/suivant se mettent à jour seuls.

---

## Architecture

```
src/
  app/
    [locale]/layout.tsx          layout racine (html lang, polices, shell)
    [locale]/[[...path]]/page.tsx une seule route qui résout toutes les URLs traduites
    [locale]/not-found.tsx       404 bilingue
    api/contact/route.ts         envoi du formulaire (Resend)
    sitemap.ts · robots.ts · icon.svg
  components/
    layout/   Nav (menu mobile, sélecteur FR/EN), Footer, SiteShell, MotionEffects
    home/     HomeView, SortField (élément signature), ExpertiseIndex
    work/     WorkView, WorkIndex (filtre + aperçu)
    case/     CaseStudyView, Blocks, Wireframe
    visuals/  maquettes codées des projets (HTML/CSS/SVG, mises à l'échelle en container queries)
    pages/    About, Expertise, Playground, CV, Contact, Legal, NotFound
    ui/       PageHead, SectionHead, StatusTag, FitText, CopyEmail, ExperimentThumb
  content/    tout le contenu (voir plus haut)
  lib/        i18n, routes (table des URLs), router, seo (metadata, JSON-LD), contact, highlight
  styles/     tokens.css · base.css · layout.css · home.css · work.css · case.css · visuals.css · nextline.css · pages.css · cv.css · playground.css
tools/pyra/   l'outil Python réel présenté dans l'étude de cas Pyra
scripts/preview/  harnais de prévisualisation hors-ligne (voir plus bas)
```

### URLs

| Page          | Français                 | Anglais               |
| ------------- | ------------------------ | --------------------- |
| Accueil       | `/fr`                    | `/en`                 |
| Projets       | `/fr/projets`            | `/en/work`            |
| Étude de cas  | `/fr/projets/nexus`      | `/en/work/nexus`      |
| À propos      | `/fr/a-propos`           | `/en/about`           |
| Expertise     | `/fr/expertise`          | `/en/expertise`       |
| Playground    | `/fr/playground`         | `/en/playground`      |
| CV            | `/fr/cv`                 | `/en/resume`          |
| Contact       | `/fr/contact`            | `/en/contact`         |
| Légal         | `/fr/mentions-legales`, `/fr/confidentialite`, `/fr/accessibilite` | `/en/legal-notice`, `/en/privacy`, `/en/accessibility` |

`/` redirige vers `/fr`, ou vers `/en` si le visiteur a déjà choisi l'anglais (cookie `fs_locale`).

### SEO

- Titres et descriptions par page : `seo` dans `src/content/dictionaries/fr.ts` / `en.ts`.
- Pages légales en `noindex` et hors sitemap.
- Domaine canonique : `https://florentsantucci.ch` (sans `www`). Dans Vercel → *Domains*, mettre
  `florentsantucci.ch` en principal et rediriger `www` vers lui (301).

### Choix techniques

- **Pas de three.js** : l'élément signature est un seul objet ; un Canvas 2D en projection oblique
  suffit, pèse quelques ko, ne tourne que quand il y a quelque chose à animer, se met en pause hors écran,
  plafonne la densité de pixels et respecte `prefers-reduced-motion`.
- **Pas de GSAP / Framer Motion** : les animations sont des transitions CSS et un `IntersectionObserver`.
  Un seul système de mouvement, aucune dépendance.
- **Pas de next-intl** : deux langues, une table d'URLs, des dictionnaires typés. TypeScript garantit que
  `en.ts` a exactement les clés de `fr.ts`.
- **Visuels de projets codés** (HTML/CSS/SVG) plutôt que des images générées : nets à toute taille,
  légers, et honnêtes — ce sont de vraies interfaces.

---

## Déploiement (Vercel) et domaine

1. Pousser le dépôt sur GitHub.
2. Sur [vercel.com](https://vercel.com) : *Add New → Project* → importer le dépôt (framework détecté : Next.js).
3. Ajouter les variables d'environnement, puis *Deploy*.
4. *Project → Settings → Domains* → ajouter `florentsantucci.ch` et `www.florentsantucci.ch`
   (rediriger `www` vers l'apex, ou l'inverse).
5. Chez le registraire du domaine, créer les enregistrements indiqués par Vercel
   (en général : `A` sur l'apex vers l'IP fournie par Vercel, `CNAME` `www` vers la cible fournie).
6. Attendre la propagation ; Vercel émet le certificat HTTPS automatiquement.
7. Vérifier : `https://florentsantucci.ch` → redirection `/fr`, `/sitemap.xml`, `/robots.txt`, formulaire.
8. Déclarer le site dans Google Search Console et soumettre `/sitemap.xml`.

---

## Prévisualisation hors-ligne (développement)

`scripts/preview/` rend les vraies vues React en HTML statique sans Next.js (stubs de `next/link`,
`next/navigation`), puis prend des captures avec Playwright. Utile pour la revue visuelle quand
Next.js n'est pas installable. Ce n'est pas utilisé en production.

```bash
NODE_PATH=<node_modules avec esbuild, react, react-dom, playwright> node scripts/preview/build.mjs
cd scripts/preview/out/site && python3 -m http.server 4173
node scripts/preview/shoot.cjs /fr /fr/projets
```

---

## Authenticité

- NextLine est un projet réel ; les informations viennent de nextline.ch et du travail effectif.
- PyCraft est un projet réel : le jeu existe (github.com/fsantucci13/pycraft) et des élèves de
  l'École 42 Lausanne s'en servent. Le code a été écrit avec Claude Code, ce que l'étude de cas
  dit clairement. Ne pas annoncer d'usage officiel par l'école tant qu'il n'est pas confirmé.
- Aurora Studio, LocalFlow, Nexus et Pyra sont des **concepts personnels**, étiquetés comme tels
  partout (badge de statut, bandeau en tête d'étude de cas, notes « données fictives »).
- Aucun client, témoignage, chiffre de performance ou résultat n'est inventé.
- Le code de Pyra est réel : `python3 tools/pyra/pyra.py tools/pyra/samples --out /tmp/out`.
