import type { ProjectContent } from "@/content/types";

export const en: ProjectContent = {
  title: "PyCraft",
  category: "Learning · Game design · Python",
  summary:
    "A game for learning Python where the code you write really drives a block world. Built for myself at École 42, it is now used by other students.",
  designation: "Real project — 2026",
  headline: "See your code act to understand what it does.",
  intro:
    "At École 42 Lausanne I am learning Python, and I need to see what my code does. So I designed PyCraft: every program is run, then replayed instruction by instruction in a block world. Built for myself, it is now used by other students at my school.",
  brief: {
    problem: "When you learn Python, you read lines of code without seeing what they do.",
    role: "The idea, the game design, the learning path and the trials with other learners. The code was written with Claude Code, under my direction.",
    result: "A 43-level game, now used by other students at École 42 Lausanne and presented to the school's staff.",
  },
  facts: [
    { label: "Role", value: "Idea, game design, learning path, testing with other learners" },
    { label: "Development", value: "Coded with Claude Code, under my direction" },
    { label: "Tech", value: "Python (standard library) · HTML · CSS · JavaScript" },
    { label: "Content", value: "4 acts · 13 regions · 43 levels" },
  ],
  coverVideo: {
    title: "PyCraft — the game's trailer",
    caption: "The trailer that opens when the game starts, recorded in the game itself. The game is in French. No sound.",
  },
  blocks: [
    {
      type: "note",
      id: "verified",
      tone: "verified",
      text: "Everything on this page comes from the PyCraft repository. The code was written with Claude Code; the idea, the game design, the learning path and the tests with other learners are my work.",
    },
    {
      type: "statement",
      id: "problem",
      text: "Problem: when you learn to code, you can't see what your program does. You read lines, not their effects.",
    },
    {
      type: "text",
      id: "context",
      label: "01 — Context",
      title: "A personal need first.",
      body: [
        "The École 42 Python track chains four subjects: basics, object-oriented programming, exceptions and data structures. I learn better when I can see: I first built PyCraft for myself, to follow these subjects with visual feedback.",
        "The game reuses the concepts of the subjects, never their exercises: it supports the curriculum without giving away the answers.",
      ],
    },
    { type: "visual", id: "world", visual: "pycraft-interface", caption: "In-game screenshot, level 4.1. The program on the left, the world replaying it in the centre, the lesson and its seven steps on the right.", wide: true },
    {
      type: "table",
      id: "mapping",
      label: "02 — The idea",
      title: "The code you write drives the world.",
      columns: ["In your code", "In the world"],
      rows: [
        ["class Zombie:", "A holographic blueprint appears in the creation area, no zombie yet"],
        ["z = Zombie()", "A zombie steps out of the blueprint, labelled “z : Zombie”"],
        ["self.health = 80", "Bubble “health : 100 → 80”, health bar updated"],
        ["class Wolf(Animal)", "A golden thread links the child blueprint to its parent"],
        ["function call, recursion", "A block stacks on the “call stack” tower"],
        ["list / tuple / set / dict", "Shelf with indexes, stone tablet, unordered bag, cabinet with labelled drawers"],
        ["raise / except", "A lightning bolt where the exception starts, a green net where it is caught"],
        ["yield", "The generator pauses and pops out its value"],
      ],
      caption: "Excerpt of the mappings described in the game's README.",
    },
    { type: "visual", id: "scenes", visual: "pycraft-scenes", caption: "Three captures of the world, at the end of the demonstration of three levels (4.1, 6.1 and 11.4). The game is in French.", wide: true },
    {
      type: "text",
      id: "how",
      label: "03 — How it works",
      title: "Run, record, replay.",
      body: [
        "The player's program runs in a sandbox that records everything: function calls, objects created, attributes changed, exceptions raised and caught, prints. The world then replays that run step by step, with a playback bar to move one instruction forward or back.",
        "Each mission is checked by hidden tests with random values: copying an output is not enough. The game gives progressive hints, never the solution.",
      ],
    },
    { type: "visual", id: "acts", visual: "pycraft-map", caption: "The world map in the game: one act per curriculum subject, split into regions, levels and bosses." },
    {
      type: "list",
      id: "choices",
      label: "04 — Design choices",
      title: "Learn, don't copy.",
      items: [
        { title: "Nothing to install", body: "Python's standard library only: start the game from VS Code and the browser opens." },
        { title: "Understand before validating", body: "After each mission: predict what the program will print, a quiz, an explanation in your own words. A level is “mastered” only with one hint at most." },
        { title: "Errors that help", body: "When the program crashes, the error is explained in French, then the game asks questions to find the cause, without giving the fix." },
        { title: "Respect the school", body: "No exercise from the subjects is reused: only the concepts are." },
      ],
    },
    {
      type: "text",
      id: "today",
      label: "05 — Today",
      title: "From a tool for me to a tool for others.",
      body: [
        "PyCraft was made for a single user. Other students at École 42 Lausanne now use it to learn Python, and I presented it to the school's staff.",
        "The repository has more than 80 automated Python tests, plus JavaScript tests for the editor and the world rendering.",
      ],
    },
  ],
};
