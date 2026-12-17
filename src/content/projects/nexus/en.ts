import type { ProjectContent } from "@/content/types";

export const en: ProjectContent = {
  title: "Nexus",
  category: "UX/UI · Product design",
  summary:
    "A SaaS dashboard for small web agencies: projects, team workload and client requests in one place. Personas, journeys, design system and an interactive prototype.",
  designation: "Personal concept — 2026",
  headline: "Know, in ten seconds, what's about to slip this week.",
  intro:
    "Nexus is a fictional management platform for web agencies of two to fifteen people. The subject is familiar: it's exactly the kind of tool you miss when running several websites at once.",
  brief: {
    problem: "In a small web agency, projects, team workload and client requests live in different places: delays show up too late.",
    role: "End-to-end product design: fictional personas, journeys, wireframes, interface, design system and mobile version.",
    result: "A dashboard designed down to every component state, and a test protocol ready to run. Nothing has been tested with users: it's a concept.",
  },
  seoDescription:
    "A SaaS dashboard concept for small web agencies: projects, workload and client requests. Personas, journeys, design system and prototype.",
  facts: [
    { label: "Role", value: "Product design, UX research (hypothetical), UI, design system" },
    { label: "Nature", value: "Personal concept — fictional product" },
    { label: "Deliverables", value: "Personas, journeys, flows, wireframes, design system, prototype" },
    { label: "Platforms", value: "Desktop, tablet, mobile" },
  ],
  blocks: [
    {
      type: "note",
      id: "concept",
      tone: "hypothetical",
      text: "Nexus is an imaginary product. Personas, dashboard data and project names are fictional.",
    },
    {
      type: "statement",
      id: "problem",
      text: "In a small agency, information is scattered: one tool for tasks, a spreadsheet for workload, email for client requests. Delays are spotted too late.",
    },
    {
      type: "personas",
      id: "personas",
      label: "01 — Personas (fictional)",
      title: "Three roles, three different questions.",
      personas: [
        {
          name: "Sarah — founder",
          role: "Runs a six-person agency",
          need: "Know which projects are at risk and whether the team is overloaded.",
          frustration: "Rebuilding the agency's status every Monday from five tools.",
        },
        {
          name: "Tom — project manager",
          role: "Manages eight client sites in parallel",
          need: "See pending client requests and upcoming deadlines.",
          frustration: "Urgent requests buried in email.",
        },
        {
          name: "Inès — developer",
          role: "Builds and maintains the sites",
          need: "Know what to work on today, without a meeting.",
          frustration: "Being interrupted for status updates.",
        },
      ],
    },
    {
      type: "flow",
      id: "journey",
      label: "02 — User journey",
      title: "Sarah's Monday morning.",
      steps: [
        { title: "Opens Nexus", body: "Agency view by default." },
        { title: "Spots 2 projects at risk", body: "A visual signal, not a hidden number." },
        { title: "Opens the project", body: "Cause: a blocking client request." },
        { title: "Reassigns", body: "Sees everyone's workload." },
        { title: "Notifies the client", body: "From the same page." },
      ],
    },
    {
      type: "wireframes",
      id: "wireframes",
      label: "03 — Wireframes",
      title: "From the big picture to the detail.",
      frames: [
        { name: "Agency view", layout: "dashboard" },
        { name: "Project", layout: "detail" },
        { name: "Requests", layout: "list" },
        { name: "Mobile", layout: "mobile" },
      ],
      caption: "Three reading levels: agency, project, task.",
    },
    { type: "visual", id: "dashboard", visual: "nexus-dashboard", caption: "Interactive prototype — change the period, hover the chart. Fictional data.", wide: true },
    {
      type: "list",
      id: "decisions",
      label: "04 — Interface decisions",
      title: "Every element answers a question.",
      items: [
        { title: "Risk before numbers", body: "At-risk projects come first, with their cause spelled out. A dashboard that needs interpreting is a failed dashboard." },
        { title: "Never colour alone", body: "Each status combines colour, icon and label: readable for colour-blind users." },
        { title: "Controlled density", body: "Enough information to decide, not enough to drown: four indicators, one chart, one list." },
      ],
    },
    { type: "visual", id: "system", visual: "nexus-system", caption: "Design system excerpt: tokens, statuses, base components." },
    {
      type: "text",
      id: "system-text",
      label: "05 — Design system",
      title: "Tokens before screens.",
      body: [
        "Colours, spacing, radii and typography are defined as tokens, then assembled into components: status badge, metric card, table row, workload bar.",
        "Every component has all its states: hover, keyboard focus, disabled, loading, empty and error. That's often where products give themselves away.",
      ],
    },
    {
      type: "text",
      id: "responsive",
      label: "06 — Responsive",
      title: "On mobile, one question: what's on fire?",
      body: [
        "On a phone, Nexus doesn't shrink the dashboard: it replaces it with a prioritised list of at-risk projects and pending requests. Detailed analysis stays on large screens.",
      ],
    },
    {
      type: "list",
      id: "outcomes",
      label: "07 — Expected outcomes",
      title: "How I'd validate the concept.",
      intro: "Nothing has been tested: this is the planned protocol.",
      items: [
        { title: "5-second test", body: "Show the agency view and ask which project is in trouble." },
        { title: "Task tests", body: "Reassign a task, find a pending client request — measure errors." },
        { title: "Interviews", body: "Five agency leads, to check the personas hold up." },
      ],
    },
    {
      type: "list",
      id: "limits",
      label: "08 — Limitations & lessons",
      title: "A concept, not a product.",
      items: [
        { title: "No real data", body: "Risk thresholds should be calibrated on real project histories." },
        { title: "Integrations ignored", body: "A real Nexus should plug into existing tools rather than replace them." },
        { title: "Lesson", body: "Designing a dashboard starts with the list of decisions it must enable." },
      ],
    },
  ],
};
