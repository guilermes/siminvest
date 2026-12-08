# SimInvest

Plataforma web educacional de simulação de investimentos brasileiros. Não realiza operações financeiras reais.

Stack aprovada: React, Java 21 / Spring Boot, PostgreSQL, Tailwind CSS / shadcn/ui. Monólito modular em monorepo.

## Estado atual

Ambiente e estrutura do monorepo preparados. O backend Spring Boot foi inicializado na S0-03. A próxima tarefa é configurar o PostgreSQL com Docker Compose na S0-04. Consulte o [status](docs/DEVELOPMENT_STATUS.md), a [arquitetura](docs/ARCHITECTURE.md) e o [roadmap](docs/ROADMAP.md).

## Estrutura do monorepo

| Diretório | Responsabilidade |
| --- | --- |
| [`apps/api/`](apps/api/) | Backend em Java 21 e Spring Boot |
| [`apps/web/`](apps/web/) | Interface em React |
| [`infrastructure/`](infrastructure/) | Configurações de apoio aos ambientes |
| [`docs/`](docs/) | Arquitetura, decisões, requisitos e acompanhamento |

A API e a interface compartilham o histórico Git. Cada aplicação terá seu próprio processo de build.

## Desenvolvimento

Use Java 21, Node 24 via NVM, Corepack, Docker com Compose e Git. Na raiz do projeto, com o NVM carregado, verifique as ferramentas:

```bash
nvm use
java -version
javac -version
corepack pnpm --version
docker compose version
docker info --format '{{.ServerVersion}}'
```

O `.nvmrc` seleciona a linha 24 do Node. O Corepack usa a versão do pnpm definida no `package.json` e a baixa na primeira execução, se necessário. Para compilar e executar o backend, siga as instruções do [README da API](apps/api/README.md).

Agentes devem ler [AGENTS.md](AGENTS.md).

Licença MIT sugerida, ainda não aprovada.
