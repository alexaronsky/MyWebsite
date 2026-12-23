export const links = {
  email: "alexandra.aronsky@gmail.com",
  github: "https://github.com/alexaronsky",
  linkedin: "https://www.linkedin.com/in/alexandra-aronsky/",
  resume: "/resume.pdf",
};

export const proof = [
  { name: "Ignyte Group", detail: "Technology Consultant since May 2026" },
  { name: "UT Austin", detail: "M.S. Computer Science, anticipated December 2028" },
  { name: "ServiceNow", detail: "Certified Application Developer (CAD) and Certified System Administrator (CSA)" },
];

export interface Job {
  title: string;
  company: string;
  dates: string;
  points: string[];
}

export const experience: Job[] = [
  {
    title: "Technology Consultant",
    company: "Ignyte Group",
    dates: "May 2026 to present",
    points: [
      "Build case lifecycles, server-side validation and role-based access for a state health agency's ServiceNow application.",
      "Complete 13 to 16 story points per sprint, with no significant turnbacks in code review or cross-testing.",
    ],
  },
  {
    title: "Project Engineer, supporting Pratt & Whitney",
    company: "Belcan Engineering",
    dates: "Feb 2024 to May 2026",
    points: [
      "Turned client requirements into specifications and development tickets; average ticket lifecycle fell 30%.",
      "Coordinated schedules, engineering changes and deliverables across client and engineering teams.",
    ],
  },
  {
    title: "Validation and Product Development Engineer",
    company: "Newell Brands",
    dates: "June 2022 to Feb 2024",
    points: [],
  },
];

export const skills = [
  { group: "Languages", items: "Python, Java, C++, JavaScript, SQL" },
  { group: "Backend and data", items: "REST APIs, Node.js, Express, MongoDB, MariaDB" },
  { group: "Platforms and tools", items: "ServiceNow (CAD, CSA, CIS-CSM), React, Git, GitHub Actions" },
];

export const education = [
  {
    school: "University of Texas at Austin",
    degree: "M.S. Computer Science, Focus in Machine Learning",
    date: "Anticipated December 2028",
  },
  {
    school: "University of Florida",
    degree: "B.S. Computer Science",
    honor: "Member, Tau Beta Pi engineering honor society",
    date: "2026",
  },
  {
    school: "Florida Atlantic University",
    degree: "B.S. Mechanical Engineering, Mathematics Minor",
    date: "2020",
  },
];
