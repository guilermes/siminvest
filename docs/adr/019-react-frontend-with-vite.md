# ADR 019 — Frontend React com TypeScript e Vite

- **Estado** Aprovado na S0-06
- **Data** 2026-12-09

## Contexto

O SimInvest precisa de um frontend React que possa ser desenvolvido e compilado independentemente da API Spring Boot dentro do monorepo.

## Alternativas

- Montar manualmente a configuração do servidor de desenvolvimento, do empacotamento e da checagem de tipos.
- Usar Vite com o template React e TypeScript e configurar o projeto em `apps/web/`.

## Decisão

Usar React com TypeScript, Vite e ESLint em `apps/web/`. O Node segue a linha 24 e o pnpm usa o lockfile do frontend para reproduzir as instalações.

## Consequências

O Vite serve o frontend localmente e gera arquivos estáticos para produção. O build do frontend verifica os tipos e roda separadamente do Maven. As versões do TypeScript e do typescript-eslint precisam permanecer compatíveis.
