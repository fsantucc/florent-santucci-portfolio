export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

export function isLocale(value: string | undefined): value is Locale {
  return value === "fr" || value === "en";
}

export function toLocale(value: string | undefined): Locale {
  return isLocale(value) ? value : defaultLocale;
}

export const otherLocale = (locale: Locale): Locale => (locale === "fr" ? "en" : "fr");

/** Nom du cookie qui mémorise la langue choisie (voir next.config.ts). */
export const LOCALE_COOKIE = "fs_locale";
