import { existsSync } from "node:fs";
import { join } from "node:path";
import { cv } from "@/content/cv";

const EXTENSIONS = ["svg", "png", "webp"] as const;

/**
 * Badges officiels déposés dans /public/certifications/ (vérifié au build,
 * côté serveur uniquement). Renvoie { slug: chemin public } pour ceux trouvés.
 */
export function findCertLogos(): Record<string, string> {
  const found: Record<string, string> = {};
  for (const { slug } of cv.certifications.items) {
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
