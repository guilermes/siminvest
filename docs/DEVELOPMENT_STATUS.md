# Status — 2026-12-09

## S0-08 — Frontend conectado à API

- `GET /api/v1/health` respondeu com HTTP 200 e `{"status":"UP"}` diretamente no Spring Boot, na porta 8080, e pelo proxy do Vite, na porta 5173.
- O Brave exibiu **API conectada** com o Spring Boot em execução e **API indisponível** após interromper a instância de verificação. Nesse segundo cenário, o proxy retornou HTTP 502.
- O build da API passou com JDK 25.0.2 e um teste de contexto em PostgreSQL 17 temporário. A instalação do frontend pelo lockfile, o lint e o build passaram.

## Runtime Java 25 LTS atualizado

- Upgrade autorizado explicitamente do Java 21 para Java 25. `apps/api/pom.xml` agora usa `<java.version>25</java.version>` e o VS Code aponta para JDK 25.0.2.
- JDK 21 manteve o baseline: compilação e 1 teste passaram com PostgreSQL 17.12 no perfil `local`.
- JDK 25.0.2 passou em `./mvnw clean test-compile -q` e `./mvnw clean test -q` no mesmo perfil. O teste de contexto carregou com Spring Boot 4.2.0, executou a migração Flyway V1 e passou com zero falhas ou erros.
- A validação de CVEs não encontrou vulnerabilidades conhecidas para os artefatos diretos extraídos do Maven.
- `HealthController.java` foi preservado sem alterações; o endpoint `/api/v1/health` não depende da versão do runtime.
- Decisão registrada em [ADR 020](adr/020-java-25-lts.md).

## S0-07 — Tailwind CSS e shadcn/ui integrados

- Tailwind CSS 4.3.5 integrado ao Vite. O shadcn/ui usa Base UI e o tema Nova, com o botão compartilhado em `apps/web/src/shared/ui/`.
- A CLI confirmou que o alias `@/` resolve os componentes e utilitários em `apps/web/src/shared/`. A instalação pelo lockfile, o lint e o build passaram.
- No Brave, os estilos do Tailwind foram aplicados. O botão mostrou o escopo por clique e o ocultou com Enter, com visibilidade e `aria-expanded` sincronizados e sem erros de JavaScript.

## Revisão de dependências após a S0-06

- Maven Central e npm consultados em 2026-12-09. Spring Boot 4.2.0 e as dependências do frontend já estavam nas versões estáveis mais recentes compatíveis com a configuração atual.
- Atualizados Flyway para 13.13.0, PostgreSQL JDBC para 42.7.15 e Mockito para 5.25.0. O build da API e o teste de contexto passaram em PostgreSQL 17.12. O Flyway aplicou a V1 em banco vazio e preservou o registro e o checksum em um banco migrado pela versão anterior.
- A instalação pelo lockfile, o lint e o build do frontend passaram novamente.

## S0-06 — Interface React inicializada

- Frontend em `apps/web/` com React 19.3.1, Vite 8.4.2, TypeScript 6.0.3 e ESLint 10.16.0. O lockfile está em `apps/web/pnpm-lock.yaml`.
- A instalação com `--frozen-lockfile`, o lint e o build passaram com Node 24 e pnpm 10.34.9. O build gerou `apps/web/dist/index.html`.
- O Vite respondeu HTTP 200 em `127.0.0.1:5173`. O Brave renderizou a tela inicial em português com o título SimInvest, sem exceções ou erros de console.

## S0-05 — Spring Boot conectado ao PostgreSQL com Flyway

- O perfil `local` usa o PostgreSQL do Docker Compose e recebe a senha por variável de ambiente.
- A migração `V1__verify_migration_setup.sql` executa `SELECT 1` para validar a execução e o registro de migrações. O mantenedor confirmou a aplicação bem-sucedida da V1.
- Uma nova inicialização validou a V1 e deixou intacto o único registro, com o mesmo checksum, em `flyway_schema_history`.
- `./mvnw clean verify` passou com o perfil `local` e PostgreSQL 17.12. O teste de contexto passou com zero falhas ou erros e o JAR foi gerado. Nessa etapa, o teste depende do banco do Compose.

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

S0-09 — Adicionar os testes iniciais da API e do frontend.
