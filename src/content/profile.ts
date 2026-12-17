import type { Locale } from "@/lib/i18n";

/**
 * Ce que le site dit de Florent au-delà des projets : ses langues, son diplôme et ses
 * certifications. Pas d'historique daté ni de CV : le portfolio montre ce qu'il sait faire.
 * Du passé, seuls le bachelor et Com'Si sont mentionnés (page À propos), à sa demande.
 */
type L = Record<Locale, string>;
const s = (fr: string, en = fr): L => ({ fr, en });

export const profile = {
  languages: [
    { code: "FR", name: s("Français", "French"), level: s("Langue maternelle", "Native") },
    { code: "EN", name: s("Anglais", "English"), level: s("B2") },
    { code: "DE", name: s("Allemand", "German"), level: s("Débutant", "Beginner") },
  ],
  /**
   * Diplôme, affiché avec les certifications (bandeau de l'accueil, page À propos).
   * Badge : public/certifications/bachelor-ux-ui.webp (sans fichier, le monogramme s'affiche).
   */
  degree: { slug: "bachelor-ux-ui", name: "Bachelor UX/UI Design", mono: "UX" },
  /**
   * Certifications officielles Google (2026).
   * Badges : public/certifications/<slug>.webp — le logo du produit sur le même fond rond que
   * le badge du bachelor (image carrée, le site l'affiche dans un cercle). Sans fichier, un
   * monogramme s'affiche.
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
