import type { Experiment } from "./types";

/**
 * PLAYGROUND — ajouter une entrée = ajouter un objet ici.
 * kind : "school" (projet 42), "personal" (expérience), "concept" (prototype).
 * tone : couleur de la case dans la mosaïque (night, accent, metal, brick, sand, graphite, paper).
 * links : liens vers le code (github.com/fsantucc). libft, ft_printf et get_next_line
 * n'ont pas encore de dépôt public : ajouter leur lien ici le jour où ils en auront un.
 */
export const experiments: Experiment[] = [
  {
    id: "sort-field",
    date: "2026-11",
    kind: "personal",
    category: "creative-coding",
    visual: "sort",
    tone: "night",
    title: { fr: "Champ de tri", en: "Sort field" },
    description: {
      fr: "L'élément signature de ce site : des colonnes en Canvas 2D triées par un vrai quicksort, échange par échange. Le curseur y sème le désordre. Sans bibliothèque 3D.",
      en: "This site's signature element: Canvas 2D columns sorted by a real quicksort, swap by swap. The cursor sows disorder. No 3D library.",
    },
  },
  {
    id: "push-swap",
    date: "2026",
    kind: "school",
    category: "c",
    visual: "stacks",
    tone: "accent",
    title: { fr: "push_swap", en: "push_swap" },
    description: {
      fr: "Trier une pile d'entiers avec deux piles et un jeu d'opérations limité (sa, pb, ra…), en un minimum de coups. Partie obligatoire, en C, à la norme 42.",
      en: "Sort a stack of integers using two stacks and a limited set of operations (sa, pb, ra…), in as few moves as possible. Mandatory part, in C, to the 42 norm.",
    },
    links: [{ label: { fr: "Code sur GitHub", en: "Code on GitHub" }, href: "https://github.com/fsantucc/push_swap" }],
  },
  {
    id: "gnl",
    date: "2026",
    kind: "school",
    category: "c",
    visual: "gnl",
    tone: "metal",
    title: { fr: "get_next_line", en: "get_next_line" },
    description: {
      fr: "Lire un fichier ligne par ligne, quelle que soit la taille du tampon. Gestion de la mémoire et d'une variable statique entre les appels.",
      en: "Read a file line by line, whatever the buffer size. Memory management and a static variable between calls.",
    },
  },
  {
    id: "ft-printf",
    date: "2026",
    kind: "school",
    category: "c",
    visual: "printf",
    tone: "brick",
    title: { fr: "ft_printf", en: "ft_printf" },
    description: {
      fr: "Recréer printf : fonctions variadiques, conversions %c %s %p %d %i %u %x %X %%. S'appuie sur ma libft.",
      en: "Recreate printf: variadic functions, %c %s %p %d %i %u %x %X %% conversions. Built on my libft.",
    },
  },
  {
    id: "libft",
    date: "2026",
    kind: "school",
    category: "c",
    visual: "libft",
    tone: "sand",
    title: { fr: "libft", en: "libft" },
    description: {
      fr: "Réécrire une partie de la bibliothèque standard du C — strlen, memcpy, split, listes chaînées — et la tester soi-même.",
      en: "Rewrite part of the C standard library — strlen, memcpy, split, linked lists — and test it yourself.",
    },
  },
  {
    id: "pyra",
    date: "2026",
    kind: "concept",
    category: "python",
    visual: "pyra",
    tone: "graphite",
    title: { fr: "Pyra", en: "Pyra" },
    description: {
      fr: "Consolidation de CSV hétérogènes en Python, sans dépendance. Le code tourne ; l'étude de cas montre sa vraie sortie.",
      en: "Consolidating mismatched CSVs in Python, no dependencies. The code runs; the case study shows its real output.",
    },
    links: [
      {
        label: { fr: "Code sur GitHub", en: "Code on GitHub" },
        href: "https://github.com/fsantucc/florent-santucci-portfolio/tree/main/tools/pyra",
      },
    ],
  },
  {
    id: "variable-type",
    date: "2026-11",
    kind: "personal",
    category: "motion",
    visual: "type",
    tone: "paper",
    title: { fr: "Largeur variable", en: "Variable width" },
    description: {
      fr: "Étude typographique : l'axe de largeur d'Archivo (62 à 125 %) piloté par le survol, pour relier la typographie au motif des colonnes.",
      en: "Type study: Archivo's width axis (62 to 125%) driven by hover, tying the typography to the column motif.",
    },
  },
];
