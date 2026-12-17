import { site } from "@/content/site";

/** Les adresses de ce portfolio, qui affichent le site dans une iframe. */
const OURS = Array.from(
  new Set([new URL(site.url).origin, "https://florentsantucci.ch", "https://www.florentsantucci.ch"]),
);

/** Une source de la directive frame-ancestors autorise-t-elle ce portfolio ? */
function allows(source: string): boolean {
  const value = source.toLowerCase().replace(/\/$/, "");
  if (value === "*" || value === "https:") return true;
  return OURS.some(
    (origin) => value === origin || (value.startsWith("https://*.") && origin.endsWith(value.slice("https://*".length))),
  );
}

/**
 * Le site `url` accepte-t-il d'être affiché dans une iframe de ce portfolio ?
 * Ses en-têtes sont lus côté serveur, au build puis au plus toutes les heures :
 * - une CSP avec frame-ancestors décide (les navigateurs ignorent alors X-Frame-Options) ;
 * - sinon, X-Frame-Options (DENY, SAMEORIGIN) interdit l'affichage ;
 * - sinon, l'affichage est permis.
 * En cas d'erreur ou de délai dépassé : non, la fenêtre garde l'aperçu.
 */
export async function isEmbeddable(url: string): Promise<boolean> {
  // `next.revalidate` : réponse mise en cache 1 h, la page se régénère au plus toutes les heures.
  const init: RequestInit & { next?: { revalidate?: number } } = {
    redirect: "follow",
    signal: AbortSignal.timeout(5000),
    next: { revalidate: 3600 },
  };
  try {
    const res = await fetch(url, init);
    if (!res.ok) return false;
    const ancestors = res.headers
      .get("content-security-policy")
      ?.split(";")
      .map((directive) => directive.trim().split(/\s+/))
      .find(([name]) => name?.toLowerCase() === "frame-ancestors");
    if (ancestors) return ancestors.slice(1).some(allows);
    return !res.headers.get("x-frame-options");
  } catch {
    return false;
  }
}
