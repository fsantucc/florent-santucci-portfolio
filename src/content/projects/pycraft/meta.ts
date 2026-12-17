import type { ProjectMeta } from "@/content/types";

export const meta: ProjectMeta = {
  slug: "pycraft",
  index: "02",
  year: "2026",
  status: "real",
  categories: ["programming", "dev", "uxui"],
  variant: "pycraft",
  cover: "pycraft-interface",
  externalUrl: "https://github.com/fsantucc/pycraft",
  // Bande-annonce du jeu, capturée image par image dans le vrai jeu (scripts/video/)
  coverVideo: {
    src: "/video/pycraft-apercu.mp4",
    // 960 × 540, ~1,2 Mo au lieu de 4,3 Mo : servie aux écrans de 700 px et moins
    mobileSrc: "/video/pycraft-apercu-mobile.mp4",
    poster: "/video/pycraft-apercu.jpg",
    width: 1600,
    height: 900,
  },
  // Captures du jeu : public/projects/pycraft/ — Monde en blocs : nuit, herbe, or des « plans » de classes
  theme: {
    bg: "#0e1316",
    ink: "#e8eef1",
    muted: "#95a3ab",
    accent: "#7dd78f",
    line: "#24313a",
    surface: "#141c21",
  },
};

