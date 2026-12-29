// src/data/projects.ts
import type { Project } from "../types";

import project1 from "@/assets/images/projects/gestion-beneficios/beneficio-vacantes.png";
import project2 from '@/assets/images/project2.png'
import project3 from '@/assets/images/project3.png'

export const projects: Project[] = [
  // ----- Proyectos de Empresa (UDEP) -----
  {
    id: 'gestion-beneficios',
    kind: 'Empresa',
    title: 'Gestión de Beneficios y Vacantes',
    company: 'Universidad de Piura (UDEP)',
    scope: 'Módulos integrados',
    shortSummary: 'Configuración de vacantes y asignación de beneficios con descuentos por escala.',
    summary:
      'Flujo completo de beneficios: Admisiones configura las vacantes por programa y año (contables o ilimitadas), y Pensiones asigna el beneficio al postulante calculando el descuento según su escala para generar la carta con importes mensuales y semestrales.',
    modules: [
      'Configuración de beneficios contables e ilimitados por programa y año académico, con control de cupos en tiempo real.',
      'Asignación de beneficios en Pensiones validando disponibilidad y calculando descuentos por escala.',
      'Integración entre Admisiones, Cartas de Postulantes y Pensiones para emitir la carta final del postulante.',
    ],
    tech: ['PHP', 'C#/.NET', 'Angular', 'SQL Server', 'MariaDB', 'API REST'],
    cover: project1,
    images: [project1, project2, project3],
  },
  {
    id: 'cartas-escalas',
    kind: 'Empresa',
    title: 'Cartas de Postulantes, Cronogramas y Escalas',
    company: 'Universidad de Piura (UDEP)',
    scope: 'Módulos y mejoras',
    shortSummary: 'Cronogramas, cuotas y generación de cartas de postulantes con sus escalas.',
    summary:
      'Conjunto de módulos para configurar cronogramas de emisión y cuotas, y gestionar la generación de cartas de postulantes, incluyendo la visualización y descarga de la escala de pensiones asociada a un beneficio.',
    modules: [
      'Configuración de cronogramas de emisión de cartas y cronogramas de cuotas por período académico.',
      'Corrección de funcionalidades y bugs en el flujo de generación de Cartas de Postulantes.',
      'Implementación del botón “Visualizar escala de pensiones” con modal de consulta y descarga de lineamientos.',
    ],
    tech: ['PHP', 'Angular', 'SQL Server', 'API REST'],
    cover: project2,
    images: [project2, project3, project1],
  },
  {
    id: 'convocatoria-docente',
    kind: 'Empresa',
    title: 'Proceso de Convocatoria Docente',
    company: 'Universidad de Piura (UDEP)',
    scope: '3 módulos integrados',
    shortSummary: 'Convocatoria, registro y revisión de docentes hasta generar el contrato.',
    summary:
      'Sistema para el área de Personal/RRHH que cubre el proceso completo de convocatoria docente: configuración de contrato, registro de docentes por facultad, y revisión con cálculo de remuneraciones para generar el contrato.',
    modules: [
      'Módulo de Convocatoria: definición de fechas de inicio/fin de contrato y apertura del proceso.',
      'Módulo de Registro de Docentes: carga de información gestionada por cada facultad.',
      'Módulo de Revisión (RRHH): validación de datos, cálculo de remuneraciones y generación de contrato.',
    ],
    tech: ['C#/.NET', 'Angular', 'SQL Server', 'API REST', 'Git', 'Jira', 'Scrum'],
    cover: project3,
    images: [project3, project1, project2],
  },
  {
    id: 'integracion-banner',
    kind: 'Empresa',
    title: 'Integración Ellucian Banner y Salesforce',
    company: 'Universidad de Piura (UDEP)',
    scope: 'Integración y workflows',
    shortSummary: 'Integración de Admisión y Salesforce con Ellucian Banner mediante API REST.',
    summary:
      'Integración de sistemas institucionales (Admisión y Salesforce) con Ellucian Banner mediante API REST y workflows para el lanzamiento de Banner.',
    modules: [
      'Desarrollo de servicios API REST para conectar la plataforma de Admisión y Salesforce con Banner.',
      'Implementación de workflows para solicitudes estudiantiles dentro del ecosistema Banner.',
      'Soporte y mantenimiento de integraciones existentes con sistemas internos y externos.',
    ],
    tech: ['PHP', 'C#/.NET', 'API REST', 'Ellucian Banner', 'Salesforce', 'SQL Server', 'Git'],
    cover: project1,
    images: [project1, project3, project2],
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
  },
]