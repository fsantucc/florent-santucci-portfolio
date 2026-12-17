import type { Locale } from "@/lib/i18n";

export type SkillGroup = "design" | "web" | "marketing" | "programming";

export interface Skill {
  name: Record<Locale, string>;
  /** Projets (slugs) ou expériences du playground (ids) qui démontrent la compétence. */
  proof: { projects?: string[]; experiments?: string[] };
  /** Contexte vérifié (formation, emploi). */
  context?: ("bachelor" | "comsi" | "reqins" | "42" | "nextline")[];
}

export const contexts: Record<NonNullable<Skill["context"]>[number], Record<Locale, string>> = {
  bachelor: { fr: "Bachelor UX/UI", en: "UX/UI Bachelor" },
  comsi: { fr: "Com'Si", en: "Com'Si" },
  reqins: { fr: "Reqins (freelance)", en: "Reqins (freelance)" },
  "42": { fr: "École 42", en: "École 42" },
  nextline: { fr: "NextLine", en: "NextLine" },
};

const s = (fr: string, en = fr) => ({ fr, en });

export const skills: Record<SkillGroup, Skill[]> = {
  design: [
    { name: s("UX Design"), proof: { projects: ["nexus", "aurora-studio"] }, context: ["bachelor", "comsi"] },
    { name: s("UI Design"), proof: { projects: ["nexus", "aurora-studio", "nextline"] }, context: ["bachelor", "comsi"] },
    { name: s("Recherche utilisateur", "User research"), proof: { projects: ["nexus", "aurora-studio"] }, context: ["bachelor"] },
    { name: s("Wireframing"), proof: { projects: ["nexus", "aurora-studio", "nextline"] }, context: ["bachelor", "comsi"] },
    { name: s("Prototypage", "Prototyping"), proof: { projects: ["nexus"] }, context: ["bachelor"] },
    { name: s("Design systems"), proof: { projects: ["nexus"] } },
    { name: s("Responsive design"), proof: { projects: ["aurora-studio", "nexus"] }, context: ["comsi"] },
    { name: s("Design d'interaction", "Interaction design"), proof: { projects: ["aurora-studio"], experiments: ["sort-field"] } },
    { name: s("Figma"), proof: {}, context: ["bachelor", "comsi"] },
  ],
  web: [
    { name: s("Création de sites", "Website creation"), proof: { projects: ["nextline"] }, context: ["comsi", "nextline"] },
    { name: s("Web design"), proof: { projects: ["nextline", "aurora-studio"] }, context: ["comsi"] },
    { name: s("Concepts frontend", "Frontend concepts"), proof: { projects: ["aurora-studio"], experiments: ["sort-field"] } },
    { name: s("Développement responsive", "Responsive development"), proof: { projects: ["nextline"] }, context: ["nextline"] },
    { name: s("Architecture SEO-friendly", "SEO-friendly architecture"), proof: { projects: ["localflow", "nextline"] } },
  ],
  marketing: [
    { name: s("SEO"), proof: { projects: ["localflow", "nextline"] }, context: ["comsi", "reqins"] },
    { name: s("SEO technique", "Technical SEO"), proof: { projects: ["localflow"] }, context: ["comsi", "reqins"] },
    { name: s("SEO on-page", "On-page SEO"), proof: { projects: ["localflow"] }, context: ["comsi"] },
    { name: s("SEO local", "Local SEO"), proof: { projects: ["localflow", "nextline"] }, context: ["nextline"] },
    { name: s("Marketing digital", "Digital marketing"), proof: { projects: ["nextline"] } },
    { name: s("Optimisation de la conversion", "Conversion optimisation"), proof: { projects: ["localflow", "nextline"] } },
    { name: s("Stratégie digitale", "Digital strategy"), proof: { projects: ["nextline"] }, context: ["nextline"] },
  ],
  programming: [
    { name: s("C"), proof: { experiments: ["libft", "ft-printf", "gnl", "push-swap"] }, context: ["42"] },
    { name: s("Python"), proof: { projects: ["pyra"] }, context: ["42"] },
    { name: s("Algorithmes", "Algorithms"), proof: { experiments: ["push-swap", "sort-field"] }, context: ["42"] },
    { name: s("Logique de programmation", "Programming logic"), proof: { projects: ["pyra"], experiments: ["gnl"] }, context: ["42"] },
    { name: s("Automatisation", "Automation"), proof: { projects: ["pyra"] } },
    { name: s("Résolution de problèmes", "Problem-solving"), proof: { projects: ["pyra"], experiments: ["push-swap"] }, context: ["42"] },
  ],
};

export const skillGroups: SkillGroup[] = ["design", "web", "marketing", "programming"];
