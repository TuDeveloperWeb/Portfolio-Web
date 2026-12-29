// src/data/job.ts
import type { Job } from "../types";

export const jobs: Job[] = [
   ```ts
export const jobs: Job[] = [
  {
    id: "udep",
    company: "Universidad de Piura (UDEP)",
    period: "17-07-2025 - Actualidad",
    role: "Analista de Aplicaciones Administrativas",
    duties: [
      "Desarrollé y mantuve aplicaciones web administrativas utilizando PHP y C#/.NET, con Angular en frontend, para los procesos de Admisión, Pensiones y Recursos Humanos.",
      "Realicé el levantamiento y análisis de requerimientos mediante reuniones con las áreas usuarias, identificando necesidades y proponiendo soluciones funcionales.",
      "Elaboré y presenté mockups a los usuarios para validar las propuestas de solución antes de iniciar el desarrollo, asegurando que los requerimientos estuvieran alineados con las necesidades del negocio.",
      "Desarrollé y mantuve integraciones entre Ellucian Banner, Salesforce y aplicaciones institucionales mediante API REST, workflows y servicios de integración.",
      "Automaticé procesos administrativos, resolví incidencias y optimicé consultas y procedimientos almacenados en SQL Server para mejorar la eficiencia de las aplicaciones.",
      "Documenté los cambios implementados, procesos funcionales, requerimientos pendientes e incidencias identificadas durante el desarrollo y mantenimiento de las aplicaciones.",
      "Ejecuté pruebas funcionales, coordiné las validaciones con los usuarios y realicé las certificaciones correspondientes antes de la puesta en producción."
    ],
    tech: [
      "PHP",
      "C#",
      ".NET",
      "Angular",
      "SQL Server",
      "Oracle",
      "API REST",
      "Microservicios",
      "Ellucian Banner",
      "Salesforce",
      "Git",
      "Figma"
    ],
    certificate: ""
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
