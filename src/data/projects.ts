export const gatormind = {
  code: "https://github.com/alexaronsky/GatorMind",
  video: "https://youtu.be/AU7kBfr05Ek",
  stack: "React 18, FastAPI, MongoDB Atlas, ONNX Runtime, scikit-learn",
};

export interface Project {
  title: string;
  description: string;
  stack: string;
  code: string;
}

export const projects: Project[] = [
  {
    title: "StudyTracker",
    description: "A full-stack study planner with timed sessions and progress tracking, built with a team.",
    stack: "React, Node.js, Express, MongoDB",
    code: "https://github.com/alexaronsky/StudyTracker",
  },
  {
    title: "Minesweeper",
    description: "Minesweeper in C++ and SFML, from grid logic to rendering.",
    stack: "C++, SFML",
    code: "https://github.com/alexaronsky/Minesweeper",
  },
];
