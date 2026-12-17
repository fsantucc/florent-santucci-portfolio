import type { Locale } from "@/lib/i18n";

/**
 * Expériences cachées de l'accueil : le visiteur tape un mot (S-E-O, S-E-A, S-E-M) et découvre
 * une méthode, carte par carte. Contenu chargé à la demande, une langue à la fois.
 * Toutes partagent la même fenêtre, la même navigation et le même cas fictif (Atelier Rouage).
 */
export type ExperienceId = "seo" | "sea" | "sem";

export const experienceIds: readonly ExperienceId[] = ["seo", "sea", "sem"];

export const isExperienceId = (value: string): value is ExperienceId =>
  (experienceIds as readonly string[]).includes(value);

/** Visuels de la méthode SEO (un par étape ; le nom sert aussi d'identifiant à la carte). */
export type SeoVisual =
  | "market"
  | "competition"
  | "keywords"
  | "intent"
  | "architecture"
  | "clusters"
  | "brief"
  | "technical"
  | "authority"
  | "dashboard";

/** Visuels de la méthode SEA. */
export type SeaVisual =
  | "business"
  | "ads"
  | "bids"
  | "structure"
  | "targeting"
  | "adPreview"
  | "landing"
  | "budget"
  | "tracking"
  | "optimize"
  | "profit";

/** Visuels de la méthode SEM : la coordination des deux leviers. */
export type SemVisual =
  | "destination"
  | "journey"
  | "opportunities"
  | "visibility"
  | "synergy"
  | "resources"
  | "experience"
  | "data"
  | "optimize"
  | "growth";

export interface ExperienceStep<V extends string = string> {
  visual: V;
  /** Nom court : rail de progression et schéma de synthèse. */
  short: string;
  /** « Comprendre le marché » */
  label: string;
  /** Le titre de la carte, à la première personne. */
  title: string;
  lead: string;
  listLabel: string;
  items: string[];
  /** Deux listes côte à côte (« Côté SEO » / « Côté SEA ») : remplacent alors `items`. */
  groups?: { label: string; items: string[] }[];
  /** La phrase à retenir. */
  message: string;
  /** Légende du visuel : dit toujours que l'exemple est fictif. */
  caption: string;
}

export interface ExperienceUi {
  close: string;
  prev: string;
  next: string;
  toOutro: string;
  restart: string;
  step: string;
  of: string;
  outro: string;
  rail: string;
  stage: string;
  keyMessage: string;
  keys: string;
  swipe: string;
  /** Libellé du sélecteur de méthodes (SEO / SEA) dans la fenêtre. */
  methods: string;
  /** « Découvrir la méthode » (+ SEO, SEA…) */
  discover: string;
}

export type ArchType = "home" | "category" | "commercial" | "pillar" | "article" | "conversion";

export interface ArchNode {
  label: string;
  url: string;
  type: ArchType;
  target?: string;
  children?: ArchNode[];
}

/** Données des dix visuels SEO (toutes fictives : Atelier Rouage n'existe pas). */
export interface SeoVisuals {
  market: {
    heading: string;
    needLabel: string;
    triggerLabel: string;
    shareLabel: string;
    segments: { name: string; share: number; need: string; trigger: string }[];
    opportunityLabel: string;
    opportunity: string;
  };
  competition: {
    criterionLabel: string;
    outOf: string;
    competitors: { name: string; kind: string }[];
    rows: { label: string; scores: number[]; gap?: boolean }[];
    gapLabel: string;
    gap: string;
  };
  keywords: {
    sortLabel: string;
    byVolume: string;
    byPotential: string;
    query: string;
    volume: string;
    intent: string;
    potential: string;
    outOf: string;
    rows: { query: string; gloss?: string; volume: number; intent: string; kind: "info" | "compare" | "local" | "off"; potential: number }[];
    note: string;
  };
  intent: {
    axisFrom: string;
    axisTo: string;
    pageLabel: string;
    stages: { stage: string; query: string; gloss?: string; page: string }[];
  };
  architecture: {
    hint: string;
    urlLabel: string;
    roleLabel: string;
    targetLabel: string;
    domain: string;
    types: Record<ArchType, string>;
    tree: ArchNode;
  };
  clusters: {
    pillar: string;
    articles: string[];
    commercial: string;
    legend: { pillar: string; article: string; commercial: string };
    /** Ce que montre le schéma, en une phrase (lecteurs d'écran). */
    summary: string;
  };
  brief: {
    title: string;
    ref: string;
    fields: { label: string; value: string }[];
    outlineLabel: string;
    outline: { tag: string; text: string }[];
    proofLabel: string;
    proof: string[];
    ctaLabel: string;
    cta: string;
    status: string;
  };
  technical: {
    vitals: { id: string; label: string; value: number; unit: string; good: number; poor: number; max: number; digits: number }[];
    zones: { good: string; improve: string; poor: string };
    checksLabel: string;
    checks: string[];
  };
  authority: {
    site: string;
    goodLabel: string;
    badLabel: string;
    good: string[];
    bad: string[];
    summary: string;
  };
  dashboard: {
    kpis: { label: string; value: string; note?: string }[];
    chartLabel: string;
    months: string[];
    clicks: number[];
    events: { month: number; text: string }[];
    summary: string;
  };
}

export type BidDecision = "priority" | "test" | "seo" | "exclude";

/** Une plage horaire : jours (0 = lundi) et heures [from, to[. */
export interface TimeRange {
  days: number[];
  from: number;
  to: number;
}

/**
 * Données des onze visuels SEA — même atelier fictif, chiffres cohérents d'une carte à
 * l'autre : CHF 600 par mois → 380 clics → 34 rendez-vous → 31 clients → CHF 3 970.
 * Dans les textes, [[…]] marque un argument qui différencie l'annonce.
 */
export interface SeaVisuals {
  business: {
    servicesLabel: string;
    basketLabel: string;
    marginLabel: string;
    services: { name: string; basket: number; margin: number }[];
    valueLabel: string;
    value: string;
    goalsLabel: string;
    goals: { label: string; value: string; note?: string }[];
  };
  ads: {
    sponsored: string;
    oursLabel: string;
    ads: { who: string; url: string; title: string; desc: string; tags: string[]; ours?: boolean }[];
    note: string;
  };
  bids: {
    query: string;
    type: string;
    volume: string;
    cpc: string;
    decision: string;
    rows: { query: string; gloss?: string; type: string; volume: number; cpc: number; decision: BidDecision; decisionLabel: string }[];
    note: string;
  };
  structure: {
    columns: string[];
    account: string;
    goalLabel: string;
    zoneLabel: string;
    keywordsLabel: string;
    adLabel: string;
    matchNote: string;
    campaigns: { name: string; goal: string; zone: string; groups: { name: string; keywords: string[]; ad: string }[] }[];
  };
  targeting: {
    scheduleLabel: string;
    days: string[];
    hours: number[];
    active: TimeRange;
    activeLabel: string;
    demandLabel: string;
    /** Recherches du profil quand aucune annonce ne tourne. */
    missedLabel: string;
    segmentsLabel: string;
    segments: { name: string; campaign: string; peaks: TimeRange[]; insight: string }[];
    settings: { label: string; value: string }[];
  };
  adPreview: {
    headlinesLabel: string;
    descriptionsLabel: string;
    sitelinksLabel: string;
    calloutsLabel: string;
    previewLabel: string;
    shuffle: string;
    limits: string;
    sponsored: string;
    url: string;
    headlines: string[];
    descriptions: string[];
    sitelinks: string[];
    callouts: string[];
    /** Combinaisons montrées tour à tour : trois titres, une description. */
    combos: { h: [number, number, number]; d: number }[];
  };
  landing: {
    stages: string[];
    adTitle: string;
    pageTitle: string;
    pagePrice: string;
    pageProof: string;
    formFields: string[];
    formCta: string;
    confirm: string;
    funnel: { label: string; value: number }[];
    rateLabel: string;
    checksLabel: string;
    checks: string[];
  };
  budget: {
    totalLabel: string;
    total: number;
    split: { name: string; amount: number }[];
    simLabel: string;
    sliderLabel: string;
    clicksLabel: string;
    bookingsLabel: string;
    cpaLabel: string;
    maxCpaLabel: string;
    note: string;
    /** Clics = cap × (1 − e^(−budget / k)) : la demande locale plafonne. */
    model: { cap: number; k: number; rate: number; maxCpa: number; min: number; max: number; step: number; start: number };
    strategiesLabel: string;
    whenLabel: string;
    needsLabel: string;
    stageLabel: string;
    strategies: { name: string; when: string; needs: string; stage: string }[];
  };
  tracking: {
    nodes: { label: string; detail: string }[];
    consentLabel: string;
    accepted: string;
    refused: string;
    acceptedNote: string;
    refusedNote: string;
    checksLabel: string;
    checks: string[];
  };
  optimize: {
    /** Les indicateurs du dernier mois (celui que raconte la carte « Rentabilité »). */
    kpisLabel: string;
    kpis: { label: string; value: string }[];
    chartLabel: string;
    weeks: string[];
    cpa: number[];
    max: number;
    maxLabel: string;
    events: { week: number; text: string }[];
    summary: string;
  };
  profit: {
    flow: { label: string; value: string }[];
    campaignsLabel: string;
    spendLabel: string;
    revenueLabel: string;
    roasLabel: string;
    campaigns: { name: string; spend: number; revenue: number }[];
    move: string;
    summary: string;
  };
}

export interface ExperienceOutro {
  label: string;
  title: string;
  paragraphs: string[];
  /** Plan des étapes (SEO, SEA) ; le SEM le remplace par `finale`. */
  phases?: { name: string; from: number; to: number }[];
  loop?: string;
  mapLabel?: string;
  /** SEM : SEO + SEA = SEM, qui convergent vers l'objectif central. */
  finale?: {
    label: string;
    levers: { id: "seo" | "sea"; name: string; verb: string }[];
    center: { name: string; verb: string };
    goal: string;
    goalLine: string;
  };
  cta: string;
  /** Lien vers l'étude de cas où la méthode est appliquée en entier (SEO : LocalFlow). */
  caseLink?: string;
  back: string;
  /** Encadré qui relie cette méthode aux autres (SEA : « SEO + SEA »). */
  bridge?: { title: string; points: string[]; note: string };
}

interface ExperienceBase<Id extends ExperienceId, V extends string, D> {
  id: Id;
  locale: Locale;
  /** Titre de la fenêtre : « Méthode SEO » */
  name: string;
  /** Rappel permanent en tête de fenêtre : le cas est fictif. */
  example: string;
  ui: ExperienceUi;
  steps: ExperienceStep<V>[];
  visuals: D;
  outro: ExperienceOutro;
}

export type SemZone = "seo" | "both" | "sea" | "none";

export interface SemVisuals {
  destination: {
    todayLabel: string;
    today: number;
    todayNote: string;
    targetLabel: string;
    target: number;
    targetNote: string;
    capacityLabel: string;
    capacity: number;
    unit: string;
    branchesLabel: string;
    branches: { name: string; goal: string; kpi: string; value: string }[];
    resourcesLabel: string;
    resources: { label: string; value: string }[];
    northStarLabel: string;
    northStar: string;
  };
  journey: {
    persona: string;
    labels: { thought: string; query: string; need: string };
    stages: { name: string; when: string; thought: string; query: string; need: string }[];
    trendLabel: string;
    months: string[];
    /** Indice de la demande (100 = mois le plus fort). */
    demand: number[];
    trendNote: string;
    summary: string;
  };
  opportunities: {
    zones: Record<SemZone, string>;
    zoneNotes: Record<SemZone, string>;
    hint: string;
    factsLabel: string;
    whyLabel: string;
    keywords: { query: string; zone: SemZone; facts: string; why: string }[];
  };
  visibility: {
    queriesLabel: string;
    sponsored: string;
    oursLabel: string;
    planLabel: string;
    stageLabel: string;
    queries: {
      query: string;
      stage: string;
      plan: string;
      results: { kind: "ad" | "organic"; ours: boolean; site: string; title: string }[];
      why: string;
    }[];
  };
  synergy: {
    levers: Record<"seo" | "sea", { name: string; role: string }>;
    flowsLabel: string;
    flows: { from: "seo" | "sea"; label: string; example: string }[];
    rule: string;
  };
  resources: {
    scenariosLabel: string;
    categories: string[];
    /** Montants mensuels par trimestre : [annonces, contenus, technique, fiche et avis]. */
    scenarios: { name: string; total: number; note: string; quarters: number[][] }[];
    defaultScenario: number;
    quartersLabel: string;
    quarters: { name: string; phase: string; why: string }[];
    perMonth: string;
    summary: string;
  };
  experience: {
    modeLabel: string;
    kept: string;
    broken: string;
    promiseLabels: string[];
    entries: { kind: "organic" | "ad"; label: string; title: string; text: string }[];
    pageLabel: string;
    pageTitle: string;
    /** Ce que la page montre pour chaque promesse : tenue / rompue (null : absente). */
    pageKept: string[];
    pageBroken: (string | null)[];
    cta: string;
    brokenCta: string;
    outcomeLabel: string;
    outcomeKept: string;
    outcomeBroken: string;
    noteKept: string;
    noteBroken: string;
  };
  data: {
    sourcesLabel: string;
    sources: { name: string; measures: string }[];
    dashboardLabel: string;
    tiles: { label: string; value: string; source: string }[];
    conversions: {
      label: string;
      modeLabel: string;
      naive: string;
      reconciled: string;
      parts: { label: string; value: number }[];
      real: number;
      realLabel: string;
      budget: number;
      cpaLabel: string;
      naiveNote: string;
      realNote: string;
    };
  };
  optimize: {
    seoLabel: string;
    seaLabel: string;
    seo: { id: string; name: string; value: number; note: string }[];
    sea: { id: string; name: string; value: number; note: string }[];
    max: number;
    maxLabel: string;
    systemLabel: string;
    actionsLabel: string;
    actions: { kind: "synergy" | "friction" | "realloc"; tag: string; text: string; refs: string[] }[];
    summary: string;
  };
  growth: {
    stagesLabel: string;
    center: string;
    kpiLabels: string[];
    stages: { name: string; kpis: string[]; nodes: string[]; note: string }[];
    nodes: { id: string; side: "seo" | "sea" | "both"; name: string }[];
    sideLabels: Record<"seo" | "sea" | "both", string>;
    upcoming: string;
  };
}

export type SeoContent = ExperienceBase<"seo", SeoVisual, SeoVisuals>;
export type SeaContent = ExperienceBase<"sea", SeaVisual, SeaVisuals>;
export type SemContent = ExperienceBase<"sem", SemVisual, SemVisuals>;
export type ExperienceContent = SeoContent | SeaContent | SemContent;
