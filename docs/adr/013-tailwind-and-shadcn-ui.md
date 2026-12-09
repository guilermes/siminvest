# ADR 013 — Tailwind CSS e shadcn/ui

- **Estado** Aprovado em 2026-12-08, implementado na S0-07
- **Data da implementação** 2026-12-09

## Contexto

O frontend React precisa de estilos consistentes e de componentes compartilhados para as telas do simulador.

## Alternativas

- Criar estilos e componentes básicos manualmente em React e CSS.
- Usar Tailwind CSS e os componentes gerados pelo shadcn/ui.

## Decisão

Integrar Tailwind CSS 4 pelo plugin do Vite e usar shadcn/ui com Base UI e o preset Nova. Versionar o código gerado em `apps/web/src/shared/ui/`. O `components.json` define os destinos da CLI, e `src/index.css` concentra os tokens do tema.

## Consequências

Os componentes podem ser adaptados no próprio repositório. O alias `@/` precisa resolver para `src/` tanto na CLI quanto no TypeScript e no Vite. O botão da tela inicial é o primeiro componente compartilhado.
