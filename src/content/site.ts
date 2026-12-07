/**
 * Informations personnelles et liens — À MODIFIER ICI uniquement.
 * Les valeurs marquées `null` sont des emplacements à compléter :
 * le site masque automatiquement les liens non renseignés.
 */
export const site = {
  name: "Florent Santucci",
  /**
   * Domaine principal = celui que Vercel sert réellement (l'autre y redirige).
   * Doit être identique au domaine « Primary » de Vercel, sinon chaque page
   * déclare une canonique qui redirige, et Google l'ignore.
   */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.florentsantucci.ch",
  email: "contact@florentsantucci.ch",
  region: { fr: "Région lausannoise, Suisse", en: "Lausanne area, Switzerland" },
  /** Adresse publiée uniquement dans les mentions légales (nLPD). */
  legalAddress: ["Florent Santucci", "Chemin des Planches 10", "1077 Servion", "Suisse"],
  /**
   * Ce que tu cherches, en une phrase (affichée en haut de l'accueil, sur le CV et le Contact).
   * null = rien n'est affiché. Exemple de forme :
   * { fr: "Ouvert à un poste UX/UI ou web design dans la région lausannoise, et à des mandats freelance.",
   *   en: "Open to a UX/UI or web design position in the Lausanne area, and to freelance work." }
   */
  availability: null as { fr: string; en: string } | null,
  social: {
    linkedin: null as string | null, // ex. "https://www.linkedin.com/in/…"
    github: null as string | null, // ex. "https://github.com/…"
  },
  nextline: "https://nextline.ch",
  /** Portrait (public/), recadré 4:5. */
  portrait: { src: "/portrait.jpg", width: 1087, height: 1358 },
  /** Fichier placé dans /public/cv/. Le bouton de téléchargement n'apparaît que s'il existe. */
  cvFile: "/cv/florent-santucci-cv.pdf",
} as const;
