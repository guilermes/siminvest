# ADR 010 — PostgreSQL local com Docker Compose

- **Estado** Aprovado na S0-04
- **Data** 2026-12-08

## Contexto

O backend precisa de uma instância local de PostgreSQL para o desenvolvimento e as futuras migrações. No ambiente atual, outro projeto já usa a porta `5432` da máquina.

## Alternativas

- Instalar o PostgreSQL diretamente na máquina e manter a configuração fora do repositório.
- Usar um serviço PostgreSQL do SimInvest definido em Docker Compose, com configuração versionada.

## Decisão

Usar a imagem oficial `postgres:17` no serviço `db` definido no `compose.yml`. O volume `postgres_data` persiste os dados. O serviço publica a porta interna `5432` em `127.0.0.1:5433` por padrão, com ajuste via `POSTGRES_PORT`. A senha é definida no `.env` local, ignorado pelo Git.

## Consequências

O Docker Engine e o Compose passam a ser requisitos para executar o banco local pelo procedimento documentado. A API executada no host usará a porta publicada. A porta padrão do SimInvest permite manter o outro banco local em execução.
