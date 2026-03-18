export const en = {
  nav: {
    about: "About",
    projects: "Projects",
    skills: "Skills",
    experience: "Experience",
    contact: "Contact",
  },
  hero: {
    name: "Mariano Enzo Quiroga",
    roles: [
      "Fullstack Developer",
      "Web Solutions Architect",
      "Passionate about clean code",
    ],
    description:
      "Specialist in design and build high-performance web architectures, prioritizing scalability, maintainability, and sound technical decisions.",
    cta_projects: "View projects",
    cta_cv: "Download CV",
    cta_cv_link:"/cv/cv_quiroga_en.pdf"
  },
  about: {
    title: "About me",
    text: "I'm Mariano, a fullstack developer focused on solving complex problems at scale. I move comfortably across the stack, designing systems that grow without breaking. I work with the JavaScript/TypeScript ecosystem end-to-end — React, Next.js, Angular on the client; Node.js, NestJS, Express, and AdonisJS on the server. Based in Argentina, I collaborate with demanding remote teams.",
    highlights: [
      { icon: "globe", label: "Open to remote & hybrid" },
    ],
  },
  projects: {
    title: "Projects",
    featured_badge: "Featured Project",
    view_project: "View project",
    github: "GitHub",
    urbancraft: {
      name: "UrbanCraft",
      description:
        "Fullstack ecommerce with authentication, shopping cart, admin dashboard, and payment gateway. Built with React on the frontend and NestJS on the backend, using PostgreSQL.",
    },
    mindindex: {
      name: "MindIndex",
      description:
        "RAG system built from scratch without external libraries. Implements semantic search and document indexing using React, NestJS, PostgreSQL, and the OpenAI and Anthropic SDKs. Deployed with Docker on AWS.",
    },
  },
  skills: {
    title: "Skills",
    frontend: "Frontend",
    backend: "Backend",
    databases: "Databases",
    tools: "Tools",
  },
  experience: {
    title: "Experience",
    items: [
      {
        date: "2022 — Present",
        company: "Hospital de Clinicas Jose De San Martin",
        role: "Fullstack Developer",
        description:
          "Full Stack Engineer with 4+ years designing and building large-scale web systems in critical healthcare environments. Specialized in modular architecture with Angular, Node.js (NestJS) and React, leading platforms handling peaks of 5,000 concurrent requests — from API design to AWS infrastructure with Docker.",
        tech: ["Angular","React", "Node", "SQL","NoSQL" ,"Docker", "AWS"],
      },
      {
        date: "2021 — 2022",
        company: "Hospital de Clinicas Jose De San Martin",
        role: "IT Tech Support",
        description:
          "IT Technician  managing an infrastructure of 2,000+ workstations. Responsible for networking, physical and virtual servers, and the initial rollout of Docker containers for internal services.",
        tech: ["Networking", "Linux", "Windows Server", "VmWare", "Docker","DNS"],
      },
    ],
  },
  contact: {
    title: "Let's talk",
    description:
      "I'm open to new opportunities, freelance projects, or just talking tech.",
    email: "Email",
    linkedin: "LinkedIn",
    github: "GitHub",
    cta_cv: "Download CV",
  },
  footer: {
    text: "Designed and developed by Mariano Enzo Quiroga · Argentina · 2026",
  },
} as const;
