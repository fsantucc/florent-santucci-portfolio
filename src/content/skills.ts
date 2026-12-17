import type { Locale } from "@/lib/i18n";

export type SkillGroup = "design" | "web" | "marketing" | "programming";

export interface Skill {
  name: Record<Locale, string>;
  /** Projets (slugs) ou expériences du playground (ids) qui démontrent la compétence. */
  proof: { projects?: string[]; experiments?: string[] };
}

const s = (fr: string, en = fr) => ({ fr, en });

export const skills: Record<SkillGroup, Skill[]> = {
  design: [
    { name: s("UX Design"), proof: { projects: ["nexus", "aurora-studio"] } },
    { name: s("UI Design"), proof: { projects: ["nexus", "aurora-studio", "nextline"] } },
    { name: s("Recherche utilisateur", "User research"), proof: { projects: ["nexus", "aurora-studio"] } },
    { name: s("Wireframing"), proof: { projects: ["nexus", "aurora-studio", "nextline"] } },
    { name: s("Prototypage", "Prototyping"), proof: { projects: ["nexus"] } },
    { name: s("Design systems"), proof: { projects: ["nexus"] } },
    { name: s("Responsive design"), proof: { projects: ["aurora-studio", "nexus"] } },
    { name: s("Design d'interaction", "Interaction design"), proof: { projects: ["aurora-studio"], experiments: ["sort-field"] } },
    { name: s("Figma"), proof: {} },
  ],
  web: [
    { name: s("Création de sites", "Website creation"), proof: { projects: ["nextline"] } },
    { name: s("Web design"), proof: { projects: ["nextline", "aurora-studio"] } },
    { name: s("Concepts frontend", "Frontend concepts"), proof: { projects: ["aurora-studio"], experiments: ["sort-field"] } },
    { name: s("Développement responsive", "Responsive development"), proof: { projects: ["nextline"] } },
    { name: s("Architecture SEO-friendly", "SEO-friendly architecture"), proof: { projects: ["localflow", "nextline"] } },
  ],
  marketing: [
    { name: s("SEO"), proof: { projects: ["localflow", "nextline"] } },
    { name: s("SEO technique", "Technical SEO"), proof: { projects: ["localflow"] } },
    { name: s("SEO on-page", "On-page SEO"), proof: { projects: ["localflow"] } },
    { name: s("SEO local", "Local SEO"), proof: { projects: ["localflow", "nextline"] } },
    { name: s("Marketing digital", "Digital marketing"), proof: { projects: ["nextline"] } },
    { name: s("Optimisation de la conversion", "Conversion optimisation"), proof: { projects: ["localflow", "nextline"] } },
    { name: s("Stratégie digitale", "Digital strategy"), proof: { projects: ["nextline"] } },
  ],
  programming: [
    { name: s("C"), proof: { experiments: ["libft", "ft-printf", "gnl", "push-swap"] } },
    { name: s("Python"), proof: { projects: ["pyra"] } },
    { name: s("Algorithmes", "Algorithms"), proof: { experiments: ["push-swap", "sort-field"] } },
    { name: s("Logique de programmation", "Programming logic"), proof: { projects: ["pyra"], experiments: ["gnl"] } },
    { name: s("Automatisation", "Automation"), proof: { projects: ["pyra"] } },
    { name: s("Résolution de problèmes", "Problem-solving"), proof: { projects: ["pyra"], experiments: ["push-swap"] } },
  ],
};

export const skillGroups: SkillGroup[] = ["design", "web", "marketing", "programming"];
