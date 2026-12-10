import { existsSync } from "node:fs";
import { join } from "node:path";
import { site } from "@/content/site";

/** Vrai si le PDF du CV a été déposé dans /public/cv/ (vérifié au build). */
export function isCvAvailable(): boolean {
  return existsSync(join(process.cwd(), "public", site.cvFile));
}
