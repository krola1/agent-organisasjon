# Evals – testoppgaver

Hvorfor: Vi vet ikke om en agent ble bedre før vi har testet den på samme oppgave før og etter endringen.

## Struktur
```
evals/
  oppgaver/<navn>.md        # selve testoppgaven + hva "bra" betyr (vurderingskriterier)
  resultater/<dato>-<agent>-<versjon>.md
```

## Hvordan en eval kjøres
Agentene i dette oppsettet kan ikke starte andre subagenter (ingen har `Agent`/`Task` i `tools`). Kjøringen gjøres derfor slik:
1. **Stabssjef** kjører agenten på testoppgaven og lagrer svaret.
2. **eval-ansvarlig** vurderer svaret mot kriteriene og skriver resultatfilen.
3. Før/etter sammenlignes. Bare målt forbedring regnes som forbedring.

## Status
Oppgavene i `oppgaver/` er utkast, ikke kalibrert for denne utgaven. `resultater/` inneholder bare
`MAL.md`. `eval-ansvarlig` lager nye oppgaver sammen med eieren, helst fra eierens ekte arbeid.
