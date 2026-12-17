import type { Locale } from "./i18n";

/**
 * Table des URLs traduites. Une seule source de vérité pour :
 * la navigation, le sélecteur de langue, le sitemap et les hreflang.
 */
export const routes = {
  home: { fr: "", en: "" },
  work: { fr: "projets", en: "work" },
  about: { fr: "a-propos", en: "about" },
  expertise: { fr: "expertise", en: "expertise" },
  playground: { fr: "playground", en: "playground" },
  contact: { fr: "contact", en: "contact" },
  legal: { fr: "mentions-legales", en: "legal-notice" },
  privacy: { fr: "confidentialite", en: "privacy" },
  accessibility: { fr: "accessibilite", en: "accessibility" },
  /**
   * CV complet, mis en page pour l'impression (deux feuilles A4).
   * Page technique : ni liée, ni indexée. Elle sert à régénérer le PDF (`npm run cv:pdf`).
   * Les anciennes adresses /fr/cv et /en/resume redirigent vers À propos (next.config.ts).
   */
  cvPdf: { fr: "cv-pdf", en: "cv-pdf" },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof routes;
export const routeKeys = Object.keys(routes) as RouteKey[];

export function href(locale: Locale, key: RouteKey, slug?: string): string {
  const segment = routes[key][locale];
  return `/${locale}${segment ? `/${segment}` : ""}${slug ? `/${slug}` : ""}`;
}

/** Traduit l'URL courante vers l'autre langue (utilisé par le sélecteur FR/EN). */
export function switchLocalePath(pathname: string, target: Locale): string {
  const [, current, segment, ...rest] = pathname.split("/");
  if ((current !== "fr" && current !== "en") || !segment) return `/${target}`;
  const key = routeKeyFromSegment(current, segment);
  if (!key) return `/${target}`;
  return href(target, key, rest.filter(Boolean).join("/") || undefined);
}

export function routeKeyFromSegment(locale: Locale, segment: string): RouteKey | undefined {
  return routeKeys.find((key) => key !== "home" && routes[key][locale] === segment);
}
