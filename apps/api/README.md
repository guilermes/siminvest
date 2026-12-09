# API

Backend do SimInvest em Java 21 e Spring Boot 4.2.0. O Maven Wrapper usa o Maven 3.10.2. A API usa Flyway 13.13.0 e o driver PostgreSQL JDBC 42.7.15.

Prepare o `.env` conforme o [guia de infraestrutura local](../../infrastructure/README.md). Na raiz do repositório, suba o banco e rode o build com o perfil `local`:

```bash
docker compose up -d --wait db

(
  database_binding="$(docker compose port db 5432)" &&
  POSTGRES_PASSWORD="$(docker compose exec -T db printenv POSTGRES_PASSWORD)" &&
  export POSTGRES_PASSWORD &&
  export POSTGRES_PORT="${database_binding##*:}" &&
  export SPRING_PROFILES_ACTIVE=local &&
  cd apps/api &&
  ./mvnw clean verify
)
```

O bloco usa a porta publicada pelo Compose e passa a senha ao Maven por variável de ambiente. O teste de contexto usa o PostgreSQL local e valida as migrações.

Para subir a API na porta `8080`, repita o bloco trocando `./mvnw clean verify` por `./mvnw spring-boot:run`. O caminho `/` retorna HTTP 404 até receber uma rota. Encerre o processo com `Ctrl+C`.

O Flyway procura scripts SQL em `src/main/resources/db/migration/`. A V1 verifica a execução de uma migração. Para mudanças posteriores, crie um arquivo com uma nova versão e mantenha os scripts já aplicados.

[Arquitetura](../../docs/ARCHITECTURE.md) · [Contratos REST preliminares](../../docs/API_CONTRACTS.md)
