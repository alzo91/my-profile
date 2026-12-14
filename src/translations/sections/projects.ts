/** Copy for the "projects" section (docs/sdd/04-content.md). `en` must mirror `pt` exactly. */
import type { ProjectId } from "@/content/projects";

/** Expanded rows, in display order. A row shows only when the project has that text. */
export const detailRows = [
  "context",
  "challenge",
  "solution",
  "native",
  "fullstack",
  "ai",
  "impact",
] as const;
export type DetailRow = (typeof detailRows)[number];

export type ProjectText = {
  name: string;
  /** Eyebrow domain, e.g. "Fintech". */
  domain: string;
  /** Company and engagement, e.g. "Invillia, alocado na Casas Bahia Pay". */
  company: string;
  oneLiner: string;
  /** Amber ★ line on the card. */
  highlight?: string;
} & Partial<Record<DetailRow, string>>;

type ProjectsDict = {
  eyebrow: string;
  title: string;
  filters: {
    label: string;
    all: string;
    mobile: string;
    web: string;
    backend: string;
    native: string;
  };
  /** "{n}" is replaced by the visible count. */
  count: string;
  expand: string;
  collapse: string;
  internal: string;
  platforms: { mobile: string; web: string; backend: string; native: string };
  rows: Record<DetailRow | "stack", string>;
  items: Record<ProjectId, ProjectText>;
};

export const pt: ProjectsDict = {
  eyebrow: "Projetos",
  title: "Apps nas lojas, plataformas em produção.",
  filters: {
    label: "Filtrar projetos",
    all: "Todos",
    mobile: "Mobile",
    web: "Web",
    backend: "Backend",
    native: "Native modules",
  },
  count: "{n} projetos",
  expand: "Ver detalhes",
  collapse: "Fechar",
  internal: "Uso interno",
  platforms: {
    mobile: "Mobile",
    web: "Web",
    backend: "Backend",
    native: "Native modules",
  },
  rows: {
    context: "Contexto",
    challenge: "Desafio",
    solution: "Solução",
    native: "Nativo",
    fullstack: "Fullstack",
    ai: "IA",
    impact: "Impacto",
    stack: "Stack",
  },
  items: {
    casasBahiaPay: {
      name: "Casas Bahia Pay",
      domain: "Fintech",
      company: "Invillia, alocado na Casas Bahia Pay",
      oneLiner:
        "Cartão de crédito com limite garantido: o cliente aporta um valor que vira limite e rende enquanto aplicado.",
      highlight: "+200 mil usuários com cartão virtual emitido pelo app",
      context:
        "Fintech do grupo Casas Bahia, squad de Cartão de Crédito. Responsável pela frente mobile, participando de negócio, refinamentos e estimativas.",
      solution:
        "Contratação do cartão com limite garantido e do novo cartão de crédito; gerenciamento do cartão; acompanhamento do rendimento; solicitação do cartão físico; pagamento via QR Code PIX; melhorias em faturas; testes unitários.",
      ai: "Copilot (VS Code e CLI), servidores MCP (Jira, Figma, GitHub, Context7) e skills reutilizáveis mantendo o time agnóstico de LLM.",
      impact: "+200 mil usuários com cartão virtual emitido pelo app.",
    },
    fieldy: {
      name: "Fieldy",
      domain: "Força de vendas",
      company: "Fieldy",
      oneLiner:
        "Plataforma de força de vendas para empresas de grande porte: PDV, metas, carteira, agenda, jornada e despesas.",
      highlight: "10.000+ itens no carrinho",
      context:
        "Equipes de campo vendem, registram jornada e despesas; o pedido de venda (PDF) vai direto ao CRM do cliente.",
      challenge:
        "Carrinho com mais de 10.000 itens, filtrados por metadados, rodando liso em aparelhos de campo.",
      solution:
        "FlatList otimizada e FlashList, memoização de componentes e seletores, e banco local para consultar e filtrar os itens.",
      native:
        "Native Module Android (Java) integrando o app à maquininha PagSeguro, para executar pagamento no crédito e estorno direto no terminal.",
      fullstack:
        "Dashboard Next.js (Docker, ECR, App Runner); backend NestJS + Prisma no Serverless Framework (Lambda, RDS, S3). Testes unitários, SonarQube e GitLab CI/CD.",
      impact: "Pedido de venda (PDF) direto no CRM do cliente.",
    },
    rondawebPatrol: {
      name: "Rondaweb Patrol",
      domain: "Segurança patrimonial",
      company: "Ineltec",
      oneLiner:
        "Rondas em condomínios e patrimônios validadas por GPS ou QR Code.",
      challenge:
        "Validar pontos de ronda onde não há sinal (subsolos, estacionamentos) e garantir que o vigilante não esqueça a agenda.",
      solution:
        "Validação por GPS ou QR Code; supervisores cadastram locais e vigilantes no próprio app; agenda que avisa por notificação e por voz (text-to-speech); Socket.IO para tempo real.",
      native:
        "Native Module Android (2019) que inicia o app automaticamente quando o aparelho é ligado ou reiniciado, para o vigilante nunca ficar sem o app ativo.",
    },
    pontualle: {
      name: "Pontualle Mobile",
      domain: "RH",
      company: "Ineltec",
      oneLiner:
        "Registro de ponto por matrícula, com comprovante por e-mail e envio de atestados ao RH.",
      solution:
        "Perfil administrativo com dados analíticos e cadastro de funcionários.",
    },
    socialImpact: {
      name: "Plataforma de impacto social",
      domain: "Impacto social",
      company:
        "Pasquali Solution · cliente nos EUA (Flórida) · freelance remoto",
      oneLiner:
        "App e dashboard web na mesma base de código, conectando ONGs a pessoas em situação de vulnerabilidade.",
      context:
        "Plataforma que conecta ONGs a pessoas atendidas: baixa escolaridade, situação de rua, reintegração social.",
      challenge:
        "Interface para usuários de baixa escolaridade, com dois perfis: organizações e usuários.",
      solution:
        "React Native + Expo e Expo Web; build e distribuição com EAS; Zustand, Context API, Axios.",
    },
    monitorRondaweb: {
      name: "Monitor Rondaweb",
      domain: "Segurança patrimonial",
      company: "Ineltec",
      oneLiner:
        "Recebe em tempo real eventos de equipamentos GPRS e do app Rondaweb Patrol; o operador registra o atendimento, que vira relatório.",
    },
    controlKm: {
      name: "ControlKM",
      domain: "Logística",
      company: "Ineltec",
      oneLiner:
        "Frota, quilometragem, localização da equipe externa, tarefas e visitas, feito com o time de logística.",
    },
  },
};

export const en: typeof pt = {
  eyebrow: "Projects",
  title: "Apps in the stores, platforms in production.",
  filters: {
    label: "Filter projects",
    all: "All",
    mobile: "Mobile",
    web: "Web",
    backend: "Backend",
    native: "Native modules",
  },
  count: "{n} projects",
  expand: "See details",
  collapse: "Close",
  internal: "Internal use",
  platforms: {
    mobile: "Mobile",
    web: "Web",
    backend: "Backend",
    native: "Native modules",
  },
  rows: {
    context: "Context",
    challenge: "Challenge",
    solution: "Solution",
    native: "Native",
    fullstack: "Fullstack",
    ai: "AI",
    impact: "Impact",
    stack: "Stack",
  },
  items: {
    casasBahiaPay: {
      name: "Casas Bahia Pay",
      domain: "Fintech",
      company: "Invillia, assigned to Casas Bahia Pay",
      oneLiner:
        "Secured credit card: the customer deposits an amount that becomes the card limit and earns yield while invested.",
      highlight: "200k+ users with a virtual card issued through the app",
      context:
        "Fintech of the Casas Bahia group, Credit Card squad. Owned the mobile front, taking part in business meetings, refinements and estimates.",
      solution:
        "Sign-up for the secured card and the new credit card; card management; yield tracking; physical card requests; PIX QR Code payments; bill improvements; unit tests.",
      ai: "Copilot (VS Code and CLI), MCP servers (Jira, Figma, GitHub, Context7) and reusable skills that keep the team LLM-agnostic.",
      impact: "200k+ users with a virtual card issued through the app.",
    },
    fieldy: {
      name: "Fieldy",
      domain: "Sales force",
      company: "Fieldy",
      oneLiner:
        "Sales force platform for large companies: point of sale, goals, customer portfolio, schedule, timeclock and expenses.",
      highlight: "10,000+ items in the cart",
      context:
        "Field teams sell and log their workday and expenses; the sales order (PDF) goes straight to the customer's CRM.",
      challenge:
        "A cart with 10,000+ items, filtered by metadata, running smoothly on field devices.",
      solution:
        "Optimized FlatList and FlashList, memoized components and selectors, and a local database to query and filter the items.",
      native:
        "Android Native Module (Java) connecting the app to the PagSeguro card terminal, running credit payments and refunds right on the device.",
      fullstack:
        "Next.js dashboard (Docker, ECR, App Runner); NestJS + Prisma backend on the Serverless Framework (Lambda, RDS, S3). Unit tests, SonarQube and GitLab CI/CD.",
      impact: "Sales order (PDF) straight into the customer's CRM.",
    },
    rondawebPatrol: {
      name: "Rondaweb Patrol",
      domain: "Property security",
      company: "Ineltec",
      oneLiner:
        "Security patrols in condominiums and facilities, validated by GPS or QR Code.",
      challenge:
        "Validate patrol checkpoints where there is no signal (basements, parking lots) and make sure guards never miss their schedule.",
      solution:
        "GPS or QR Code validation; supervisors register sites and guards in the app itself; a schedule that alerts by notification and by voice (text-to-speech); Socket.IO for real time.",
      native:
        "Android Native Module (2019) that starts the app automatically when the device boots or restarts, so the guard never runs without it.",
    },
    pontualle: {
      name: "Pontualle Mobile",
      domain: "HR",
      company: "Ineltec",
      oneLiner:
        "Time clock by employee ID, with an e-mail receipt and medical certificates sent to HR.",
      solution: "Admin profile with analytics and employee registration.",
    },
    socialImpact: {
      name: "Social impact platform",
      domain: "Social impact",
      company: "Pasquali Solution · US client (Florida) · remote freelance",
      oneLiner:
        "App and web dashboard from one codebase, connecting NGOs to people in vulnerable situations.",
      context:
        "A platform that connects NGOs to the people they serve: low literacy, homelessness, social reintegration.",
      challenge:
        "An interface for users with low literacy, with two profiles: organizations and users.",
      solution:
        "React Native + Expo and Expo Web; builds and distribution with EAS; Zustand, Context API, Axios.",
    },
    monitorRondaweb: {
      name: "Monitor Rondaweb",
      domain: "Property security",
      company: "Ineltec",
      oneLiner:
        "Receives real-time events from GPRS devices and the Rondaweb Patrol app; the operator logs the response, which becomes a report.",
    },
    controlKm: {
      name: "ControlKM",
      domain: "Logistics",
      company: "Ineltec",
      oneLiner:
        "Fleet, mileage, field team location, tasks and visits, built with the logistics team.",
    },
  },
};
