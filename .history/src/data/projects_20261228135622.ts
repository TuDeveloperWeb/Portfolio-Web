
// src/data/projects.ts
import type { Project } from "../types";

import project1 from "@/assets/images/project1.png";
import project2 from "@/assets/images/project2.png";
import project3 from "@/assets/images/project3.png";

export const projects: Project[] = [

  // ==========================================
  // PROYECTOS PROFESIONALES - UDEP
  // ==========================================

  {
    id: "gestion-beneficios",
    kind: "Empresa",
    title: "Gestión de Beneficios y Vacantes",
    company: "Universidad de Piura (UDEP)",
    scope: "Módulos integrados",
    
    shortSummary:
      "Gestión de vacantes, becas y beneficios económicos con asignación automatizada de descuentos según la escala de pensiones.",

    summary:
      "Sistema institucional que integra los procesos de Admisión y Pensiones para administrar la disponibilidad de vacantes y la asignación de beneficios económicos a los postulantes. Permite configurar beneficios por programa académico y año de admisión, controlar cupos disponibles y calcular automáticamente los descuentos correspondientes según las escalas de pensiones, facilitando la generación de cartas con importes mensuales y semestrales.",

    modules: [
      "Configuración de beneficios, becas y vacantes por programa académico y año de admisión, contemplando cupos limitados e ilimitados.",
      
      "Control de disponibilidad y asignación de vacantes en tiempo real, evitando superar los límites establecidos para cada beneficio.",
      
      "Implementación de reglas de negocio para la asignación de beneficios: aplicación de descuentos, reducción de escala, doble descuento y aplicación de escala regular.",
      
      "Cálculo de descuentos considerando las escalas de pensiones y los importes mensuales y semestrales.",
      
      "Integración entre Admisión, Pensiones y Cartas de Postulantes para la generación de cartas con los beneficios asignados."
    ],

    tech: [
      "PHP",
      "C#/.NET",
      "Angular",
      "SQL Server",
      "MariaDB",
      "API REST"
    ],

    cover: project1,
    images: [project1, project2, project3],
  },

  {
    id: "cartas-escalas",
    kind: "Empresa",
    title: "Cartas de Postulantes, Cronogramas y Escalas",
    company: "Universidad de Piura (UDEP)",
    scope: "Desarrollo y mantenimiento",

    shortSummary:
      "Administración de escalas de pensiones, cronogramas de cuotas y generación de cartas económicas para postulantes.",

    summary:
      "Desarrollo y mantenimiento de funcionalidades para la gestión de escalas de pensiones y generación de cartas de postulantes. El sistema permite configurar cronogramas de emisión y vencimiento de cuotas, consultar las escalas económicas asociadas a cada programa académico y gestionar los importes correspondientes a los períodos de admisión.",

    modules: [
      "Configuración y administración de cronogramas para la emisión de cartas y programación de cuotas por período académico.",
      
      "Implementación y adecuación de funcionalidades para la consulta y gestión de escalas de pensiones por programa académico.",
      
      "Incorporación de importes mensuales y semestrales de períodos anteriores para la configuración y cálculo de escalas especiales.",
      
      "Implementación de la opción para visualizar las escalas de pensiones mediante ventanas modales y descargar sus respectivos lineamientos.",
      
      "Corrección de incidencias en la generación de cartas de postulantes y adecuación de las reglas de asignación de beneficios."
    ],

    tech: [
      "PHP",
      "Angular",
      "SQL Server",
      "API REST"
    ],

    cover: project2,
    images: [project2, project3, project1],
  },

  {
    id: "convocatoria-docente",
    kind: "Empresa",
    title: "Sistema de Convocatoria Docente",
    company: "Universidad de Piura (UDEP)",
    scope: "3 módulos integrados",

    shortSummary:
      "Automatización del proceso de convocatoria, registro, evaluación y contratación de docentes universitarios.",

    summary:
      "Sistema orientado al área de Personal y Recursos Humanos para gestionar el proceso de convocatoria docente de la universidad. Integra la configuración de convocatorias, el registro de docentes por facultad y la revisión de información por parte de Recursos Humanos, incluyendo la validación de datos, el cálculo de remuneraciones y la generación de contratos.",

    modules: [
      "Módulo de Convocatoria: configuración de convocatorias, fechas de inicio y finalización, y condiciones del proceso de contratación.",
      
      "Módulo de Registro de Docentes: registro y administración de información de docentes por parte de las diferentes facultades.",
      
      "Módulo de Revisión: validación de información registrada, revisión de condiciones contractuales y cálculo de remuneraciones por Recursos Humanos.",
      
      "Generación de contratos a partir de la información validada durante el proceso de revisión."
    ],

    tech: [
      "C#/.NET",
      "Angular",
      "SQL Server",
      "API REST",
      "Git",
      "Jira",
      "Scrum"
    ],

    cover: project3,
    images: [project3, project1, project2],
  },

  {
    id: "integracion-banner",
    kind: "Empresa",
    title: "Integración de Admisión, Salesforce y Ellucian Banner",
    company: "Universidad de Piura (UDEP)",
    scope: "Integraciones y automatización",

    shortSummary:
      "Integración de plataformas institucionales mediante servicios API REST y workflows para la gestión de información de postulantes y procesos académicos.",

    summary:
      "Implementación y adecuación de integraciones entre la plataforma de Admisión, Salesforce y Ellucian Banner, facilitando el intercambio de información de postulantes y datos personales. Se trabajó en servicios de comunicación mediante API REST, sincronización de información y workflows para automatizar procesos institucionales dentro del ecosistema Banner.",

    modules: [
      "Implementación y adecuación de servicios API REST para la comunicación e intercambio de información entre sistemas institucionales.",
      
      "Desarrollo y mantenimiento del proceso de sincronización de datos personales de postulantes y apoderados entre Admisión y Salesforce.",
      
      "Adecuación de la información enviada durante la sincronización para asegurar la consistencia de los datos requeridos por los sistemas integrados.",
      
      "Implementación y configuración de workflows para automatizar solicitudes y procesos institucionales dentro de Ellucian Banner.",
      
      "Análisis, diagnóstico y corrección de incidencias relacionadas con los procesos de integración y sincronización."
    ],

    tech: [
      "PHP",
      "C#/.NET",
      "API REST",
      "Ellucian Banner",
      "Salesforce",
      "SQL Server",
      "Git"
    ],

    cover: project1,
    images: [project1, project3, project2],
  },

];
