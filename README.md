# SimInvest

Plataforma web educacional de simulação de investimentos brasileiros. Não realiza operações financeiras reais.

Stack aprovada: React, Java 21 / Spring Boot, PostgreSQL, Tailwind CSS / shadcn/ui. Monólito modular em monorepo.

## Estado atual

Ambiente de desenvolvimento preparado na S0-01. A criação da estrutura do monorepo é a próxima tarefa. Consulte o [status](docs/DEVELOPMENT_STATUS.md), a [arquitetura](docs/ARCHITECTURE.md) e o [roadmap](docs/ROADMAP.md).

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

O `.nvmrc` seleciona a linha 24 do Node. O Corepack usa a versão do pnpm definida no `package.json` e a baixa na primeira execução, se necessário. O Maven Wrapper será adicionado com o backend. As instruções de execução serão incluídas quando os aplicativos forem inicializados.

Agentes devem ler [AGENTS.md](AGENTS.md).

Licença MIT sugerida, ainda não aprovada.
