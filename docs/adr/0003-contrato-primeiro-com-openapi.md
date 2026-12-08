# 0003 — Contrato primeiro, com OpenAPI

- **Status:** aceita
- **Data:** 2026-12-08

## Contexto

O front-end será construído (Fase 1) antes do backend (Fase 2). É preciso que o front funcione e seja testável sem a API real, e que a troca para a API real não exija reescrever telas.

## Decisão

A API é descrita primeiro em `contracts/openapi.yaml`:

- O front gera seus tipos TypeScript a partir desse arquivo.
- Na Fase 1, o **MSW** (Mock Service Worker) simula a API seguindo o mesmo contrato.
- Na Fase 2, o FastAPI implementa o contrato. Testes conferem que as respostas reais batem com ele.

## Consequências

- **Melhora:** front e back evoluem em paralelo; a troca do MSW pela API real é só de endereço. O contrato também serve de documentação da API.
- **Piora:** toda mudança de API começa pelo contrato, o que pede disciplina.

## Alternativas consideradas

- **Escrever o backend primeiro e gerar o OpenAPI a partir dele:** atrasa o front e deixa o contrato como consequência, não como acordo.
- **Dados falsos soltos no front, sem contrato:** a troca para a API real quebraria telas silenciosamente.
