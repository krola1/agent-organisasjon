# Mal for evalresultat

Kopier denne filen til `evals/resultater/<ÅÅÅÅ-MM-DD>-<agent>-<versjon>.md`. Skrives av
`eval-ansvarlig` etter at Stabssjef har kjørt agenten på en oppgave i `evals/oppgaver/`.

```
---
oppgave: evals/oppgaver/<navn>.md
agent og versjon: <agent> v<x>
kjøring: <nr> av <antall>, modus: interaktiv | headless
dato: ÅÅÅÅ-MM-DD
vurdert av: eval-ansvarlig
---

## Poeng per kriterium
- K1 – <navn>: <1–5>. Begrunnelse med sitat fra svaret: «…»
- K2 – …

Total: <sum> av <maks>

## Sammenligning med forrige versjon
<poeng før → etter, per kriterium>

## Foreslått disposisjon (med begrunnelse)
bekreftet forbedring / akseptert som baseline / avvist, rulles tilbake / kjør på nytt
(Forslag. Stabssjef avgjør, eller tar det videre til eieren ved tvil.)

## Usikkerhet
## Åpne spørsmål (til eieren via Stabssjef)
```
