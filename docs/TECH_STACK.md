# Stack

## Aprovada
React; Java 21 LTS; Spring Boot; PostgreSQL; Tailwind CSS + shadcn/ui; Spring Security + sessão em cookie seguro; AWS; monorepo; monólito modular; GitHub público.

## Ambiente local validado na S0-01

- Node 24 LTS via NVM, com a linha 24 selecionada pelo `.nvmrc`.
- pnpm 10.34.9 via Corepack, com a versão exata no campo `packageManager` do `package.json`.
- Docker Engine e Compose disponíveis no ambiente local.

## Backend validado na S0-03

- Spring Boot 4.2.0 com Spring Web MVC e Java 21.
- Maven 3.10.2 via Maven Wrapper, versão fixada em `apps/api/.mvn/wrapper/maven-wrapper.properties`.

## Banco local validado na S0-04

- PostgreSQL 17 via Docker Compose, com volume persistente e publicação em `127.0.0.1:5433` por padrão.

## Complementar proposta (validar antes de instalar)
- Web: TypeScript, Vite, React Router, TanStack Query, React Hook Form, Zod, Recharts, Zustand se necessário, Vitest, Testing Library, Playwright, ESLint, Prettier.
- API: Data JPA, Hibernate, Bean Validation, Flyway, Springdoc OpenAPI, Actuator, JUnit, Mockito, Testcontainers, ArchUnit, Spring Modulith opcional.
- Dados: Redis após integração de indicadores.
- Infra: GitHub Actions, Nginx, Terraform, Prometheus, Grafana, OpenTelemetry.
- Futuro: Kafka, Python/FastAPI, NumPy/Pandas, Kubernetes.
- IDEs sugeridas: IntelliJ IDEA, VS Code, DBeaver.

Fixar versões compatíveis e lockfiles ao inicializar. Não presumir versões instaladas nem adotar dependências apenas para aumentar a lista de tecnologias.
