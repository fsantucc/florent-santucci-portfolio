import type { Locale } from "@/lib/i18n";
import type { Project } from "@/content/types";
import { meta as auroraMeta } from "./aurora/meta";
import { fr as auroraFr } from "./aurora/fr";
import { en as auroraEn } from "./aurora/en";
import { meta as localflowMeta } from "./localflow/meta";
import { fr as localflowFr } from "./localflow/fr";
import { en as localflowEn } from "./localflow/en";
import { meta as nextlineMeta } from "./nextline/meta";
import { fr as nextlineFr } from "./nextline/fr";
import { en as nextlineEn } from "./nextline/en";
import { meta as nexusMeta } from "./nexus/meta";
import { fr as nexusFr } from "./nexus/fr";
import { en as nexusEn } from "./nexus/en";
import { meta as pycraftMeta } from "./pycraft/meta";
import { fr as pycraftFr } from "./pycraft/fr";
import { en as pycraftEn } from "./pycraft/en";
import { meta as pyraMeta } from "./pyra/meta";
import { fr as pyraFr } from "./pyra/fr";
import { en as pyraEn } from "./pyra/en";

/** Ordre d'affichage = ordre de ce tableau. */
export const projects: Project[] = [
  { ...nextlineMeta, content: { fr: nextlineFr, en: nextlineEn } },
  { ...pycraftMeta, content: { fr: pycraftFr, en: pycraftEn } },
  { ...auroraMeta, content: { fr: auroraFr, en: auroraEn } },
  { ...localflowMeta, content: { fr: localflowFr, en: localflowEn } },
  { ...nexusMeta, content: { fr: nexusFr, en: nexusEn } },
  { ...pyraMeta, content: { fr: pyraFr, en: pyraEn } },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getNeighbours(slug: string): { previous: Project; next: Project } {
  const i = projects.findIndex((p) => p.slug === slug);
  const n = projects.length;
  return { previous: projects[(i - 1 + n) % n]!, next: projects[(i + 1) % n]! };
}

/** Résumé sérialisable pour les composants client (filtre de la page Projets). */
export function projectSummaries(locale: Locale) {
  return projects.map((p) => ({
    slug: p.slug,
    index: p.index,
    year: p.year,
    status: p.status,
    categories: p.categories,
    cover: p.cover,
    title: p.content[locale].title,
    category: p.content[locale].category,
    summary: p.content[locale].summary,
  }));
}
export type ProjectSummary = ReturnType<typeof projectSummaries>[number];
