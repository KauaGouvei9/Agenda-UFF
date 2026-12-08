# 0005 — O front não é confiável, e a LGPD vale desde o início

- **Status:** aceita
- **Data:** 2026-12-08

## Contexto

O sistema lida com dados pessoais de estudantes: nome, matrícula e notas, que aparecem no boletim de integralização. Qualquer código que roda no navegador pode ser lido e alterado pelo usuário.

## Decisão

1. **Regras só no backend.** Validação, regras de negócio, autenticação e cálculo do progresso ficam na API. A validação do front existe apenas para conforto de uso.
2. **Boletim descartado.** Ao ler um boletim, a API guarda só código da disciplina, situação e nota, e descarta o PDF.
3. **Fora do git.** Dados pessoais nunca são versionados. O script `scripts/check-private-data.sh`, rodado no CI, bloqueia boletins e qualquer arquivo de `data/private/`. Os testes usam boletins anonimizados.
4. **Direito de apagar.** O usuário pode excluir a conta e todos os seus dados.
5. **Só cookies essenciais**, sem rastreamento.
6. **Dados no Brasil.** Hospedagem na região de São Paulo.

## Consequências

- **Melhora:** um front adulterado não consegue burlar regras nem ver dados de outra pessoa; o projeto já nasce adequado à LGPD.
- **Piora:** algumas validações aparecem duas vezes (front e back), e o leitor de boletins precisa de dados de teste anonimizados.

## Alternativas consideradas

- **Guardar o PDF do boletim:** facilitaria reprocessar, mas manteria nome e matrícula armazenados sem necessidade.
