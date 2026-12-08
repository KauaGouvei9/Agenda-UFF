#!/usr/bin/env bash
# Testes do scripts/check-private-data.sh.
# Cada caso cria um repositório git temporário com alguns arquivos versionados
# e confere o código de saída do script.
set -uo pipefail

SCRIPT="$(cd "$(dirname "$0")/.." && pwd)/check-private-data.sh"
falhas=0
casos=0

# Cria um repositório temporário com os arquivos dados e roda o script nele.
# Uso: rodar_caso <nome> <código esperado> <texto esperado na saída ou ""> <arquivos...>
rodar_caso() {
  local nome="$1" esperado="$2" texto="$3"
  shift 3
  casos=$((casos + 1))

  local repo
  repo="$(mktemp -d)"
  git -C "$repo" init -q
  for arquivo in "$@"; do
    mkdir -p "$repo/$(dirname "$arquivo")"
    echo "conteudo" > "$repo/$arquivo"
    git -C "$repo" add -f -- "$arquivo"
  done

  local saida codigo
  saida="$(cd "$repo" && bash "$SCRIPT" 2>&1)"
  codigo=$?
  rm -rf "$repo"

  if [[ "$codigo" != "$esperado" ]]; then
    echo "FALHOU: $nome (esperado código $esperado, veio $codigo)"
    echo "$saida" | sed 's/^/    /'
    falhas=$((falhas + 1))
  elif [[ -n "$texto" && "$saida" != *"$texto"* ]]; then
    echo "FALHOU: $nome (a saída não cita \"$texto\")"
    echo "$saida" | sed 's/^/    /'
    falhas=$((falhas + 1))
  fi
}

rodar_caso repo_limpo                0 ""                       "README.md"
rodar_caso boletim_na_raiz           1 "Integralizacao_123.pdf" "Integralizacao_123.pdf"
rodar_caso forcado_em_private        1 "data/private/x.txt"     "data/private/x.txt"
rodar_caso matriz_publica            0 ""                       "packages/parser/fixtures/public/MatrizCurricular2026_Farmacia.pdf"
rodar_caso nome_com_espaco_e_acento  1 "Boletim Integralização" "docs/Boletim Integralização.pdf"
rodar_caso boletim_anonimizado       0 ""                       "packages/parser/fixtures/anonimizados/boletim-si-anon.pdf"

if [[ "$falhas" -gt 0 ]]; then
  echo "$falhas de $casos casos falharam"
  exit 1
fi
echo "OK: $casos casos"
