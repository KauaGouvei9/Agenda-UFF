# 0004 — PostgreSQL para o acervo, Neo4j para o currículo

- **Status:** aceita
- **Data:** 2026-12-08

## Contexto

O sistema guarda dois tipos de dado bem diferentes:

- **Dados de cada aluno:** conta, matérias, itens do acervo e aprovações. São registros com dono, que pedem transações e integridade.
- **Currículos:** disciplinas ligadas por pré-requisitos, co-requisitos e equivalências. Isso forma um grafo, e as perguntas típicas ("qual a maior cadeia de pré-requisitos pendente?") percorrem caminhos de tamanho variável.

O projeto HealthGraph (BD3) já modelou currículos da UFF no Neo4j com sucesso.

## Decisão

- **PostgreSQL:** usuários, matérias, itens e aprovações, com SQLAlchemy e migrações Alembic.
- **Neo4j:** currículos, requisitos e equivalências, carregados por script a partir dos PDFs oficiais.

Onde calcular o progresso de cada aluno (no Neo4j ou na API a partir do Postgres) será decidido num ADR da Fase 2.

## Consequências

- **Melhora:** cada dado fica no banco que melhor responde às suas perguntas. Cadeias de requisitos saem numa consulta só (`[:REQUER*]`).
- **Piora:** dois bancos para operar, fazer backup e manter consistentes.

## Alternativas consideradas

- **Tudo no PostgreSQL com consultas recursivas (`WITH RECURSIVE`):** funciona, mas as consultas de caminho ficam longas e difíceis de manter.
- **Tudo no Neo4j:** perderia as garantias relacionais e o ecossistema de migrações para os dados dos alunos.
