import type { ProjectContent } from "@/content/types";
import { pyraCode } from "./meta";

export const en: ProjectContent = {
  title: "Pyra",
  category: "Python · Programming · Automation",
  summary:
    "A Python tool that consolidates mismatched CSV exports: normalisation, validation, de-duplication and an anomaly report. The code is real and runs.",
  designation: "Personal concept — 2026",
  headline: "Three messy files, one reliable list.",
  intro:
    "Pyra is a small data-processing tool written in Python with zero dependencies. The scenario is fictional; the code is real: it lives in this site's repository, and the output shown below comes from an actual run.",
  brief: {
    problem: "Three appointment sources, three formats: duplicates, inconsistent dates and typos.",
    role: "Design, architecture and development of a Python tool with no dependencies at all.",
    result: "About 160 lines of real code that runs, published on GitHub: a clean list and an anomaly report. Never used in production.",
  },
  facts: [
    { label: "Role", value: "Design, architecture, development" },
    { label: "Nature", value: "Personal concept — never deployed or used commercially" },
    { label: "Language", value: "Python 3, standard library only" },
    { label: "Source", value: "tools/pyra/pyra.py — about 160 lines" },
  ],
  blocks: [
    {
      type: "note",
      id: "concept",
      tone: "hypothetical",
      text: "The scenario and sample data are fictional (invented names and addresses, exemple.ch domain). Pyra has never been used in production.",
    },
    {
      type: "statement",
      id: "problem",
      text: "A small business receives appointments from three sources: the website form, a calendar tool and a hand-kept spreadsheet. Three delimiters, three date formats, duplicates, typos.",
    },
    {
      type: "text",
      id: "approach",
      label: "01 — Approach",
      title: "Separate what varies from what doesn't.",
      body: [
        "What changes between sources — delimiter, column names, date format — is described in a configuration table, one “adapter” per source. The rest of the pipeline only knows a single data model.",
        "Adding a fourth source means adding one entry to that table, without touching the logic.",
      ],
    },
    { type: "visual", id: "flow", visual: "pyra-flow", caption: "Data flow: read → normalise → validate → de-duplicate → outputs.", wide: true },
    {
      type: "code",
      id: "model",
      label: "02 — Model",
      title: "One booking, one format.",
      filename: "pyra.py",
      language: "python",
      code: pyraCode.model,
      caption: "An immutable dataclass: once normalised, a booking never changes.",
    },
    {
      type: "code",
      id: "adapters",
      label: "03 — Adapters",
      title: "Configuration instead of conditionals.",
      filename: "pyra.py",
      language: "python",
      code: pyraCode.adapters,
    },
    {
      type: "code",
      id: "phone",
      label: "04 — Normalisation",
      title: "Five ways to write a number, one way to store it.",
      filename: "pyra.py",
      language: "python",
      code: pyraCode.phone,
      caption: "“079 412 33 10”, “+41 79…”, “0041 79…” or “079.555.12.40” all give the same result. An incomplete number is rejected, never guessed. (Code comments are in French.)",
    },
    {
      type: "code",
      id: "dedupe",
      label: "05 — Validation & duplicates",
      title: "Reject with a reason, merge with a rule.",
      filename: "pyra.py",
      language: "python",
      code: pyraCode.dedupe,
      caption: "Each rejection keeps its source and line number, so the original file can be fixed.",
    },
    { type: "visual", id: "terminal", visual: "pyra-terminal", caption: "Real output from a run on the sample files (messages in French)." },
    {
      type: "list",
      id: "challenges",
      label: "06 — Challenges",
      title: "The real problems are in the details.",
      items: [
        { title: "Ambiguous dates", body: "Is “7/3/26” the 7th of March or the 3rd of July? Pyra only tries the formats declared for each source, in order. February 31st is rejected, not corrected." },
        { title: "The duplicate key", body: "Same email, same day: simple and explainable. But two appointments on the same day for one person would be wrongly merged." },
        { title: "Never guess", body: "Doubtful data is flagged rather than silently repaired. An automation tool has to be predictable before being clever." },
      ],
    },
    {
      type: "list",
      id: "limits",
      label: "07 — Limitations",
      title: "What Pyra doesn't do yet.",
      items: [
        { title: "No automated tests", body: "Next step: unit tests for every normalisation function." },
        { title: "No fuzzy matching", body: "“Marc Aubry” and “Marc Aubri” would be two people." },
        { title: "Command-line interface", body: "Fine for a developer, not for the end user." },
      ],
    },
    {
      type: "list",
      id: "lessons",
      label: "08 — What I take away",
      title: "42 taught me rigour, Python taught me readability.",
      items: [
        { title: "Handle every error case", body: "A habit from writing C at 42: every invalid input has its path." },
        { title: "Write to be re-read", body: "Explicit names and one responsibility per function." },
        { title: "Design helps code too", body: "Treat the error report as an interface: clear, actionable, honest." },
      ],
    },
  ],
};
