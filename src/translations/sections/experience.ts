import type { Era, ExperienceId } from "@/content/experience";

/** Copy for the "experience" section (docs/sdd/04-content.md). `en` must mirror `pt` exactly. */
type EntryCopy = {
  role: string;
  /** Domain, mode or location line under the title. */
  meta: string;
  /** 2–4 bullets: action + technology + impact. */
  bullets: string[];
};

export const pt = {
  eyebrow: "EXPERIÊNCIA",
  title: "2009 → hoje",
  allocatedAt: "alocado na",
  eras: {
    "fullstack-ai": "Fullstack + IA (2022–)",
    mobile: "Mobile (2017–)",
    early: "ERP & infraestrutura (2009–2017)",
  } satisfies Record<Era, string>,
  earlyCareer: {
    show: "Ver início da carreira (2009–2017)",
    hide: "Ocultar início da carreira",
  },
  entries: {
    invillia: {
      role: "Senior Mobile Developer (React Native)",
      meta: "Fintech · squad de Cartão de Crédito",
      bullets: [
        "Responsável pela frente mobile do squad, participando de negócio, refinamentos e estimativas.",
        "Contratação do cartão com limite garantido e do novo cartão de crédito: +200 mil usuários com cartão virtual emitido pelo app.",
        "Gerenciamento do cartão, rendimento, cartão físico, pagamento via QR Code PIX e faturas, com testes unitários.",
        "IA no fluxo do time: GitHub Copilot (VS Code e CLI), servidores MCP (Jira, Figma, GitHub, Context7) e skills reutilizáveis agnósticas de LLM.",
      ],
    },
    pasquali: {
      role: "React Native Developer",
      meta: "Freelance · remoto · cliente nos EUA (Flórida)",
      bullets: [
        "Plataforma de impacto social que conecta ONGs a pessoas atendidas: baixa escolaridade, situação de rua e reintegração social.",
        "App React Native + Expo para dois perfis (organizações e usuários) e dashboard web com Expo Web na mesma base de código.",
        "Build e distribuição com Expo EAS; estado com Zustand e Context API, em TypeScript.",
      ],
    },
    fieldy: {
      role: "Fullstack Engineer, foco em mobile",
      meta: "Força de vendas e equipes de campo",
      bullets: [
        "Arquitetura do app React Native (Redux, Redux-Saga, Apollo/GraphQL) para PDV, metas, carteira, agenda, jornada e despesas.",
        "Carrinho com 10.000+ itens filtrados por metadados: FlatList otimizada, FlashList, memoização e banco local.",
        "Native Module Android (Java) integrando a maquininha PagSeguro: crédito e estorno direto no terminal.",
        "Dashboard Next.js (Docker, ECR, App Runner) e backend NestJS + Prisma no Serverless (Lambda, RDS, S3), com SonarQube e GitLab CI/CD.",
      ],
    },
    "ineltec-mobile": {
      role: "Mobile Engineer",
      meta: "Segurança patrimonial, RH e logística",
      bullets: [
        "Ciclo completo de 3 apps, da arquitetura à publicação: Rondaweb Patrol e Pontualle (React Native, nas lojas) e ControlKM (Flutter, na Google Play).",
        "Arquitetura offline-first com sincronização automática e Native Module Android que inicia o app quando o aparelho liga.",
        "Monitor Rondaweb em tempo real com Socket.IO e 2 APIs REST em Node.js com PM2 on-premise.",
        "Plataforma interna em React, APIs Java, legado PHP, migração de servidores CentOS e PostgreSQL com backups via cron.",
      ],
    },
    rhemasystem: {
      role: "Analista e Desenvolvedor de Sistemas ERP",
      meta: "ERP para multinacionais e empresas de grande porte",
      bullets: [
        "Automação de controle de qualidade em VB.NET e SQL Server 2012: relatório crítico de 22 dias para 5 minutos.",
        "Migração VB6 → VB.NET, módulo de Compras e regras contábeis parametrizáveis.",
        "Controle de entrada e saída de caminhões com validação de XML de NF-e junto à SEFAZ.",
      ],
    },
    "ineltec-support": {
      role: "Suporte de TI e Eletrônica",
      meta: "Infraestrutura, redes e eletrônica",
      bullets: [
        "Servidores Linux (CentOS) com Apache/Tomcat, PHP e PostgreSQL.",
        "Redes e VoIP com Elastix (Asterisk).",
        "Antes: técnico em eletrônica, com reparo de placas (PCB) e controle de qualidade.",
      ],
    },
  } satisfies Record<ExperienceId, EntryCopy>,
};

export const en: typeof pt = {
  eyebrow: "EXPERIENCE",
  title: "2009 → today",
  allocatedAt: "allocated to",
  eras: {
    "fullstack-ai": "Fullstack + AI (2022–)",
    mobile: "Mobile (2017–)",
    early: "ERP & infrastructure (2009–2017)",
  },
  earlyCareer: {
    show: "Show early career (2009–2017)",
    hide: "Hide early career",
  },
  entries: {
    invillia: {
      role: "Senior Mobile Developer (React Native)",
      meta: "Fintech · Credit Card squad",
      bullets: [
        "Owned the squad's mobile front, taking part in business meetings, refinements and estimates.",
        "Sign-up flows for the secured-limit card and the new credit card: 200k+ users with a virtual card issued through the app.",
        "Card management, yield tracking, physical card requests, PIX QR Code payments and invoices, with unit tests.",
        "AI in the team workflow: GitHub Copilot (VS Code and CLI), MCP servers (Jira, Figma, GitHub, Context7) and reusable, LLM-agnostic skills.",
      ],
    },
    pasquali: {
      role: "React Native Developer",
      meta: "Freelance · remote · US client (Florida)",
      bullets: [
        "Social impact platform connecting NGOs to the people they serve: low literacy, homelessness and social reintegration.",
        "React Native + Expo app for two profiles (organizations and users) and a web dashboard with Expo Web on the same codebase.",
        "Builds and distribution with Expo EAS; state with Zustand and Context API, in TypeScript.",
      ],
    },
    fieldy: {
      role: "Fullstack Engineer, mobile focus",
      meta: "Sales force and field teams",
      bullets: [
        "Architected the React Native app (Redux, Redux-Saga, Apollo/GraphQL) for POS, goals, portfolio, schedule, timeclock and expenses.",
        "Cart with 10,000+ items filtered by metadata: optimized FlatList, FlashList, memoization and a local database.",
        "Android Native Module (Java) integrating the PagSeguro card terminal: credit payments and refunds run on the device.",
        "Next.js dashboard (Docker, ECR, App Runner) and NestJS + Prisma backend on Serverless (Lambda, RDS, S3), with SonarQube and GitLab CI/CD.",
      ],
    },
    "ineltec-mobile": {
      role: "Mobile Engineer",
      meta: "Property security, HR and logistics",
      bullets: [
        "Full cycle of 3 apps, from architecture to release: Rondaweb Patrol and Pontualle (React Native, in the stores) and ControlKM (Flutter, on Google Play).",
        "Offline-first architecture with automatic sync, and an Android Native Module that starts the app when the device boots.",
        "Real-time Monitor Rondaweb with Socket.IO, plus 2 Node.js REST APIs on PM2, on-premise.",
        "Internal React platform, Java APIs, PHP legacy, CentOS server migration and PostgreSQL with cron backups.",
      ],
    },
    rhemasystem: {
      role: "ERP Systems Analyst and Developer",
      meta: "ERP for multinationals and large companies",
      bullets: [
        "Automated quality control with VB.NET and SQL Server 2012: a critical report went from 22 days to 5 minutes.",
        "VB6 → VB.NET migration, Purchasing module and configurable accounting rules.",
        "Truck entry and exit control, validating NF-e (electronic invoice) XML with SEFAZ.",
      ],
    },
    "ineltec-support": {
      role: "IT and Electronics Support",
      meta: "Infrastructure, networks and electronics",
      bullets: [
        "Linux (CentOS) servers with Apache/Tomcat, PHP and PostgreSQL.",
        "Networks and VoIP with Elastix (Asterisk).",
        "Before that: electronics technician, repairing circuit boards (PCB) and doing quality control.",
      ],
    },
  },
};
