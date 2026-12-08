# Requisitos — proposta de baseline

Escopo aprovado: renda fixa e juros compostos. Os detalhes abaixo são requisitos propostos, sujeitos a refinamento.

| ID | Requisito | Prioridade |
|---|---|---|
| RF001 | Cadastrar usuário | Alta |
| RF002 | Autenticar usuário | Alta |
| RF003 | Encerrar sessão | Alta |
| RF004 | Recuperar senha | Alta |
| RF005 | Editar perfil | Média |
| RF006 | Confirmar e-mail | Média |
| RF007 | Excluir conta | Alta |
| RF008 | Simular juros compostos | Alta |
| RF009 | Simular CDB | Alta |
| RF010 | Simular LCI/LCA | Alta |
| RF011 | Simular Tesouro Selic | Alta |
| RF012 | Simular Tesouro Prefixado | Alta |
| RF013 | Simular Tesouro IPCA+ | Alta |
| RF014 | Simular poupança | Alta |
| RF015 | Configurar aportes recorrentes | Alta |
| RF016 | Calcular impostos aplicáveis | Alta |
| RF017 | Calcular rentabilidade líquida | Alta |
| RF018 | Calcular rentabilidade real | Alta |
| RF019 | Comparar investimentos | Alta |
| RF020 | Salvar simulações | Alta |
| RF021 | Consultar histórico | Média |
| RF022 | Excluir simulações | Média |
| RF023 | Consultar Selic | Alta |
| RF024 | Consultar CDI | Alta |
| RF025 | Consultar IPCA | Alta |
| RF026 | Consultar séries históricas | Média |
| RF027 | Atualizar indicadores automaticamente | Alta |
| RF028 | Permitir taxas personalizadas | Alta |
| RF029 | Exibir evolução do investimento | Alta |
| RF030 | Exibir rendimento bruto e líquido | Alta |
| RF031 | Exibir composição do rendimento | Média |
| RF032 | Exibir indicadores | Alta |
| RF033 | Exibir simulações recentes | Média |
| RF034 | Exibir comparativo de rentabilidade | Alta |

## Não funcionais

| ID | Requisito |
|---|---|
| RNF001 | API p95 < 500 ms sob carga de referência a definir |
| RNF002 | Simulações convencionais em até 2 s |
| RNF003 | HTTPS em produção |
| RNF004 | Senhas com Argon2id ou BCrypt |
| RNF005 | Autorização por recurso e usuário |
| RNF006 | Rate limiting em endpoints sensíveis |
| RNF007 | Cobertura de 80% no domínio financeiro como meta |
| RNF008 | Testes automatizados no CI |
| RNF009 | Interface responsiva |
| RNF010 | WCAG 2.2 AA como objetivo |
| RNF011 | Separação entre domínios |
| RNF012 | Execução em Docker |
| RNF013 | OpenAPI |
| RNF014 | Logs estruturados |
| RNF015 | Métricas |
| RNF016 | BigDecimal para valores monetários |
| RNF017 | Privacidade e LGPD |
| RNF018 | Resiliência a falhas externas |
| RNF019 | Reprodutibilidade das simulações |
| RNF020 | Migrações versionadas |

Critérios de aceitação, carga de referência e regras fiscais precisam ser detalhados. V2: carteira virtual, renda variável, metas, aposentadoria, relatórios. V3: Monte Carlo, risco, backtesting e serviços analíticos.
