/** Copy for the "ai" section (docs/sdd/04-content.md). `en` must mirror `pt` exactly. */
export const pt = {
  eyebrow: "IA NA ENGENHARIA",
  title: "IA não substitui o engenheiro. Ela multiplica.",
  blocks: [
    {
      title: "Spec Driven Development",
      body: "Há 1 ano a spec é a fonte da verdade: requisitos com critérios de aceite, design e tarefas vêm antes do código; a IA implementa a partir da spec e a revisão confere contra ela. Uso na Casas Bahia Pay (Invillia) e em projetos pessoais, incluindo este site.",
    },
    {
      title: "Assistentes no dia a dia",
      body: "GitHub Copilot (VS Code e CLI), Claude Code e Cursor para implementar, revisar e testar mais rápido.",
    },
    {
      title: "MCP: contexto real para a IA",
      body: "Servidores MCP conectados a Jira/Atlassian, Figma, GitHub e Context7: a IA lê a tarefa, o design e a documentação atual da biblioteca.",
    },
    {
      title: "Skills reutilizáveis",
      body: "Instruções compartilhadas pelo time, mantendo o fluxo agnóstico de LLM.",
    },
    {
      title: "Automação com n8n + LLM local",
      body: "Fluxo que lê pastas de XML, converte para JSON, usa Llama 3.2 no Ollama para identificar os arquivos com dados de veículos e importa só esses no PostgreSQL. Rodando local, sem enviar dados para fora.",
    },
  ],
  pipeline: {
    label: "Pipeline n8n",
    ariaLabel:
      "Pipeline n8n: XML, depois JSON, depois Llama 3.2 no Ollama, depois veículos, depois PostgreSQL",
    steps: ["XML", "JSON", "Llama 3.2 · Ollama", "Veículos", "PostgreSQL"],
  },
  closing:
    "IA não substitui o engenheiro, ela multiplica o que um bom engenheiro entrega.",
};

export const en: typeof pt = {
  eyebrow: "AI IN ENGINEERING",
  title: "AI doesn't replace the engineer. It multiplies.",
  blocks: [
    {
      title: "Spec Driven Development",
      body: "For a year now the spec has been the source of truth: requirements with acceptance criteria, design and tasks come before code; AI implements from the spec and review checks against it. I use it at Casas Bahia Pay (Invillia) and in personal projects, including this site.",
    },
    {
      title: "Everyday assistants",
      body: "GitHub Copilot (VS Code and CLI), Claude Code and Cursor to implement, review and test faster.",
    },
    {
      title: "MCP: real context for AI",
      body: "MCP servers connected to Jira/Atlassian, Figma, GitHub and Context7: the AI reads the task, the design and the library's current docs.",
    },
    {
      title: "Reusable skills",
      body: "Instructions shared across the team, keeping the workflow LLM-agnostic.",
    },
    {
      title: "Automation with n8n + local LLM",
      body: "A flow that reads XML folders, converts them to JSON, uses Llama 3.2 on Ollama to spot the files with vehicle data and imports only those into PostgreSQL. It runs locally, with no data leaving the machine.",
    },
  ],
  pipeline: {
    label: "n8n pipeline",
    ariaLabel:
      "n8n pipeline: XML, then JSON, then Llama 3.2 on Ollama, then vehicles, then PostgreSQL",
    steps: ["XML", "JSON", "Llama 3.2 · Ollama", "Vehicles", "PostgreSQL"],
  },
  closing:
    "AI doesn't replace the engineer, it multiplies what a good engineer delivers.",
};
