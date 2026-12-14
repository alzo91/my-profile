# Portfólio — Alisson Zotarelli

Contexto para o Claude Code. Este arquivo resume o perfil profissional do Alisson e o que queremos construir.

## Objetivo

Site de portfólio pessoal para atrair vagas de **Senior Software Engineer / Senior Mobile Engineer** (Brasil e remoto internacional). O site deve provar, em poucos segundos, três coisas:

1. Mobile sênior (React Native e Flutter), do código à loja.
2. Fullstack de verdade (Node.js/NestJS, Next.js, AWS).
3. IA aplicada à engenharia (Claude Code, Copilot, MCP, n8n + LLMs locais).

## Stack sugerida

- Next.js (App Router) + TypeScript + Tailwind CSS
- Conteúdo em arquivos (`content/*.ts` ou MDX), sem backend
- Deploy no GitHub Pages (`alzo91.github.io`) (export estático); i18n PT-BR (padrão) e EN
- Lighthouse 95+ em performance e acessibilidade; SEO com Open Graph

## Identidade visual

- Fundo escuro `#0B1220`, grade de pontos sutil
- Destaque verde-água `#5EEAD4` / `#0F766E`, âmbar `#F59E0B`, roxo para IA `#A78BFA`
- Títulos: Space Grotesk · Texto: Inter · Detalhes de código: JetBrains Mono
- Ilustração do hero: código → painel web → app mobile (destaque) → núcleo de IA → servidores e nuvem, ligados por linhas tracejadas (mesmo conceito da capa do LinkedIn em `assets/`)

## Seções

1. **Hero**: nome, "Senior Software Engineer · Mobile · Fullstack · IA", CTA para contato e LinkedIn
2. **Sobre**: texto abaixo
3. **Números**: 8+ anos em mobile · 5+ apps publicados nas lojas · 2+ integrações com Native Modules · 10.000+ itens no carrinho (Fieldy) · 22 dias → 5 minutos
4. **Projetos**: cards com contexto, desafio, solução, stack e links das lojas
5. **Experiência**: linha do tempo 2009 → hoje
6. **Competências**: por área
7. **IA na engenharia**: como uso IA no dia a dia
8. **Certificações**
9. **Contato**

## Dados pessoais

- Nome: Alisson Lucas Zotarelli de Oliveira (Alisson Zotarelli)
- Local: Campinas - SP
- E-mail: alzo.zotarelli@gmail.com
- LinkedIn: https://www.linkedin.com/in/alisson-zotarelli
- Inglês: intermediário (leitura, escrita e conversação)
- Formação: Tecnologia em Análise e Desenvolvimento de Sistemas · FAC IV / Anhanguera Educacional · 2012

## Sobre (texto base)

Sou engenheiro de software com mais de 8 anos construindo produtos mobile e fullstack que chegam às mãos de milhares de pessoas. Minha especialidade é React Native e Flutter, mas meu jeito de trabalhar vai além do app: entrego também APIs em Node.js/NestJS, dashboards em Next.js e infraestrutura na AWS, o que me dá visão do produto de ponta a ponta.

Já atuei em fintech, força de vendas, RH, logística e impacto social. Gosto de problemas difíceis: performance em listas grandes, apps offline-first, integração com código nativo e pagamentos. Cuido da qualidade com testes, CI/CD e análise de código, e participo das decisões de negócio, refinamentos e estimativas junto ao time.

Uso IA como parte central da engenharia: GitHub Copilot, Claude Code, servidores MCP integrados a Jira, Figma e GitHub, e automações com n8n e LLMs locais. Para mim, IA não substitui o engenheiro, ela multiplica o que um bom engenheiro entrega.

## Experiência

### Invillia · Senior Mobile Developer (React Native) · dez/2025 – dez/2026

Alocado na **Casas Bahia Pay** (fintech do grupo Casas Bahia), squad de Cartão de Crédito. Responsável pela frente mobile do produto, com participação em reuniões de negócio, refinamentos e estimativas.

- Produto Cartão com Limite Garantido (o cliente aporta um valor que vira limite e rende enquanto aplicado): +200 mil usuários com cartão virtual emitido pelo app. Outros números do produto ficam fora do repositório (NDA; ver `CLAUDE.local.md`).
- Entregas: contratação do cartão com limite garantido e do novo cartão de crédito, gerenciamento do cartão, acompanhamento do rendimento, solicitação do cartão físico, pagamento via QR Code PIX, melhorias em faturas, testes unitários.
- IA: GitHub Copilot (VS Code e CLI), servidores MCP (Jira/Atlassian, Figma, GitHub, Context7), skills reutilizáveis para manter o time agnóstico de LLM. Spec Driven Development há cerca de 1 ano (Casas Bahia Pay e projetos pessoais: ShareThis, este portfólio).
- Stack: React Native (CLI), Git, GitHub, Azure DevOps, PIX.

### Pasquali Solution · React Native Developer (freelance, remoto) · ago–nov/2025

Cliente nos EUA (Flórida). Plataforma de impacto social que conecta ONGs a pessoas atendidas (baixa escolaridade, situação de rua, reintegração social).

- App em React Native + Expo para dois perfis (organizações e usuários) e dashboard web com Expo Web na mesma base de código.
- Build e distribuição com Expo EAS. Zustand, Context API, Axios, TypeScript.

### Fieldy · Fullstack Engineer, foco em mobile · fev/2022 – dez/2025 (maior projeto)

Plataforma de força de vendas e gestão de equipes de campo para empresas de grande porte: PDV, metas, carteira de clientes, agenda, registro de jornada (timeclock), despesas (reembolso e adiantamento) e envio do pedido de venda (PDF) direto ao CRM do cliente.

- Arquitetura do app React Native: Redux, Redux-Saga, Context API, styled-components, Apollo Client (GraphQL), Axios, geolocalização.
- Carrinho de alta performance: renderização e filtragem por metadados de 10.000+ itens.
- Integração com maquininha PagSeguro via Native Modules (Android/Java): crédito e estorno.
- Dashboard Next.js com Docker, Amazon ECR e AWS App Runner.
- Backend NestJS + Prisma, Serverless Framework, AWS Lambda, RDS e S3.
- Qualidade: testes unitários, SonarQube, GitLab CI/CD.
- Links: [Google Play](https://play.google.com/store/apps/details?id=com.fieldy&hl=pt_BR) · [App Store](https://apps.apple.com/br/app/fieldy-2-0/id1619165297) · [Dashboard](https://portal.fieldy.com.br/)

### Ineltec Tecnologias · Mobile Engineer · jul/2017 – jan/2022

Ciclo completo de 3 apps (React Native e Flutter), da arquitetura à publicação, além de web e APIs.

- **Rondaweb Patrol** (React Native, Native Modules, Socket.IO): rondas em condomínios e patrimônios; pontos validados por GPS ou QR Code (locais sem sinal); supervisores cadastram locais e vigilantes; agenda que avisa por notificação e por voz (text-to-speech). [Google Play](https://play.google.com/store/apps/details?id=com.ipatrol&hl=pt_BR) · [App Store](https://apps.apple.com/br/app/rondaweb-patrol/id1509522501)
- **Pontualle Mobile** (React Native): registro de ponto por matrícula com comprovante por e-mail, envio de atestados ao RH, área admin com dados analíticos. [Google Play](https://play.google.com/store/apps/details?id=com.pontuallemobile&hl=pt_BR) · [App Store](https://apps.apple.com/br/app/pontualle/id1458142705)
- **ControlKM** (Flutter, Node.js, PM2): gestão de frota, quilometragem, geolocalização da equipe externa, tarefas e visitas. [Google Play](https://play.google.com/store/apps/details?id=com.ineltec.appkms&hl=pt_BR) (não está na App Store).
- **Monitor Rondaweb** (JavaScript puro, WebSocket/Socket.IO): monitoramento em tempo real de eventos de equipamentos GPRS e do app, com registro de atendimento e relatórios.
- Arquitetura offline-first com sincronização automática; 2 APIs REST em Node.js com PM2 on-premise; plataforma interna em React; APIs Java; legado PHP; migração de servidores CentOS; PostgreSQL com backups via cron.

### Rhemasystem · Analista e Desenvolvedor de Sistemas ERP · abr/2013 – jun/2017

ERP usado por multinacionais e empresas de grande porte.

- Automação de controle de qualidade com VB.NET e SQL Server 2012: relatório crítico de **22 dias para 5 minutos**.
- Migração VB6 → VB.NET; controle de entrada e saída de caminhões com validação de XML de NF-e junto à SEFAZ; módulo de Compras; regras contábeis parametrizáveis; InterSystems Caché (IRIS) e SQL Server.

### Ineltec Tecnologias · Suporte de TI e Eletrônica · fev/2009 – mar/2013

Linux (CentOS), Apache/Tomcat, PHP, PostgreSQL, redes, VoIP com Elastix (Asterisk). Antes: técnico em eletrônica (reparo de PCB e controle de qualidade).

## Competências

- **Mobile:** React Native (CLI e Expo), Flutter, TypeScript, Redux, Redux-Saga, Context API, Zustand, Reanimated, Moti, Native Modules (Android), RealmDB, SQLite, Firebase, offline-first, OTA (CodePush, Expo Updates)
- **Backend:** Node.js, NestJS, Fastify, Express, GraphQL, REST, WebSocket (Socket.IO), Prisma, TypeORM, Sequelize, PostgreSQL
- **Frontend:** React, Next.js, Tailwind CSS, Styled-Components, Ant Design
- **Cloud e DevOps:** AWS (Lambda, RDS, S3, ECR, App Runner), Serverless Framework, Docker, GitLab CI/CD, Azure DevOps, App Center, EAS
- **Qualidade:** Jest, Supertest (E2E), ESLint, SonarQube, Sentry
- **Arquitetura:** DDD, arquitetura hexagonal, SOLID, Event Storming
- **IA e automação:** Claude Code, GitHub Copilot (VS Code e CLI), Cursor, MCP (Jira, Figma, GitHub, Context7), n8n, Ollama (LLMs locais)

## Certificações (Full Cycle 2024, salvo indicação)

- [Domain Driven Design](https://fullcycle.com.br/certificado/8231f883-47af-49e3-8c25-78e71de88e97/)
- [DDD: Modelagem Tática e Patterns](https://fullcycle.com.br/certificado/6deb5c55-27f7-4852-9d08-34e846133975/)
- [Arquitetura Hexagonal](https://fullcycle.com.br/certificado/a6745c76-263b-481e-8be9-cd936c1dfafb/)
- [Fundamentos da Arquitetura de Software](https://fullcycle.com.br/certificado/bc6d8126-2b3e-4f91-bed2-7b5b60fe75fb/)
- [Event Storming na Prática](https://fullcycle.com.br/certificado/0a88f2d1-f741-47c7-8ea5-048861f6aa7d/)
- [Comunicação entre Sistemas](https://fullcycle.com.br/certificado/d99b1807-c900-4979-969f-9762f845234b/)
- [SOLID Express](https://fullcycle.com.br/certificado/cd9cd295-76b5-4677-8e89-cffe01d1a4e7/)
- [Docker](https://fullcycle.com.br/certificado/a7adf795-daa5-4d1a-bd3d-fc637cff0ff9/)
- [Node.js · Rocketseat 2019](https://app.rocketseat.com.br/certificates/dee6240d-b728-4f6f-8914-8e5aeb029985)

## Regras de conteúdo

- Não inventar números, clientes ou tecnologias além do que está aqui.
- Números da Casas Bahia Pay só depois de confirmar que podem ser públicos.
- Textos curtos, orientados a resultado (ação + tecnologia + impacto).
- Sem foto de terceiros e sem logos de empresas sem autorização (usar só o nome).

## Pendências respondidas (2026-12-12)

- Spec do projeto: `docs/sdd/` (ler antes de implementar). Decisões e itens em aberto em `docs/sdd/README.md`.
- Hospedagem: **GitHub Pages** (`alzo91.github.io`), sem domínio próprio por enquanto. Substitui a Vercel. Next.js App Router com `output: 'export'`.
- Casas Bahia Pay: publicar **somente "+200 mil usuários com cartão virtual emitido pelo app"** (texto ajustado em 2026-12-14); sem valores em R$.
- Carrinho Fieldy: FlatList otimizada, FlashList, memoização e banco local.
- Native Modules: Fieldy, integração Android/Java com a maquininha PagSeguro (crédito e estorno executados no terminal). Rondaweb Patrol, módulo Android (2019) que inicia o app quando o aparelho liga ou reinicia.
- n8n: fluxo lê pastas de XML → converte para JSON → Llama 3.2 via Ollama filtra os XMLs com dados de veículos → importa no PostgreSQL. Sem RAG: chamar de "pipeline com LLM (n8n + Ollama)".
- GitHub: o repositório deste portfólio é **público** (exigência do GitHub Pages no plano gratuito). Nada confidencial entra no repo: use `CLAUDE.local.md` (ignorado pelo git).
- Tema: segue o sistema, escuro como padrão; toggle claro/escuro.
- Currículo em PDF para download, um por idioma (`public/resume/alisson-zotarelli-resume-{pt-br,en}.pdf`, fontes em `assets/Resume-alzo-*.pdf`); o telefone pode ficar no PDF (as páginas do site não mostram telefone).
- GitHub: usuário `alzo91`. LinkedIn confirmado. "8+ anos em mobile" mantido (React Native desde 2018).

## Números: informação interna (2026-12-13)

- "5+ apps publicados nas lojas": Pontualle Mobile, Rondaweb Patrol, ControlKM, Fieldy, Connectacidade (freela), app da Untapped Solution, Casas Bahia Pay e outros. A seção Números mostra só o número.
- "2+ integrações com Native Modules": maquininha PagSeguro (Fieldy) e início automático no boot (Rondaweb Patrol).
- Casas Bahia Pay saiu da seção Números (continua no card de projeto e na experiência).

## Respostas (2026-12-14)

- Orçamento de JS: sem limite próprio; Lighthouse ≥ 95 é o critério (o Alisson testou e a nota está boa).
- Spec Driven Development: há cerca de 1 ano, na Invillia/Casas Bahia Pay e em projetos pessoais (ShareThis, este portfólio). Bloco em "IA na engenharia" e em Competências › Arquitetura.
- ShareThis: app pessoal para estudar React Native (atualizações, testar bibliotecas). [Google Play](https://play.google.com/store/apps/details?id=com.sharethis&hl=pt_BR); não está na App Store.
- Mobile: estudos desde meados de 2017, primeiro app profissional publicado em 2018. Manter "8+ anos em mobile".
- Connectacidade e o app da Untapped Solution viram cards de projeto (dados pendentes).
- Repositório renomeado para `profile` (site em `/profile`).
