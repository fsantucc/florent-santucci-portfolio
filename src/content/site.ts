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
  /**
   * Portrait (public/), recadré 4:5 par le CSS. En changer le nom de fichier à chaque
   * nouvelle photo : les navigateurs et le cache de Vercel ne gardent pas l'ancienne.
   */
  portrait: { src: "/florent-santucci.jpg", width: 1086, height: 1448 },
} as const;
