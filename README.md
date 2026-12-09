# SimInvest

Plataforma web educacional de simulação de investimentos brasileiros. Não realiza operações financeiras reais.

Stack aprovada: React, Java 25 / Spring Boot, PostgreSQL, Tailwind CSS / shadcn/ui. Monólito modular em monorepo.

## Estado atual

O backend Spring Boot conecta ao PostgreSQL local e valida as migrações com Flyway. A tela inicial usa Tailwind CSS e shadcn/ui e mostra o estado da conexão com a API. A próxima tarefa é adicionar os testes iniciais na S0-09. Consulte o [status](docs/DEVELOPMENT_STATUS.md), a [arquitetura](docs/ARCHITECTURE.md) e o [roadmap](docs/ROADMAP.md).

## Estrutura do monorepo

| Diretório | Responsabilidade |
| --- | --- |
| [`apps/api/`](apps/api/) | Backend em Java 25 e Spring Boot |
| [`apps/web/`](apps/web/) | Interface em React |
| [`infrastructure/`](infrastructure/) | Configurações de apoio aos ambientes |
| [`docs/`](docs/) | Arquitetura, decisões, requisitos e acompanhamento |

A API e a interface compartilham o histórico Git. Cada aplicação terá seu próprio processo de build.

## Desenvolvimento

Use Java 25, Node 24 via NVM, Corepack, Docker com Compose e Git. Na raiz do projeto, com o NVM carregado, verifique as ferramentas:

```bash
nvm use
java -version
javac -version
corepack pnpm --version
docker compose version
docker info --format '{{.ServerVersion}}'
```

O `.nvmrc` seleciona a linha 24 do Node. O Corepack usa a versão do pnpm definida no `package.json` e a baixa na primeira execução, se necessário.

- [Executar o frontend](apps/web/README.md)
- [Compilar e executar a API](apps/api/README.md)
- [Iniciar o PostgreSQL local](infrastructure/README.md)

Agentes devem ler [AGENTS.md](AGENTS.md).

Licença MIT sugerida, ainda não aprovada.
