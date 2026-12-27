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

export interface job {
  id : string,
  company : string,
  role : string,
  period : string,
  duties : string[],
  achievements : string,
}