// src/types/index.ts


export type SkillCategory = 'Frontend' | 'Backend' | 'Datos' | 'Herramientas';
export type SkillFilter = 'Todo' | SkillCategory;



export interface Skill {
  name: string;
  category: SkillCategory;
  icon: string;
}

export interface AboutTabs {
  id: string;
  label: string;
  text: string;
}

export interface Job {
  id : string,
  company : string,
  period : string,
  role : string,
  duties : string[],
  tech : string[],
  certificate?: string
}