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

