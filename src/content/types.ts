import type { Locale } from "@/lib/i18n";

export type Category = "uxui" | "web" | "marketing" | "seo" | "dev" | "programming" | "experiments";
export const categories: Category[] = ["uxui", "web", "marketing", "seo", "dev", "programming", "experiments"];

/** Statut d'authenticité — toujours affiché. */
export type ProjectStatus = "real" | "concept";

export type VisualKey =
  | "nextline-site"
  | "nextline-offer"
  | "nextline-stack"
  | "nextline-mobile"
  | "aurora-identity"
  | "aurora-home"
  | "aurora-mobile"
  | "localflow-serp"
  | "localflow-structure"
  | "nexus-dashboard"
  | "nexus-system"
  | "pyra-flow"
  | "pyra-terminal"
  | "pycraft-interface"
  | "pycraft-scenes"
  | "pycraft-map";

export interface ProjectTheme {
  bg: string;
  ink: string;
  muted: string;
  accent: string;
  line: string;
  surface: string;
}

export interface ProjectMeta {
  slug: string;
  index: string;
  year: string;
  status: ProjectStatus;
  categories: Category[];
  theme: ProjectTheme;
  /** Composition propre à chaque étude de cas. */
  variant: "nextline" | "pycraft" | "aurora" | "localflow" | "nexus" | "pyra";
  cover: VisualKey;
  externalUrl?: string;
  /**
   * Si présent : le vrai site s'affiche dans une fenêtre défilable (iframe), dès
   * qu'il l'autorise — vérifié automatiquement, voir lib/embeddable.ts et le README.
   */
  liveUrl?: string;
  /** Si présent : l'en-tête de l'étude de cas montre une vraie vidéo du projet (fichiers dans /public). */
  coverVideo?: { src: string; mobileSrc?: string; poster: string; width: number; height: number };
}

export type Block =
  | { type: "text"; id: string; label: string; title: string; body: string[]; aside?: string }
  | { type: "list"; id: string; label: string; title: string; intro?: string; items: { title: string; body: string }[] }
  | { type: "flow"; id: string; label: string; title: string; steps: { title: string; body?: string }[]; caption?: string }
  | { type: "wireframes"; id: string; label: string; title: string; frames: { name: string; layout: WireLayout }[]; caption?: string }
  | { type: "visual"; id: string; visual: VisualKey; caption: string; wide?: boolean }
  | { type: "code"; id: string; label: string; title: string; filename: string; language: string; code: string; caption?: string }
  | {
      type: "table";
      id: string;
      label: string;
      title: string;
      columns: string[];
      rows: string[][];
      caption?: string;
      hypothetical?: boolean;
    }
  | { type: "personas"; id: string; label: string; title: string; personas: { name: string; role: string; need: string; frustration: string }[] }
  | { type: "statement"; id: string; text: string }
  | { type: "note"; id: string; tone: "hypothetical" | "verified"; text: string };

export type WireLayout = "landing" | "article" | "dashboard" | "mobile" | "list" | "detail";

export interface ProjectContent {
  title: string;
  category: string;
  summary: string;
  designation: string;
  headline: string;
  intro: string;
  facts: { label: string; value: string }[];
  /** Encadré « En 30 secondes » en tête de l'étude de cas. */
  brief: { problem: string; role: string; result: string };
  /** Description pour Google (≤ 155 caractères) si le résumé est trop long. */
  seoDescription?: string;
  /** Textes de la vidéo d'en-tête (si meta.coverVideo). */
  coverVideo?: { title: string; caption: string };
  blocks: Block[];
}

export type Project = ProjectMeta & { content: Record<Locale, ProjectContent> };

export interface Experiment {
  id: string;
  date: string;
  kind: "school" | "personal" | "concept";
  category: "creative-coding" | "python" | "c" | "prototype" | "motion" | "generative";
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  visual: "sort" | "stacks" | "printf" | "gnl" | "libft" | "type" | "pyra" | "grid";
  /** Teinte de la case dans la grille du Playground (palette « Tri »). */
  tone?: "night" | "accent" | "metal" | "brick" | "sand" | "graphite" | "paper";
  links?: { label: Record<Locale, string>; href: string }[];
}
