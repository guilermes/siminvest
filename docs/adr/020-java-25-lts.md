# ADR 020: Java 25 LTS

## Status

Aprovado

## Contexto

O projeto aprovou inicialmente Java 21 LTS em 2026-12-08. Em 2026-12-09, o usuário autorizou explicitamente a atualização do runtime para a mais recente versão LTS disponível.

## Alternativas

- Permanecer em Java 21.
- Atualizar apenas o compilador e não o ambiente local.
- Atualizar para Java 25.

## Decisão

Usar Java 25 como runtime principal da API até uma nova decisão explícita.

## Consequências

- `java.version` no Maven passa a ser 25.
- Ambiente local e documentação passam a referir Java 25.
- Spring Boot e Maven existentes devem ser validados no JDK 25.
- Spring Boot e dependências não são atualizados como parte desta tarefa.
