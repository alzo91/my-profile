/**
 * Shared UI strings: nav, header, footer, SEO, microcopy.
 * `en` is typed as `typeof pt`, so a missing or extra key fails typecheck (R-02 AC3).
 */
export const pt = {
  meta: {
    title:
      "Alisson Zotarelli · Senior Software Engineer (Mobile · Fullstack · IA)",
    description:
      "Engenheiro de software sênior: apps React Native e Flutter nas lojas, APIs Node.js/NestJS, dashboards Next.js, AWS e IA aplicada à engenharia.",
    jobTitle: "Senior Software Engineer",
  },
  nav: {
    about: "Sobre",
    projects: "Projetos",
    experience: "Experiência",
    skills: "Skills",
    ai: "IA",
    contact: "Contato",
    cta: "Fale comigo",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    mainLabel: "Navegação principal",
    home: "Início",
  },
  skipLink: "Pular para o conteúdo",
  theme: {
    toggle: "Alternar tema",
    toLight: "Mudar para tema claro",
    toDark: "Mudar para tema escuro",
    system: "Usar tema do sistema",
  },
  locale: {
    switchLabel: "Idioma",
    switchTo: "Read in English",
    short: { "pt-br": "PT", en: "EN" },
  },
  footer: {
    builtWith: "Feito com Next.js · Tailwind · hospedado no GitHub Pages",
    preferences: "Preferências",
  },
  external: {
    newTab: "abre em nova aba",
  },
  resume: {
    download: "Baixar currículo",
    short: "CV",
  },
  linkedin: "LinkedIn",
};

export const en: typeof pt = {
  meta: {
    title:
      "Alisson Zotarelli · Senior Software Engineer (Mobile · Fullstack · AI)",
    description:
      "Senior software engineer: React Native and Flutter apps in the stores, Node.js/NestJS APIs, Next.js dashboards, AWS and AI applied to engineering.",
    jobTitle: "Senior Software Engineer",
  },
  nav: {
    about: "About",
    projects: "Projects",
    experience: "Experience",
    skills: "Skills",
    ai: "AI",
    contact: "Contact",
    cta: "Get in touch",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    mainLabel: "Main navigation",
    home: "Home",
  },
  skipLink: "Skip to content",
  theme: {
    toggle: "Toggle theme",
    toLight: "Switch to light theme",
    toDark: "Switch to dark theme",
    system: "Use system theme",
  },
  locale: {
    switchLabel: "Language",
    switchTo: "Ler em português",
    short: { "pt-br": "PT", en: "EN" },
  },
  footer: {
    builtWith: "Built with Next.js · Tailwind · hosted on GitHub Pages",
    preferences: "Preferences",
  },
  external: {
    newTab: "opens in a new tab",
  },
  resume: {
    download: "Download resume",
    short: "CV",
  },
  linkedin: "LinkedIn",
};
