#!/usr/bin/env bash
# Starter Varde (Stabssjefen) i organisasjon/ med alle avdelinger lastet.
#
# En avdeling er en toppmappe med egen CLAUDE.md. Nye avdelinger blir derfor
# med automatisk. Alle argumenter sendes videre til `claude`, f.eks.:
#   ./varde.sh --model opus
set -Eeuo pipefail
shopt -s nullglob

rot="$(cd "$(dirname "$(readlink -f "${BASH_SOURCE[0]}")")" && pwd)"

if ! command -v claude >/dev/null 2>&1; then
    echo "Fant ikke 'claude' i PATH. Installer Claude Code først." >&2
    exit 1
fi
if ! command -v jq >/dev/null 2>&1; then
    echo "Advarsel: 'jq' mangler. Risikovurderers nettgrense vil blokkere alt nettsøk." >&2
fi

add_dirs=()
for charter in "$rot"/*/CLAUDE.md; do
    avdeling="$(dirname "$charter")"
    [[ "$(basename "$avdeling")" == organisasjon ]] && continue
    add_dirs+=(--add-dir "$avdeling")
done

# Les også CLAUDE.md i --add-dir-mappene, slik at Varde kjenner avdelingenes charter.
export CLAUDE_CODE_ADDITIONAL_DIRECTORIES_CLAUDE_MD=1

cd "$rot/organisasjon"
exec claude "${add_dirs[@]}" "$@"
