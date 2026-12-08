# 0001 — Registrar decisões em ADRs

- **Status:** aceita
- **Data:** 2026-12-08

## Contexto

O projeto vai passar por várias fases (front, backend, deploy) ao longo de meses. Sem registro, o motivo de cada escolha se perde, e decisões antigas são refeitas ou contrariadas sem querer.

## Decisão

Toda decisão de arquitetura ou de ferramenta relevante vira um ADR (Architecture Decision Record) curto em `docs/adr/`, numerado em sequência e seguindo o modelo `0000-modelo.md`. Um ADR aceito não é editado: se a decisão mudar, um novo ADR a substitui.

## Consequências

- **Melhora:** qualquer pessoa (inclusive o próprio autor no futuro) entende por que o projeto é como é.
- **Piora:** cada decisão importante custa alguns minutos de escrita.

## Alternativas consideradas

- **Documentar só no README:** mistura "como usar" com "por que foi feito assim" e não guarda histórico.
