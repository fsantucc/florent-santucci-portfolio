import type { ProjectContent } from "@/content/types";

export const en: ProjectContent = {
  title: "Aurora Studio",
  category: "Web design · UX/UI · Creative development",
  summary:
    "Identity and website for a fictional creative studio. An art direction built on one idea: the studio's work emerges like dawn light.",
  designation: "Personal concept — 2026",
  headline: "A website that steps aside for the work it shows.",
  intro:
    "Aurora is an imaginary creative studio based in Geneva, working for cultural brands and independent houses. I designed its identity, architecture and website as if the brief were real.",
  brief: {
    problem: "Studio websites all look alike. How do you express a sensibility without upstaging the projects?",
    role: "Art direction, information architecture, wireframes, responsive interface and a development concept, for an imaginary client.",
    result: "An identity and a website designed end to end, with a performance budget. No real users or real projects: the limits are listed.",
  },
  facts: [
    { label: "Role", value: "Art direction, UX/UI, development concept" },
    { label: "Nature", value: "Personal concept — fictional client" },
    { label: "Deliverables", value: "Identity, architecture, wireframes, responsive UI, components" },
    { label: "Tools", value: "Figma · Next.js (concept) · CSS" },
  ],
  blocks: [
    {
      type: "note",
      id: "concept",
      tone: "hypothetical",
      text: "Aurora Studio doesn't exist. The brief, personas and content were written for the exercise. No real research data is presented.",
    },
    {
      type: "statement",
      id: "problem",
      text: "Studio websites look alike: thumbnail grid, big headline, hover effects. How do you express a sensibility without upstaging the projects?",
    },
    {
      type: "text",
      id: "context",
      label: "01 — Context & goals",
      title: "An imagined brief, but a demanding one.",
      body: [
        "The fictional studio wants to attract more ambitious commissions. Its current site, imaginary too, presents it as a generalist agency.",
        "Goals: establish a recognisable signature, put projects first, make getting in touch obvious, and keep the site fast despite heavy images.",
      ],
    },
    { type: "visual", id: "identity", visual: "aurora-identity", caption: "Identity: a serif logotype, curving horizon lines, a nocturnal palette.", wide: true },
    {
      type: "text",
      id: "branding",
      label: "02 — Brand direction",
      title: "Dawn, not the northern lights.",
      body: [
        "The name invited cliché: green-violet gradients and starry skies. I chose the idea of dawn instead — the moment shapes appear. The site is nocturnal, and the projects are the light.",
        "Typography: a high-contrast serif for the studio's voice, a neutral grotesque for information. A single accent, a pale green, used sparingly.",
      ],
    },
    {
      type: "personas",
      id: "personas",
      label: "03 — Proto-personas (fictional)",
      title: "Who the site is designed for.",
      personas: [
        {
          name: "Claire, 41",
          role: "Head of communications at a museum",
          need: "Assess within minutes whether the studio has cultural experience.",
          frustration: "Portfolios that hide context behind pretty pictures.",
        },
        {
          name: "Malik, 34",
          role: "Founder of an independent fashion label",
          need: "Feel a sensibility, then know how to start a project.",
          frustration: "Contact forms that read like a tender.",
        },
      ],
    },
    {
      type: "flow",
      id: "ia",
      label: "04 — Information architecture",
      title: "Five entries, not one more.",
      steps: [
        { title: "Home", body: "A manifesto, three projects." },
        { title: "Work", body: "Filterable index." },
        { title: "Project", body: "Visual story, credits." },
        { title: "Studio", body: "Team, approach." },
        { title: "Contact", body: "A short form." },
      ],
    },
    {
      type: "wireframes",
      id: "wireframes",
      label: "05 — Wireframes",
      title: "Images first, text as counterpoint.",
      frames: [
        { name: "Home", layout: "landing" },
        { name: "Work index", layout: "list" },
        { name: "Project", layout: "detail" },
        { name: "Mobile", layout: "mobile" },
      ],
    },
    { type: "visual", id: "home", visual: "aurora-home", caption: "Home page — the project index becomes a list of lines; hovering reveals an image.", wide: true },
    {
      type: "list",
      id: "components",
      label: "06 — Interactive components",
      title: "Few effects, each one justified.",
      items: [
        { title: "Revealed index", body: "Hovering a line lifts the project image like daybreak. Keyboard focus does the same." },
        { title: "Cursor light", body: "A very soft glow follows the pointer on the night background. Off on mobile and with reduced motion." },
        { title: "Project transitions", body: "The list image becomes the project page header, so the thread is never lost." },
      ],
    },
    { type: "visual", id: "mobile", visual: "aurora-mobile", caption: "Mobile: the index becomes a vertical stack that doesn't rely on hover." },
    {
      type: "text",
      id: "tech",
      label: "07 — Development concept",
      title: "A performance budget, like a layout budget.",
      body: [
        "Planned in Next.js: statically generated project pages, images served as AVIF or WebP at the right sizes, off-screen lazy loading.",
        "A motion budget: one major animation per screen, short transitions, and nothing that blocks reading.",
      ],
    },
    {
      type: "list",
      id: "outcomes",
      label: "08 — Expected outcomes",
      title: "What I'd measure if the studio existed.",
      intro: "Hypotheses to test: no figures are claimed.",
      items: [
        { title: "Time on projects", body: "Do visitors open more than one case study?" },
        { title: "Quality of enquiries", body: "Does the short form bring more focused projects?" },
        { title: "Performance", body: "LCP under 2.5 s on mobile despite full-screen visuals." },
      ],
    },
    {
      type: "list",
      id: "limits",
      label: "09 — Limitations & lessons",
      title: "What the exercise doesn't prove.",
      items: [
        { title: "No real users", body: "The personas are hypotheses. At least five interviews would be needed to confirm them." },
        { title: "No real projects", body: "The visuals are demo compositions; real art direction depends on the studio's actual work." },
        { title: "Lesson", body: "Resisting the cliché a name suggests is often the best brand decision." },
      ],
    },
  ],
};
