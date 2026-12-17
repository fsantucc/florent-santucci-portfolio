import type { ProjectContent } from "@/content/types";
import { pyraCode } from "./meta";

export const fr: ProjectContent = {
  title: "Pyra",
  category: "Python · Programmation · Automatisation",
  summary:
    "Un outil Python qui consolide des exports CSV hétérogènes : normalisation, validation, dédoublonnage et rapport d'anomalies. Le code est réel et exécutable.",
  designation: "Concept personnel — 2026",
  headline: "Trois fichiers en désordre, une seule liste fiable.",
  intro:
    "Pyra est un petit outil de traitement de données écrit en Python, sans aucune dépendance. Le scénario est fictif ; le code, lui, est réel : il est dans le dépôt de ce site et la sortie montrée plus bas est celle d'une vraie exécution.",
  brief: {
    problem: "Trois sources de rendez-vous, trois formats : des doublons, des dates incohérentes et des erreurs de saisie.",
    role: "Conception, architecture et développement d'un outil Python, sans aucune dépendance.",
    result: "Environ 160 lignes de code réel et exécutable, publiées sur GitHub : une liste propre et un rapport d'anomalies. Jamais utilisé en production.",
  },
  facts: [
    { label: "Rôle", value: "Conception, architecture, développement" },
    { label: "Nature", value: "Concept personnel — jamais déployé ni utilisé commercialement" },
    { label: "Langage", value: "Python 3, bibliothèque standard uniquement" },
    { label: "Code source", value: "tools/pyra/pyra.py — environ 160 lignes" },
  ],
  blocks: [
    {
      type: "note",
      id: "concept",
      tone: "hypothetical",
      text: "Le scénario et les données d'exemple sont fictifs (noms et adresses inventés, domaine exemple.ch). Pyra n'a jamais été utilisé en production.",
    },
    {
      type: "statement",
      id: "problem",
      text: "Une petite structure reçoit ses rendez-vous de trois sources : le formulaire du site, un outil d'agenda et un tableur tenu à la main. Trois séparateurs, trois formats de date, des doublons, des erreurs de saisie.",
    },
    {
      type: "text",
      id: "approach",
      label: "01 — Approche",
      title: "Séparer ce qui varie de ce qui ne varie pas.",
      body: [
        "Ce qui change d'une source à l'autre — séparateur, nom des colonnes, format de date — est décrit dans une table de configuration, un « adaptateur » par source. Le reste du pipeline ne connaît qu'un seul modèle de données.",
        "Ajouter une quatrième source revient à ajouter une entrée dans cette table, sans toucher à la logique.",
      ],
    },
    { type: "visual", id: "flow", visual: "pyra-flow", caption: "Flux de données : lecture → normalisation → validation → dédoublonnage → sorties.", wide: true },
    {
      type: "code",
      id: "model",
      label: "02 — Modèle",
      title: "Une réservation, un seul format.",
      filename: "pyra.py",
      language: "python",
      code: pyraCode.model,
      caption: "Une dataclass immuable : une fois normalisée, une réservation ne change plus.",
    },
    {
      type: "code",
      id: "adapters",
      label: "03 — Adaptateurs",
      title: "La configuration plutôt que des conditions.",
      filename: "pyra.py",
      language: "python",
      code: pyraCode.adapters,
    },
    {
      type: "code",
      id: "phone",
      label: "04 — Normalisation",
      title: "Cinq façons d'écrire un numéro, une seule de le stocker.",
      filename: "pyra.py",
      language: "python",
      code: pyraCode.phone,
      caption: "« 079 412 33 10 », « +41 79… », « 0041 79… » ou « 079.555.12.40 » donnent tous le même résultat. Un numéro incomplet est rejeté, jamais deviné.",
    },
    {
      type: "code",
      id: "dedupe",
      label: "05 — Validation & doublons",
      title: "Rejeter avec une raison, fusionner avec une règle.",
      filename: "pyra.py",
      language: "python",
      code: pyraCode.dedupe,
      caption: "Chaque rejet garde sa source et son numéro de ligne : on peut corriger le fichier d'origine.",
    },
    { type: "visual", id: "terminal", visual: "pyra-terminal", caption: "Sortie réelle d'une exécution sur les fichiers d'exemple." },
    {
      type: "list",
      id: "challenges",
      label: "06 — Difficultés",
      title: "Les vrais problèmes sont dans les détails.",
      items: [
        { title: "Les dates ambiguës", body: "« 7/3/26 » est-il le 7 mars ou le 3 juillet ? Pyra n'essaie que les formats déclarés pour chaque source, dans l'ordre. Le 31 février est rejeté, pas corrigé." },
        { title: "La clé de doublon", body: "Même e-mail et même jour : simple et explicable. Mais deux rendez-vous le même jour pour une même personne seraient fusionnés à tort." },
        { title: "Ne jamais deviner", body: "Une donnée douteuse est signalée plutôt que réparée silencieusement. Un outil d'automatisation doit être prévisible avant d'être malin." },
      ],
    },
    {
      type: "list",
      id: "limits",
      label: "07 — Limites",
      title: "Ce que Pyra ne fait pas encore.",
      items: [
        { title: "Pas de tests automatisés", body: "La prochaine étape : des tests unitaires pour chaque fonction de normalisation." },
        { title: "Pas de correspondance approximative", body: "« Marc Aubry » et « Marc Aubri » seraient deux personnes." },
        { title: "Interface en ligne de commande", body: "Suffisant pour un développeur, pas pour l'utilisateur final." },
      ],
    },
    {
      type: "list",
      id: "lessons",
      label: "08 — Ce que j'en retiens",
      title: "42 m'a appris la rigueur, Python la lisibilité.",
      items: [
        { title: "Gérer chaque cas d'erreur", body: "Une habitude prise en C à 42 : chaque entrée invalide a son chemin." },
        { title: "Écrire pour être relu", body: "Des noms explicites et une seule responsabilité par fonction." },
        { title: "Le design aide aussi le code", body: "Penser au rapport d'erreurs comme à une interface : clair, actionnable, honnête." },
      ],
    },
  ],
};
