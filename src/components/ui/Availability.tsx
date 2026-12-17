import { site } from "@/content/site";
import type { Locale } from "@/lib/i18n";

/** Ce que Florent cherche, en une ligne. Rien n'est rendu tant que `site.availability` est vide. */
export function Availability({ locale, className = "" }: { locale: Locale; className?: string }) {
  if (!site.availability) return null;
  return (
    <p className={`availability ${className}`}>
      <span className="availability__dot" aria-hidden="true" />
      {site.availability[locale]}
    </p>
  );
}
