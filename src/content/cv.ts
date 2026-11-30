import type { Locale } from "@/lib/i18n";

/**
 * CV — source : CV de Florent Santucci (2026).
 * Uniquement des informations vérifiées. Le permis de séjour et le téléphone
 * sont volontairement absents de la version publique.
 */
type L = Record<Locale, string>;
const s = (fr: string, en = fr): L => ({ fr, en });

export interface CvEntry {
  title: L;
  org: string;
  place?: L;
  period: L;
  points: L[];
  current?: boolean;
}

export const cv = {
  education: [
    {
      title: s("Cursus informatique", "Computer science curriculum"),
      org: "École 42 Lausanne",
      period: s("En cours", "Ongoing"),
      points: [s("Programmation en C et Python, résolution de problèmes, apprentissage par projets et par les pairs.", "C and Python programming, problem-solving, project-based and peer learning.")],
      current: true,
    },
    {
      title: s("Bachelor Designer UX/UI", "Bachelor in UX/UI Design"),
      org: "FIM CCI — Saint-Lô Campus 2",
      period: s("2020 – 2023"),
      points: [s("Major de promotion.", "Top of my class.")],
    },
    {
      title: s("Baccalauréat professionnel Vente", "Vocational baccalaureate in Sales"),
      org: "Lycée Gustave Eiffel",
      period: s("2015 – 2017"),
      points: [s("Formation commerciale.", "Sales training.")],
    },
  ] satisfies CvEntry[],
  experience: [
    {
      title: s("Cofondateur & directeur de la stratégie digitale", "Co-founder & Head of Digital Strategy"),
      org: "NextLine",
      place: s("Région lausannoise", "Lausanne area"),
      period: s("2026 – aujourd'hui", "2026 – present"),
      points: [
        s("Agence web cofondée avec Maxime Dutruel : offre, identité, site, SEO local — tout construit à deux.", "Web agency co-founded with Maxime Dutruel: offer, identity, website, local SEO — all built together."),
      ],
      current: true,
    },
    {
      title: s("Webdesigner & consultant SEO", "Web designer & SEO consultant"),
      org: "Com'Si",
      place: s("Télétravail", "Remote"),
      period: s("Déc. 2023 – août 2025", "Dec 2023 – Aug 2025"),
      points: [
        s("Création et refonte de sites responsive, principalement avec WordPress et Elementor.", "Building and redesigning responsive websites, mainly with WordPress and Elementor."),
        s("Contribution à plus de 30 sites web.", "Contributed to more than 30 websites."),
        s("SEO on-page et off-page : mots-clés, balisage, structure, backlinks.", "On-page and off-page SEO: keywords, markup, structure, backlinks."),
        s("Analyse de performance, rapports, coordination des corrections techniques.", "Performance analysis, reporting, coordinating technical fixes."),
        s("Maquettes UX/UI, contenus graphiques et éléments d'identité visuelle.", "UX/UI mock-ups, graphic content and visual identity elements."),
      ],
    },
    {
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
      title: s("Aide-cuisinier", "Kitchen assistant"),
      org: "My Kitchen SA",
      place: s("Blonay–Saint-Légier"),
      period: s("Oct. 2025 – aujourd'hui", "Oct 2025 – present"),
      points: [s("Travail d'équipe en environnement rythmé ; clientèle internationale en français et en anglais.", "Teamwork in a fast-paced environment; international customers in French and English.")],
      current: true,
    },
    {
      title: s("Réceptionniste", "Receptionist"),
      org: "Best Western Plus (4★)",
      place: s("Le Havre"),
      period: s("Janv. 2020 – sept. 2023", "Jan 2020 – Sep 2023"),
      points: [s("Accueil d'une clientèle internationale, réservations, formation de nouveaux collaborateurs.", "Welcoming international guests, bookings, training new staff.")],
    },
  ] satisfies CvEntry[],
  languages: [
    { name: s("Français", "French"), level: s("Langue maternelle", "Native") },
    { name: s("Anglais", "English"), level: s("B2") },
    { name: s("Allemand", "German"), level: s("Débutant", "Beginner") },
  ],
  tools: ["Figma", "Suite Adobe", "WordPress", "Elementor", "GitHub", "Vercel", "Google Analytics", "Search Console", "ChatGPT", "Claude"],
};
