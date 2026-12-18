# florentsantucci.ch

Portfolio de **Florent Santucci** — Designer UX/UI & stratégie digitale, cofondateur de
l'agence web [NextLine](https://www.nextline.ch).
Direction artistique « **Tri** » : trier le complexe, dessiner l'essentiel.

Le site a deux lecteurs : d'abord les **prospects de NextLine** (le bouton principal mène
à nextline.ch), ensuite les recruteurs et partenaires (compétences, certifications, projets).

**Principe : le site montre ce que Florent sait faire, pas son passé.** Pas de CV en ligne,
pas d'historique daté. Du parcours, seuls le bachelor en UX/UI design et Com'Si sont
mentionnés (page À propos).

- **Framework** : Next.js 16 (App Router) · React 19 · TypeScript strict
- **Styles** : CSS structuré + design tokens (variables CSS), aucune bibliothèque UI
- **Animation** : CSS + un seul composant Canvas 2D (élément signature). Ni GSAP, ni Framer Motion, ni three.js
- **Polices** : hébergées avec le site (`src/fonts/`, licence SIL OFL), aucun appel à Google Fonts
- **Langues** : français (défaut, `/fr`) et anglais (`/en`), URLs traduites
- **Déploiement** : Vercel
- **Dépendances de production** : `next`, `react`, `react-dom` — c'est tout

---

## Démarrer

```bash
npm install
npm run dev          # http://localhost:3000 → redirige vers /fr
```

| Commande                   | Rôle |
| -------------------------- | ---- |
| `npm run dev`              | serveur de développement |
| `npm run build`            | build de production (30 pages générées à l'avance) |
| `npm run start`            | sert le build de production |
| `npm run typecheck`        | `tsc --noEmit` |
| `npm run lint`             | ESLint (config Next.js core-web-vitals + TS) |
| `npm run check`            | typecheck + lint + build — aussi lancé par GitHub Actions à chaque push (`.github/workflows/check.yml`) |
| `npm run typo:fr`          | remet les espaces insécables des textes français (voir « Typographie ») |
| `npm run nextline:capture` | refait les captures de nextline.ch (voir « NextLine ») |

Node.js ≥ 20.9 requis. `package-lock.json` fixe les versions : utiliser `npm ci` pour une
installation identique à celle de Vercel.

`npm run nextline:capture` utilise Playwright, qui n'est pas installé par défaut (il ne
sert pas au site) : `npm i -D playwright && npx playwright install chromium`, une fois.

---

## Variables d'environnement

Copier `.env.example` en `.env.local` :

| Variable               | Obligatoire | Rôle |
| ---------------------- | ----------- | ---- |
| `RESEND_API_KEY`       | pour le formulaire | clé API Resend |
| `CONTACT_TO_EMAIL`     | pour le formulaire | adresse qui reçoit les messages — `stc.flo@gmail.com` |
| `CONTACT_FROM_EMAIL`   | pour le formulaire | expéditeur sur un domaine vérifié dans Resend (ex. `formulaire@florentsantucci.ch` ; une adresse Gmail ne peut pas servir d'expéditeur) |
| `NEXT_PUBLIC_SITE_URL` | non (défaut `https://www.florentsantucci.ch`) | canonical, sitemap, hreflang, Open Graph — doit être le domaine principal de Vercel |

**Sans les trois variables Resend, la page Contact n'affiche pas de formulaire** : seulement
l'adresse e-mail (bouton « Copier ») et le bloc NextLine. Rien n'est simulé. Les variables
sont lues **au build** : après les avoir ajoutées dans Vercel, redéployer.

### Configurer l'envoi du formulaire (Resend)

1. Créer un compte sur [resend.com](https://resend.com).
2. *Domains* → ajouter `florentsantucci.ch` → copier les enregistrements DNS (SPF, DKIM) dans la zone DNS Infomaniak → attendre la vérification.
3. *API Keys* → créer une clé avec la permission « Sending access ».
4. Renseigner les trois variables dans Vercel (*Project → Settings → Environment Variables*), puis redéployer.
5. Tester depuis `/fr/contact` : le message doit arriver dans `CONTACT_TO_EMAIL`.

Protection anti-spam en place : champ piège invisible, délai minimal de remplissage (3 s),
limitation à 5 envois / 10 min par IP (en mémoire, par instance), validation côté client **et** serveur.

---

## Modifier le contenu

Tout le contenu est séparé de la présentation, dans `src/content/` :

| Fichier                              | Contenu |
| ------------------------------------ | ------- |
| `site.ts`                            | e-mail affiché partout, **disponibilité** (phrase « ce que je cherche », `null` = masquée), LinkedIn et GitHub (`null` = masqués), liens NextLine (site et page « appel découverte »), adresse légale, portrait |
| `dictionaries/fr.ts`, `en.ts`        | tous les textes d'interface et les titres/descriptions Google de chaque page (mêmes clés dans les deux langues — TypeScript le vérifie). `meta.jobTitle` = le titre professionnel, repris partout (accueil, CV, données structurées) |
| `projects/<projet>/meta.ts`          | slug, année, statut (`real` / `concept`), catégories, couleurs |
| `projects/<projet>/fr.ts`, `en.ts`   | étude de cas : encadré « En 30 secondes » (`brief`), description Google si le résumé dépasse 155 caractères (`seoDescription`), puis les blocs typés (`text`, `list`, `flow`, `table`, `code`…) |
| `projects/index.ts`                  | ordre d'affichage des projets |
| `skills.ts`                          | compétences et projets qui les prouvent (page Expertise, accueil) |
| `experiments.ts`                     | entrées du Playground (ajouter un objet = ajouter une entrée ; `links` = lien vers le code, ex. le dépôt GitHub) |
| `profile.ts`                         | langues, diplôme (le bachelor) et certifications (page À propos, bandeau de l'accueil) — sans historique daté |
| `legal.ts`                           | mentions légales, confidentialité (nLPD), accessibilité — avec la date de mise à jour de chaque page |
| `experiences/seo.fr.ts`, `seo.en.ts` | l'expérience cachée « SEO » de l'accueil : les dix cartes, leurs visuels (données fictives) et la synthèse (voir plus bas) |
| `experiences/sea.fr.ts`, `sea.en.ts` | l'expérience cachée « SEA » : les onze cartes, leurs visuels, la synthèse et la passerelle SEO + SEA |
| `experiences/sem.fr.ts`, `sem.en.ts` | l'expérience cachée « SEM » : les dix cartes, leurs visuels et la finale SEO + SEA = SEM |

### Typographie française

Les textes français utilisent l'espace insécable (U+00A0) avant `: ; ? !`, à l'intérieur
des guillemets `« »`, après « CHF » et avant « % » : le signe ne part jamais seul à la ligne.
Après avoir modifié des textes, lancer `npm run typo:fr` : le script corrige seulement les
textes français des fichiers de contenu (ni le code des études de cas, ni l'anglais) et
peut être relancé sans risque.

### Disponibilité

Dans `src/content/site.ts`, `availability` est à `null` : rien n'est affiché, c'est voulu
(le site met NextLine en avant). Pour annoncer une recherche de poste ou de mandats :

```ts
availability: {
  fr: "Ouvert à un poste UX/UI ou web design dans la région lausannoise, et à des mandats freelance.",
  en: "Open to a UX/UI or web design role in the Lausanne area, and to freelance work.",
},
```

La phrase apparaît alors en haut de l'accueil et sur la page Contact.

### Images de partage

`public/og.png` pour les pages générales, `public/og/<slug>.png` pour chaque étude de cas
(1200 × 630). Pour un nouveau projet, créer aussi `public/og/<slug>.png`, sinon son lien de
partage pointera vers une image manquante.

Gabarit des images d'étude de cas : `scripts/og/`. Exemple :
`python3 scripts/og/template.py scripts/og/pycraft.json /tmp/og.html` puis
`node scripts/og/render.cjs /tmp/og.html public/og/pycraft.png` (Playwright ; le gabarit
cherche les polices aux chemins indiqués en tête de `template.py`, à adapter). Le numéro
« 0X / 06 » en haut à gauche est à mettre à jour sur toutes les images quand on ajoute un projet.

### Vidéo d'en-tête d'une étude de cas

Un projet peut afficher une vraie vidéo en tête de son étude de cas : `coverVideo` dans
son `meta.ts` (fichiers dans `public/video/`, avec une version allégée `mobileSrc` pour
les écrans de 700 px et moins) et les textes `coverVideo` dans `fr.ts` / `en.ts`.
La vidéo est muette, en boucle, ne se charge et ne se lance qu'à l'écran, jamais
automatiquement si le visiteur préfère réduire les animations ou économise ses données,
avec un bouton Pause / Lecture.

PyCraft utilise sa bande-annonce, capturée dans le vrai jeu avec `scripts/video/` (mode
d'emploi en tête de `record.cjs`) : 1600 × 900 (4,3 Mo) et 960 × 540 pour mobile (1,2 Mo),
obtenue avec `ffmpeg -i pycraft-apercu.mp4 -vf scale=960:540 -c:v libx264 -crf 27 -movflags +faststart -an pycraft-apercu-mobile.mp4`.

### Diplôme et certifications Google

Le bachelor (`profile.ts`, `degree`) et les quatre certifications (`certifications`) s'affichent
dans le bandeau défilant de l'accueil (avec un bouton Pause) et sur la page À propos, chacun avec
son badge rond, dans `public/certifications/` :

| Fichier                          | Badge                                                        |
| -------------------------------- | ------------------------------------------------------------ |
| `bachelor-ux-ui.webp`            | le badge du bachelor UX/UI Design                            |
| `google-ads.webp`                | logo Google Ads                                              |
| `google-analytics-4.webp`        | logo Google Analytics                                        |
| `google-marketing-platform.webp` | logo Google Marketing Platform                               |
| `google-ad-manager.webp`         | logo Google Ad Manager                                       |

Les badges Google reprennent le cadre du badge du bachelor (fond nuit, filet crème au même
rayon) avec le logo du produit au centre. Un badge est une image **carrée** (384 × 384 px)
composée pour un cercle : le site coupe les coins et la fait remplir le cercle. Pour en
remplacer un, garder le nom exact (`<slug>.webp`, `.png` ou `.svg`) ; sans image, un
monogramme s'affiche (UX, Ads, GA4, GMP, GAM). Les images sont détectées au build :
redéployer après un changement.

### Portrait

`public/florent-santucci.jpg` (1086 × 1448, recadré en 4:5 par le CSS), sur la page À propos et
dans les données lues par Google. Pour le changer : ajouter la nouvelle photo sous un **autre nom**
(sinon les navigateurs et le cache de Vercel peuvent garder l'ancienne), supprimer l'ancienne et
mettre à jour `portrait` dans `src/content/site.ts`.

### NextLine : une capture datée, et le vrai site sur demande

Sur la page Projets et dans l'étude de cas, une fenêtre de navigateur montre **une capture
de nextline.ch**, datée dans la légende
(`public/projects/nextline/`, `src/components/visuals/NextLine.tsx`). Rien n'est chargé
depuis nextline.ch tant que le visiteur ne le demande pas : la page reste légère, et aucun
tiers ne reçoit son adresse IP à son insu (politique de confidentialité, section dédiée).

Le bouton « Explorer le site en direct » charge alors **le vrai nextline.ch** dans la
fenêtre. Il n'apparaît que si nextline.ch accepte d'être affiché sur florentsantucci.ch :
le portfolio le vérifie seul (`src/lib/embeddable.ts`, en-têtes relus au build puis au plus
toutes les heures). Côté NextLine, l'en-tête qui l'autorise est :

```ts
{
  key: "Content-Security-Policy",
  value: "frame-ancestors 'self' https://florentsantucci.ch https://www.florentsantucci.ch",
},
```

(à la place de `X-Frame-Options: SAMEORIGIN`, jamais `frame-ancestors *`). Si nextline.ch
retire cette autorisation, le bouton disparaît et la capture reste.

Quand nextline.ch change, refaire les captures : `npm run nextline:capture` (le bandeau de
cookies est refusé avant chaque capture), puis mettre à jour la date `NEXTLINE_CAPTURED_ON`
dans `NextLine.tsx` et celle des légendes dans `projects/nextline/fr.ts` et `en.ts`.

L'étude de cas de PyCraft montre de même sa vidéo (`coverVideo` du projet). L'accueil, lui,
présente les six projets en vignettes fixes dans le carrousel (voir ci-dessous) : rien
n'y est chargé depuis nextline.ch, et aucune vidéo.

### Accueil : « Approche » et carrousel des projets

**Approche** (`HomeView.tsx`, styles dans `src/styles/home.css`) :

- Titre : dans `intro.title` des dictionnaires, `[[mot]]` s'affiche comme un calque
  sélectionné (italique, cadre et poignées vermillon) et `{{mot}}` en police de code avec un
  curseur qui clignote (`Le [[design]] et la {{technique}}…`).
- **La même carte, en maquette et en code** (`PromiseSplit.tsx`) : la carte « Appel
  découverte » et son code TSX sont superposés au même endroit ; la poignée passe de l'un à
  l'autre (souris, doigt, ou flèches du clavier sur le curseur invisible). À la première
  apparition, la poignée fait un aller-retour pour montrer qu'elle bouge. Textes : `intro.split`.
- Les cinq savoir-faire (`intro.pillars`) : cinq barres de métal, séparées et inégales, qui se
  rejoignent en une seule pièce quand la liste apparaît ; au survol, la barre passe au vermillon.
  Sur mobile, les barres forment un rail vertical.

**Projets choisis** (`ProjectCarousel.tsx`) : les six projets, dans l'ordre de
`src/content/projects/index.ts`.

- Défile seul (6,5 s par projet : `DURATION_MS`) ; la jauge du projet affiché se remplit et
  sert de minuteur. S'arrête au survol, au focus clavier, pendant un glissé, hors écran et
  onglet masqué ; bouton Pause permanent. Rien d'automatique si le système demande moins
  d'animations.
- Se parcourt au doigt (défilement natif, aimanté), à la souris (on tire la piste ; une bulle
  « Glisser / Ouvrir » suit le pointeur), aux flèches, aux jauges et au clavier (← →).
  Un clic sur un projet voisin l'amène au premier plan ; un clic sur le projet affiché ouvre
  son étude de cas.
- Ce qui montre qu'on peut glisser : le projet suivant dépasse à droite, l'invitation
  « Glissez pour voir les six projets » (avec son geste animé), et un petit élan de la piste
  la première fois qu'elle apparaît.
- Chaque vignette tient entière dans son cadre grâce à ses proportions, notées dans
  `coverRatios` (`src/components/visuals/ProjectVisual.tsx`) : à remesurer si une
  couverture change de forme.
- Textes : `selected.carousel` dans les dictionnaires.

### Expériences cachées « SEO », « SEA » et « SEM » (tapez seo, sea ou sem)

Sur l'accueil, juste après « Approche », le bandeau **Méthodes** montre trois claviers : taper
**S-E-O**, **S-E-A** ou **S-E-M** n'importe où sur la page (hors champ de saisie) ouvre la
méthode correspondante dans une fenêtre plein écran, carte par carte, jusqu'à une synthèse
avec un bouton vers le contact. Les trois mots partagent « S-E » : les trois lignes
s'allument, la troisième lettre choisit. Le bouton « Ouvrir » de chaque ligne fait de même
sans clavier (mobile, tablette) ; `/fr#seo`, `/fr#sea`, `/fr#sem` (ou `/en#…`) ouvrent
directement.

- **SEO** : dix cartes (marché → mesure) sur le cas fictif de LocalFlow, puis la synthèse.
- **SEA** : onze cartes (business → rentabilité) sur le même atelier fictif, un mois de
  campagne raconté de bout en bout (CHF 600 → 380 clics → 34 rendez-vous → CHF 3 970 de
  chiffre d'affaires), puis la synthèse et l'encadré « SEO + SEA ».
- **SEM** : dix cartes (objectifs → croissance) qui coordonnent les deux leviers sur le même
  atelier : opportunités SEO / SEA, page de résultats, échanges entre leviers, budget par
  scénario, promesse tenue ou rompue, données rapprochées du carnet de rendez-vous, système
  qui grandit sur deux ans. Finale : SEO + SEA = SEM, vers « Acquisition & croissance ».
- **Passer de l'une à l'autre** : les touches SEO / SEA / SEM en haut de la fenêtre, ou
  les liens « Découvrir la méthode … » de la synthèse ; la fenêtre reste ouverte.
- **Contenu** : `src/content/experiences/seo.*.ts`, `sea.*.ts` et `sem.*.ts` (titres, textes,
  listes, phrases à retenir, données des visuels, synthèse) ; les textes du bandeau sont dans
  les dictionnaires (`methods`). Lancer `npm run typo:fr` après une modification en français.
- **Données fictives** : chaque visuel le dit dans sa légende, et les chiffres se recoupent
  d'une méthode à l'autre. Faits vérifiés : seuils des Core Web Vitals (SEO, carte 08 :
  LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1) ; annonces responsives (SEA, carte 06 : jusqu'à 15
  titres de 30 caractères et 4 descriptions de 90, Google en affiche 3 et 2) ; noms des
  stratégies d'enchères (SEA, carte 08 : « CPA cible » et « ROAS cible » depuis juin 2026) ;
  « événements clés », le nom des conversions dans Google Analytics 4 (SEM, carte 08).
- **Code** : `components/experience/ExperienceBand.tsx` (bandeau, détection des touches,
  chargement), `ExperienceDialog.tsx` (fenêtre, sélecteur de méthode, navigation, synthèse),
  `SeoVisuals.tsx`, `SeaVisuals.tsx` et `SemVisuals.tsx` (les visuels, et la finale SEM),
  `shared.tsx` (pièces communes : formats, liaisons, plan de la synthèse).
- **Styles** : `styles/experience.css` pour le bandeau (chargé avec le site) ;
  `styles/experience-window.css` pour la fenêtre et tous les visuels, chargé seulement à
  l'ouverture d'une méthode (préfixes `sx-` et `xv-` ; univers via `.sx[data-exp="sea"]` et
  `.sx[data-exp="sem"]`).
- **Performance** : la fenêtre, ses styles et le contenu ne sont chargés qu'à l'ouverture (dès
  « S-E », pour être prêts à la troisième lettre), une méthode et une langue à la fois ;
  rien de plus dans la page au chargement.
- **Accessibilité** : `<dialog>` natif (focus gardé dans la fenêtre, Échap pour fermer), flèches
  ← → et rail d'étapes, balayage sur mobile, annonce de chaque étape aux lecteurs d'écran,
  rien ne se déclenche pendant la saisie dans un champ, version sans animation si le visiteur
  réduit les animations.
- **Ajouter une méthode** : un identifiant dans `ExperienceId` et `experienceIds`
  (`content/experiences/types.ts`), son type de contenu, ses fichiers `*.fr.ts` / `*.en.ts`, ses
  visuels (un composant comme `SemVisuals.tsx`, branché dans `StepVisual`), son chargeur dans
  `ExperienceBand.tsx` et sa ligne dans les dictionnaires (`methods.items`). La fenêtre, la
  navigation, le sélecteur et les styles de base sont communs.

### Ajouter un projet

1. Créer `src/content/projects/<slug>/{meta,fr,en}.ts` (copier un projet existant, `brief` compris).
2. L'ajouter au tableau de `src/content/projects/index.ts`.
3. Si besoin d'un visuel propre : un composant dans `src/components/visuals/` + une clé dans `VisualKey` (`src/content/types.ts`) + une entrée dans `ProjectVisual.tsx`. Pour de vraies captures : le composant `Shot` (`visuals/Shot.tsx`).

Les URLs, le sitemap, les hreflang et la navigation précédent/suivant se mettent à jour seuls.

---

## Architecture

```
src/
  app/
    [locale]/layout.tsx          layout racine (html lang, polices, shell)
    [locale]/[[...path]]/page.tsx une seule route qui résout toutes les URLs traduites
    [locale]/not-found.tsx       404 bilingue (noindex)
    api/contact/route.ts         envoi du formulaire (Resend)
    sitemap.ts · robots.ts · icon.svg
  components/
    layout/   Nav (menu mobile, sélecteur FR/EN, lien NextLine), Footer, SiteShell, MotionEffects
    home/     HomeView (+ bandeau Contact), SortField (élément signature), ProjectCarousel, PromiseSplit, ExpertiseIndex
    experience/ ExperienceBand (bandeau seo / sea / sem), ExperienceDialog (fenêtre), SeoVisuals, SeaVisuals, SemVisuals, shared
    work/     WorkView, WorkIndex (filtre + aperçu)
    case/     CaseStudyView (+ « En 30 secondes »), Blocks, LiveSite (fenêtre nextline.ch), CaseVideo
    visuals/  maquettes codées des concepts (HTML/CSS/SVG, container queries), Shot et captures réelles (PyCraft, NextLine)
    pages/    About, Expertise, Playground, Contact, Legal
    ui/       PageHead, SectionHead, StatusTag, FitText, CopyEmail, CertBand, MotionToggle, CurrentYear…
  content/    tout le contenu (voir plus haut)
  fonts/      Archivo, Instrument Serif, Instrument Sans, IBM Plex Mono (woff2) et leurs licences
  lib/        i18n, routes (table des URLs), router, seo (metadata, JSON-LD), contact, embeddable, highlight
  styles/     tokens.css · base.css · layout.css · home.css · work.css · case.css · visuals.css · pages.css · certifications.css · playground.css · experience.css (+ experience-window.css, chargée à l'ouverture)
scripts/
  nextline/   capture.cjs — captures de nextline.ch
  typo/       fr-nbsp.mjs — espaces insécables
  og/ · shots/ · video/   images de partage, captures et vidéo de PyCraft
  preview/    harnais de prévisualisation hors-ligne (voir plus bas)
tools/pyra/   l'outil Python réel présenté dans l'étude de cas Pyra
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
| Contact       | `/fr/contact`            | `/en/contact`         |
| Légal         | `/fr/mentions-legales`, `/fr/confidentialite`, `/fr/accessibilite` | `/en/legal-notice`, `/en/privacy`, `/en/accessibility` |

`/` redirige vers `/fr`, ou vers `/en` si le visiteur a déjà choisi l'anglais (cookie `fs_locale`).
Les anciennes adresses du CV (`/fr/cv`, `/en/resume`, `/fr/cv-pdf`, `/en/cv-pdf`) redirigent vers À propos.

### SEO

- Titres et descriptions par page : `seo` dans `src/content/dictionaries/fr.ts` / `en.ts` ;
  pour les études de cas, `seoDescription` (ou, à défaut, le résumé).
- Pages légales et 404 en `noindex` ; les pages légales hors sitemap.
- Données structurées : `Person` sur l'accueil (titre, NextLine, LinkedIn, GitHub),
  `CreativeWork` sur chaque étude de cas.
- Domaine canonique : **`https://www.florentsantucci.ch`** (avec `www`, comme le domaine
  principal de Vercel ; `florentsantucci.ch` y redirige). Si l'on change de domaine principal
  dans Vercel, changer aussi `NEXT_PUBLIC_SITE_URL`.

### Sécurité

En-têtes envoyés sur toutes les pages (`next.config.ts`) : `X-Content-Type-Options`,
`Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options: DENY` et une
`Content-Security-Policy` minimale (`frame-ancestors 'none'`, `object-src 'none'`,
`base-uri 'self'`, `form-action 'self'`) qui ne gêne pas les scripts de Next.js.
Les clés d'API restent côté serveur ; `.env.local` n'est jamais versionné (`.gitignore`).

### Choix techniques

- **Pas de three.js** : l'élément signature est un seul objet ; un Canvas 2D en projection oblique
  suffit, pèse quelques ko, ne tourne que quand il y a quelque chose à animer, se met en pause hors écran,
  plafonne la densité de pixels et respecte `prefers-reduced-motion`.
- **Pas de GSAP / Framer Motion** : les animations sont des transitions CSS et un `IntersectionObserver`.
  Un seul système de mouvement, aucune dépendance. Sans JavaScript, tout est visible.
- **Pas de next-intl** : deux langues, une table d'URLs, des dictionnaires typés. TypeScript garantit que
  `en.ts` a exactement les clés de `fr.ts`.
- **Concepts dessinés en code, projets réels en captures** : les maquettes des concepts sont de
  vraies interfaces HTML/CSS/SVG, nettes à toute taille ; NextLine et PyCraft sont montrés par
  de vraies captures, datées, plutôt que par des copies qui finiraient par diverger.
- **Polices locales** (`next/font/local`) : le build ne dépend d'aucun service externe.

---

## Déploiement (Vercel) et domaine

1. Pousser le dépôt sur GitHub (fichiers cachés compris : `.gitignore`, `.env.example`, `.github/`).
2. Sur [vercel.com](https://vercel.com) : *Add New → Project* → importer le dépôt (framework détecté : Next.js).
3. Ajouter les variables d'environnement, puis *Deploy*.
4. *Project → Settings → Domains* → ajouter `www.florentsantucci.ch` (principal) et
   `florentsantucci.ch` (redirigé vers `www`).
5. Dans la zone DNS Infomaniak, créer les enregistrements indiqués par Vercel
   (en général : `A` sur l'apex vers l'IP fournie par Vercel, `CNAME` `www` vers la cible fournie).
6. Attendre la propagation ; Vercel émet le certificat HTTPS automatiquement.
7. Vérifier : `https://florentsantucci.ch` → `https://www.florentsantucci.ch/fr`, `/sitemap.xml`, `/robots.txt`, formulaire.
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

- NextLine est un projet réel : les informations viennent de nextline.ch (captures datées) et
  du travail effectif. Aucune réalisation client n'est montrée tant que nextline.ch n'en publie pas.
- PyCraft est un projet réel : le jeu existe (github.com/fsantucc/pycraft) et des élèves de
  l'École 42 Lausanne s'en servent. Le code a été écrit avec Claude Code, ce que l'étude de cas
  dit clairement. Ne pas annoncer d'usage officiel par l'école tant qu'il n'est pas confirmé.
- Aurora Studio, LocalFlow, Nexus et Pyra sont des **concepts personnels**, étiquetés comme tels
  partout (badge de statut, bandeau en tête d'étude de cas, notes « données fictives »).
- Aucun client, témoignage, chiffre de performance ou résultat n'est inventé.
- Le code de Pyra est réel et public (dépôt du portfolio, `tools/pyra/`, lié depuis l'étude de cas et le
  Playground) : `python3 tools/pyra/pyra.py tools/pyra/samples --out /tmp/out`. Si le dépôt change de nom
  ou de branche principale, mettre à jour `externalUrl` dans `projects/pyra/meta.ts` et le lien dans `experiments.ts`.
