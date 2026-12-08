# Infraestrutura

## PostgreSQL local

O [`compose.yml`](../compose.yml) na raiz define o serviço `db`, com PostgreSQL 17, banco `siminvest` e usuário `siminvest`.

Na primeira execução, crie o arquivo local a partir do modelo e preencha `POSTGRES_PASSWORD` no `.env`:

```bash
cp -i .env.example .env
```

Na raiz do repositório, valide a configuração e suba o banco:

```bash
docker compose config --quiet
docker compose up -d --wait db
docker compose ps db
```

O banco fica disponível na máquina host em `127.0.0.1:5433`. Se a porta estiver ocupada, ajuste `POSTGRES_PORT` no `.env`.

Para verificar o banco e a autenticação por TCP, use o cliente já incluído no contêiner:

```bash
docker compose exec -T db sh -c '
  PGPASSWORD="$POSTGRES_PASSWORD" psql \
    -h 127.0.0.1 -U siminvest -d siminvest \
    -v ON_ERROR_STOP=1 -c "SELECT current_database(), current_user;"
'
```

Use `docker compose stop db` para parar o serviço. O volume nomeado `postgres_data` preserva os dados quando o contêiner é recriado.

[Roadmap](../docs/ROADMAP.md)
