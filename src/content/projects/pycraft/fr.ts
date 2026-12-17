import type { ProjectContent } from "@/content/types";

export const fr: ProjectContent = {
  title: "PyCraft",
  category: "Pédagogie · Game design · Python",
  summary:
    "Un jeu pour apprendre Python où le code que l'on écrit pilote vraiment un monde en blocs. Créé pour moi à l'École 42, il sert aujourd'hui à d'autres élèves.",
  designation: "Projet réel — 2026",
  headline: "Voir son code agir pour comprendre ce qu'il fait.",
  intro:
    "À l'École 42 de Lausanne, j'apprends Python, et j'ai besoin de voir ce que fait mon code. J'ai donc conçu PyCraft : chaque programme est exécuté, puis rejoué instruction par instruction dans un monde en blocs. Créé pour moi, il est aujourd'hui utilisé par d'autres élèves de mon école.",
  brief: {
    problem: "En apprenant Python, on lit des lignes de code sans voir ce qu'elles font.",
    role: "L'idée, le game design, le parcours pédagogique et les essais avec d'autres apprenants. Le code a été écrit avec Claude Code, sous ma direction.",
    result: "Un jeu de 43 niveaux, utilisé aujourd'hui par d'autres élèves de l'École 42 Lausanne et présenté aux responsables de l'école.",
  },
  facts: [
    { label: "Rôle", value: "Idée, game design, parcours pédagogique, tests avec d'autres apprenants" },
    { label: "Développement", value: "Codé avec Claude Code, sous ma direction" },
    { label: "Technique", value: "Python (bibliothèque standard) · HTML · CSS · JavaScript" },
    { label: "Contenu", value: "4 actes · 13 régions · 43 niveaux" },
  ],
  coverVideo: {
    title: "PyCraft — l'aperçu du jeu",
    caption: "La bande-annonce qui s'ouvre au lancement du jeu, enregistrée dans le jeu lui-même. Vidéo sans son.",
  },
  blocks: [
    {
      type: "note",
      id: "verified",
      tone: "verified",
      text: "Les informations de cette page viennent du dépôt de PyCraft. Le code a été écrit avec Claude Code ; l'idée, la conception du jeu, le parcours pédagogique et les essais avec d'autres apprenants sont mon travail.",
    },
    {
      type: "statement",
      id: "problem",
      text: "Problème : quand on apprend à coder, on ne voit pas ce que fait son programme. On lit des lignes, pas leurs effets.",
    },
    {
      type: "text",
      id: "context",
      label: "01 — Contexte",
      title: "Un besoin personnel avant tout.",
      body: [
        "Le cursus Python de l'École 42 enchaîne quatre sujets : les bases, la programmation orientée objet, les exceptions et les structures de données. J'apprends mieux quand je vois : j'ai construit PyCraft d'abord pour moi, pour suivre ces sujets avec un retour visuel.",
        "Le jeu reprend les notions des sujets, jamais leurs exercices : il accompagne le cursus sans en donner les réponses.",
      ],
    },
    { type: "visual", id: "world", visual: "pycraft-interface", caption: "Capture du jeu, niveau 4.1. À gauche le programme, au centre le monde qui le rejoue, à droite la leçon et ses sept étapes.", wide: true },
    {
      type: "table",
      id: "mapping",
      label: "02 — Le principe",
      title: "Le code pilote le monde.",
      columns: ["Dans le code", "Dans le monde"],
      rows: [
        ["class Zombie:", "Un plan holographique apparaît dans la zone de création, aucun zombie"],
        ["z = Zombie()", "Un zombie sort du plan, étiqueté « z : Zombie »"],
        ["self.health = 80", "Bulle « health : 100 → 80 », barre de vie mise à jour"],
        ["class Wolf(Animal)", "Un fil doré relie le plan enfant au plan parent"],
        ["appel de fonction, récursion", "Un bloc s'empile sur la tour « pile d'appels »"],
        ["liste / tuple / set / dict", "Étagère avec index, tablette de pierre, sac sans ordre, armoire à tiroirs étiquetés"],
        ["raise / except", "Un éclair là où l'exception part, un filet vert là où elle est attrapée"],
        ["yield", "Le générateur se met en pause et fait jaillir sa valeur"],
      ],
      caption: "Extrait des correspondances décrites dans le README du jeu.",
    },
    { type: "visual", id: "scenes", visual: "pycraft-scenes", caption: "Trois captures du monde, à la fin de la démonstration de trois niveaux (4.1, 6.1 et 11.4).", wide: true },
    {
      type: "text",
      id: "how",
      label: "03 — Comment ça marche",
      title: "Exécuter, enregistrer, rejouer.",
      body: [
        "Le programme du joueur s'exécute dans un bac à sable qui enregistre tout : appels de fonctions, objets créés, attributs modifiés, exceptions levées et attrapées, print. Le monde rejoue ensuite cette exécution pas à pas, avec une barre de lecture pour avancer ou reculer d'une instruction.",
        "Chaque mission est vérifiée par des tests cachés aux valeurs aléatoires : recopier une sortie ne suffit pas. Le jeu donne des indices progressifs, jamais la solution.",
      ],
    },
    { type: "visual", id: "acts", visual: "pycraft-map", caption: "La carte du monde dans le jeu : un acte par sujet du cursus, découpé en régions, niveaux et boss." },
    {
      type: "list",
      id: "choices",
      label: "04 — Choix de conception",
      title: "Apprendre, pas recopier.",
      items: [
        { title: "Zéro installation", body: "Seulement la bibliothèque standard de Python : on lance le jeu depuis VS Code et le navigateur s'ouvre." },
        { title: "Comprendre avant de valider", body: "Après chaque mission : prédire ce que le programme affichera, un QCM, une explication avec ses mots. Un niveau n'est « maîtrisé » qu'avec au plus un indice." },
        { title: "Des erreurs qui aident", body: "Quand le programme plante, l'erreur est expliquée en français, puis le jeu pose des questions pour trouver la cause, sans donner la correction." },
        { title: "Respecter l'école", body: "Aucun exercice des sujets n'est repris : seules les notions le sont." },
      ],
    },
    {
      type: "text",
      id: "today",
      label: "05 — Aujourd'hui",
      title: "D'un outil pour moi à un outil pour d'autres.",
      body: [
        "PyCraft est né pour un seul utilisateur. D'autres élèves de l'École 42 Lausanne s'en servent maintenant pour apprendre Python, et je l'ai présenté aux responsables de l'école.",
        "Le dépôt compte plus de 80 tests Python automatisés, ainsi que des tests JavaScript pour l'éditeur et le rendu du monde.",
      ],
    },
  ],
};
