import type { Project } from "../types";

import project1 from '@/assets/images/project1.png'
import project2 from '@/assets/images/project2.png'
import project3 from '@/assets/images/project3.png'

export const projects: Project[] = [
  {
    id: 'beneficios-programas',
    kind: 'Empresa',
    title: 'Beneficios por programas',
    company: 'Universidad de Piura (UDEP)',
    scope: 'Módulo completo',
    summary:
      'Módulo de configuración de vacantes por beneficio y año académico (contables e ilimitados), integrado con la generación de cartas y la asignación de beneficios en Pensiones.',
    modules: [
      'Configuración de beneficios contables (límite exacto) e ilimitados por programa y año académico.',
      'Validación en tiempo real de vacantes asignadas, disponibles y totales por beneficio.',
      'Integración con el módulo de Cartas de Postulantes para emitir beneficios según cupo disponible.',
    ],
    tech: ['PHP', 'Angular', 'SQL Server', 'C#/.NET', 'MariaDB'],
    cover: project1,
    images: [project1, project2, project3],
  },
  {
    id: 'asignacion-beneficios',
    kind: 'Empresa',
    title: 'Asignación de beneficios',
    company: 'Universidad de Piura (UDEP)',
    scope: 'Módulo completo',
    summary:
      'Módulo para asignar a cada postulante los beneficios que le corresponden según su programa y las vacantes configuradas previamente en Admisiones.',
    modules: [
      'Asignación controlada de beneficios por postulante validando cupos contables e ilimitados.',
      'Integración directa con Pensiones para reflejar el beneficio en la liquidación del alumno.',
      'Historial y trazabilidad de beneficios asignados por período y programa.',
    ],
    tech: ['PHP', 'Angular', 'SQL Server', 'C#/.NET', 'API REST'],
    cover: project2,
    images: [project2, project3, project1],
  },
  {
    id: 'Empresa-3',
    kind: 'Empresa',
    title: '[Otro módulo o proyecto]',
    company: '[Empresa]',
    scope: 'Funcionalidad',
    summary: '[Resumen de 1 o 2 líneas]',
    modules: ['[Qué hiciste 1]', '[Qué hiciste 2]'],
    tech: ['[Tecnología]', '[Tecnología]', '[Tecnología]'],
    cover: project3,
    images: [project3, project1, project2],
  },

  // ----- Proyectos Personales (vista previa + GitHub) -----
  {
    id: 'Personal-1',
    kind: 'Personal',
    title: 'Proyecto 2',
    summary: '[Resumen corto del proyecto]',
    modules: ['[Funcionalidad 1]', '[Funcionalidad 2]', '[Funcionalidad 3]'],
    tech: ['[Tecnología]', '[Tecnología]', '[Tecnología]'],
    cover: project2,
    images: [project2, project3],
    repo: 'https://github.com/[tu-usuario]/[repositorio]',
  },
  {
    id: 'Personal-2',
    kind: 'Personal',
    title: 'Proyecto 3',
    summary: '[Resumen corto del proyecto]',
    modules: ['[Funcionalidad 1]', '[Funcionalidad 2]', '[Funcionalidad 3]'],
    tech: ['[Tecnología]', '[Tecnología]', '[Tecnología]'],
    cover: project3,
    images: [project3, project1],
    repo: 'https://github.com/[tu-usuario]/[repositorio]',
  },
  {
    id: 'Personal-3',
    kind: 'Personal',
    title: '[Nombre del proyecto]',
    summary: '[Resumen corto del proyecto]',
    modules: ['[Funcionalidad 1]', '[Funcionalidad 2]', '[Funcionalidad 3]'],
    tech: ['[Tecnología]', '[Tecnología]', '[Tecnología]'],
    cover: project1,
    images: [project1, project2],
    repo: 'https://github.com/[tu-usuario]/[repositorio]',
  },
  {
    id: 'Personal-4',
    kind: 'Personal',
    title: '[Nombre del proyecto]',
    summary: '[Resumen corto del proyecto]',
    modules: ['[Funcionalidad 1]', '[Funcionalidad 2]', '[Funcionalidad 3]'],
    tech: ['[Tecnología]', '[Tecnología]', '[Tecnología]'],
    cover: project2,
    images: [project2, project3],
    repo: 'https://github.com/[tu-usuario]/[repositorio]',
  },
  {
    id: 'Personal-5',
    kind: 'Personal',
    title: '[Nombre del proyecto]',
    summary: '[Resumen corto del proyecto]',
    modules: ['[Funcionalidad 1]', '[Funcionalidad 2]', '[Funcionalidad 3]'],
    tech: ['[Tecnología]', '[Tecnología]', '[Tecnología]'],
    cover: project3,
    images: [project3, project1],
    repo: 'https://github.com/[tu-usuario]/[repositorio]',
  },
  {
    id: 'Personal-6',
    kind: 'Personal',
    title: '[Nombre del proyecto]',
    summary: '[Resumen corto del proyecto]',
    modules: ['[Funcionalidad 1]', '[Funcionalidad 2]', '[Funcionalidad 3]'],
    tech: ['[Tecnología]', '[Tecnología]', '[Tecnología]'],
    cover: project1,
    images: [project1, project2],
    repo: 'https://github.com/[tu-usuario]/[repositorio]',
  }
]