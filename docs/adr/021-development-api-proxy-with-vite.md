# ADR 021 — Proxy da API no Vite em desenvolvimento

- **Estado** Aprovado na S0-08
- **Data** 2026-12-09

## Contexto

Em desenvolvimento, o frontend React roda na porta `5173` e o Spring Boot na porta `8080`. O navegador precisa acessar a API e a arquitetura prevê sessão por cookie em mesma origem.

## Alternativas

- Usar a URL absoluta do Spring Boot no frontend e configurar CORS para a origem do Vite.
- Usar URLs relativas em `/api` e encaminhar as requisições pelo servidor de desenvolvimento do Vite.

## Decisão

O navegador chama a API pelo caminho relativo em `/api`. O Vite encaminha esse prefixo para `http://127.0.0.1:8080`, preservando o caminho. A primeira integração usa `GET /api/v1/health`.

## Consequências

Frontend e API podem ser iniciados e compilados separadamente. No navegador, a requisição e a página usam a mesma origem. Em produção, a infraestrutura precisará servir a interface e encaminhar `/api` sob a mesma origem.
