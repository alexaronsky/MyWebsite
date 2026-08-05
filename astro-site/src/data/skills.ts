export interface Skill {
  name: string;
  icon: string;
  summary: string;
  detail: string;
}

export const skills: Skill[] = [
  {
    name: "Python",
    icon: "🐍",
    summary: "Scripting & app logic",
    detail:
      "Comfortable building programs with functions, lists, and dictionaries. Used it for several coursework projects and personal scripts, and I'm actively deepening this into data-focused work.",
  },
  {
    name: "C++",
    icon: "⚙️",
    summary: "Systems & game logic",
    detail:
      "Built a full Minesweeper game using C++ and SFML, from grid logic to rendering. Strong grounding from Programming Fundamentals 2 at UF.",
  },
  {
    name: "SQL",
    icon: "🗄️",
    summary: "Querying & data",
    detail:
      "Getting comfortable with core querying and basic database operations — an area I'm intentionally growing as I take on more data-backed projects.",
  },
  {
    name: "HTML & CSS",
    icon: "🎨",
    summary: "Responsive web UI",
    detail:
      "Built and now rebuilding this very site — responsive layouts, accessible markup, and increasingly component-driven styling with Astro and React.",
  },
];
