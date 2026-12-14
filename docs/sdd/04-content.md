# 04 · Content

Source of truth for copy. PT-BR is the reference; EN is a faithful adaptation (not word-for-word). Rules from CLAUDE.md apply: no invented numbers, clients or technologies; short, result-oriented sentences.

## Hero

| | PT-BR | EN |
|---|---|---|
| Eyebrow | `// SENIOR SOFTWARE ENGINEER` | same |
| Name | Alisson Zotarelli | same |
| Title | Mobile · Fullstack · IA | Mobile · Fullstack · AI |
| Pitch | Construo apps React Native e Flutter que chegam às lojas, com as APIs, dashboards e a nuvem que eles precisam. | I build React Native and Flutter apps that ship to the stores, plus the APIs, dashboards and cloud behind them. |
| Meta | Campinas - SP · Remoto · PT / EN | Campinas, Brazil · Remote · PT / EN |
| CTAs | Fale comigo · LinkedIn · Baixar currículo | Get in touch · LinkedIn · Download resume |

## About

Use the "Sobre (texto base)" from CLAUDE.md, three paragraphs. One edit: in the third paragraph replace "automações com n8n e RAG" with "automações com n8n e LLMs locais" (decided: no RAG).

Section title: **Do app ao servidor, com IA no fluxo.** / **From app to server, with AI in the loop.**

Facts card: Campinas - SP · Inglês avançado (C1) · ADS (FAC IV / Anhanguera), 2012 · Domínios: fintech, força de vendas, RH, logística, segurança patrimonial, impacto social.

## Numbers

App names behind "5+ apps" are internal info (see CLAUDE.md) and are **not** listed in this section.

| Value | PT-BR caption | EN caption | Context |
|-------|---------------|-----------|---------|
| 8+ | anos em mobile | years in mobile | React Native · Flutter |
| 5+ | apps publicados nas lojas | apps published to the stores | Google Play · App Store |
| 2+ | integrações com Native Modules | Native Module integrations | Android (Java) · maquininha PagSeguro e boot |
| 10.000+ / 10,000+ | itens no carrinho, com filtro por metadados | cart items, filtered by metadata | Fieldy |
| 22 dias → 5 min | relatório crítico automatizado | critical report automated | Rhemasystem · VB.NET + SQL Server |

## Projects

Format per card: **one-liner** (card) + **Context / Challenge / Solution / Native / Impact** (expanded). PT-BR shown; EN translated at implementation.

### Casas Bahia Pay · Cartão de Crédito (featured)
- Company: Invillia, alocado na Casas Bahia Pay · 2025 – 2026 · Mobile
- One-liner: Cartão de crédito com limite garantido: o cliente aporta um valor que vira limite e rende enquanto aplicado.
- Highlight: **+200 mil usuários com cartão virtual emitido pelo app** (EN: 200k+ users with a virtual card issued through the app)
- Contexto: Fintech do grupo Casas Bahia, squad de Cartão de Crédito. Responsável pela frente mobile, participando de negócio, refinamentos e estimativas.
- Solução: contratação do cartão com limite garantido e do novo cartão de crédito; gerenciamento do cartão; acompanhamento do rendimento; solicitação do cartão físico; pagamento via QR Code PIX; melhorias em faturas; testes unitários.
- IA: Copilot (VS Code e CLI), servidores MCP (Jira, Figma, GitHub, Context7) e skills reutilizáveis mantendo o time agnóstico de LLM.
- Stack: React Native (CLI), TypeScript, PIX, GitHub, Azure DevOps.
- Links: none (do not link the bank's app unless allowed).

### Fieldy · Força de vendas e equipes de campo (featured)
- Company: Fieldy · 2022 – 2025 · Mobile · Web · Backend · Native modules
- One-liner: Plataforma de força de vendas para empresas de grande porte: PDV, metas, carteira, agenda, jornada e despesas.
- Highlight: **10.000+ itens no carrinho**
- Contexto: Equipes de campo vendem, registram jornada e despesas; o pedido de venda (PDF) vai direto ao CRM do cliente.
- Desafio: carrinho com mais de 10.000 itens, filtrados por metadados, rodando liso em aparelhos de campo.
- Solução: FlatList otimizada e FlashList, memoização de componentes e seletores, e banco local para consultar e filtrar os itens.
- Nativo: Native Module Android (Java) integrando o app à maquininha PagSeguro, para executar pagamento no crédito e estorno direto no terminal.
- Fullstack: dashboard Next.js (Docker, ECR, App Runner); backend NestJS + Prisma no Serverless Framework (Lambda, RDS, S3).
- Qualidade: testes unitários, SonarQube, GitLab CI/CD.
- Stack: React Native, Redux, Redux-Saga, Apollo/GraphQL, styled-components, Next.js, NestJS, Prisma, AWS.
- Links: [Google Play](https://play.google.com/store/apps/details?id=com.fieldy&hl=pt_BR) · [App Store](https://apps.apple.com/br/app/fieldy-2-0/id1619165297) · [Web](https://portal.fieldy.com.br/)

### Rondaweb Patrol · Rondas de segurança patrimonial
- Company: Ineltec · 2019 – 2022 · Mobile · Native modules
- One-liner: Rondas em condomínios e patrimônios validadas por GPS ou QR Code.
- Desafio: validar pontos de ronda onde não há sinal (subsolos, estacionamentos) e garantir que o vigilante não esqueça a agenda.
- Solução: validação por GPS ou QR Code; supervisores cadastram locais e vigilantes no próprio app; agenda que avisa por notificação e por voz (text-to-speech); Socket.IO para tempo real.
- Nativo: Native Module Android (2019) que inicia o app automaticamente quando o aparelho é ligado ou reiniciado, para o vigilante nunca ficar sem o app ativo.
- Stack: React Native, Native Modules, Socket.IO, REST.
- Links: [Google Play](https://play.google.com/store/apps/details?id=com.ipatrol&hl=pt_BR) · [App Store](https://apps.apple.com/br/app/rondaweb-patrol/id1509522501)

### Pontualle Mobile · Registro de jornada e RH
- Company: Ineltec · 2018 – 2022 · Mobile
- One-liner: Registro de ponto por matrícula, com comprovante por e-mail e envio de atestados ao RH.
- Solução: perfil administrativo com dados analíticos e cadastro de funcionários.
- Stack: React Native, REST.
- Links: [Google Play](https://play.google.com/store/apps/details?id=com.pontuallemobile&hl=pt_BR) · [App Store](https://apps.apple.com/br/app/pontualle/id1458142705)

### Plataforma de impacto social para ONGs
- Company: Pasquali Solution · cliente nos EUA (Flórida) · freelance remoto · 2025 · Mobile · Web
- One-liner: App e dashboard web na mesma base de código, conectando ONGs a pessoas em situação de vulnerabilidade.
- Desafio: interface para usuários de baixa escolaridade, dois perfis (organizações e usuários).
- Solução: React Native + Expo e Expo Web; build e distribuição com EAS; Zustand, Context API, Axios.
- Links: none.

### Monitor Rondaweb · Monitoramento em tempo real
- Company: Ineltec · 2018 – 2022 · Web
- One-liner: Recebe em tempo real eventos de equipamentos GPRS e do app Rondaweb Patrol; o operador registra o atendimento, que vira relatório.
- Stack: JavaScript, WebSocket (Socket.IO), REST.
- Links: none.

### ControlKM · Gestão de frota e equipe externa
- Company: Ineltec · 2021 – 2022 · Mobile · Backend
- One-liner: Frota, quilometragem, localização da equipe externa, tarefas e visitas, feito com o time de logística.
- Stack: Flutter, Node.js, PM2.
- Links: [Google Play](https://play.google.com/store/apps/details?id=com.ineltec.appkms&hl=pt_BR) (not on the App Store).

## Experience

Use CLAUDE.md "Experiência" entries, 2–4 bullets each, newest first. Ineltec Mobile also lists: offline-first with automatic sync; 2 REST APIs in Node.js with PM2 on-premise; internal React platform; Java APIs; PHP legacy; CentOS server migration; PostgreSQL with cron backups.

Era labels: **ERP & infraestrutura (2009–2017)** · **Mobile (2017–)** · **Fullstack + IA (2022–)**.

## Skills

Exactly the CLAUDE.md "Competências" list, grouped. Order: Mobile, Backend, IA e automação, Frontend, Cloud e DevOps, Qualidade, Arquitetura. In "IA e automação" write "n8n, Ollama (LLMs locais)"; no "RAG" (decided).

## AI in engineering

Title: **IA não substitui o engenheiro. Ela multiplica.** / **AI doesn't replace the engineer. It multiplies.**

1. **Spec Driven Development** — há 1 ano a spec é a fonte da verdade: requisitos com critérios de aceite, design e tarefas vêm antes do código; a IA implementa a partir da spec e a revisão confere contra ela. Uso na Casas Bahia Pay (Invillia) e em projetos pessoais, incluindo este site.
2. **Assistentes no dia a dia** — GitHub Copilot (VS Code e CLI), Claude Code e Cursor para implementar, revisar e testar mais rápido.
3. **MCP: contexto real para a IA** — servidores MCP conectados a Jira/Atlassian, Figma, GitHub e Context7: a IA lê a tarefa, o design e a documentação atual da biblioteca.
4. **Skills reutilizáveis** — instruções compartilhadas pelo time, mantendo o fluxo agnóstico de LLM.
5. **Automação com n8n + LLM local** — fluxo que lê pastas de XML, converte para JSON, usa Llama 3.2 no Ollama para identificar os arquivos com dados de veículos e importa só esses no PostgreSQL. Rodando local, sem enviar dados para fora.

Layout: 3 + 2 on desktop; 2 + 2 + 1 (last block full width) on tablet; stacked on mobile.

Pipeline diagram labels: `XML` → `JSON` → `Llama 3.2 · Ollama` → `Veículos` → `PostgreSQL`.

## Certifications

The 9 items from CLAUDE.md, with links. Titles stay in Portuguese in both locales (official names); EN shows issuer and year the same way.

## Contact

- Title: **Vamos conversar?** / **Let's talk.**
- Line: Aberto a vagas Senior Mobile / Software Engineer, no Brasil e remoto internacional. / Open to Senior Mobile / Software Engineer roles, in Brazil and remote worldwide.
- E-mail, LinkedIn, resume. **No phone.**

## Microcopy

| Key | PT-BR | EN |
|-----|-------|----|
| Expand | Ver detalhes | See details |
| Collapse | Fechar | Close |
| Early career | Ver início da carreira | Show early career |
| Internal | Uso interno | Internal use |
| Copy e-mail | Copiar e-mail · Copiado! | Copy e-mail · Copied! |
| Skip link | Pular para o conteúdo | Skip to content |
| Filter result | {n} projetos | {n} projects |
