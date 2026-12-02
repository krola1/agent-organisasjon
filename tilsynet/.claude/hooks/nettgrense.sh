#!/usr/bin/env bash
# PreToolUse-hook for risikovurderer: WebFetch/WebSearch kun mot rettskilder.
# Feiler lukket: alt som ikke eksplisitt godkjennes, blokkeres (exit 2).
set -Eeuo pipefail

TILLATT='^(.+\.)?(lovdata\.no|datatilsynet\.no|edpb\.europa\.eu|eur-lex\.europa\.eu)$'

blokker() {
  echo "Blokkert av tilsynets nettgrense: $1. Tillatt: lovdata.no, datatilsynet.no, edpb.europa.eu, eur-lex.europa.eu." >&2
  exit 2
}
trap 'blokker "uventet feil i hooken"' ERR

command -v jq >/dev/null || blokker "jq mangler"
input=$(cat)
verktoy=$(jq -r '.tool_name // empty' <<<"$input")

case "$verktoy" in
  WebFetch)
    url=$(jq -r '.tool_input.url // empty' <<<"$input")
    [[ "$url" =~ ^https://([A-Za-z0-9.-]+)(:[0-9]{1,5})?([/?#]|$) ]] || blokker "URL må være https://vert[:port]/… med bare A–Z, 0–9, punktum og bindestrek i vertsnavnet"
    vert=${BASH_REMATCH[1],,}
    [[ "$vert" =~ ^[a-z0-9.-]+$ ]] || blokker "ugyldige tegn i vertsnavn"
    [[ "$vert" =~ $TILLATT ]] || blokker "domenet $vert er ikke en godkjent rettskilde"
    ;;
  WebSearch)
    mapfile -t domener < <(jq -r '.tool_input.allowed_domains // [] | .[]' <<<"$input")
    (( ${#domener[@]} > 0 )) || blokker "WebSearch må ha allowed_domains satt til rettskildene"
    for d in "${domener[@]}"; do
      [[ "${d,,}" =~ ^[a-z0-9.-]+$ && "${d,,}" =~ $TILLATT ]] || blokker "allowed_domains inneholder $d"
    done
    ;;
  *)
    blokker "uventet verktøy '$verktoy'"
    ;;
esac
exit 0
