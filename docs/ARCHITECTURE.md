# Arquitetura

Aprovado: monólito modular, monorepo, React + Spring Boot + PostgreSQL. Proposto: Clean Architecture/hexagonal pragmática, DDD, SOLID, REST e organização feature-based.

```mermaid
flowchart TD
 B[Browser React] --> P[Nginx ou proxy Vite em desenvolvimento]
 P --> A[Spring Boot REST API]
 A --> D[(PostgreSQL)]
 A --> E[API Banco Central]
 A -. futuro .-> R[(Redis)]
 A -. futuro .-> K[Kafka]
 K -. futuro .-> W[Python/FastAPI analytics]
```

Módulos: identity (sessões), users (perfil), investments (tipos e regras), simulations (cálculos), marketdata (indicadores), shared (infraestrutura comum). portfolios e reports ficam para V2.

Módulos complexos: domain (entidades, value objects, estratégias), application (casos de uso e portas), infrastructure (JPA, integrações), presentation (controllers e DTOs). Dependências apontam para dentro; domínio não depende de Spring ou JPA. Strategy Pattern para rentabilidade; políticas de tributação separadas e versionadas. Evitar abstrações prematuras.

Front-end: src/app (providers, router, layouts), src/features/{auth,users,dashboard,investments,simulations,marketdata}, src/shared, src/assets. API em apps/api; web em apps/web; infrastructure/ e docs/ na raiz. Maven e pnpm independentes, sem necessidade de Turborepo.

Sessão server-side com cookie seguro, CSRF e autorização por recurso. Em desenvolvimento, o Vite encaminha requisições relativas a `/api` para `127.0.0.1:8080`, mantendo a mesma origem no navegador. Estratégia de persistência de sessão e recuperação de senha ainda a definir. Não usar JWT por padrão. [ADR 021](adr/021-development-api-proxy-with-vite.md)

Precisão: BigDecimal, NUMERIC, decimais como strings no JSON; política explícita de escala e arredondamento. Registrar premissas, datas, taxas, versão do motor e regras tributárias para reprodução.

Testes: JUnit/Mockito para domínio, Testcontainers para integração PostgreSQL, Vitest/Testing Library para interface, Playwright para E2E; ArchUnit/Spring Modulith opcionais. Infraestrutura futura AWS/Terraform e observabilidade; Kafka, Python e Kubernetes apenas quando houver necessidade.
