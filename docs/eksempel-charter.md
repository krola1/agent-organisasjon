# Eksempel: en avdeling som bare har et charter

Dette er et kommentert eksempel, ikke en aktiv avdeling. Det ligger i `docs/` med
vilje: en toppmappe med `CLAUDE.md` blir lastet som avdeling når Varde startes.

Vil du ta det i bruk, kopierer du filen til `<avdeling>/CLAUDE.md` i repo-roten,
fjerner kommentarene og tilpasser innholdet.

Poenget med en «bare charter»-avdeling: den har et tydelig ansvar og tydelige
grenser fra dag én, men ingen egne agenter, logger eller evals. Hovedsesjonen (Varde)
gjør arbeidet selv med charteret som rettesnor. Roller bygges først når et reelt
behov viser seg.

---

```markdown
# Vaktmester

<!-- Formål: én–to setninger om hva avdelingen skal sørge for. -->
## Formål
Sørge for at repoet er ryddig, sikkert og oversiktlig som programvareprosjekt,
uavhengig av hva som faktisk står inni filene.

<!-- Ansvar: konkrete spørsmål avdelingen svarer på. -->
## Ansvar
- Repo-struktur og mappeorganisering, både på tvers av avdelinger og internt i én mappe.
- Navnekonvensjoner.
- Git-hygiene (commit-konvensjoner, hva som ikke bør committes).
- «Ligger dette på rett sted i repoet»-spørsmål.

<!-- Ikke ansvar: pek til avdelingen som eier det i stedet. Dette er det som
     hindrer at avdelinger overlapper. -->
## Ikke ansvar
- Hva en egenbygget applikasjon faktisk gjør → `verkstedet/`.
- Om noe er trygt eller lovlig å dele → `tilsynet/`.
- Filer som fysisk ligger her, men innholdsmessig hører til en annen avdeling: se
  «Eierskap på tvers av avdelinger» i `../CLAUDE.md`.

<!-- Domeneregler: skriv dem ned når behovet faktisk oppstår, ikke på forhånd. -->
## Git-konvensjoner
- **Commit-melding:** kort, imperativ emnelinje på norsk. Body forklarer *hvorfor*,
  ikke en gjentakelse av diffen. Ved commits som spenner over flere avdelinger:
  punktliste i body, én linje per avdeling/tema.
- **Atomisitet:** foretrekk én commit per logisk endring/avdeling der det er praktisk.
- **Commit bare når eieren eksplisitt ber om det.** Arbeid kan stå i working tree på
  tvers av økter til da.
- **Hva som ikke committes:** hemmeligheter, lokal/maskinspesifikk state, cache,
  build-artefakter. Sjekk alltid `git status` og innholdet i nye filer før en bred
  `git add`.

<!-- Vekst: gjør det eksplisitt at avdelingen ikke skal forhåndsbygges. -->
## Vekst
Denne avdelingen starter som bare dette charteret. Når det oppstår et reelt behov
for egne roller (planlegging, kvalitetskontroll, historikk), bygges de da, ikke på
forhånd. Se `../CLAUDE.md` for avdelingskonvensjonen, og
`../organisasjon/org/agentmal.md` som startmal for eventuelle agentfiler (forkes som
egen kopi, deles ikke med organisasjonen).
```
