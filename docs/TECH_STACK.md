# Stack

## Aprovada
React; Java 25 LTS; Spring Boot; PostgreSQL; Tailwind CSS + shadcn/ui; Spring Security + sessão em cookie seguro; AWS; monorepo; monólito modular; GitHub público.

## Ambiente local validado na S0-01

- Node 24 LTS via NVM, com a linha 24 selecionada pelo `.nvmrc`.
- pnpm 10.34.9 via Corepack, com a versão exata no campo `packageManager` do `package.json`.
- Docker Engine e Compose disponíveis no ambiente local.

## Backend validado na S0-03

- Spring Boot 4.2.0 com Spring Framework 7.1.0, Spring Web MVC e Java 25.
- Maven 3.10.2 via Maven Wrapper, versão fixada em `apps/api/.mvn/wrapper/maven-wrapper.properties`.

## Banco local validado na S0-04

- PostgreSQL 17 via Docker Compose, com volume persistente e publicação em `127.0.0.1:5433` por padrão.

## Migrações validadas na S0-05

- Flyway 13.13.0, incluindo o módulo para PostgreSQL, com driver PostgreSQL JDBC 42.7.15.
- A API herda o gerenciamento de dependências do Spring Boot. O `pom.xml` fixa versões mais recentes para Flyway, PostgreSQL JDBC e Mockito 5.25.0, validadas no build com PostgreSQL 17.

## Frontend validado na S0-06

- React 19.3.1, Vite 8.4.2, TypeScript 6.0.3, ESLint 10.16.0 e typescript-eslint 8.75.0.
- TypeScript 6.0.3 é a versão estável mais recente suportada pelo typescript-eslint 8.75.0, que declara suporte a versões abaixo de 6.1. Os tipos do Node estão em 24.19.4, na linha 24 do runtime.
- O pnpm registra as versões resolvidas em `apps/web/pnpm-lock.yaml`.

## Estilos e componentes validados na S0-07

- Tailwind CSS 4.3.5 com `@tailwindcss/vite` 4.3.5. Os tokens do tema são definidos no CSS global do frontend.
- shadcn/ui com CLI 4.24.1, Base UI 1.9.0 e preset Nova. Componentes gerados ficam em `apps/web/src/shared/ui/`. [ADR 013](adr/013-tailwind-and-shadcn-ui.md)

## Complementar proposta (validar antes de instalar)
- Web: React Router, TanStack Query, React Hook Form, Zod, Recharts, Zustand se necessário, Vitest, Testing Library, Playwright, Prettier.
- API: Data JPA, Hibernate, Bean Validation, Springdoc OpenAPI, Actuator, JUnit, Mockito, Testcontainers, ArchUnit, Spring Modulith opcional.
- Dados: Redis após integração de indicadores.
- Infra: GitHub Actions, Nginx, Terraform, Prometheus, Grafana, OpenTelemetry.
- Futuro: Kafka, Python/FastAPI, NumPy/Pandas, Kubernetes.
- IDEs sugeridas: IntelliJ IDEA, VS Code, DBeaver.

Ao introduzir uma dependência nas próximas etapas, verificar a versão estável mais recente compatível, fixar a resolução no manifesto ou lockfile e validar o build e os testes.
