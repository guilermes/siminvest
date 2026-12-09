# Web

Interface do SimInvest em React e TypeScript. O Vite executa o servidor de desenvolvimento e gera o build de produção.

Na raiz do monorepo, selecione o Node 24 com o NVM, instale as dependências do lockfile e inicie o frontend:

```bash
nvm use
cd apps/web
corepack pnpm install --frozen-lockfile
corepack pnpm dev --host 127.0.0.1 --port 5173 --strictPort
```

Abra `http://127.0.0.1:5173`. A tela inicial funciona com apenas o frontend em execução.

Em `apps/web/`, rode as verificações:

```bash
corepack pnpm lint
corepack pnpm build
```

O lint verifica o código. O build valida os tipos e gera os arquivos estáticos em `dist/`.

[Arquitetura](../../docs/ARCHITECTURE.md) · [Stack](../../docs/TECH_STACK.md)
