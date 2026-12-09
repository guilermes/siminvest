# SimInvest — instruções para agentes

Leia `docs/PROJECT_CONTEXT.md`, `docs/ARCHITECTURE.md`, `docs/TECH_STACK.md`, `docs/REQUIREMENTS.md`, `docs/DATABASE.md`, `docs/API_CONTRACTS.md`, `docs/ROADMAP.md` e `docs/DEVELOPMENT_STATUS.md` antes de implementar. Consulte os ADRs.

- Responda em português brasileiro; use inglês para identificadores de código e commits.
- O objetivo é aprendizagem profissional: explique decisões e comandos, trabalhe em passos pequenos e verificáveis. Não implemente todas as sprints de uma vez.
- Stack aprovada: React, Java 25 LTS, Spring Boot, PostgreSQL, Tailwind CSS + shadcn/ui, monólito modular, monorepo, Spring Security com sessão em cookie seguro, AWS, GitHub público. MVP: renda fixa e juros compostos.
- Não substitua decisões aprovadas sem autorização. Ferramentas complementares são propostas; confirme compatibilidade e versões antes de adotá-las.
- Inspecione o repositório e ambiente antes de alterar arquivos. Preserve trabalho existente. Não presuma que comandos anteriores foram executados.
- Mantenha regras financeiras independentes de frameworks; BigDecimal no Java e NUMERIC no PostgreSQL são padrões propostos. Documente arredondamento, unidades e premissas; não invente regras fiscais.
- Use migrações versionadas, testes de domínio e integração, validação de entrada, autorização por proprietário e erros consistentes. Para sessões, preserve CSRF, rotação de sessão, cookies HttpOnly/Secure em produção e logout efetivo. Não introduza JWT sem nova decisão.
- Nunca versione segredos, credenciais, dados pessoais ou arquivos .env reais. Não publique, faça deploy, provisione AWS ou gere custos sem autorização explícita.
- Ao concluir uma tarefa, execute testes disponíveis, informe resultados reais e limitações, atualize DEVELOPMENT_STATUS.md e registre decisões relevantes em ADRs. Não marque tarefas concluídas sem evidência.
- Consulte `docs/DEVELOPMENT_STATUS.md` para identificar a tarefa atual antes de iniciar o trabalho.
