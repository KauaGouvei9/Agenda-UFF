#!/usr/bin/env bash
# Guarda de dados pessoais (LGPD).
# Falha se algum arquivo versionado no git parecer dado pessoal:
#   1. qualquer arquivo dentro de data/private/
#   2. PDF com "integraliza", "boletim" ou "historico" no nome,
#      exceto em packages/parser/fixtures/anonimizados/
# Matrizes e equivalências (documentos públicos) são permitidas.
set -euo pipefail

PASTA_ANONIMIZADOS="packages/parser/fixtures/anonimizados/"

# Minúsculas e sem acentos, para comparar "Integralização" com "integraliza".
normalizar() {
  printf '%s' "$1" | LC_ALL=C.UTF-8 iconv -f utf-8 -t ascii//TRANSLIT | tr '[:upper:]' '[:lower:]'
}

erros=0
while IFS= read -r -d '' caminho; do
  proibido=0

  if [[ "$caminho" == data/private/* ]]; then
    proibido=1
  else
    nome="$(normalizar "$caminho")"
    if [[ "$nome" == *.pdf && "$caminho" != "$PASTA_ANONIMIZADOS"* ]]; then
      case "$(basename "$nome")" in
        *integraliza* | *boletim* | *historico*) proibido=1 ;;
      esac
    fi
  fi

  if [[ "$proibido" -eq 1 ]]; then
    echo "ERRO: arquivo possivelmente pessoal versionado: $caminho" >&2
    erros=$((erros + 1))
  fi
done < <(git ls-files -z)

if [[ "$erros" -gt 0 ]]; then
  echo "Remova do git com: git rm --cached <arquivo> (e guarde em data/private/)" >&2
  exit 1
fi
