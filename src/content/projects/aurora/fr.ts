import type { ProjectContent } from "@/content/types";

export const fr: ProjectContent = {
  title: "Aurora Studio",
  category: "Web design · UX/UI · Creative development",
  summary:
    "Identité et site pour un studio de création fictif. Une direction artistique bâtie sur une idée : le travail du studio se révèle comme une lumière d'aube.",
  designation: "Concept personnel — 2026",
  headline: "Un site qui s'efface devant le travail qu'il montre.",
  intro:
    "Aurora est un studio de création imaginaire, installé à Genève, qui travaille pour des marques culturelles et des maisons indépendantes. J'en ai conçu l'identité, l'architecture et le site, comme si le brief était réel.",
  brief: {
    problem: "Les sites de studios se ressemblent tous. Comment exprimer une sensibilité sans voler la vedette aux projets ?",
    role: "Direction artistique, architecture, wireframes, interface responsive et concept de développement, pour un client imaginaire.",
    result: "Une identité et un site conçus de bout en bout, avec un budget de performance. Sans vrais utilisateurs ni vrais projets : les limites sont listées.",
  },
  facts: [
    { label: "Rôle", value: "Direction artistique, UX/UI, concept de développement" },
    { label: "Nature", value: "Concept personnel — client fictif" },
    { label: "Livrables", value: "Identité, architecture, wireframes, UI responsive, composants" },
    { label: "Outils", value: "Figma · Next.js (concept) · CSS" },
  ],
  blocks: [
    {
      type: "note",
      id: "concept",
      tone: "hypothetical",
      text: "Aurora Studio n'existe pas. Le brief, les personas et les contenus ont été écrits pour l'exercice. Aucune donnée de recherche réelle n'est présentée.",
    },
    {
      type: "statement",
      id: "problem",
      text: "Les sites de studios se ressemblent : grille de vignettes, gros titre, effets au survol. Comment exprimer une sensibilité sans voler la vedette aux projets ?",
    },
    {
      type: "text",
      id: "context",
      label: "01 — Contexte & objectifs",
      title: "Un brief imaginé, mais exigeant.",
      body: [
        "Le studio fictif veut attirer des commandes plus ambitieuses. Son site actuel, imaginaire lui aussi, le présente comme une agence généraliste.",
        "Objectifs : affirmer une signature reconnaissable, mettre les projets au premier plan, rendre la prise de contact évidente et garder un site rapide malgré des images lourdes.",
      ],
    },
    { type: "visual", id: "identity", visual: "aurora-identity", caption: "Identité : un logotype en serif, des lignes d'horizon qui se courbent, une palette nocturne.", wide: true },
    {
      type: "text",
      id: "branding",
      label: "02 — Direction de marque",
      title: "L'aube, pas l'aurore boréale.",
      body: [
        "Le nom invitait au cliché : dégradés vert-violet et ciels étoilés. J'ai préféré l'idée de l'aube — le moment où les formes apparaissent. Le site est nocturne, et les projets sont la lumière.",
        "Typographie : un serif à fort contraste pour la voix du studio, un grotesque neutre pour l'information. Un seul accent, un vert pâle, utilisé avec parcimonie.",
      ],
    },
    {
      type: "personas",
      id: "personas",
      label: "03 — Proto-personas (fictifs)",
      title: "Pour qui le site est conçu.",
      personas: [
        {
          name: "Claire, 41 ans",
          role: "Responsable de la communication d'un musée",
          need: "Évaluer en quelques minutes si le studio a déjà travaillé dans la culture.",
          frustration: "Les portfolios qui cachent le contexte derrière de jolies images.",
        },
        {
          name: "Malik, 34 ans",
          role: "Fondateur d'une marque de mode indépendante",
          need: "Sentir une sensibilité, puis savoir comment démarrer un projet.",
          frustration: "Les formulaires de contact qui ressemblent à un appel d'offres.",
        },
      ],
    },
    {
      type: "flow",
      id: "ia",
      label: "04 — Architecture de l'information",
      title: "Cinq entrées, pas une de plus.",
      steps: [
        { title: "Accueil", body: "Un manifeste, trois projets." },
        { title: "Travaux", body: "Index filtrable." },
        { title: "Projet", body: "Récit visuel, crédits." },
        { title: "Studio", body: "Équipe, approche." },
        { title: "Contact", body: "Un formulaire court." },
      ],
    },
    {
      type: "wireframes",
      id: "wireframes",
      label: "05 — Wireframes",
      title: "Les images d'abord, le texte en contrepoint.",
      frames: [
        { name: "Accueil", layout: "landing" },
        { name: "Index des travaux", layout: "list" },
        { name: "Projet", layout: "detail" },
        { name: "Mobile", layout: "mobile" },
      ],
    },
    { type: "visual", id: "home", visual: "aurora-home", caption: "Page d'accueil — l'index des projets devient une liste de lignes ; le survol révèle une image.", wide: true },
    {
      type: "list",
      id: "components",
      label: "06 — Composants interactifs",
      title: "Peu d'effets, chacun justifié.",
      items: [
        { title: "Index révélé", body: "Au survol d'une ligne, l'image du projet se lève comme le jour. Au clavier, le focus produit le même effet." },
        { title: "Lumière de curseur", body: "Un halo très doux suit le pointeur sur le fond nocturne. Désactivé sur mobile et en mouvement réduit." },
        { title: "Transitions de projet", body: "L'image de la liste devient l'en-tête de la page projet, pour garder le fil." },
      ],
    },
    { type: "visual", id: "mobile", visual: "aurora-mobile", caption: "Version mobile : l'index devient une pile verticale, sans dépendre du survol." },
    {
      type: "text",
      id: "tech",
      label: "07 — Concept de développement",
      title: "Un budget de performance, comme un budget de mise en page.",
      body: [
        "Concept prévu en Next.js : pages projets générées statiquement, images servies en AVIF ou WebP aux bonnes dimensions, chargement différé hors écran.",
        "Un budget de mouvement : une seule animation majeure par écran, des transitions courtes et aucune animation qui bloque la lecture.",
      ],
    },
    {
      type: "list",
      id: "outcomes",
      label: "08 — Résultats attendus",
      title: "Ce que je mesurerais si le studio existait.",
      intro: "Hypothèses à vérifier : aucun chiffre n'est avancé.",
      items: [
        { title: "Temps passé sur les projets", body: "Les visiteurs ouvrent-ils plus d'une étude de cas ?" },
        { title: "Qualité des demandes", body: "Le formulaire court attire-t-il des projets plus ciblés ?" },
        { title: "Performance", body: "LCP sous 2,5 s sur mobile malgré des visuels plein écran." },
      ],
    },
    {
      type: "list",
      id: "limits",
      label: "09 — Limites & leçons",
      title: "Ce que l'exercice ne prouve pas.",
      items: [
        { title: "Pas de vrais utilisateurs", body: "Les personas sont des hypothèses. Il faudrait au moins cinq entretiens pour les confirmer." },
        { title: "Pas de vrais projets", body: "Les visuels sont des compositions de démonstration ; une vraie direction artistique dépend du travail réel du studio." },
        { title: "Leçon", body: "Résister au cliché d'un nom est souvent la meilleure décision de marque." },
      ],
    },
  ],
};
