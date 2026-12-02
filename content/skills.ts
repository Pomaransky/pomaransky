type SkillBase = { featured?: boolean };

export type Skill = SkillBase & ({ name: string } | { key: string });

export type SkillCategory = {
  sectionTitle: string;
  skills: Skill[];
};

export const skillsContent: SkillCategory[] = [
  {
    sectionTitle: "Skills.frameworksAndLibraries",
    skills: [
      { name: "Angular (v14-v22)", featured: true },
      { name: "React", featured: true },
      { name: "Next.js" , featured: true},
      { name: "NgRx (including SignalStore)" , featured: true},
      { name: "RxJS" , featured: true},
      { name: "PrimeNG" },
      { name: "Angular Material" },
      { name: "Bootstrap" },
      { name: "Formly" },
      { name: "FullCalendar" },
      { name: "i18n" },
      { name: "Ngx-translate" },
      { name: "react-intl" },
      { name: "Redux Toolkit" },
      { name: "Zustand" },
      { name: "React Native" },
      { name: "Strapi 5" },
    ],
  },
  {
    sectionTitle: "Skills.languagesAndStyling",
    skills: [
      { name: "TypeScript", featured: true },
      { name: "JavaScript" },
      { name: "CSS3" },
      { name: "HTML5" },
      { name: "SCSS/SASS" },
      { name: "Tailwind" },
    ],
  },
  {
    sectionTitle: "Skills.toolsAndWorkflow",
    skills: [
      { name: "Unit Testing (Jasmine, Karma)" },
      { name: "Git", featured: true },
      { name: "npm" },
      { name: "yarn" },
      { name: "CI/CD (Jenkins)" },
      { name: "Node.js" },
      { name: "Angular CLI" },
      { name: "Figma" },
      { name: "JIRA" },
      { name: "Confluence" },
      { name: "Cursor AI" },
      { name: "REST API" , featured: true},
      { name: "Claude Code", featured: true },
      { name: "Open API (Swagger)" },
      { name: "GraphQL" },
      { name: "GitHub" },
      { name: "Bitbucket" },
    ],
  },
  {
    sectionTitle: "Skills.practices",
    skills: [
      { name: "Single Page Applications (SPA)", featured: true },
      { name: "Microfrontends", featured: true },
      { name: "Monorepo" },
      { name: "Mobile First" },
      { name: "Responsive Web Design (RWD)", featured: true },
      { name: "Code Review" },
      { key: "Skills.wcagAccessibility", featured: true },
      { name: "Agile (Scrum/Kanban)" },
      { name: "Clean Code (DRY, SOLID, KISS)" },
    ],
  },
  {
    sectionTitle: "Skills.softSkills",
    skills: [
      { key: "Skills.crossFunctionalCollaboration", featured: true },
      { key: "Skills.ownership", featured: true },
      { key: "Skills.analyticalProblemSolving" },
      { key: "Skills.stakeholderCommunication" }
    ],
  },
  {
    sectionTitle: "Skills.languages",
    skills: [
      { key: "Skills.polish" },
      { key: "Skills.english" },
    ],
  },
];
