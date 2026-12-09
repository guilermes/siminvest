# Contexto e histórico consolidado

Este arquivo é uma síntese das conversas disponíveis, não uma transcrição integral.

## 2026-12-05 — ideia inicial
O usuário propôs um simulador de investimentos web para praticar desenvolvimento full-stack e tecnologias demandadas pelas empresas. O histórico anterior menciona uma proposta de Next.js, NestJS, PostgreSQL, Redis, mensageria, Docker e CI/CD; ela foi superada pela decisão posterior de usar Java.

## 2026-12-08 — pesquisa e seleção
O usuário solicitou uma pesquisa de tecnologias requisitadas em vagas full-stack. A conversa apresentou React, TypeScript, Java, Spring Boot, SQL/PostgreSQL, AWS, Docker e CI/CD como tecnologias relevantes, comparando Java/Spring, Node/Nest e Python/FastAPI. As estatísticas e referências daquela resposta não foram verificadas novamente neste pacote; não devem ser tratadas como evidência auditada. A motivação é ampliar o portfólio para além do ecossistema Node.js já praticado pelo usuário.

O usuário aprovou React + Java/Spring Boot + PostgreSQL e solicitou especificação. Foram propostos requisitos, modelo de dados, contratos REST, módulos e roadmap.

## 2026-12-08 — aprovação explícita
> Versão do Java: Java 25 LTS (atualizado a partir de Java 21 em 2026-12-09)
> Arquitetura: Monólito modular
> Repositório: Monorepo
> Interface: Tailwind CSS + shadcn/ui
> Autenticação: Spring Security + sessão em cookie seguro
> Infraestrutura Cloud: AWS
> Escopo do MVP: Renda fixa e juros compostos
> Visibilidade do GitHub: Público (portfólio)

A Sprint 0 foi iniciada com instruções de preparação do ambiente Linux (Zorin OS), JDK, Maven Wrapper, Node, pnpm, Docker, Git e GitHub CLI. Nenhuma execução foi confirmada pelo usuário. O próximo pedido foi transferir o contexto para Codex.

## Visão
Aplicação web responsiva, inicialmente pt-BR e BRL, para simular investimentos, comparar cenários, consultar indicadores e acompanhar projeções. Sem corretagem, custódia ou transações reais. Desenvolvimento incremental com foco em aprendizado e portfólio.
