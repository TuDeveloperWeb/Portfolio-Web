// src/data/job.ts
import type { Job } from "../types";

const base = import.meta.env.BASE_URL;

export const jobs: Job[] = [
  {
    id: "udep",
    company: "Universidad de Piura (UDEP)",
    period: "07/2025 - Actualidad",
    role: "Analista de Aplicaciones Administrativas",
    duties: [
      "Desarrollé y mantuve aplicaciones web administrativas con PHP y C#/.NET, utilizando Angular en frontend, para las áreas de Admisión, Pensiones y Recursos Humanos.",
      "Realicé el levantamiento y análisis de requerimientos con las áreas usuarias, elaborando y presentando mockups para validar las soluciones antes de su desarrollo.",
      "Desarrollé y mantuve integraciones entre Ellucian Banner, Salesforce y sistemas institucionales mediante API REST y workflows.",
      "Optimicé consultas y procedimientos almacenados en SQL Server, desarrollando automatizaciones y corrigiendo errores en los procesos administrativos.",
      "Brindé soporte funcional a los usuarios en aplicaciones institucionales, resolviendo incidencias y documentando soluciones y procedimientos para facilitar el mantenimiento y la continuidad operativa de los sistemas.",
    ],
    tech: [
      "PHP", "C#", ".NET", "Angular", "SQL Server", "MariaDB",
      "API REST", "Ellucian Banner", "Salesforce", "Git", "Balsamiq", "Jira", "Scrum",
    ],
    certificate: `${base}certificates/certificado-udep.pdf`,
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
      "Colaborar en el desarrollo de microservicios con Node.js para procesar datos y generar documentos PDF, integrados con el sistema principal en Laravel.",
    ],
    tech: [
      "PHP", "Laravel", "Vue.js", "PostgreSQL", "Node.js",
      "Microservicios", "Google Cloud Storage", "SOLID", "Scrum", "Git",
    ],
    certificate: `${base}certificates/certificado-vonex.pdf`,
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
    tech: [
      "PHP", "Laravel", "Vue.js", "MySQL", "Stored Procedures",
      "AWS", "Figma", "Jira", "Notion", "Scrum", "Git",
    ],
    certificate: `${base}certificates/certificado-amg.pdf`,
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
    tech: [
      "PHP", "Laravel", "MySQL", "SQL Server", "SSRS", "jQuery", "AJAX", "Git",
    ],
    certificate: `${base}certificates/certificado-simed.pdf`,
  },
];