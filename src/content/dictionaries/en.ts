import type { Dictionary } from "./fr";

/** Interface strings — ENGLISH. Must mirror fr.ts key for key. */
const en: Dictionary = {
  meta: {
    siteTitle: "Florent Santucci — Digital Designer & Creative Developer",
    siteDescription:
      "Portfolio of Florent Santucci, UX/UI designer and creative developer based in French-speaking Switzerland. Interface design, websites, SEO and programming.",
    ogAlt: "Florent Santucci — Sort the complex. Design the essential.",
    caseSuffix: "case study",
  },
  seo: {
    home: {
      title: "Florent Santucci — UX/UI Designer & Creative Developer",
      description:
        "UX/UI designer and creative developer in French-speaking Switzerland: interface design, websites, SEO, C and Python programming. Work and contact.",
    },
    work: {
      title: "UX/UI, web, SEO and Python projects",
      description:
        "Six case studies: two real projects, the NextLine agency and the PyCraft game, and four concepts in UX/UI, local SEO, SaaS and Python, with the full process.",
    },
    about: {
      title: "About: UX/UI designer, École 42 and NextLine",
      description:
        "Bachelor in UX/UI Design, two years of web design and SEO, École 42 Lausanne and co-founder of NextLine: Florent Santucci's background.",
    },
    expertise: {
      title: "Expertise: UX/UI, web design, SEO, C and Python",
      description:
        "UX/UI design, websites, technical and local SEO, C and Python programming: each skill links to the project that demonstrates it.",
    },
    playground: {
      title: "Playground: creative code and École 42 projects",
      description:
        "Experiments and work in progress: this site's Canvas sort, push_swap, get_next_line, ft_printf, libft and a Python tool.",
    },
    cv: {
      title: "Resume — UX/UI designer and web developer",
      description:
        "Education, experience and skills of Florent Santucci: Bachelor in UX/UI Design, web designer and SEO consultant, École 42, NextLine.",
    },
    contact: {
      title: "Contact — UX/UI designer in Switzerland",
      description:
        "A position, a project or a question? Write to Florent Santucci, UX/UI designer and creative developer in the Lausanne area.",
    },
  },
  nav: {
    home: "Home",
    work: "Work",
    about: "About",
    expertise: "Expertise",
    playground: "Playground",
    contact: "Contact",
    cv: "Resume",
    menu: "Menu",
    close: "Close",
    skip: "Skip to content",
    primary: "Main navigation",
    switchLabel: "Lire cette page en français",
    switchShort: "FR",
    current: "EN",
  },
  common: {
    real: "Real project",
    concept: "Personal concept",
    conceptLong: "Personal concept — a self-initiated project, not a client commission.",
    readCase: "Read the case study",
    viewAll: "All projects",
    external: "opens in a new tab",
    previous: "Previous project",
    next: "Next project",
    backHome: "Back to home",
    hypothetical: "Fictional data",
    hypotheticalLong: "Illustrative, fictional data — it shows the method, not a result.",
    verified: "Verified",
    year: "Year",
    status: "Status",
    role: "Role",
    disciplines: "Disciplines",
    downloadCv: "Download resume (PDF)",
    cvSoon: "The PDF resume is coming soon — meanwhile, the online version is complete.",
    email: "Email",
    copy: "Copy",
    copied: "Copied",
  },
  categories: {
    uxui: "UX/UI Design",
    web: "Web Design",
    marketing: "Digital Marketing",
    seo: "SEO",
    dev: "Development",
    programming: "Programming",
    experiments: "Experiments",
  },
  hero: {
    meta: ["Digital Designer", "Creative Developer", "Lausanne area, CH"],
    h1Suffix: "UX/UI Designer & Creative Developer in French-speaking Switzerland",
    headline: ["Sort the complex.", "Design the essential."],
    intro:
      "I design interfaces, build websites and write code in C and Python. A designer's eye, a developer's logic — and a habit of thinking about a digital product as a whole, not just its surface.",
    ctaWork: "See the work",
    ctaContact: "Get in touch",
    scroll: "Scroll",
    signatureDescription:
      "Visual element: a field of metallic columns that sort themselves as you watch, fall into disorder as the cursor passes, then sort again.",
    shuffle: "Shuffle",
    sorting: "sorting",
    sorted: "sorted",
    swaps: "swaps",
  },
  intro: {
    label: "Approach",
    title: "Design and technology are not two separate jobs.",
    body: [
      "An interface is a promise. Code is what keeps it. In between there are users, technical constraints, search visibility and real objectives.",
      "I trained in UX/UI design, worked on dozens of websites, and I'm now learning programming in depth at École 42. It's the whole picture I enjoy thinking about.",
    ],
    pillars: [
      { title: "Design", body: "Understanding needs, structuring, drawing clear interfaces." },
      { title: "Technology", body: "Knowing what's feasible, and how it gets built." },
      { title: "Programming", body: "C and Python: logic, algorithms, automation." },
      { title: "Digital strategy", body: "SEO, conversion, visibility — a site has to be found." },
      { title: "Entrepreneurship", body: "Co-founder of NextLine: thinking offer, pricing and clients." },
    ],
  },
  selected: {
    label: "Selected work",
    title: "Six projects, six ways of solving a problem.",
    note: "Two real projects, four personal concepts — each one clearly labelled.",
  },
  expertise: {
    label: "Expertise",
    title: "What I can do, and where to check it.",
    provenBy: "Shown in",
    cta: "Full expertise",
    groups: {
      design: "Design",
      web: "Web",
      marketing: "Marketing",
      programming: "Programming",
    },
  },
  nextline: {
    label: "Entrepreneurship",
    title: "NextLine, the agency I co-founded.",
    body: "NextLine builds websites for small businesses, freelancers and shops in French-speaking Switzerland. A clear offer at CHF 100 per month, or fully custom projects. I run it with Maxime Dutruel: we built everything together, from the offer to the website.",
    role: "Co-founder & Head of Digital Strategy",
    cta: "Visit nextline.ch",
    caseCta: "Read the case study",
  },
  playground: {
    label: "Playground",
    title: "Experiments, sketches, school projects.",
    body: "What gets made between projects: creative code, prototypes and my École 42 projects.",
    cta: "Open the playground",
  },
  contact: {
    label: "Contact",
    title: ["A project,", "a position,", "an idea?"],
    body: "Recruiter, agency, client or just curious: write to me. I answer personally.",
    ctaForm: "Send a message",
    forRecruiters: "Recruiter",
    forClients: "Client",
    seeCv: "See the resume",
    seeNextline: "Discover NextLine",
  },
  footer: {
    colophon: "Set in Archivo, Instrument and IBM Plex Mono. Built with Next.js, deployed on Vercel.",
    legal: "Legal notice",
    privacy: "Privacy",
    accessibility: "Accessibility",
    sitemap: "Sitemap",
    rights: "All rights reserved.",
    hint: "tip: type “sort” anywhere",
  },
  workPage: {
    title: "Work",
    intro:
      "Two real projects and four personal concepts. The concepts are self-initiated exercises: no client, no invented commercial results — just the process, shown in full.",
    filterLabel: "Filter by discipline",
    all: "All",
    countOne: "project",
    countMany: "projects",
    empty: "No project in this category yet.",
  },
  casePage: {
    contents: "Contents",
    liveTitle: "The nextline.ch website, live",
    liveBadge: "Live",
    liveLoad: "Explore the live site",
    liveOpen: "Open",
    liveHint: "The real site, not a screenshot: scroll inside the window (in French).",
    videoPlay: "Play",
    videoPause: "Pause",
    videoBadge: "Video",
  },
  aboutPage: {
    title: "About",
    lead: "My name is Florent Santucci. I design interfaces, build websites and I'm learning to program seriously — all three at once, on purpose.",
    portraitAlt: "Portrait of Florent Santucci",
    sections: [
      {
        label: "Background",
        title: "Not a straight line, but a direction.",
        body: [
          "I earned a Bachelor in UX/UI Design at FIM CCI in Saint-Lô (Campus 2), graduating top of my class. It taught me to start from people's needs rather than aesthetics, to structure before drawing, and to defend a design decision.",
          "I then spent almost two years as a web designer and SEO consultant for Com'Si, working remotely. I contributed to more than thirty websites: new builds, redesigns, mock-ups, on-page and off-page optimisation, performance reports.",
        ],
      },
      {
        label: "École 42",
        title: "Learning to code with no classes and no teachers.",
        body: [
          "I'm currently enrolled at École 42 in Lausanne. No lectures: projects, peers, and an automated grader that forgives nothing.",
          "There I've rewritten part of the C standard library (libft), my own printf, a line-by-line file reader (get_next_line) and a constrained sorting algorithm (push_swap). That last one inspired the motif of this site.",
        ],
      },
      {
        label: "NextLine",
        title: "From designer to entrepreneur.",
        body: [
          "With Maxime Dutruel, whom I met at 42, I co-founded NextLine, a web agency in the Lausanne area. We built everything together: the offer, the identity, the website, the SEO.",
          "As Head of Digital Strategy I have to think beyond the screen: at what price, for whom, and how a client finds us.",
        ],
      },
      {
        label: "Philosophy",
        title: "An interface is a promise. Code keeps it.",
        body: [
          "I don't believe in a border between people who draw and people who code. A good digital product combines a clear understanding of users, a strong identity, thoughtful interactions, real technical skill and concrete goals.",
          "I also use generative AI tools such as ChatGPT and Claude to prototype faster. They replace neither judgement nor taste: they leave more time for both.",
        ],
      },
    ],
    interestsLabel: "Professional interests",
    interests: [
      "Design systems",
      "Typography",
      "Technical SEO",
      "Creative coding",
      "Python automation",
      "Generative AI as a prototyping tool",
    ],
    languagesLabel: "Languages",
  },
  expertisePage: {
    title: "Expertise",
    intro:
      "Four areas, no percentages or stars: a skill is proven by projects. Each line points to where it is demonstrated.",
    contextLabel: "Where I practised it",
    nothingYet: "Practised in training and agency work",
  },
  playgroundPage: {
    title: "Playground",
    intro:
      "A lab notebook. École 42 projects, creative code and prototypes — some finished, some in progress. Each entry says what it is.",
    kinds: { school: "42 project", personal: "Personal experiment", concept: "Concept prototype" },
    categories: {
      "creative-coding": "Creative coding",
      python: "Python",
      c: "C",
      prototype: "Prototype",
      motion: "Motion",
      generative: "Generative",
    },
  },
  cvPage: {
    title: "Resume",
    lead: "Hybrid profile: UX/UI design, websites, SEO and programming.",
    education: "Education",
    experience: "Professional experience",
    otherExperience: "Other experience",
    skills: "Skills",
    languages: "Languages",
    tools: "Tools",
  },
  contactPage: {
    title: "Contact",
    lead: "The simplest way is email. Otherwise, this form lands straight in my inbox.",
    elsewhere: "Elsewhere",
  },
  form: {
    name: "Name",
    email: "Email",
    subject: "Subject",
    message: "Message",
    namePlaceholder: "Alex Morgan",
    emailPlaceholder: "alex@example.com",
    subjectPlaceholder: "A website redesign, a position, a question…",
    messagePlaceholder: "A few lines about your project or request.",
    submit: "Send",
    sending: "Sending…",
    required: "required",
    privacy: "Your data is only used to reply to you. See the privacy policy.",
    errors: {
      name: "Enter your name (at least 2 characters).",
      email: "Enter a valid email address.",
      subject: "Enter a subject (at least 3 characters).",
      message: "Your message needs at least 20 characters.",
      tooLong: "This field is too long.",
      summary: "The form has errors:",
    },
    success: "Message sent. Thank you — I'll reply as soon as I can.",
    failure: "Sending failed. Try again, or write directly to",
    unavailable: "The form isn't connected to an email service yet. Write directly to",
    rateLimited: "Too many attempts. Try again in a few minutes, or write directly to",
    spam: "The message couldn't be sent. Write directly to",
  },
  notFound: {
    code: "404",
    title: "This page isn't in the sorted list.",
    body: "The address may be wrong, or the page has moved.",
    cta: "Back to home",
    hint: "Click the columns to put them back in order.",
  },
};

export default en;
