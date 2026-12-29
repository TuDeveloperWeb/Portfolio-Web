// src/data/projects.ts
import type { Project } from "../types";

import project1 from '@/assets/images/project1.png'
import project2 from '@/assets/images/project2.png'
import project3 from '@/assets/images/project3.png'

export const projects: Project[] = [
  // ----- Proyectos de Empresa (UDEP) -----
  {
    id: 'beneficios-programas',
    kind: 'Empresa',
    title: 'Beneficios por programas',
    company: 'Universidad de Piura (UDEP)',
    scope: 'Módulo completo',
    summary:
      'Módulo de Admisiones para configurar la cantidad de vacantes por beneficio y año académico, definiendo si el beneficio es contable (con límite exacto) o ilimitado.',
    modules: [
      'Configuración de beneficios contables (con cantidad límite) e ilimitados por programa y año académico.',
      'Control en tiempo real de programas asignados, total de vacantes, asignadas y disponibles.',
      'Definición de cupos que alimentan los módulos de Cartas de Postulantes y Asignación de Beneficios en Pensiones.',
    ],
    tech: ['PHP', 'C#/.NET', 'Angular', 'SQL Server', 'MariaDB'],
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
      'Módulo de Pensiones que permite asignar a un postulante un beneficio configurado por Admisiones, aplicando el descuento según su escala y generando la carta con los importes mensuales y semestrales.',
    modules: [
      'Asignación de beneficios por postulante validando cupos contables e ilimitados.',
      'Cálculo automático del descuento según la escala del postulante y el beneficio asociado.',
      'Generación de carta con el detalle de importes mensuales, semestrales, escala y beneficio aplicado.',
    ],
    tech: ['PHP', 'C#/.NET', 'Angular', 'SQL Server', 'API REST'],
    cover: project2,
    images: [project2, project3, project1],
  },
  {
    id: 'cronograma-cartas',
    kind: 'Empresa',
    title: 'Cronograma de cartas',
    company: 'Universidad de Piura (UDEP)',
    scope: 'Módulo completo',
    summary:
      'Módulo de configuración que permite definir las fechas y plazos para la emisión de cartas dentro del sistema de Cartas de Postulantes.',
    modules: [
      'Configuración y gestión del cronograma para la emisión de cartas por período y programa.',
      'Definición de fechas límite y ventanas de emisión que controlan la generación de cartas de postulantes.',
      'Integración con el módulo de Cartas de Postulantes para habilitar o restringir la emisión según el cronograma vigente.',
    ],
    tech: ['PHP', 'C#/.NET', 'Angular', 'SQL Server', 'API REST'],
    cover: project3,
    images: [project3, project1, project2],
  },
  {
    id: 'cronograma-cuotas',
    kind: 'Empresa',
    title: 'Cronograma de cuotas',
    company: 'Universidad de Piura (UDEP)',
    scope: 'Módulo completo',
    summary:
      'Módulo de configuración de cuotas y fechas de pago que alimenta la generación de cartas de postulantes con los importes y vencimientos correspondientes.',
    modules: [
      'Configuración de cuotas por período académico, incluyendo fechas de vencimiento e importes.',
      'Integración directa con la generación de cartas para mostrar el detalle de pagos mensuales y semestrales.',
      'Gestión de escalas y conceptos asociados a cada cuota según el programa o beneficio.',
    ],
    tech: ['PHP', 'C#/.NET', 'Angular', 'SQL Server'],
    cover: project1,
    images: [project1, project3, project2],
  },
  {
    id: 'cartas-postulantes',
    kind: 'Empresa',
    title: 'Cartas de postulantes',
    company: 'Universidad de Piura (UDEP)',
    scope: 'Mantenimiento y mejora',
    summary:
      'Módulo de generación y emisión de cartas para postulantes. Colaboré corrigiendo funcionalidades existentes e implementé la acción de visualización y descarga de la escala de pensiones asociada a un beneficio.',
    modules: [
      'Corrección de bugs y ajustes de funcionalidad en el flujo existente de generación de cartas.',
      'Implementación del botón “Visualizar escala de pensiones” cuando el postulante tiene un beneficio asociado.',
      'Desarrollo del modal de consulta de escala de pensiones con visualización de información y descarga de lineamientos.',
    ],
    tech: ['PHP', 'Angular', 'SQL Server', 'API REST'],
    cover: project2,
    images: [project2, project1, project3],
  },
  {
    id: 'convocatoria-docente',
    kind: 'Empresa',
    title: 'Proceso de Convocatoria Docente',
    company: 'Universidad de Piura (UDEP)',
    scope: '3 módulos integrados',
    summary:
      'Sistema desarrollado para el área de Personal/RRHH que gestiona el proceso completo de convocatoria docente: desde la configuración de fechas de contrato y registro de docentes por facultad, hasta la validación de datos y cálculo de remuneraciones para la generación de contratos.',
    modules: [
      'Módulo de Convocatoria: configuración de fechas de inicio y fin de contrato y apertura del proceso.',
      'Módulo de Registro de Docentes: registro de información de docentes gestionado por cada facultad.',
      'Módulo de Revisión (RRHH): validación de datos completos, verificación de requisitos y cálculo de remuneraciones para la generación del contrato.',
    ],
    tech: ['C#/.NET', 'Angular', 'SQL Server', 'API REST', 'Git', 'Jira', 'Scrum'],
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