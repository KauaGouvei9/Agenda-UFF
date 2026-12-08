<p align="center">
  <img src="assets/images/uff.svg" alt="UFF" height="60">
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="assets/images/ic.png" alt="Instituto de Computação - UFF" height="70">
</p>

<h1 align="center">Compenida UFF</h1>

<p align="center">
  <img src="https://img.shields.io/badge/React-front-61DAFB?logo=react&logoColor=black" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-tipos-3178C6?logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind-estilo-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/FastAPI-API-009688?logo=fastapi&logoColor=white" alt="FastAPI">
  <img src="https://img.shields.io/badge/PostgreSQL-acervo-4169E1?logo=postgresql&logoColor=white" alt="PostgreSQL">
  <img src="https://img.shields.io/badge/Neo4j-grafo-008CC1?logo=neo4j&logoColor=white" alt="Neo4j">
  <img src="https://img.shields.io/badge/Docker-infra-2496ED?logo=docker&logoColor=white" alt="Docker">
</p>

<p align="center">
  Um lugar para guardar tudo das matérias da faculdade (provas antigas, listas, resumos e links)
  e ver o currículo do curso como um grafo de pré-requisitos. Dá para saber o que já foi feito,
  o que pode ser cursado agora e quais disciplinas seguram a formatura.
</p>

<br>

> [!NOTE]
> Projeto pessoal de um aluno de Sistemas de Informação do Instituto de Computação da UFF. É a segunda versão da antiga Agenda UFF, que está guardada na tag [`v1.0`](../../tree/v1.0).

## Status

O projeto está na **Fase 0 de 4**. O repositório tem a base (monorepo, CI, guarda de dados pessoais e as decisões de arquitetura), mas o site ainda não existe.

| Fase              | Entrega                                                             |
| ----------------- | ------------------------------------------------------------------- |
| 0. Arrumar a casa | Monorepo, CI, guarda de dados pessoais e ADRs (atual)               |
| 1. Front-end      | Direção visual, telas e uma demo online com dados de exemplo        |
| 2. Back-end       | API, bancos de dados, leitura dos PDFs da UFF e login               |
| 3. Deploy         | Site no ar com HTTPS e backup                                       |
| 4. Extras         | Compartilhar matéria por link, busca dentro de PDFs e exportar .zip |

## Como rodar

**Versões usadas**

| Ferramenta | Versão  |
| ---------- | ------- |
| Node.js    | 22.22.1 |
| pnpm       | 12.26.0 |
| Prettier   | 3.10.2  |

**Comandos**, na pasta do projeto:

```bash
# 1. instala as dependências (versões fixas no pnpm-lock.yaml)
pnpm install

# 2. confere a formatação
pnpm format:check

# 3. garante que nenhum dado pessoal está versionado
pnpm check:private
```

- Para corrigir a formatação de todos os arquivos, use `pnpm format`.
- Os testes da guarda de dados rodam com `bash scripts/tests/check-private-data.test.sh`.
- O CI roda os mesmos passos em todo pull request e em todo push na `main`.

## O que o site vai fazer

O site tem duas partes. O **acervo** guarda as matérias de cada aluno por período. Cada matéria tem itens: arquivos (PDF ou imagem), resumos escritos em Markdown e links. Cada item recebe um tipo (prova, lista, resumo, trabalho ou gabarito) e tags. Os arquivos abrem no próprio site, e uma busca encontra itens por título, tag e texto dos resumos.

O **progresso** lê o boletim de integralização do aluno e marca no grafo do currículo as disciplinas aprovadas. A partir disso, o site mostra o que dá para cursar no próximo período, qual cadeia de pré-requisitos define o tempo mínimo até a formatura e quantas horas faltam em cada grupo (obrigatórias, optativas e complementares). A primeira versão cobre Sistemas de Informação e Farmácia.

## Stack

| Parte          | Tecnologias                                                                         |
| -------------- | ----------------------------------------------------------------------------------- |
| Front-end      | React, TypeScript, Vite, Tailwind CSS, TanStack Query, React Flow, MSW              |
| Back-end       | Python, FastAPI, Pydantic, SQLAlchemy, pdfplumber                                   |
| Bancos         | PostgreSQL (alunos e acervo), Neo4j (currículos e pré-requisitos), MinIO (arquivos) |
| Infraestrutura | Docker Compose, GitHub Actions, Caddy, Oracle Cloud Always Free                     |

## Estrutura

```
compenida-uff/
├── assets/images/        # logos da UFF e do IC
├── docs/adr/             # decisões de arquitetura
├── scripts/              # guarda de dados pessoais e seus testes
├── .github/workflows/    # CI
└── package.json          # monorepo pnpm (apps/ e packages/ chegam nas próximas fases)
```

## Decisões de arquitetura

Cada decisão importante tem um registro curto em [`docs/adr/`](docs/adr/), com o contexto, o que foi escolhido e as alternativas descartadas.

| #                                                      | Decisão                                          |
| ------------------------------------------------------ | ------------------------------------------------ |
| [0001](docs/adr/0001-registrar-decisoes-em-adrs.md)    | Registrar decisões em ADRs                       |
| [0002](docs/adr/0002-monorepo-com-pnpm.md)             | Monorepo com pnpm workspaces                     |
| [0003](docs/adr/0003-contrato-primeiro-com-openapi.md) | Contrato da API escrito antes, em OpenAPI        |
| [0004](docs/adr/0004-postgres-e-neo4j.md)              | PostgreSQL para o acervo, Neo4j para o currículo |
| [0005](docs/adr/0005-front-nao-confiavel-e-lgpd.md)    | O front não é confiável, e a LGPD vale desde já  |

## Dados pessoais

O boletim de integralização tem nome, matrícula e notas. Por isso o projeto segue algumas regras desde o começo. Boletins reais nunca entram no git, e o script `scripts/check-private-data.sh` faz o CI falhar se alguém tentar. Os testes usam boletins anonimizados. Quando o backend existir, ele vai ler o boletim, guardar só código da disciplina, situação e nota, e descartar o PDF.

## Licença

[MIT](LICENSE). Feito por [Kauã Gouveia](https://github.com/KauaGouvei9).
