# ADR 018 — Migrações versionadas com Flyway

- **Estado** Aprovado na S0-05
- **Data** 2026-12-09

## Contexto

O esquema do PostgreSQL vai evoluir junto com o modelo do SimInvest. Cada ambiente precisa aplicar as mesmas mudanças em ordem e manter um histórico verificável.

## Alternativas

- Executar scripts SQL manualmente em cada ambiente.
- Versionar scripts SQL no backend e aplicá-los com Flyway.

## Decisão

Integrar o Flyway ao Spring Boot. Colocar as migrações em `apps/api/src/main/resources/db/migration/` com nomes no formato `V<versão>__<descrição>.sql`. A V1 executa `SELECT 1` para validar a configuração antes das migrações de domínio.

## Consequências

Na configuração atual, o Spring Boot executa o Flyway na inicialização. O Flyway consulta `flyway_schema_history` para validar os checksums e identificar as migrações pendentes. Uma mudança posterior ao SQL já aplicado exige um novo script versionado.
