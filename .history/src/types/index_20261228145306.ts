// src/types/index.ts


export type SkillCategory = 'Frontend' | 'Backend' | 'Datos' | 'Herramientas';
export type SkillFilter = 'Todo' | SkillCategory;
export type ProjectKind = 'Empresa' | 'Personal';
export type ProjectFilter = 'Todos' | ProjectKind;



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
  id : string;
  company : string;
  period : string;
  role : string;
  duties : string[];
  tech : string[];
  certificate?: string;
}

export interface Project {
  id: string;
  kind: ProjectKind;
  title: string;
  /** Nombre de la empresa (solo proyectos de empresa) */
  company?: string;
  shortSummary :string;
  /** Texto corto que se ve en el reverso de la tarjeta */
  summary: string;
  /** Alcance de mi participación (empresa): 'Módulo completo' o 'Funcionalidad' */
  scope?: string;
  /** Lo que desarrollé (empresa) o funcionalidades (personal) */
  modules: string[];
  tech: string[];
  /** Imagen de la tarjeta */
  cover: string;
  /** Imágenes del carrusel de la vista previa */
  images: string[];
  /** Repositorio de GitHub (solo proyectos personales) */
  repo?: string;
  captions? : string[];
}

export interface ProjectTabs {
  id : ProjectFilter;
  label : string;
  count : number;
}