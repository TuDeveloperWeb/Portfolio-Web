// src/data/skills.ts
import type { Skill, SkillFilter } from "../types";

export const categories: SkillFilter[] = [
  "Todo",
  "Frontend",
  "Backend",
  "Datos",
  "Herramientas",
];

export const skills: Skill[] = [
  // Frontend
  { name: "HTML", category: "Frontend", icon: "devicon-plain:html5" },
  { name: "CSS", category: "Frontend", icon: "devicon-plain:css3" },
  {
    name: "JavaScript",
    category: "Frontend",
    icon: "devicon-plain:javascript",
  },
  {
    name: "TypeScript",
    category: "Frontend",
    icon: "devicon-plain:typescript",
  },
  { name: "Vue.js", category: "Frontend", icon: "devicon-plain:vuejs" },
  { name: "React.js", category: "Frontend", icon: "devicon-plain:react" },
  { name: "Angular", category: "Frontend", icon: "devicon-plain:angular" },
  { name: "Vuetify", category: "Frontend", icon: "devicon-plain:vuetify" },
  { name: "Bootstrap", category: "Frontend", icon: "devicon-plain:bootstrap" },
  { name: "Sass", category: "Frontend", icon: "devicon-plain:sass" },

  // Backend
  { name: "PHP", category: "Backend", icon: "devicon-plain:php" },
  { name: "Laravel", category: "Backend", icon: "devicon-plain:laravel" },
  { name: "Node.js", category: "Backend", icon: "devicon-plain:nodejs" },
  { name: "Python", category: "Backend", icon: "devicon-plain:python" },
  { name: "C#", category: "Backend", icon: "devicon-plain:csharp" },
  { name: ".NET", category: "Backend", icon: "devicon-plain:dotnetcore" },
  { name: "REST API", category: "Backend", icon: "mdi:api" },

  // Datos
  { name: "MySQL", category: "Datos", icon: "devicon-plain:mysql" },
  { name: "MariaDB", category: "Datos", icon: "devicon-plain:mariadb" },
  { name: "PostgreSQL", category: "Datos", icon: "devicon-plain:postgresql" },
  {
    name: "SQL Server",
    category: "Datos",
    icon: "devicon-plain:microsoftsqlserver",
  },
  { name: "Oracle", category: "Datos", icon: "devicon-plain:oracle" },
  { name: "Power BI", category: "Datos", icon: "mdi:chart-bar" },

  // Herramientas
  { name: "Git", category: "Herramientas", icon: "devicon-plain:git" },
  { name: "Docker", category: "Herramientas", icon: "devicon-plain:docker" },
  {
    name: "AWS",
    category: "Herramientas",
    icon: "devicon-plain:amazonwebservices",
  },
  { name: "Linux", category: "Herramientas", icon: "devicon-plain:linux" },
  { name: "Scrum", category: "Herramientas", icon: "mdi:account-group" },
  { name: "Office", category: "Herramientas", icon: "mdi:microsoft-office" },
  { name: "Salesforce", category: "Herramientas", icon: "devicon-plain:salesforce" },
];