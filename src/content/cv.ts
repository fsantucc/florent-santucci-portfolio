import type { Locale } from "@/lib/i18n";
import type { RouteKey } from "@/lib/routes";

/**
 * CV — source : CV de Florent Santucci (2026).
 * Uniquement des informations vérifiées. Le permis de séjour et le téléphone
 * sont volontairement absents de la version publique.
 */
type L = Record<Locale, string>;
const s = (fr: string, en = fr): L => ({ fr, en });

/** Lien affiché sous une entrée du CV. */
export type CvLink =
  | { to: "case"; slug: string } // étude de cas du portfolio
  | { to: "page"; key: RouteKey; label: L } // autre page du site
  | { to: "url"; url: string; label: string }; // site externe

export interface CvEntry {
  /** Identifiant (clé React, renvois de la page CV). */
  id: string;
  title: L;
  org: string;
  place?: L;
  /** Dates : affichées seulement dans le CV complet (PDF / impression). */
  period: L;
  points: L[];
  links?: CvLink[];
  current?: boolean;
}

/** Une pièce mise en avant sur la page CV (sans date). */
export interface CvEssential {
  /** Entrée du CV correspondante (titre, organisation, lieu, liens). */
  entry: string;
  kind: L;
  /** Le grand chiffre : valeur + suffixe (« 30 » + « + », « 1 » + « er »). */
  value: string;
  suffix: L;
  caption: L;
  highlights: L[];
}

export const cv = {
  /** Date « Mis à jour » du CV complet (PDF) — à changer à chaque modification. */
  updated: s("Déc. 2026", "Dec 2026"),
  /**
   * Page CV : les pièces mises en avant, sans dates. Tout le reste (dates, autres
   * expériences, compétences, langues…) est dans le CV complet à télécharger.
   * Les certifications Google forment la dernière pièce (bandeau défilant).
   */
  essentials: [
    {
      entry: "bachelor-ux-ui",
      kind: s("Formation", "Education"),
      value: "1",
      suffix: s("er", "st"),
      caption: s("de promotion", "in my class"),
      highlights: [
        s("UX, recherche utilisateur, wireframes, prototypage.", "UX, user research, wireframes, prototyping."),
        s("Design d'interface sur Figma, graphisme avec la suite Adobe.", "Interface design in Figma, graphic design with Adobe's suite."),
        s("Stage de diplôme chez Com'Si.", "Degree internship at Com'Si."),
      ],
    },
    {
      entry: "comsi",
      kind: s("Expérience", "Experience"),
      value: "30",
      suffix: s("+"),
      caption: s("sites web", "websites"),
      highlights: [
        s("Création et refonte de sites responsive, avec WordPress et Elementor.", "Building and redesigning responsive websites with WordPress and Elementor."),
        s("SEO on-page et off-page : mots-clés, balisage, structure, backlinks.", "On-page and off-page SEO: keywords, markup, structure, backlinks."),
        s("Analyse de performance, rapports, corrections techniques.", "Performance analysis, reporting, technical fixes."),
        s("Maquettes UX/UI et identité visuelle.", "UX/UI mock-ups and visual identity."),
      ],
    },
    {
      entry: "nextline",
      kind: s("Entreprise", "Company"),
      value: "1",
      suffix: s(""),
      caption: s("agence web cofondée", "web agency co-founded"),
      highlights: [
        s("Agence web cofondée avec Maxim Dutruel.", "Web agency co-founded with Maxim Dutruel."),
        s("Un site professionnel à CHF 100.– par mois, ou du sur-mesure.", "A professional website for CHF 100 a month, or fully custom work."),
        s("Offre, identité, site et SEO local, construits à deux.", "Offer, identity, website and local SEO, built as a duo."),
      ],
    },
  ] satisfies CvEssential[],
  education: [
    {
      id: "ecole-42",
      title: s("Cursus informatique", "Computer science curriculum"),
      org: "École 42 Lausanne",
      period: s("Oct. 2026 – aujourd'hui", "Oct 2026 – present"),
      points: [s("Programmation en C et Python, résolution de problèmes, apprentissage par projets et par les pairs.", "C and Python programming, problem-solving, project-based and peer learning.")],
      links: [
        { to: "case", slug: "pycraft" },
        { to: "page", key: "playground", label: s("Projets 42 sur le Playground", "42 projects in the Playground") },
      ],
      current: true,
    },
    {
      id: "bachelor-ux-ui",
      title: s("Bachelor Designer UX/UI", "Bachelor in UX/UI Design"),
      org: "FIM CCI — Saint-Lô Campus 2",
      period: s("2020 – sept. 2023", "2020 – Sep 2023"),
      points: [
        s("Major de promotion.", "Top of my class."),
        s("Stage chez Com'Si pour valider le diplôme.", "Internship at Com'Si to complete the degree."),
      ],
    },
    {
      id: "bac-pro",
      title: s("Baccalauréat professionnel Vente", "Vocational baccalaureate in Sales"),
      org: "Lycée Gustave Eiffel",
      period: s("2015 – 2017"),
      points: [s("Formation commerciale.", "Sales training.")],
    },
  ] satisfies CvEntry[],
  experience: [
    {
      id: "nextline",
      title: s("Cofondateur & directeur de la stratégie digitale", "Co-founder & Head of Digital Strategy"),
      org: "NextLine",
      place: s("Région lausannoise", "Lausanne area"),
      period: s("Oct. 2026 – aujourd'hui", "Oct 2026 – present"),
      points: [
        s("Agence web cofondée avec Maxim Dutruel : offre, identité, site, SEO local — tout construit à deux.", "Web agency co-founded with Maxim Dutruel: offer, identity, website, local SEO — all built together."),
        s("Création officielle le 10 octobre 2026.", "Officially founded on 10 October 2026."),
      ],
      links: [
        { to: "case", slug: "nextline" },
        { to: "url", url: "https://nextline.ch", label: "nextline.ch" },
      ],
      current: true,
    },
    {
      id: "comsi",
      title: s("Webdesigner & consultant SEO", "Web designer & SEO consultant"),
      org: "Com'Si",
      place: s("Télétravail", "Remote"),
      period: s("Oct. 2023 – août 2025", "Oct 2023 – Aug 2025"),
      points: [
        s("Embauché dès la fin de mon bachelor, après y avoir fait mon stage de diplôme.", "Hired as soon as my bachelor's ended, after my degree internship there."),
        s("Création et refonte de sites responsive, principalement avec WordPress et Elementor.", "Building and redesigning responsive websites, mainly with WordPress and Elementor."),
        s("Contribution à plus de 30 sites web.", "Contributed to more than 30 websites."),
        s("SEO on-page et off-page : mots-clés, balisage, structure, backlinks.", "On-page and off-page SEO: keywords, markup, structure, backlinks."),
        s("Analyse de performance, rapports, coordination des corrections techniques.", "Performance analysis, reporting, coordinating technical fixes."),
        s("Maquettes UX/UI, contenus graphiques et éléments d'identité visuelle.", "UX/UI mock-ups, graphic content and visual identity elements."),
      ],
    },
    {
      id: "reqins",
      title: s("Consultant SEO freelance", "Freelance SEO consultant"),
      org: "Reqins",
      period: s("Janv. – mai 2021", "Jan – May 2021"),
      points: [
        s("Audit SEO, optimisation des contenus et stratégie de backlinks.", "SEO audit, content optimisation and backlink strategy."),
        s("Amélioration de la vitesse de chargement et de l'expérience mobile.", "Improved loading speed and mobile experience."),
      ],
    },
  ] satisfies CvEntry[],
  other: [
    {
      id: "my-kitchen",
      title: s("Aide-cuisinier", "Kitchen assistant"),
      org: "My Kitchen SA",
      place: s("Blonay–Saint-Légier"),
      period: s("Oct. 2025 – oct. 2026", "Oct 2025 – Oct 2026"),
      points: [
        s("Travail d'équipe en environnement rythmé ; clientèle internationale en français et en anglais.", "Teamwork in a fast-paced environment; international customers in French and English."),
        s("Poste quitté le 31 octobre 2026 pour me consacrer à l'École 42 et à NextLine.", "Left on 31 October 2026 to focus on École 42 and NextLine."),
      ],
    },
    {
      id: "best-western",
      title: s("Réceptionniste", "Receptionist"),
      org: "Best Western Plus (4★)",
      place: s("Le Havre"),
      period: s("Janv. 2020 – sept. 2023", "Jan 2020 – Sep 2023"),
      points: [s("Accueil d'une clientèle internationale, réservations, formation de nouveaux collaborateurs.", "Welcoming international guests, bookings, training new staff.")],
    },
  ] satisfies CvEntry[],
  /** `rank` : niveau sur l'échelle CECR, de 1 (A1, débutant) à 6 (C2 ou langue maternelle). */
  languages: [
    { code: "FR", name: s("Français", "French"), level: s("Langue maternelle", "Native"), rank: 6 },
    { code: "EN", name: s("Anglais", "English"), level: s("B2"), rank: 4 },
    { code: "DE", name: s("Allemand", "German"), level: s("Débutant", "Beginner"), rank: 1 },
  ],
  tools: ["Figma", "Suite Adobe", "WordPress", "Elementor", "GitHub", "Vercel", "Google Ads", "Google Analytics", "Search Console", "ChatGPT", "Claude"],
  /**
   * Certifications officielles Google (2026).
   * Badges : déposer les images officielles dans public/certifications/
   * sous le nom <slug>.png (ou .svg / .webp). Sans fichier, un monogramme s'affiche.
   */
  certifications: {
    issuer: "Google",
    year: "2026",
    url: "https://skillshop.docebosaas.com/pages/17/certifications",
    items: [
      { slug: "google-ads", name: "Google Ads", mono: "Ads" },
      { slug: "google-analytics-4", name: "Google Analytics 4", mono: "GA4" },
      { slug: "google-marketing-platform", name: "Google Marketing Platform", mono: "GMP" },
      { slug: "google-ad-manager", name: "Google Ad Manager", mono: "GAM" },
    ],
  },
};
