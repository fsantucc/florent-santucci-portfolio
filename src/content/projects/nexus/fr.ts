import type { ProjectContent } from "@/content/types";

export const fr: ProjectContent = {
  title: "Nexus",
  category: "UX/UI · Product design",
  summary:
    "Un tableau de bord SaaS pour les petites agences web : projets, charge de l'équipe et demandes clients au même endroit. Personas, parcours, design system et prototype interactif.",
  designation: "Concept personnel — 2026",
  headline: "Savoir, en dix secondes, ce qui va déraper cette semaine.",
  intro:
    "Nexus est une plateforme fictive de pilotage pour les agences web de deux à quinze personnes. Le sujet m'est familier : c'est exactement le type d'outil qui manque quand on gère plusieurs sites à la fois.",
  brief: {
    problem: "Dans une petite agence web, projets, charge de l'équipe et demandes clients sont éparpillés : les retards se voient trop tard.",
    role: "Product design de bout en bout : personas fictifs, parcours, wireframes, interface, design system et version mobile.",
    result: "Un tableau de bord conçu jusqu'au détail des états, et un protocole de test prêt. Rien n'a été testé auprès d'utilisateurs : c'est un concept.",
  },
  seoDescription:
    "Concept de tableau de bord SaaS pour petites agences web : projets, charge et demandes clients. Personas, parcours, design system et prototype.",
  facts: [
    { label: "Rôle", value: "Product design, UX research (hypothétique), UI, design system" },
    { label: "Nature", value: "Concept personnel — produit fictif" },
    { label: "Livrables", value: "Personas, parcours, flows, wireframes, design system, prototype" },
    { label: "Plateformes", value: "Desktop, tablette, mobile" },
  ],
  blocks: [
    {
      type: "note",
      id: "concept",
      tone: "hypothetical",
      text: "Nexus est un produit imaginaire. Les personas, les données du tableau de bord et les noms de projets sont fictifs.",
    },
    {
      type: "statement",
      id: "problem",
      text: "Dans une petite agence, l'information est éparpillée : un outil pour les tâches, un tableur pour la charge, des e-mails pour les demandes clients. Les retards se voient trop tard.",
    },
    {
      type: "personas",
      id: "personas",
      label: "01 — Personas (fictifs)",
      title: "Trois rôles, trois questions différentes.",
      personas: [
        {
          name: "Sarah — fondatrice",
          role: "Dirige une agence de six personnes",
          need: "Savoir quels projets sont à risque et si l'équipe est surchargée.",
          frustration: "Reconstituer l'état de l'agence chaque lundi à partir de cinq outils.",
        },
        {
          name: "Tom — chef de projet",
          role: "Gère huit sites clients en parallèle",
          need: "Voir les demandes clients en attente et les échéances proches.",
          frustration: "Les demandes urgentes noyées dans les e-mails.",
        },
        {
          name: "Inès — développeuse",
          role: "Intègre et maintient les sites",
          need: "Savoir sur quoi travailler aujourd'hui, sans réunion.",
          frustration: "Être interrompue pour des mises à jour de statut.",
        },
      ],
    },
    {
      type: "flow",
      id: "journey",
      label: "02 — Parcours utilisateur",
      title: "Le lundi matin de Sarah.",
      steps: [
        { title: "Ouvre Nexus", body: "Vue Agence par défaut." },
        { title: "Repère 2 projets à risque", body: "Signal visuel, pas un chiffre caché." },
        { title: "Ouvre le projet", body: "Cause : demande client bloquante." },
        { title: "Réassigne", body: "Voit la charge de chacun." },
        { title: "Notifie le client", body: "Depuis la même page." },
      ],
    },
    {
      type: "wireframes",
      id: "wireframes",
      label: "03 — Wireframes",
      title: "Du général au particulier.",
      frames: [
        { name: "Vue agence", layout: "dashboard" },
        { name: "Projet", layout: "detail" },
        { name: "Demandes", layout: "list" },
        { name: "Mobile", layout: "mobile" },
      ],
      caption: "Trois niveaux de lecture : l'agence, le projet, la tâche.",
    },
    { type: "visual", id: "dashboard", visual: "nexus-dashboard", caption: "Prototype interactif — changez la période, survolez le graphique. Données fictives.", wide: true },
    {
      type: "list",
      id: "decisions",
      label: "04 — Décisions d'interface",
      title: "Chaque élément répond à une question.",
      items: [
        { title: "Le risque avant les chiffres", body: "Les projets à risque sont en tête, avec leur cause en toutes lettres. Un tableau de bord qui demande d'interpréter est un tableau de bord raté." },
        { title: "Jamais la couleur seule", body: "Chaque statut combine couleur, icône et libellé : lisible pour les personnes daltoniennes." },
        { title: "Densité maîtrisée", body: "Assez d'information pour décider, pas assez pour se noyer : quatre indicateurs, un graphique, une liste." },
      ],
    },
    { type: "visual", id: "system", visual: "nexus-system", caption: "Extrait du design system : tokens, statuts, composants de base." },
    {
      type: "text",
      id: "system-text",
      label: "05 — Design system",
      title: "Des tokens avant des écrans.",
      body: [
        "Couleurs, espacements, rayons et typographie sont définis en tokens, puis assemblés en composants : badge de statut, carte d'indicateur, ligne de tableau, barre de charge.",
        "Les composants ont tous leurs états : survol, focus clavier, désactivé, chargement, vide et erreur. C'est souvent là que les produits se trahissent.",
      ],
    },
    {
      type: "text",
      id: "responsive",
      label: "06 — Responsive",
      title: "Sur mobile, une seule question : qu'est-ce qui brûle ?",
      body: [
        "Sur téléphone, Nexus ne réduit pas le tableau de bord : il le remplace par une liste priorisée des projets à risque et des demandes en attente. L'analyse détaillée reste sur grand écran.",
      ],
    },
    {
      type: "list",
      id: "outcomes",
      label: "07 — Résultats attendus",
      title: "Comment je validerais le concept.",
      intro: "Rien n'a été testé : voici le protocole prévu.",
      items: [
        { title: "Test de 5 secondes", body: "Montrer la vue agence et demander quel projet pose problème." },
        { title: "Tests de tâches", body: "Réassigner une tâche, trouver une demande client en attente — mesurer les erreurs." },
        { title: "Entretiens", body: "Cinq responsables d'agence, pour vérifier que les personas tiennent." },
      ],
    },
    {
      type: "list",
      id: "limits",
      label: "08 — Limites & leçons",
      title: "Un concept, pas un produit.",
      items: [
        { title: "Pas de données réelles", body: "Les seuils de risque devraient être calibrés sur de vrais historiques de projets." },
        { title: "Intégrations ignorées", body: "Un vrai Nexus devrait se brancher sur les outils existants plutôt que les remplacer." },
        { title: "Leçon", body: "Concevoir un tableau de bord commence par la liste des décisions qu'il doit permettre." },
      ],
    },
  ],
};
