# Contratos REST

## Endpoint implementado

`GET /api/v1/health` responde com HTTP 200 e `{"status":"UP"}`. A tela inicial usa esse endpoint para verificar se a API responde por HTTP.

## Endpoints propostos

Prefixo proposto para os endpoints abaixo: `/api/v1`. Formato de erro proposto: Problem Details (RFC 9457).

| Método | Caminho relativo |
|---|---|
| POST | /auth/register |
| POST | /auth/login |
| POST | /auth/logout |
| GET | /users/me |
| PATCH | /users/me |
| DELETE | /users/me |
| GET | /investments/types |
| POST | /simulations/preview |
| POST | /simulations |
| GET | /simulations |
| GET | /simulations/{id} |
| DELETE | /simulations/{id} |
| GET | /indicators |
| GET | /indicators/{code}/history |
| GET | /dashboard |

A proposta anterior incluía /auth/refresh; revisar/remover pois foi aprovada sessão server-side, não JWT. Definir endpoints de CSRF, confirmação de e-mail e recuperação de senha durante Sprint 1.

Exemplo de preview:
```json
{"initialAmount":"10000.00","monthlyContribution":"500.00","durationMonths":24,"scenarios":[{"investmentType":"CDB","rateType":"FIXED","annualRate":"0.12"}]}
```
Taxa anual em fração decimal (0.12 = 12%). Valores monetários em strings. Definir limites, calendário, periodicidade, arredondamento, tributação por aporte e resposta antes de implementar. Para protótipo simples: taxa efetiva anual constante, capitalização mensal equivalente e aporte no final do mês; não representa regras reais de todos os ativos.
