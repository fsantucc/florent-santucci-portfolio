import { existsSync } from "node:fs";
import { join } from "node:path";
import { profile } from "@/content/profile";

const EXTENSIONS = ["svg", "png", "webp"] as const;

/**
 * Badges (diplôme et certifications) déposés dans /public/certifications/ (vérifié au build,
 * côté serveur uniquement). Renvoie { slug: chemin public } pour ceux trouvés.
 */
export function findCertLogos(): Record<string, string> {
  const found: Record<string, string> = {};
  for (const { slug } of [profile.degree, ...profile.certifications.items]) {
    for (const ext of EXTENSIONS) {
      const file = `/certifications/${slug}.${ext}`;
      if (existsSync(join(process.cwd(), "public", file))) {
        found[slug] = file;
        break;
      }
    }
  }
  return found;
}
