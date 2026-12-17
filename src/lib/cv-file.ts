import { existsSync } from "node:fs";
import { join } from "node:path";
import { site } from "@/content/site";
import type { Locale } from "@/lib/i18n";

/** Vrai si le PDF du CV complet (dans la langue donnée) est dans /public/cv/ (vérifié au build). */
export function isCvAvailable(locale: Locale): boolean {
  return existsSync(join(process.cwd(), "public", site.cvFile[locale]));
}
