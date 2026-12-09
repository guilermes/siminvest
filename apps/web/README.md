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

## Estilos e componentes

O Tailwind é carregado pelo plugin do Vite. Os tokens do tema Nova estão em `src/index.css`. O `components.json` configura o shadcn/ui com Base UI e direciona os componentes para `src/shared/ui/`.

O alias `@/` aponta para `src/`. A CLI usa o `tsconfig.json` para localizar onde gerar os arquivos. O TypeScript lê o mesmo mapeamento em `tsconfig.app.json`, e o Vite usa o alias em `vite.config.ts` ao resolver os imports.

[Arquitetura](../../docs/ARCHITECTURE.md) · [Stack](../../docs/TECH_STACK.md)
