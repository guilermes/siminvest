# Modelo de dados preliminar

Não é uma migração SQL pronta. Tipos, constraints, índices e normalização serão refinados antes da implementação.

| Tabela | Campos conceituais |
|---|---|
| users | id, email, password_hash, name, created_at |
| investment_types | id, name, category, rate_type, active |
| simulations | id, user_id, initial_amount, monthly_contribution, duration_months, created_at |
| simulation_scenarios | id, simulation_id, investment_type_id, rate_snapshot, tax_rule_snapshot, gross_amount, net_amount |
| simulation_projections | id, scenario_id, period, contributed_amount, projected_amount (proposta) |
| economic_indicators | id, code, name, unit |
| indicator_history | id, indicator_id, reference_date, value |

Relações 1:N: users → simulations → simulation_scenarios → simulation_projections; investment_types → simulation_scenarios; economic_indicators → indicator_history.

As mudanças de esquema serão executadas pelo Flyway com scripts SQL versionados. [ADR 018](adr/018-versioned-database-migrations-with-flyway.md)

Propostas: UUID para recursos públicos, NUMERIC para decimais, TIMESTAMPTZ para auditoria, unicidade de e-mail e de indicador/data, índices nas FKs. Definir exclusão de conta, retenção, snapshots, versão do motor e persistência de sessões antes das migrações correspondentes. Não usar Hibernate para alterar schema em produção.
