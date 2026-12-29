// src/data/job.ts
import type { Job } from "../types";

export const jobs: Job[] = [
   {
    id: 'udep',
    company: 'Universidad de Piura (UDEP)',
    period: '17-07-2025 - Actualidad', // Ajusta a 2023 si fue el año correcto
    role: 'Analista de Aplicaciones Administrativas',
    duties: [
      'Desarrollar y mantener aplicaciones administrativas en PHP para las áreas de Admisión y Pensiones, abarcando el levantamiento de información, análisis de requerimientos y gestión de proyectos.',
      'Colaborar en la integración de Ellucian Banner con los sistemas institucionales (plataforma de Admisión y Salesforce), desarrollando workflows e implementando servicios API REST necesarios para el lanzamiento de Banner.',
      'Implementar mejoras funcionales y optimizaciones en la plataforma de Admisión, corrigiendo bugs y optimizando consultas SQL para mejorar el rendimiento de los sistemas.',
      'Desarrollar el proyecto de convocatoria de docentes para el área de Personal en el sistema Zuriel, cubriendo el análisis, implementación y puesta en marcha.',
      'Brindar soporte técnico y funcional a los usuarios finales en los sistemas institucionales, incluyendo la plataforma Argus, resolviendo incidencias y asegurando la continuidad operativa.',
      'Documentar las fases del ciclo de vida del desarrollo de software y ejecutar pruebas funcionales para garantizar la calidad antes de la entrega.'
    ],
    tech: [
      'PHP',
      'C#',
      'SQL Server',
      'MySQL',
      'Oracle',
      'API REST',
      'Ellucian Banner',
      'Salesforce',
      'Zuriel',
      'Argus',
      'Git'
    ],
    certificate: ''
  },
  {
    id: "vonex",
    company: "VONEX",
    period: "04/2024 - 03/2025",
    role: "Desarrollador Backend",
    duties: [
      "Analizar requisitos funcionales y no funcionales en coordinación con distintas áreas del negocio.",
      "Diseñar y desarrollar módulos eficientes, reutilizables y mantenibles con Laravel (PHP) y Vue.js aplicando principios SOLID.",
      "Automatizar tareas programadas (cron jobs) para mantenimiento, notificaciones y procesos periódicos con Laravel Scheduler.",
      "Implementar consultas y relaciones avanzadas en PostgreSQL optimizando rendimiento e integridad de datos.",
      "Identificar y resolver errores críticos en aplicaciones internas asegurando la continuidad operativa.",
      "Colaborar en el desarrollo de un microservicio en Node.js para procesar datos y generar documentos PDF, integrado con Laravel.",
    ],
    tech: ["PHP", "Laravel", "Vue.js", "PostgreSQL", "Node.js", "SOLID", "Git"],
    certificate: "",
  },
  {
    id: "amg",
    company: "A.M.G PERU",
    period: "05/2023 - 12/2023",
    role: "Software Engineer",
    duties: [
      "Participar en el desarrollo de un ERP utilizando PHP, Laravel y Vue.js, construyendo soluciones integradas de backend y frontend.",
      "Diseñar y construir módulos eficientes, testeables y reutilizables, asegurando mantenimiento y escalabilidad.",
      "Brindar soporte en la optimización de procedimientos almacenados (Stored Procedures) en MySQL para mejorar el rendimiento.",
      "Realizar análisis técnico del código existente y refactorizaciones orientadas a calidad, eficiencia y legibilidad.",
    ],
    tech: ["PHP", "Laravel", "Vue.js", "MySQL", "Stored Procedures", "Git"],
    certificate: "",
  },
  {
    id: "simed",
    company: "SIMED PERU",
    period: "05/2022 - 01/2023",
    role: "Practicante de TI",
    duties: [
      "Desarrollar una aplicación web para gestión de requisiciones de usuarios con PHP, Laravel y MySQL, usando HTML, CSS, JavaScript, jQuery y AJAX.",
      "Realizar mantenimiento preventivo y correctivo de laptops garantizando su operatividad y desempeño.",
      "Recepcionar y analizar incidencias reportadas por áreas usuarias, coordinando con equipos informáticos (laptops, correos, impresoras).",
      "Brindar soporte en el mantenimiento y mejora de aplicaciones existentes, optimizando su rendimiento y funcionalidad.",
      "Optimizar procedimientos almacenados (Stored Procedures) en SQL Server para mejorar consultas y reportes.",
      "Brindar soporte en la generación y optimización de reportes con SQL Reporting Services (SSRS).",
    ],
    tech: ["PHP", "Laravel", "MySQL", "SQL Server", "SSRS", "jQuery", "AJAX"],
    certificate: "",
  },
];
