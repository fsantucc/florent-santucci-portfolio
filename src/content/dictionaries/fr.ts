/**
 * Textes d'interface — FRANÇAIS (langue par défaut).
 * La structure de ce fichier définit le type `Dictionary` :
 * en.ts doit contenir exactement les mêmes clés.
 * Typographie : espace insécable avant : ; ? ! et à l'intérieur des guillemets « ».
 */
const fr = {
  meta: {
    /** Titre professionnel : le même partout (accueil, données structurées). */
    jobTitle: "Designer UX/UI & stratégie digitale",
    ogAlt: "Florent Santucci — Trier le complexe. Dessiner l'essentiel.",
    caseSuffix: "étude de cas",
  },
  /** Titres et descriptions des moteurs de recherche, page par page (≈ 60 / 155 caractères). */
  seo: {
    home: {
      title: "Florent Santucci — Designer UX/UI & stratégie digitale",
      description:
        "Designer UX/UI et stratégie digitale en Suisse romande, cofondateur de l'agence web NextLine : interfaces, sites, référencement. Projets et compétences.",
    },
    work: {
      title: "Projets UX/UI, web, SEO et Python",
      description:
        "Six études de cas : l'agence NextLine et le jeu PyCraft, deux projets réels, puis quatre concepts UX/UI, SEO local, SaaS et Python, démarche complète.",
    },
    about: {
      title: "À propos : designer UX/UI et NextLine",
      description:
        "Designer UX/UI titulaire d'un bachelor, stratégie digitale et SEO, quatre certifications Google. Cofondateur de NextLine, au cursus de l'École 42 Lausanne.",
    },
    expertise: {
      title: "Expertise : UX/UI, web, SEO et code",
      description:
        "Design UX/UI, création de sites, SEO technique et local, programmation en C et Python : chaque compétence renvoie au projet qui la démontre.",
    },
    playground: {
      title: "Playground : code créatif et École 42",
      description:
        "Expériences et projets en cours : le tri en Canvas de ce site, push_swap, get_next_line, ft_printf, libft et un outil Python.",
    },
    contact: {
      title: "Contact et projets de site",
      description:
        "Un projet de site ou de référencement ? Passez par NextLine, l'agence que j'ai cofondée. Pour tout le reste, écrivez-moi : je réponds personnellement.",
    },
  },
  nav: {
    home: "Accueil",
    work: "Projets",
    about: "À propos",
    expertise: "Expertise",
    playground: "Playground",
    contact: "Contact",
    nextline: "NextLine",
    menu: "Menu",
    close: "Fermer",
    skip: "Aller au contenu",
    primary: "Navigation principale",
    switchLabel: "Read this page in English",
    switchShort: "EN",
    current: "FR",
  },
  common: {
    real: "Projet réel",
    concept: "Concept personnel",
    readCase: "Lire l'étude de cas",
    viewAll: "Tous les projets",
    external: "ouvre un nouvel onglet",
    previous: "Projet précédent",
    next: "Projet suivant",
    hypothetical: "Données fictives",
    hypotheticalLong: "Données illustratives et fictives — elles servent à montrer la méthode, pas un résultat.",
    verified: "Vérifié",
    year: "Année",
    status: "Statut",
    email: "E-mail",
    copy: "Copier",
    copied: "Copié",
  },
  categories: {
    uxui: "UX/UI Design",
    web: "Web Design",
    marketing: "Marketing digital",
    seo: "SEO",
    dev: "Développement",
    programming: "Programmation",
    experiments: "Expériences",
  },
  hero: {
    meta: ["Designer UX/UI", "Stratégie digitale", "Région lausannoise, CH"],
    headline: ["Trier le complexe.", "Dessiner l'essentiel."],
    intro:
      "Designer UX/UI, je conçois des sites clairs et je fais en sorte qu'on les trouve : interfaces, référencement, stratégie digitale. Avec Maxim Dutruel, j'ai cofondé NextLine, l'agence qui les réalise pour les indépendants et les PME de Suisse romande.",
    ctaWork: "Voir les projets",
    ctaNextline: "Votre site avec NextLine",
    scroll: "Défiler",
    signatureDescription:
      "Élément visuel : un champ de colonnes métalliques qui se trient sous vos yeux, puis se désordonnent au passage du curseur et se trient à nouveau.",
    shuffle: "Mélanger",
    sorting: "tri en cours",
    sorted: "trié",
    swaps: "échanges",
  },
  intro: {
    label: "Approche",
    title: "Le design et la technique ne sont pas deux métiers séparés.",
    body: [
      "Une interface est une promesse. Le code est ce qui permet de la tenir. Entre les deux, il y a des utilisateurs, des contraintes techniques, du référencement et des objectifs concrets.",
      "J'ai été formé au design UX/UI, j'ai travaillé sur des dizaines de sites, et j'apprends aujourd'hui la programmation en profondeur à l'École 42. C'est cet ensemble que j'aime penser.",
    ],
    pillars: [
      { title: "Design", body: "Comprendre les besoins, structurer, dessiner des interfaces claires." },
      { title: "Technique", body: "Savoir ce qui est réalisable, et comment cela se construit." },
      { title: "Programmation", body: "C et Python : logique, algorithmes, automatisation." },
      { title: "Stratégie digitale", body: "SEO, conversion, visibilité — un site doit être trouvé." },
      { title: "Entrepreneuriat", body: "Cofondateur de NextLine : penser offre, prix et clients." },
    ],
  },
  methods: {
    label: "Méthodes",
    lines: ["Le SEO construit.", "Le SEA accélère.", "Le SEM orchestre."],
    keyboard: "Tapez S·E·O, S·E·A ou S·E·M n'importe où sur cette page : la méthode s'ouvre, étape par étape.",
    touch: "Touchez une méthode pour l'ouvrir, étape par étape.",
    open: "Ouvrir",
    loading: "Ouverture…",
    items: [
      {
        id: "seo",
        name: "SEO",
        label: "Méthode SEO",
        title: "Construire une visibilité organique durable.",
        line: "Une stratégie SEO ne commence pas par des mots-clés : elle commence par une analyse.",
        meta: "10 étapes · 3 min",
        openLabel: "la méthode SEO",
      },
      {
        id: "sea",
        name: "SEA",
        label: "Méthode SEA",
        title: "Accélérer l'acquisition grâce à la publicité.",
        line: "Comment je transforme un budget publicitaire en acquisition rentable.",
        meta: "11 étapes · 4 min",
        openLabel: "la méthode SEA",
      },
      {
        id: "sem",
        name: "SEM",
        label: "Méthode SEM",
        title: "Orchestrer les deux pour développer la croissance.",
        line: "SEO et SEA sont deux leviers. Comment les faire travailler ensemble ?",
        meta: "10 étapes · 4 min",
        openLabel: "la méthode SEM",
      },
    ],
  },
  selected: {
    label: "Projets choisis",
    title: "Six projets, six façons de résoudre un problème.",
    note: "Deux projets réels, quatre concepts personnels — chacun est clairement identifié.",
  },
  expertise: {
    label: "Expertise",
    title: "Ce que je sais faire, et où le vérifier.",
    provenBy: "Démontré dans",
    cta: "Toute l'expertise",
    groups: {
      design: "Design",
      web: "Web",
      marketing: "Marketing",
      programming: "Programmation",
    },
  },
  contact: {
    label: "Contact",
    title: ["Un site,", "un projet,", "une idée ?"],
    body: "Pour un site ou du référencement, le plus rapide est NextLine : Maxim et moi répondons sous 24 heures ouvrables. Pour tout le reste, écrivez-moi directement.",
    ctaNextline: "Réserver un appel avec NextLine",
    forRecruiters: "Recruteur, partenaire",
    forClients: "Client",
    seeSkills: "Ce que je sais faire",
    seeNextline: "Découvrir nextline.ch",
  },
  footer: {
    colophon: "Composé en Archivo, Instrument et IBM Plex Mono. Construit avec Next.js, déployé sur Vercel.",
    index: "Index",
    information: "Informations",
    legal: "Mentions légales",
    privacy: "Confidentialité",
    accessibility: "Accessibilité",
    rights: "Tous droits réservés.",
    hint: "astuce : tapez « sort » n'importe où",
  },
  workPage: {
    title: "Projets",
    intro:
      "Deux projets réels et quatre concepts personnels. Les concepts sont des exercices auto-initiés : aucun client, aucun résultat commercial inventé — seulement la démarche, montrée en entier.",
    filterLabel: "Filtrer par discipline",
    all: "Tout",
    countOne: "projet",
    countMany: "projets",
    empty: "Aucun projet dans cette catégorie pour le moment.",
  },
  casePage: {
    contents: "Sommaire",
    summaryLabel: "En 30 secondes",
    summaryProblem: "Problème",
    summaryRole: "Mon rôle",
    summaryResult: "Résultat",
    liveTitle: "Le site nextline.ch",
    liveBadge: "En direct",
    liveBadgeStatic: "Capture",
    liveLoad: "Explorer le site en direct",
    liveOpen: "Ouvrir",
    liveHint: "Le vrai site, pas une capture : faites défiler à l'intérieur de la fenêtre.",
    liveHintPoster: "Capture du {date}. Le bouton charge le vrai site dans la fenêtre.",
    liveHintStatic: "Capture de l'accueil de nextline.ch, prise le {date}.",
    videoPlay: "Lecture",
    videoPause: "Pause",
    videoBadge: "Vidéo",
  },
  aboutPage: {
    title: "À propos",
    lead: "Je m'appelle Florent Santucci. Je conçois des interfaces, je construis des sites et j'apprends à programmer sérieusement — les trois à la fois, et c'est voulu.",
    portraitAlt: "Portrait de Florent Santucci",
    sections: [
      {
        label: "Métier",
        title: "Partir des besoins, pas de l'esthétique.",
        body: [
          "Titulaire d'un bachelor en UX/UI design, je conçois des interfaces et des sites en partant des besoins des gens plutôt que de l'esthétique : structurer avant de dessiner, puis défendre chaque décision de design.",
          "J'ai travaillé pour [Com'Si](https://agencecomsi.fr/), agence web à Aix-en-Provence, sur la création de sites et le référencement. Je réalise des sites de bout en bout — création, refonte, maquettes — et je fais en sorte qu'on les trouve : référencement on-page et off-page, suivi des performances.",
        ],
      },
      {
        label: "École 42",
        title: "Apprendre à programmer sans cours ni professeurs.",
        body: [
          "Je suis actuellement le cursus de l'École 42 à Lausanne. Pas de cours magistraux : des projets, des pairs et une correction automatique qui ne pardonne rien.",
          "J'y ai réécrit une partie de la bibliothèque standard du C (libft), ma propre printf, une lecture de fichier ligne par ligne (get_next_line) et un algorithme de tri sous contraintes (push_swap). C'est d'ailleurs ce dernier qui a inspiré le motif de ce site.",
        ],
      },
      {
        label: "NextLine",
        title: "Passer de designer à entrepreneur.",
        body: [
          "Avec Maxim Dutruel, rencontré à l'École 42, j'ai cofondé NextLine, une agence web en région lausannoise. Nous étions déjà tous deux à notre compte, et nous avons tout construit à deux : l'offre, l'identité, le site, le référencement.",
          "Mon rôle de directeur de la stratégie digitale m'oblige à penser au-delà de l'écran : à quel prix, pour qui, et comment un client nous trouve. Auprès des clients, je m'occupe du premier contact, de la stratégie, du référencement et de la publicité.",
        ],
      },
      {
        label: "Philosophie",
        title: "Une interface est une promesse. Le code permet de la tenir.",
        body: [
          "Je ne crois pas à la frontière entre ceux qui dessinent et ceux qui codent. Un bon produit numérique réunit une compréhension claire des utilisateurs, une identité forte, des interactions réfléchies, une vraie maîtrise technique et des objectifs concrets.",
          "J'utilise aussi les outils d'IA générative, comme ChatGPT et Claude, pour prototyper plus vite. Ils ne remplacent ni le jugement ni le goût : ils laissent plus de temps pour les deux.",
        ],
      },
    ],
    interestsLabel: "Centres d'intérêt professionnels",
    interests: [
      "Design systems",
      "Typographie",
      "SEO technique",
      "Code créatif",
      "Automatisation en Python",
      "IA générative comme outil de prototypage",
    ],
    languagesLabel: "Langues",
    certsLabel: "Diplôme et certifications",
    certsNote: "Certifications Google obtenues en 2026 sur Skillshop.",
    degree: "Diplôme",
  },
  expertisePage: {
    title: "Expertise",
    intro:
      "Quatre domaines, sans pourcentages ni étoiles : une compétence se prouve par des projets. Chaque ligne renvoie à l'endroit où elle est démontrée.",
    nothingYet: "Outil de maquettage et de prototypage",
  },
  playgroundPage: {
    title: "Playground",
    intro:
      "Un carnet de laboratoire. Des projets de l'École 42, du code créatif et des prototypes — certains finis, d'autres en cours. Chaque entrée indique sa nature.",
    kinds: { school: "Projet 42", personal: "Expérience personnelle", concept: "Prototype de concept" },
    kindsPlural: { school: "projets 42", personal: "expériences", concept: "prototype" },
    entries: "entrées",
    introLabel: "Carnet de laboratoire",
    scrollHint: "Défiler",
    mosaicLabel: "Les expériences, en mosaïque",
    tileCta: "Lire",
    listLabel: "Index",
    listTitle: "Le carnet, entrée par entrée.",
    liveLabel: "En direct",
    liveTitle: "Le champ de tri, en grand.",
    liveNote: "Le même code que l'en-tête de l'accueil : un vrai quicksort, échange par échange. « Mélanger » pour relancer.",
    categories: {
      "creative-coding": "Code créatif",
      python: "Python",
      c: "C",
      prototype: "Prototype",
      motion: "Motion",
      generative: "Génératif",
    },
  },
  /** Bandeau des certifications Google (accueil). */
  certs: {
    label: "Diplôme et certifications",
    degree: "Diplôme",
    link: "Le programme Google Skillshop",
    pause: "Pause",
    play: "Lecture",
  },
  contactPage: {
    title: "Contact",
    lead: "Pour un projet de site ou de référencement, le plus rapide est NextLine. Pour tout le reste : un e-mail, ou ce formulaire qui arrive directement dans ma boîte.",
    leadNoForm: "Pour un projet de site ou de référencement, le plus rapide est NextLine. Pour tout le reste, un e-mail suffit : je réponds personnellement.",
    elsewhere: "Ailleurs",
    nextline: {
      label: "Un projet de site ?",
      body: "NextLine, l'agence que j'ai cofondée avec Maxim Dutruel, répond sous 24 heures ouvrables.",
      cta: "Réserver un appel gratuit",
      site: "Découvrir nextline.ch",
    },
    otherLabel: "Pour tout le reste",
  },
  form: {
    name: "Nom",
    email: "E-mail",
    subject: "Sujet",
    message: "Message",
    namePlaceholder: "Camille Martin",
    emailPlaceholder: "camille@exemple.ch",
    subjectPlaceholder: "Une collaboration, une question, une invitation…",
    messagePlaceholder: "Quelques lignes sur votre demande.",
    submit: "Envoyer",
    sending: "Envoi…",
    required: "obligatoire",
    privacy: "Vos données servent uniquement à vous répondre. Voir la politique de confidentialité.",
    errors: {
      name: "Indiquez votre nom (2 caractères minimum).",
      email: "Indiquez une adresse e-mail valide.",
      subject: "Indiquez un sujet (3 caractères minimum).",
      message: "Votre message doit faire au moins 20 caractères.",
      tooLong: "Ce champ est trop long.",
      summary: "Le formulaire contient des erreurs :",
    },
    success: "Message envoyé. Merci — je vous réponds dès que possible.",
    failure: "L'envoi a échoué. Réessayez, ou écrivez directement à",
    unavailable: "Le formulaire n'est pas encore relié à un service d'envoi. Écrivez directement à",
    rateLimited: "Trop de tentatives. Réessayez dans quelques minutes, ou écrivez directement à",
    spam: "Le message n'a pas pu être envoyé. Écrivez directement à",
  },
  notFound: {
    code: "404",
    title: "Cette page n'est pas dans la liste triée.",
    body: "L'adresse est peut-être erronée, ou la page a été déplacée.",
    cta: "Retour à l'accueil",
    hint: "Cliquez sur les colonnes pour les remettre en ordre.",
  },
};

export default fr;
export type Dictionary = typeof fr;
