# Status — 2026-12-08

## S0-01 — Preparação do ambiente concluída

- Zorin OS 18.2 x86_64, Git 2.43.0 e GitHub CLI 2.45.0 verificados. O remoto `origin` está configurado localmente.
- Java e compilador em 21.0.13.1. O JDK está no `PATH` e coincide com o caminho do VS Code. `JAVA_HOME` segue indefinido. A execução do Maven Wrapper será verificada quando ele for gerado na S0-03.
- Node 24.15.0 via NVM, npm 12.2.3 e Corepack 0.34.6 verificados. `corepack pnpm --version` retornou 10.34.9 a partir do `package.json` do projeto.
- Docker CLI 29.10.1 e Compose v5.8.1 verificados. A consulta ao Engine no sandbox retornou permissão negada no socket. O mantenedor confirmou o funcionamento do Docker no terminal local.
- A aplicação ainda não foi inicializada. A verificação do ambiente é a evidência desta etapa. Build, testes da aplicação e integração com PostgreSQL pertencem às etapas seguintes.

## Próximo passo

S0-02 — Criar a estrutura do monorepo com `apps/api`, `apps/web` e `infrastructure/`, conforme a arquitetura documentada. O commit inicial registra a documentação e a configuração do ambiente da S0-01.
