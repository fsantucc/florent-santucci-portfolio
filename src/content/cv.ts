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
  /** Identifiant d'ancre (#cv-<id>), utilisé par la chronologie. */
  id: string;
  title: L;
  /** Intitulé court, pour la chronologie. */
  short: L;
  org: string;
  place?: L;
  period: L;
  /**
   * Dates pour la chronologie : "AAAA" ou "AAAA-MM".
   * Fin = null → en cours. Les entrées antérieures à 2020 n'y figurent pas.
   */
  span: [string, string | null];
  points: L[];
  links?: CvLink[];
  current?: boolean;
}

export const cv = {
  /** Date affichée en haut de la page CV — à mettre à jour à chaque modification. */
  updated: s("Déc. 2026", "Dec 2026"),
  education: [
    {
      id: "ecole-42",
      title: s("Cursus informatique", "Computer science curriculum"),
      short: s("Cursus informatique", "Computer science"),
      org: "École 42 Lausanne",
      period: s("Oct. 2026 – aujourd'hui", "Oct 2026 – present"),
      span: ["2026-10", null],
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
      short: s("Bachelor UX/UI"),
      org: "FIM CCI — Saint-Lô Campus 2",
      period: s("2020 – 2023"),
      span: ["2020", "2023"],
      points: [s("Major de promotion.", "Top of my class.")],
    },
    {
      id: "bac-pro",
      title: s("Baccalauréat professionnel Vente", "Vocational baccalaureate in Sales"),
      short: s("Bac pro Vente", "Sales baccalaureate"),
      org: "Lycée Gustave Eiffel",
      period: s("2015 – 2017"),
      span: ["2015", "2017"],
      points: [s("Formation commerciale.", "Sales training.")],
    },
  ] satisfies CvEntry[],
  experience: [
    {
      id: "nextline",
      title: s("Cofondateur & directeur de la stratégie digitale", "Co-founder & Head of Digital Strategy"),
      short: s("Cofondateur", "Co-founder"),
      org: "NextLine",
      place: s("Région lausannoise", "Lausanne area"),
      period: s("Oct. 2026 – aujourd'hui", "Oct 2026 – present"),
      span: ["2026-10", null],
      points: [
        s("Agence web cofondée avec Maxime Dutruel : offre, identité, site, SEO local — tout construit à deux.", "Web agency co-founded with Maxime Dutruel: offer, identity, website, local SEO — all built together."),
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
      short: s("Webdesigner & SEO", "Web designer & SEO"),
      org: "Com'Si",
      place: s("Télétravail", "Remote"),
      period: s("Déc. 2023 – août 2025", "Dec 2023 – Aug 2025"),
      span: ["2023-12", "2025-08"],
      points: [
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
      short: s("Consultant SEO", "SEO consultant"),
      org: "Reqins",
      period: s("Janv. – mai 2021", "Jan – May 2021"),
      span: ["2021-01", "2021-05"],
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
      short: s("Aide-cuisinier", "Kitchen assistant"),
      org: "My Kitchen SA",
      place: s("Blonay–Saint-Légier"),
      period: s("Oct. 2025 – oct. 2026", "Oct 2025 – Oct 2026"),
      span: ["2025-10", "2026-10"],
      points: [
        s("Travail d'équipe en environnement rythmé ; clientèle internationale en français et en anglais.", "Teamwork in a fast-paced environment; international customers in French and English."),
        s("Poste quitté le 31 octobre 2026 pour me consacrer à l'École 42 et à NextLine.", "Left on 31 October 2026 to focus on École 42 and NextLine."),
      ],
    },
    {
      id: "best-western",
      title: s("Réceptionniste", "Receptionist"),
      short: s("Réceptionniste", "Receptionist"),
      org: "Best Western Plus (4★)",
      place: s("Le Havre"),
      period: s("Janv. 2020 – sept. 2023", "Jan 2020 – Sep 2023"),
      span: ["2020-01", "2023-09"],
      points: [s("Accueil d'une clientèle internationale, réservations, formation de nouveaux collaborateurs.", "Welcoming international guests, bookings, training new staff.")],
    },
  ] satisfies CvEntry[],
  languages: [
    { code: "FR", name: s("Français", "French"), level: s("Langue maternelle", "Native") },
    { code: "EN", name: s("Anglais", "English"), level: s("B2") },
    { code: "DE", name: s("Allemand", "German"), level: s("Débutant", "Beginner") },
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
