# Stack

## Aprovada
React; Java 21 LTS; Spring Boot; PostgreSQL; Tailwind CSS + shadcn/ui; Spring Security + sessão em cookie seguro; AWS; monorepo; monólito modular; GitHub público.

## Ambiente local validado na S0-01

- Node 24 LTS via NVM, com a linha 24 selecionada pelo `.nvmrc`.
- pnpm 10.34.9 via Corepack, com a versão exata no campo `packageManager` do `package.json`.
- Docker Engine e Compose disponíveis no ambiente local. A configuração dos serviços do projeto será feita na S0-04.

## Complementar proposta (validar antes de instalar)
- Web: TypeScript, Vite, React Router, TanStack Query, React Hook Form, Zod, Recharts, Zustand se necessário, Vitest, Testing Library, Playwright, ESLint, Prettier.
- API: Spring MVC, Data JPA, Hibernate, Bean Validation, Flyway, Maven Wrapper 3.9.x, Springdoc OpenAPI, Actuator, JUnit, Mockito, Testcontainers, ArchUnit, Spring Modulith opcional.
- Dados: PostgreSQL 17, Redis após integração de indicadores.
- Infra: GitHub Actions, Nginx, Terraform, Prometheus, Grafana, OpenTelemetry.
- Futuro: Kafka, Python/FastAPI, NumPy/Pandas, Kubernetes.
- IDEs sugeridas: IntelliJ IDEA, VS Code, DBeaver.

Fixar versões compatíveis e lockfiles ao inicializar. Não presumir versões instaladas nem adotar dependências apenas para aumentar a lista de tecnologias.
