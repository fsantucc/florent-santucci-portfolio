/**
 * Informations personnelles et liens — À MODIFIER ICI uniquement.
 * Les valeurs `null` masquent automatiquement l'élément correspondant.
 */
export const site = {
  /** Dernière mise à jour du contenu (AAAA-MM-JJ) : lastmod du sitemap. À changer après une modification des textes. */
  updated: "2026-12-17",
  name: "Florent Santucci",
  /**
   * Domaine principal = celui que Vercel sert réellement (l'autre y redirige).
   * En décembre 2026 : florentsantucci.ch redirige vers www.florentsantucci.ch.
   * Doit rester identique au domaine « Primary » de Vercel, sinon chaque page
   * déclare une canonique qui redirige, et Google l'ignore.
   */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.florentsantucci.ch",
  email: "stc.flo@gmail.com",
  region: { fr: "Région lausannoise, Suisse", en: "Lausanne area, Switzerland" },
  /** Adresse publiée uniquement dans les mentions légales (nLPD). */
  legalAddress: ["Florent Santucci", "Chemin des Planches 10", "1077 Servion", "Suisse"],
  /**
   * Ce que tu cherches, en une phrase (affichée en haut de l'accueil et sur la page Contact).
   * null = rien n'est affiché : c'est voulu tant que tu ne cherches pas de poste. Exemple :
   * { fr: "Ouvert à un stage UX/UI dans la région lausannoise.", en: "Open to a UX/UI internship in the Lausanne area." }
   */
  availability: null as { fr: string; en: string } | null,
  social: {
    linkedin: "https://www.linkedin.com/in/florentsantucci/" as string | null,
    github: "https://github.com/fsantucc" as string | null,
  },
  /** L'agence : site, et page de prise de rendez-vous (appel découverte gratuit). */
  nextline: "https://nextline.ch",
  nextlineCall: "https://www.nextline.ch/appel-decouverte",
  /** Portrait (public/), recadré 4:5. */
  portrait: { src: "/portrait.jpg", width: 1087, height: 1447 },
  /** Le même portrait, réduit pour le CV imprimable (npm run cv:pdf). */
  cvPortrait: { src: "/cv/portrait-cv.jpg", width: 480, height: 639 },
  /**
   * CV complet en PDF, une version par langue, dans /public/cv/.
   * Les boutons de téléchargement n'apparaissent que si le fichier existe.
   * Pour le régénérer : `npm run cv:pdf` (README, « CV complet en PDF »).
   */
  cvFile: { fr: "/cv/florent-santucci-cv.pdf", en: "/cv/florent-santucci-resume.pdf" },
} as const;
