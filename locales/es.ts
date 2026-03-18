export const es = {
  nav: {
    about: "Sobre mí",
    projects: "Proyectos",
    skills: "Tecnologías",
    experience: "Experiencia",
    contact: "Contacto",
  },
  hero: {
    name: "Mariano Enzo Quiroga",
    roles: [
      "Desarrollador Fullstack",
      "Arquitecto de soluciones web",
      "Apasionado por el código limpio",
    ],
    description:
      "Especializado en Diseño y construccion arquitecturas web de alto rendimiento, priorizando escalabilidad, mantenibilidad y decisiones técnicas sólidas.",
    cta_projects: "Ver proyectos",
    cta_cv: "Descargar CV",
    cta_cv_link:"/cv/cv_quiroga_es.pdf"
  },
  about: {
    title: "Sobre mí",
    text: "Soy Mariano, desarrollador fullstack orientado a resolver problemas complejos a escala. Me muevo con comodidad entre el frontend y el backend, diseñando sistemas que crecen sin romperse. Trabajo con el ecosistema JavaScript/TypeScript end-to-end — React, Next.js, Angular en el cliente; Node.js, NestJS, Express y AdonisJS en el servidor. Basado en Argentina, colaboro con equipos remotos exigentes",
    highlights: [
      { icon: "globe", label: "Abierto a remoto e híbrido" },
    ],
  },
  projects: {
    title: "Proyectos",
    featured_badge: "Proyecto destacado",
    view_project: "Ver proyecto",
    github: "GitHub",
    urbancraft: {
      name: "UrbanCraft",
      description:
        "Ecommerce fullstack con autenticación, carrito de compras, panel de administración y pasarela de pagos. Construido con React en el frontend y NestJS en el backend, con base de datos PostgreSQL.",
    },
    mindindex: {
      name: "MindIndex",
      description:
        "Sistema RAG construido desde cero sin librerías externas. Implementa búsqueda semántica e indexación de documentos usando React, NestJS, PostgreSQL y los SDKs de OpenAI y Anthropic. Desplegado con Docker en AWS.",
    }
  },
  skills: {
    title: "Tecnologías",
    frontend: "Frontend",
    backend: "Backend",
    databases: "Bases de datos",
    tools: "Herramientas",
  },
  experience: {
    title: "Experiencia",
    items: [
      {
        date: "2022 — Presente",
        company: "Hospital de Clinicas Jose de San Martin",
        role: "Desarrollador Fullstack",
        description:
          "Full Stack Engineer con 4+ años diseñando y construyendo sistemas web de gran escala en entornos críticos de salud. Especializado en arquitectura modular con Angular, Node.js (NestJS) y React, liderando plataformas con picos de 5.000 solicitudes simultáneas — desde el diseño de APIs hasta infraestructura en AWS con Docker.",
        tech: ["React", "NestJS", "PostgreSQL", "Docker", "AWS"],
      },
      {
        date: "2021 — 2022",
        company: "Hospital de Clinicas Jose de San Martin",
        role: "IT Tech support",
        description:
          "Tecnico IT gestionando una infraestructura de más de 2.000 estaciones de trabajo. Responsable de redes, servidores físicos y virtuales, y despliegue inicial de contenedores Docker para servicios internos.",
        tech: ["Networking", "Linux", "Windows Server", "VmWare", "Docker","DNS"],
      },
    ],
  },
  contact: {
    title: "¿Hablamos?",
    description:
      "Estoy abierto a nuevas oportunidades, proyectos freelance o simplemente charlar de tecnología.",
    email: "Email",
    linkedin: "LinkedIn",
    github: "GitHub",
    cta_cv: "Descargar CV",
  },
  footer: {
    text: "Diseñado y desarrollado por Mariano Enzo Quiroga · Argentina · 2026",
  },
} as const;
