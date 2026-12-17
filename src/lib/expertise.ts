import type { ExpertiseGroupView } from "@/components/home/ExpertiseIndex";
import { getDictionary } from "@/content/dictionaries";
import { experiments } from "@/content/experiments";
import { getProject } from "@/content/projects";
import { skillGroups, skills } from "@/content/skills";
import type { Locale } from "./i18n";
import { href } from "./routes";

/** Construit les données (sérialisables) de l'index d'expertise. */
export function buildExpertiseGroups(locale: Locale): ExpertiseGroupView[] {
  const t = getDictionary(locale);
  return skillGroups.map((key) => ({
    key,
    title: t.expertise.groups[key],
    count: String(skills[key].length).padStart(2, "0"),
    skills: skills[key].map((skill) => ({
      name: skill.name[locale],
      proofs: [
        ...(skill.proof.projects ?? []).flatMap((slug) => {
          const project = getProject(slug);
          return project ? [{ label: project.content[locale].title, href: href(locale, "work", slug) }] : [];
        }),
        ...(skill.proof.experiments ?? []).flatMap((id) => {
          const exp = experiments.find((e) => e.id === id);
          return exp ? [{ label: exp.title[locale], href: `${href(locale, "playground")}#${id}` }] : [];
        }),
      ],
    })),
  }));
}
