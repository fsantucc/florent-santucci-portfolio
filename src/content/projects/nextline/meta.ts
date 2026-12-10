import type { ProjectMeta } from "@/content/types";

export const meta: ProjectMeta = {
  slug: "nextline",
  index: "01",
  year: "2026",
  status: "real",
  categories: ["web", "marketing", "seo", "uxui"],
  variant: "nextline",
  cover: "nextline-site",
  externalUrl: "https://nextline.ch",
  // Le vrai site, dans une fenêtre défilable. Tant que nextline.ch refuse d'être affiché
  // ailleurs (en-tête X-Frame-Options), la fenêtre montre l'aperçu (README, « NextLine »).
  liveUrl: "https://www.nextline.ch/",
  // Identité NextLine (déc. 2026, relevée sur nextline.ch) — distincte du portfolio
  theme: {
    bg: "#f7f7f4",
    ink: "#0d0d12",
    muted: "#5e5e6b",
    accent: "#6b46ff",
    line: "#e2e1dc",
    surface: "#ece9fb",
  },
};
