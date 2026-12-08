# Status — 2026-12-08

## S0-04 — PostgreSQL local configurado

- O serviço `db` usa PostgreSQL 17 via Docker Compose, volume nomeado `postgres_data` e porta `5433` no host, restrita a `127.0.0.1`.
- `docker compose config --quiet` passou. O mantenedor confirmou que o serviço iniciou e que a conexão TCP com o banco `siminvest` funcionou.
- O mantenedor recriou o contêiner e recuperou o registro de teste gravado antes da recriação. A tabela de verificação foi removida ao fim do teste.

## S0-03 — Backend Spring Boot inicializado

- API em `apps/api/` com Spring Boot 4.2.0, Java 21 e Spring Web MVC. O pacote base é `io.github.guilermes.siminvest`.
- Maven Wrapper fixado em 3.10.2. `./mvnw clean verify` passou e gerou o JAR executável.
- O mantenedor executou o JAR localmente. O Tomcat iniciou na porta 8080 e `GET /` retornou HTTP 404, conforme esperado para um caminho sem rota.

## S0-02 — Estrutura do monorepo concluída

- `apps/api/`, `apps/web/` e `infrastructure/` têm arquivos README que registram a responsabilidade de cada diretório e os mantêm no Git. A documentação do projeto continua em `docs/`.
- A estrutura segue o monorepo já aprovado. Cada aplicação terá seu próprio build.
- A API, a interface e os serviços ainda aguardam suas etapas de inicialização. A validação desta tarefa cobre a estrutura, os links e a revisão do diff.

## S0-01 — Preparação do ambiente concluída

- Zorin OS 18.2 x86_64, Git 2.43.0 e GitHub CLI 2.45.0 verificados. O remoto `origin` está configurado localmente.
- Java e compilador em 21.0.13.1. O JDK está no `PATH` e coincide com o caminho do VS Code. `JAVA_HOME` segue indefinido. A execução do Maven Wrapper será verificada quando ele for gerado na S0-03.
- Node 24.15.0 via NVM, npm 12.2.3 e Corepack 0.34.6 verificados. `corepack pnpm --version` retornou 10.34.9 a partir do `package.json` do projeto.
- Docker CLI 29.10.1 e Compose v5.8.1 verificados. A consulta ao Engine no sandbox retornou permissão negada no socket. O mantenedor confirmou o funcionamento do Docker no terminal local.
- A aplicação ainda não foi inicializada. A verificação do ambiente é a evidência desta etapa. Build, testes da aplicação e integração com PostgreSQL pertencem às etapas seguintes.

## Próximo passo

S0-05 — Conectar o Spring Boot ao PostgreSQL local e configurar migrações versionadas com Flyway.
