// src/types/index.ts

export type SkillCategory = 'Frontend' | 'Backend' | 'Datos' | 'Herramientas';

export interface Skill {
  name: string;
  category: SkillCategory;
  icon: string;
}

export interface AboutTab {
  id: string;
  label: string;
  text: string;
}

// Si luego agregas proyectos, experiencia, etc., los sumas aquí abajo:
// export interface Project { ... }
// export interface Experience { ... }