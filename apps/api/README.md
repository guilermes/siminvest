# API

Backend do SimInvest em Java 21 e Spring Boot 4.2.0. O Maven Wrapper usa o Maven 3.10.2.

Na raiz do repositório, entre em `apps/api/` e valide o build:

```bash
cd apps/api
./mvnw clean verify
```

Para subir a API localmente na porta `8080`, rode no mesmo diretório:

```bash
./mvnw spring-boot:run
```

O caminho `/` retorna HTTP 404 até receber uma rota. Encerre o processo com `Ctrl+C`.

[Arquitetura](../../docs/ARCHITECTURE.md) · [Contratos REST preliminares](../../docs/API_CONTRACTS.md)
