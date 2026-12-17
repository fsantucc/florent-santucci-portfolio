import type { ProjectContent } from "@/content/types";

export const en: ProjectContent = {
  title: "LocalFlow",
  category: "SEO · Digital marketing · Website strategy",
  summary:
    "A complete local visibility method, applied to a fictional bike repair shop in Vevey. Audit, keywords, structure, technical, content and conversion.",
  designation: "Personal concept — 2026",
  headline: "Get found, then get chosen.",
  intro:
    "LocalFlow is the method I apply to local SEO, shown end to end on a fictional case: “Atelier Rouage”, a bike repair shop in Vevey. It comes from my SEO work in an agency and as a freelancer; the client and data are invented for the exercise.",
  brief: {
    problem: "A skilled craftsman, a neat but invisible website: it doesn't show up when someone searches for “bike repair Vevey”.",
    role: "The whole method: audit, keywords, site structure, technical SEO, local SEO, content and conversion.",
    result: "A reusable method, shown on a fictional case, with the indicators to track. No Google ranking is promised.",
  },
  facts: [
    { label: "Role", value: "SEO strategy, architecture, conversion UX" },
    { label: "Nature", value: "Personal concept — fictional business" },
    { label: "Method", value: "Audit → keywords → structure → technical → content → conversion" },
    { label: "Tools", value: "Search Console · PageSpeed Insights · Google Business Profile · spreadsheet" },
  ],
  blocks: [
    {
      type: "note",
      id: "concept",
      tone: "hypothetical",
      text: "Atelier Rouage doesn't exist. Search volumes, rankings and audit findings are fictional and only illustrate the method.",
    },
    {
      type: "statement",
      id: "problem",
      text: "A skilled craftsman, a pretty but invisible website: it doesn't show up when someone searches for “bike repair Vevey”.",
    },
    {
      type: "list",
      id: "audit",
      label: "01 — Audit method",
      title: "Six angles, always in the same order.",
      items: [
        { title: "Indexing", body: "Does Google know the important pages? Sitemap, robots.txt, canonical tags." },
        { title: "Technical", body: "Speed, Core Web Vitals, mobile, HTTPS, 404s and redirects." },
        { title: "On-page", body: "Titles, meta descriptions, heading hierarchy, alt text, internal links." },
        { title: "Content", body: "Does the site answer real customer questions? Thin pages, duplicates." },
        { title: "Local presence", body: "Google Business Profile, name-address-phone consistency, reviews." },
        { title: "Competition", body: "Who shows up instead, and why?" },
      ],
    },
    {
      type: "table",
      id: "findings",
      label: "02 — Findings (fictional)",
      title: "What the audit would reveal.",
      columns: ["Finding", "Impact", "Priority"],
      rows: [
        ["One page for every service", "No page matches a specific search", "High"],
        ["Page title “Home”", "No service or location signal", "High"],
        ["Unclaimed Google profile", "Missing from the local map pack", "High"],
        ["Uncompressed 4 MB images", "Slow loading on mobile", "Medium"],
        ["Phone number as an image", "Not tappable, unreadable for Google", "Medium"],
      ],
      hypothetical: true,
    },
    {
      type: "table",
      id: "keywords",
      label: "03 — Keywords & intent",
      title: "Follow intent, not just volume.",
      columns: ["Query (French)", "Intent", "Volume (fictional)", "Target page"],
      rows: [
        ["réparation vélo vevey", "Local transactional", "≈ 90 / month", "Service — Repair"],
        ["atelier vélo près de moi", "Local transactional", "≈ 140 / month", "Home + Google profile"],
        ["révision vélo électrique prix", "Commercial", "≈ 50 / month", "Service — E-bike"],
        ["changer chaîne vélo", "Informational", "≈ 210 / month", "Blog article"],
        ["crevaison vélo que faire", "Informational", "≈ 70 / month", "Blog article"],
      ],
      caption: "An informational query isn't served by a sales page: it deserves an article that helps, then suggests the shop.",
      hypothetical: true,
    },
    { type: "visual", id: "serp", visual: "localflow-serp", caption: "Goal: appear in the local pack and in organic results, with a snippet that makes people click.", wide: true },
    {
      type: "flow",
      id: "structure-flow",
      label: "04 — Site structure",
      title: "One page per intent.",
      steps: [
        { title: "Home", body: "Service + place + proof." },
        { title: "Services", body: "Repair, service, e-bike." },
        { title: "Prices", body: "Transparency = conversion." },
        { title: "Blog", body: "Answers to questions." },
        { title: "Contact", body: "Map, hours, call." },
      ],
    },
    { type: "visual", id: "structure", visual: "localflow-structure", caption: "Sitemap and internal linking: each article points to the service that solves the problem." },
    {
      type: "code",
      id: "onpage",
      label: "05 — On-page & technical",
      title: "Tags that say what and where.",
      filename: "app/services/reparation/page.tsx",
      language: "tsx",
      code: `export const metadata = {
  title: "Réparation de vélos à Vevey — Atelier Rouage",
  description:
    "Crevaison, freins, dérailleur : réparation de tous vélos à Vevey, " +
    "souvent le jour même. Devis gratuit, prix affichés.",
  alternates: { canonical: "https://atelier-rouage.ch/services/reparation" },
};

// LocalBusiness structured data (JSON-LD)
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BicycleStore",
  name: "Atelier Rouage",
  address: { "@type": "PostalAddress", addressLocality: "Vevey", addressCountry: "CH" },
  openingHours: "Tu-Sa 09:00-18:30",
};`,
      caption: "Fictional example, written in French for a French-speaking market. The title pairs service and place; the description sells; structured data describes the business unambiguously.",
    },
    {
      type: "list",
      id: "local",
      label: "06 — Local SEO",
      title: "The Google profile matters as much as the site.",
      items: [
        { title: "Complete profile", body: "Exact primary category, hours, real photos of the shop, listed services." },
        { title: "NAP consistency", body: "Same name, address and phone everywhere: site, profile, directories." },
        { title: "Genuine reviews", body: "Ask for a review after each repair and reply to it. Never bought or ghost-written reviews." },
      ],
    },
    {
      type: "list",
      id: "content",
      label: "07 — Content strategy",
      title: "Answer questions before they're asked.",
      items: [
        { title: "One article per common question", body: "Flats, chain care, brake adjustment — useful even for DIY riders." },
        { title: "Seasonality", body: "Spring service in March, lighting in October." },
        { title: "Realistic pace", body: "Two articles a month, sustained, beat ten in one week." },
      ],
    },
    {
      type: "list",
      id: "conversion",
      label: "08 — Conversion",
      title: "SEO brings people in, design converts them.",
      items: [
        { title: "Call in one tap", body: "Sticky call button on mobile, phone number as tappable text." },
        { title: "Visible prices", body: "Price ranges reassure and filter enquiries." },
        { title: "Book a slot", body: "A three-field form rather than a long questionnaire." },
      ],
    },
    {
      type: "table",
      id: "kpis",
      label: "09 — Expected outcomes",
      title: "What would be measured, without promising numbers.",
      columns: ["Indicator", "Source", "Why"],
      rows: [
        ["Impressions on local queries", "Search Console", "Is visibility growing?"],
        ["Calls and directions from the profile", "Google Business Profile", "Does visibility become visits?"],
        ["Clicks on “Call”", "Analytics event", "Does the site convert?"],
      ],
      hypothetical: true,
    },
    {
      type: "list",
      id: "limits",
      label: "10 — Limitations & lessons",
      title: "SEO is never guaranteed.",
      items: [
        { title: "No ranking promised", body: "Nobody controls Google's results. The method improves the odds; it doesn't guarantee them." },
        { title: "Fictional data", body: "Real volumes would be measured with dedicated tools before any decision." },
        { title: "Lesson", body: "The strongest local lever is often the Google profile, not another page." },
      ],
    },
  ],
};
