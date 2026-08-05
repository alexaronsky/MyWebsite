export interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  links: { label: string; href: string }[];
  status?: "in-progress";
}

export const projects: Project[] = [
  {
    title: "Hangman Game",
    description:
      "A C# hangman game that challenges players to guess a hidden character name from Lost, revealing letters while limiting incorrect guesses.",
    image: "/images/hangman_image.jpg",
    tags: ["C#"],
    links: [{ label: "View details", href: "/projects/hangman" }],
  },
  {
    title: "Minesweeper",
    description:
      "A strategic C++ and SFML game where players uncover grid squares while avoiding hidden mines, guided by numerical proximity clues.",
    image: "/images/Minesweeper_Cover.png",
    tags: ["C++", "SFML"],
    links: [{ label: "View on GitHub", href: "https://github.com/alexdeluera/Minesweeper" }],
  },
  {
    title: "Pantry Helper",
    description:
      "A C# tool that streamlines meal planning by turning existing ingredients into recipe ideas and generating mindful grocery lists.",
    image: "/images/pantry_image.jpg",
    tags: ["C#"],
    links: [],
    status: "in-progress",
  },
];
