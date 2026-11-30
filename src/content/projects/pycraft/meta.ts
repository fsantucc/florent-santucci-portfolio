import type { ProjectMeta } from "@/content/types";

export const meta: ProjectMeta = {
  slug: "pycraft",
  index: "02",
  year: "2026",
  status: "real",
  categories: ["programming", "dev", "uxui"],
  variant: "pycraft",
  cover: "pycraft-world",
  externalUrl: "https://github.com/fsantucci13/pycraft",
  // Bande-annonce du jeu, capturée image par image dans le vrai jeu (scripts/video/)
  coverVideo: { src: "/video/pycraft-apercu.mp4", poster: "/video/pycraft-apercu.jpg", width: 1600, height: 900 },
  // Monde en blocs : nuit, herbe, or des « plans » de classes
  theme: {
    bg: "#0e1316",
    ink: "#e8eef1",
    muted: "#95a3ab",
    accent: "#7dd78f",
    line: "#24313a",
    surface: "#141c21",
  },
};

/** Programme d'exemple montré dans le visuel « pycraft-world » (correspondances tirées du README du jeu). */
export const pycraftSample = `class Zombie:
    def __init__(self) -> None:
        self.health = 100

    def hit(self, damage: int) -> None:
        self.health -= damage
        print("Aïe !")


z = Zombie()
z.hit(20)`;
