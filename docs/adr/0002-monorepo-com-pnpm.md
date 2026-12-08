# 0002 — Monorepo com pnpm workspaces

- **Status:** aceita
- **Data:** 2026-12-08

## Contexto

O projeto terá um front-end (React), uma API (FastAPI), um leitor de PDFs da UFF e um contrato OpenAPI compartilhado entre front e back. Essas partes mudam juntas com frequência.

## Decisão

Um único repositório:

- `apps/web`: front-end
- `apps/api`: backend
- `packages/parser`: leitor de PDFs
- `contracts/openapi.yaml`: contrato da API

As partes em JavaScript são gerenciadas por **pnpm workspaces** (`pnpm-workspace.yaml`). A versão do pnpm fica fixada em `packageManager` no `package.json`.

## Consequências

- **Melhora:** uma mudança no contrato, no front e no back entra num único PR, testada junta no CI. O pnpm também impede usar dependências não declaradas.
- **Piora:** o CI fica um pouco mais complexo, porque precisa rodar só o que mudou à medida que o projeto crescer.

## Alternativas consideradas

- **Repositórios separados para front e back:** o contrato ficaria duplicado ou dessincronizado.
- **npm em vez de pnpm:** aceita dependências "de carona" e tem suporte mais fraco a workspaces. O npm do Ubuntu (9.2) também está desatualizado.
