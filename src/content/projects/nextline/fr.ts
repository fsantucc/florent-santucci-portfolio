import type { ProjectContent } from "@/content/types";

export const fr: ProjectContent = {
  title: "NextLine",
  category: "Entrepreneuriat · Web design · Stratégie digitale",
  summary:
    "Créer une agence web sans références à montrer — et en faire un argument. Offre, identité, site et référencement local, construits à deux.",
  designation: "Projet réel — 2026",
  headline: "Inspirer confiance avant d'avoir un portfolio.",
  intro:
    "NextLine est l'agence web que j'ai cofondée avec Maxim Dutruel en région lausannoise. Elle crée des sites pour les PME, les indépendants et les commerces de Suisse romande. Cette étude de cas raconte comment nous l'avons construite — sans inventer une seule référence.",
  brief: {
    problem: "Convaincre des PME de confier leur site à une agence qui n'a encore aucune réalisation à montrer.",
    role: "Cofondateur et directeur de la stratégie digitale : offre, positionnement, SEO local et contenus. Le site a été conçu et développé à deux, avec Maxim Dutruel.",
    result: "nextline.ch en ligne, une offre à CHF 100.– par mois et un premier client décroché en novembre 2026, par téléphone.",
  },
  seoDescription:
    "Comment nous avons lancé NextLine, agence web lausannoise, sans référence à montrer : offre à CHF 100.–/mois, transparence, site et SEO local.",
  facts: [
    { label: "Rôle", value: "Cofondateur & directeur de la stratégie digitale" },
    { label: "Création", value: "10 octobre 2026" },
    { label: "Équipe", value: "Maxim Dutruel & Florent Santucci — tout fait à deux" },
    { label: "Périmètre", value: "Offre, identité, UX/UI, développement, SEO" },
    { label: "Stack", value: "Next.js · React · TypeScript · Tailwind CSS · Vercel · Resend" },
  ],
  blocks: [
    {
      type: "note",
      id: "verified",
      tone: "verified",
      text: "Toutes les informations de cette page proviennent de nextline.ch et de notre travail effectif. NextLine vient de se lancer : il n'y a pas encore de réalisation publiée, ni de chiffres à annoncer.",
    },
    {
      type: "text",
      id: "context",
      label: "01 — Contexte",
      title: "Deux indépendants, une agence, un marché encombré.",
      body: [
        "Maxim et moi étions déjà à notre compte avant de nous rencontrer à l'École 42 de Lausanne. Lui dirige les projets web, moi la stratégie digitale. En octobre 2026, nous avons créé NextLine pour les petites structures de la région lausannoise : Lausanne, Renens et Prilly d'abord, puis toute la Suisse romande, avec des rendez-vous en personne.",
        "Le marché est plein d'agences établies, de freelances et de constructeurs de sites en libre-service. Arriver sans historique impose de se distinguer autrement.",
      ],
    },
    {
      type: "statement",
      id: "problem",
      text: "Problème : comment convaincre une PME de confier son site à une agence qui n'a encore aucun projet à montrer ?",
    },
    {
      type: "list",
      id: "objectives",
      label: "02 — Objectifs",
      title: "Ce que le projet devait accomplir.",
      items: [
        { title: "Une offre lisible", body: "Un prix compréhensible en une seconde, sans devis opaque." },
        { title: "La confiance par la transparence", body: "Remplacer les références absentes par des engagements vérifiables." },
        { title: "Être trouvé localement", body: "Apparaître quand quelqu'un cherche une agence web près de Lausanne." },
        { title: "Un site qui prouve", body: "Rapide, accessible et bien référencé : le site est notre première démonstration." },
      ],
    },
    {
      type: "text",
      id: "audience",
      label: "03 — Public cible",
      title: "Des indépendants, des PME et des commerces.",
      body: [
        "Des gens qui ont besoin d'un site professionnel sans avoir le temps ni l'envie de gérer la technique : artisans, cabinets, boutiques, petites entreprises de services.",
        "Leur principale crainte n'est pas le design. C'est l'engagement : un gros montant d'entrée, un contrat long, un site dont ils ne seraient pas propriétaires.",
      ],
    },
    {
      type: "text",
      id: "role",
      label: "04 — Mon rôle",
      title: "Construit à deux, puis chacun son rôle.",
      body: [
        "Nous avons construit NextLine ensemble, du premier croquis à la mise en ligne : l'offre, l'identité, l'architecture du site, le design, le développement et le référencement. Aucune partie n'a été réalisée seul, et je ne la présenterai pas autrement.",
        "Mon titre de directeur de la stratégie digitale recouvre l'offre, le positionnement, le SEO local et les contenus. Auprès des clients, je m'occupe du premier contact, de la stratégie, du référencement et de la publicité ; Maxim, du design, du développement, de la mise en ligne et de la maintenance.",
      ],
    },
    {
      type: "list",
      id: "assumptions",
      label: "05 — Hypothèses",
      title: "Nos hypothèses de départ — pas une étude.",
      intro: "Nous n'avons pas mené de recherche utilisateur formelle. Voici les hypothèses qui ont guidé nos décisions, à valider avec les premiers clients.",
      items: [
        { title: "Coût prévisible", body: "Une petite structure préfère un montant mensuel fixe à un gros devis ponctuel." },
        { title: "Peur de l'enfermement", body: "Pouvoir partir à tout moment, avec son site, rassure plus qu'une remise." },
        { title: "Recherche locale", body: "Le premier contact passe souvent par une recherche Google avec un nom de ville." },
      ],
    },
    {
      type: "list",
      id: "strategy",
      label: "06 — Stratégie",
      title: "Transformer l'absence d'historique en argument.",
      items: [
        {
          title: "CHF 100.– par mois",
          body: "Sans engagement ni frais de démarrage. Hébergement, maintenance 7j/7 et modifications compris. Une offre de lancement limitée à dix places, au prix bloqué à vie tant que l'abonnement continue.",
        },
        {
          title: "Le client est propriétaire",
          body: "Le nom de domaine est acheté à son nom, le site lui appartient et le code lui est remis s'il arrête.",
        },
        {
          title: "Honnêteté affichée",
          body: "Le site dit clairement que NextLine débute : pas d'années d'expérience inventées, pas de logos empruntés, pas de première place Google promise.",
        },
        {
          title: "Le sur-mesure en parallèle",
          body: "Pour les projets plus ambitieux : devis individuel, cahier des charges écrit, livraison par étapes.",
        },
        {
          title: "Aller chercher les clients",
          body: "Plutôt que d'attendre que Google nous trouve, nous appelons directement les entreprises de la région. C'est ainsi qu'est venu notre premier client.",
        },
      ],
    },
    {
      type: "flow",
      id: "process",
      label: "07 — Processus",
      title: "Le parcours client, en six étapes.",
      steps: [
        { title: "Appel découverte", body: "30 minutes pour comprendre l'activité." },
        { title: "Proposition écrite", body: "Périmètre, prix, délais, inclus et exclus." },
        { title: "Structure & maquette", body: "Pages, contenus, maquette validée." },
        { title: "Développement", body: "Intégration, mobile, vitesse, SEO." },
        { title: "Mise en ligne", body: "Domaine, sécurité, formulaires vérifiés." },
        { title: "Suivi", body: "Maintenance, mises à jour, évolutions." },
      ],
      caption: "Processus publié sur nextline.ch — livraison en 2 à 3 semaines selon la préparation des contenus.",
    },
    {
      type: "flow",
      id: "userflow",
      label: "08 — Parcours visiteur",
      title: "De la recherche Google au premier message.",
      steps: [
        { title: "Recherche locale" },
        { title: "Accueil : promesse + prix" },
        { title: "Offre CHF 100.–" },
        { title: "FAQ : engagement, propriété" },
        { title: "Appel ou WhatsApp" },
      ],
    },
    {
      type: "text",
      id: "mobile",
      label: "09 — Mobile",
      title: "Sur téléphone, l'essentiel d'abord.",
      body: [
        "La hiérarchie reste la même à toutes les tailles : promesse, offre, preuve par la transparence, contact.",
        "Sur téléphone, le premier écran garde la promesse, les deux boutons et les deux interlocuteurs. Une barre fixe en bas d'écran rappelle le prix et permet de réserver un appel à tout moment.",
      ],
    },
    {
      type: "visual",
      id: "mobile-shot",
      visual: "nextline-mobile",
      caption: "L'accueil de nextline.ch sur téléphone — capture du 16 décembre 2026.",
    },
    {
      type: "text",
      id: "design",
      label: "10 — Design",
      title: "Précision, progrès, clarté.",
      body: [
        "En décembre 2026, NextLine a changé d'identité : un fond clair presque blanc, une encre presque noire et un seul accent, le violet #6B46FF. Un thème clair unique, sans mode sombre : la lisibilité d'abord.",
        "Le logo est un N en deux pièces qui s'emboîtent ; sous le héros, une ligne violette monte d'une marche. Les sections alternent les fonds clairs, avec des chiffres sourcés, des prix écrits et des engagements vérifiables.",
        "Un détail en forme de composant de code — <Site client mobile référencé accessible /> — résume l'offre dans le langage de ceux qui la fabriquent.",
      ],
      aside: "Identité NextLine — volontairement distincte de ce portfolio.",
    },
    {
      type: "visual",
      id: "offer",
      visual: "nextline-offer",
      caption: "L'offre de lancement et le sur-mesure, côte à côte, sur nextline.ch — capture du 16 décembre 2026.",
    },
    {
      type: "text",
      id: "tech",
      label: "11 — Approche technique",
      title: "La stack que nous vendons est celle que nous utilisons.",
      body: [
        "Next.js avec l'App Router, React, TypeScript et Tailwind CSS, déployés sur Vercel. Les formulaires passent par Resend. Google Search Console et Google Business Profile complètent le dispositif.",
        "Quatre engagements techniques sont affichés : chargement rapide, référencement, accessibilité et sécurité. Ce sont aussi nos critères d'acceptation.",
      ],
    },
    {
      type: "visual",
      id: "stack",
      visual: "nextline-stack",
      caption: "Les quatre engagements techniques affichés sur nextline.ch — capture du 16 décembre 2026.",
    },
    {
      type: "text",
      id: "local",
      label: "12 — SEO local",
      title: "Une présence par ville, sans pages dupliquées.",
      body: [
        "Le référencement vise d'abord Lausanne, Renens et Prilly, puis la Suisse romande. Chaque contenu local a une raison d'exister, plutôt que des pages clonées qui changent seulement le nom de la ville.",
        "Un blog alimente régulièrement le site en contenus utiles pour nos clients potentiels.",
      ],
    },
    {
      type: "note",
      id: "results",
      tone: "verified",
      text: "Résultats : un premier client décroché en novembre 2026, par prospection téléphonique. Pas encore de chiffres de trafic ou de conversion : aucun ne sera publié avant d'avoir été mesuré.",
    },
    {
      type: "list",
      id: "limits",
      label: "13 — Limites",
      title: "Ce qui reste à prouver.",
      items: [
        { title: "Pas encore de réalisations", body: "La section Réalisations du site attend ses premiers projets." },
        { title: "Un site en français", body: "Logique pour la cible, mais une version anglaise ou allemande pourra suivre." },
        { title: "Un modèle à valider", body: "L'abonnement doit encore prouver sa rentabilité à l'échelle." },
      ],
    },
    {
      type: "list",
      id: "lessons",
      label: "14 — Ce que j'en retiens",
      title: "Entreprendre, c'est concevoir aussi l'offre.",
      items: [
        { title: "Le prix est une interface", body: "Une offre claire fait autant pour la conversion qu'un bon design." },
        { title: "La transparence se design", body: "Dire ce qu'on n'a pas encore est une décision de contenu, pas une faiblesse." },
        { title: "À deux, on va plus loin", body: "Construire avec un associé oblige à expliquer et à défendre chaque choix." },
      ],
    },
  ],
};
