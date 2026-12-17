import type { ProjectContent } from "@/content/types";

export const fr: ProjectContent = {
  title: "LocalFlow",
  category: "SEO · Marketing digital · Stratégie de site",
  summary:
    "Une méthode complète de visibilité locale, appliquée à un atelier de réparation de vélos fictif à Vevey. Audit, mots-clés, structure, technique, contenu et conversion.",
  designation: "Concept personnel — 2026",
  headline: "Être trouvé, puis être choisi.",
  intro:
    "LocalFlow est la méthode que j'applique au référencement local, montrée de bout en bout sur un cas fictif : « Atelier Rouage », un réparateur de vélos à Vevey. Elle vient de ma pratique du SEO en agence et en freelance ; le client et les données sont inventés pour l'exercice.",
  brief: {
    problem: "Un bon artisan, un site soigné mais invisible : il n'apparaît pas quand on cherche « réparation vélo Vevey ».",
    role: "Toute la méthode : audit, mots-clés, structure du site, technique, SEO local, contenus et conversion.",
    result: "Une méthode réutilisable, montrée sur un cas fictif, avec les indicateurs à suivre. Aucune position Google n'est promise.",
  },
  seoDescription:
    "Méthode complète de SEO local, appliquée à un atelier de vélos fictif à Vevey : audit, mots-clés, structure, technique, contenu, conversion.",
  facts: [
    { label: "Rôle", value: "Stratégie SEO, architecture, UX de conversion" },
    { label: "Nature", value: "Concept personnel — entreprise fictive" },
    { label: "Méthode", value: "Audit → mots-clés → structure → technique → contenu → conversion" },
    { label: "Outils", value: "Search Console · PageSpeed Insights · Google Business Profile · tableur" },
  ],
  blocks: [
    {
      type: "note",
      id: "concept",
      tone: "hypothetical",
      text: "Atelier Rouage n'existe pas. Volumes de recherche, positions et constats d'audit sont fictifs et servent uniquement à illustrer la méthode.",
    },
    {
      type: "statement",
      id: "problem",
      text: "Un bon artisan, un site vitrine joli mais invisible : il n'apparaît pas quand quelqu'un cherche « réparation vélo Vevey ».",
    },
    {
      type: "list",
      id: "audit",
      label: "01 — Méthode d'audit",
      title: "Six angles, toujours dans le même ordre.",
      items: [
        { title: "Indexation", body: "Les pages importantes sont-elles connues de Google ? Sitemap, robots.txt, balises canonical." },
        { title: "Technique", body: "Vitesse, Core Web Vitals, mobile, HTTPS, erreurs 404 et redirections." },
        { title: "On-page", body: "Titres, méta-descriptions, hiérarchie des Hn, textes alternatifs, maillage interne." },
        { title: "Contenu", body: "Le site répond-il aux questions réelles des clients ? Pages minces, doublons." },
        { title: "Présence locale", body: "Fiche Google Business Profile, cohérence nom-adresse-téléphone, avis." },
        { title: "Concurrence", body: "Qui apparaît à la place, et pourquoi ?" },
      ],
    },
    {
      type: "table",
      id: "findings",
      label: "02 — Constats (fictifs)",
      title: "Ce que l'audit révélerait.",
      columns: ["Constat", "Impact", "Priorité"],
      rows: [
        ["Une seule page pour tous les services", "Aucune page ne correspond à une recherche précise", "Haute"],
        ["Titre de page « Accueil »", "Aucun signal de service ni de lieu", "Haute"],
        ["Fiche Google non revendiquée", "Absent du pack local (carte)", "Haute"],
        ["Images de 4 Mo non compressées", "Chargement lent sur mobile", "Moyenne"],
        ["Numéro de téléphone en image", "Non cliquable, illisible pour Google", "Moyenne"],
      ],
      hypothetical: true,
    },
    {
      type: "table",
      id: "keywords",
      label: "03 — Mots-clés & intention",
      title: "Chercher l'intention, pas seulement le volume.",
      columns: ["Requête", "Intention", "Volume (fictif)", "Page cible"],
      rows: [
        ["réparation vélo vevey", "Transactionnelle locale", "≈ 90 / mois", "Service — Réparation"],
        ["atelier vélo près de moi", "Transactionnelle locale", "≈ 140 / mois", "Accueil + fiche Google"],
        ["révision vélo électrique prix", "Commerciale", "≈ 50 / mois", "Service — E-bike"],
        ["changer chaîne vélo", "Informationnelle", "≈ 210 / mois", "Article de blog"],
        ["crevaison vélo que faire", "Informationnelle", "≈ 70 / mois", "Article de blog"],
      ],
      caption: "Une requête informationnelle ne se traite pas avec une page de vente : elle mérite un article qui aide, puis propose l'atelier.",
      hypothetical: true,
    },
    { type: "visual", id: "serp", visual: "localflow-serp", caption: "Objectif : apparaître dans le pack local et dans les résultats naturels, avec un extrait qui donne envie de cliquer.", wide: true },
    {
      type: "flow",
      id: "structure-flow",
      label: "04 — Structure du site",
      title: "Une page par intention.",
      steps: [
        { title: "Accueil", body: "Service + lieu + preuve." },
        { title: "Services", body: "Réparation, révision, e-bike." },
        { title: "Tarifs", body: "Transparence = conversion." },
        { title: "Blog", body: "Réponses aux questions." },
        { title: "Contact", body: "Carte, horaires, appel." },
      ],
    },
    { type: "visual", id: "structure", visual: "localflow-structure", caption: "Arborescence et maillage interne : chaque article renvoie vers le service qui résout le problème." },
    {
      type: "code",
      id: "onpage",
      label: "05 — On-page & technique",
      title: "Des balises qui disent quoi et où.",
      filename: "app/services/reparation/page.tsx",
      language: "tsx",
      code: `export const metadata = {
  title: "Réparation de vélos à Vevey — Atelier Rouage",
  description:
    "Crevaison, freins, dérailleur : réparation de tous vélos à Vevey, " +
    "souvent le jour même. Devis gratuit, prix affichés.",
  alternates: { canonical: "https://atelier-rouage.ch/services/reparation" },
};

// Données structurées LocalBusiness (JSON-LD)
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BicycleStore",
  name: "Atelier Rouage",
  address: { "@type": "PostalAddress", addressLocality: "Vevey", addressCountry: "CH" },
  openingHours: "Tu-Sa 09:00-18:30",
};`,
      caption: "Exemple fictif. Le titre combine service et lieu ; la description vend ; les données structurées décrivent l'entreprise sans ambiguïté.",
    },
    {
      type: "list",
      id: "local",
      label: "06 — SEO local",
      title: "La fiche Google compte autant que le site.",
      items: [
        { title: "Fiche complète", body: "Catégorie principale exacte, horaires, photos réelles de l'atelier, services listés." },
        { title: "Cohérence NAP", body: "Même nom, même adresse, même téléphone partout : site, fiche, annuaires." },
        { title: "Avis authentiques", body: "Demander un avis après chaque réparation, y répondre. Jamais d'avis achetés ou rédigés." },
      ],
    },
    {
      type: "list",
      id: "content",
      label: "07 — Stratégie de contenu",
      title: "Répondre aux questions avant qu'on les pose.",
      items: [
        { title: "Un article par question fréquente", body: "Crevaison, entretien de chaîne, réglage des freins — utile même pour ceux qui réparent eux-mêmes." },
        { title: "Saisonnalité", body: "Révision de printemps en mars, éclairage en octobre." },
        { title: "Rythme réaliste", body: "Deux articles par mois tenus dans la durée valent mieux que dix en une semaine." },
      ],
    },
    {
      type: "list",
      id: "conversion",
      label: "08 — Conversion",
      title: "Le SEO amène, le design convertit.",
      items: [
        { title: "Appeler en un geste", body: "Bouton d'appel fixe sur mobile, numéro en texte cliquable." },
        { title: "Prix affichés", body: "Des fourchettes de prix rassurent et filtrent les demandes." },
        { title: "Réserver un créneau", body: "Un formulaire de trois champs plutôt qu'un long questionnaire." },
      ],
    },
    {
      type: "table",
      id: "kpis",
      label: "09 — Résultats attendus",
      title: "Ce qui serait mesuré, sans promettre de chiffres.",
      columns: ["Indicateur", "Source", "Pourquoi"],
      rows: [
        ["Impressions sur requêtes locales", "Search Console", "La visibilité progresse-t-elle ?"],
        ["Appels et itinéraires depuis la fiche", "Google Business Profile", "La visibilité devient-elle des visites ?"],
        ["Clics sur « Appeler »", "Événement analytique", "Le site convertit-il ?"],
      ],
      hypothetical: true,
    },
    {
      type: "list",
      id: "limits",
      label: "10 — Limites & leçons",
      title: "Le SEO n'est jamais garanti.",
      items: [
        { title: "Aucune position promise", body: "Personne ne contrôle les résultats de Google. La méthode augmente les chances, elle ne les garantit pas." },
        { title: "Données fictives", body: "Les volumes réels seraient mesurés avec des outils dédiés avant toute décision." },
        { title: "Leçon", body: "Le meilleur levier local est souvent la fiche Google, pas une nouvelle page." },
      ],
    },
  ],
};
