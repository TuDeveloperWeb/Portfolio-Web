
// src/data/projects.ts
import type { Project } from "../types";

// Imágenes generales
import project1 from '@/assets/images/project1.png'
import project2 from '@/assets/images/projects/gestion-beneficios/beneficios.png'
import project3 from '@/assets/images/project3.png'

// Gestión de Beneficios y Vacantes

import beneficiosImg from '@/assets/images/projects/gestion-beneficios/beneficios.png'
import beneficioModalImg from '@/assets/images/projects/gestion-beneficios/beneficio-modal.png'
import beneficioVacantesImg from '@/assets/images/projects/gestion-beneficios/beneficio-vacantes.png'
import beneficioVacantesModalImg from '@/assets/images/projects/gestion-beneficios/beneficio-vacantes-modal.png'
import beneficioVacantesProgramaImg from '@/assets/images/projects/gestion-beneficios/beneficio-vacantes-programa.png'
import beneficioVacantesProgramaModalImg from '@/assets/images/projects/gestion-beneficios/beneficio-vacantes-programa-modal.png'
import asignacionBeneficiosImg from '@/assets/images/projects/gestion-beneficios/asignacion-beneficios.png'
import asignacionBeneficiosPensionesImg from '@/assets/images/projects/gestion-beneficios/asignacion-beneficios-pensiones.png'
import asignacionBeneficiosEjemploImg from '@/assets/images/projects/gestion-beneficios/asignacion-beneficios-ejemplo.png'

export const projects: Project[] = [

  // ==========================================
  // PROYECTOS EMPRESARIALES - UDEP
  // ==========================================

  {
    id: 'gestion-beneficios',
    kind: 'Empresa',
    title: 'Gestión de Beneficios y Vacantes',
    company: 'Universidad de Piura (UDEP)',
    scope: 'Admisión y Pensiones',

    shortSummary:
      'Configuración de vacantes y asignación de beneficios económicos.',

    summary:
      'Sistema que integra Admisión y Pensiones para configurar vacantes por programa académico, controlar su disponibilidad y asignar beneficios económicos a los postulantes, aplicando descuentos según sus escalas.',

    modules: [
      'Configuración de beneficios y vacantes por programa y año académico.',
      'Registro y administración de beneficios contables e ilimitados.',
      'Control de cupos disponibles y asignación de beneficios.',
      'Aplicación de descuentos, reducción de escala y doble descuento.',
      'Cálculo de importes y generación de cartas de postulantes.',
    ],

    tech: [
      'PHP',
      'C#/.NET',
      'Angular',
      'SQL Server',
      'MariaDB',
      'API REST',
    ],

    cover: beneficioVacantesImg,

    images: [
      beneficiosImg,
      beneficioModalImg,
      beneficioVacantesImg,
      beneficioVacantesModalImg,
      beneficioVacantesProgramaImg,
      beneficioVacantesProgramaModalImg,
      asignacionBeneficiosImg,
      asignacionBeneficiosPensionesImg,
      asignacionBeneficiosEjemploImg,
      asignacionBeneficiosEjemploImg,
    ],

    captions: [
      'Maestro de beneficios',
      'Registro de beneficios',
      'Configuración de beneficios y vacantes',
      'Registro de vacantes',
      'Beneficios por programa académico',
      'Registro de beneficios por programa',
      'Asignación de beneficios',
      'Asignación de beneficios en Pensiones',
      'Ejemplo de asignación de beneficios',
    ],
  },

  {
    id: 'cartas-escalas',
    kind: 'Empresa',
    title: 'Cartas de Postulantes, Cronogramas y Escalas',
    company: 'Universidad de Piura (UDEP)',
    scope: 'Módulos y mejoras',

    shortSummary:
      'Gestión de cartas, cronogramas de cuotas y escalas de pensiones.',

    summary:
      'Sistema orientado a la configuración de cronogramas, gestión de escalas de pensiones y generación de cartas de postulantes, administrando importes y lineamientos económicos por período académico.',

    modules: [
      'Configuración de cronogramas de emisión de cartas y cuotas.',
      'Gestión de escalas de pensiones por programa académico.',
      'Consulta y descarga de lineamientos de escalas.',
      'Mejoras y correcciones en la generación de cartas.',
    ],

    tech: [
      'PHP',
      'Angular',
      'SQL Server',
      'API REST',
    ],

    cover: project2,

    images: [
      project2,
      project3,
      project1,
    ],

    captions: [
      'Gestión de cronogramas',
      'Cartas de postulantes',
      'Escalas de pensiones',
    ],
  },

  {
    id: 'convocatoria-docente',
    kind: 'Empresa',
    title: 'Proceso de Convocatoria Docente',
    company: 'Universidad de Piura (UDEP)',
    scope: '3 módulos integrados',

    shortSummary:
      'Sistema de convocatoria, registro y contratación de docentes.',

    summary:
      'Sistema para gestionar el proceso de convocatoria docente, desde la configuración de contratos y registro de docentes por facultad hasta la revisión de información, cálculo de remuneraciones y generación de contratos por Recursos Humanos.',

    modules: [
      'Configuración de convocatorias y condiciones contractuales.',
      'Registro de docentes por facultad.',
      'Validación de información y cálculo de remuneraciones.',
      'Generación de contratos desde Recursos Humanos.',
    ],

    tech: [
      'C#/.NET',
      'Angular',
      'SQL Server',
      'API REST',
      'Git',
      'Jira',
      'Scrum',
    ],

    cover: project3,

    images: [
      project3,
      project1,
      project2,
    ],

    captions: [
      'Configuración de convocatorias',
      'Registro de docentes',
      'Revisión de Recursos Humanos',
    ],
  },

  {
    id: 'integracion-banner',
    kind: 'Empresa',
    title: 'Integración Ellucian Banner y Salesforce',
    company: 'Universidad de Piura (UDEP)',
    scope: 'Integración y workflows',

    shortSummary:
      'Integración de sistemas institucionales mediante API REST.',

    summary:
      'Integración de la plataforma de Admisión y Salesforce con Ellucian Banner para sincronizar información de postulantes y apoderados, automatizando procesos institucionales mediante servicios API REST y workflows.',

    modules: [
      'Desarrollo de servicios API REST para conectar sistemas institucionales.',
      'Sincronización de datos personales y apoderados con Salesforce.',
      'Implementación y adecuación de workflows en Banner.',
      'Mantenimiento y corrección de procesos de integración.',
    ],

    tech: [
      'PHP',
      'C#/.NET',
      'API REST',
      'Ellucian Banner',
      'Salesforce',
      'SQL Server',
      'Git',
    ],

    cover: project1,

    images: [
      project1,
      project3,
      project2,
    ],

    captions: [
      'Integración de sistemas',
      'Sincronización con Salesforce',
      'Workflows en Banner',
    ],
  },

]
