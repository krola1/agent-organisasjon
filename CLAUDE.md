# Agentorganisasjonen — rot

Dette er repo-roten. Filen lastes av Claude Code i enhver økt som har
arbeidskatalog et sted i dette repoet, direkte ved oppstart eller automatisk
første gang en fil i en undermappe berøres.

## Avdelinger

Repoet er delt inn i avdelinger. Hver avdeling er en toppnivå-mappe med sin egen
`CLAUDE.md` (charteret), og etter hvert som behovet faktisk oppstår, egen
`org/`-logg og eget `.claude/agents/`. En avdeling starter minimalt (bare
charteret) og vokser først når et reelt behov dukker opp. Den forhåndsbygges ikke
«for sikkerhets skyld».

| Avdeling | Ansvar |
|---|---|
| `organisasjon/` | Hovedsesjonen, Stabssjefen **Varde**, kjører herfra. Her bor lederteamet (`arkitekt`, `kritiker`, `arkivar`), kvalitetsteamet (`agent-revisor`, `agent-forsker`, `eval-ansvarlig`), agentmalen, mandatene og organisasjonens logger. |
| `verkstedet/` | Bygger applikasjoner på bestilling, fra småskript til større programmer, gjennom en fast rollekjede. |
| `tilsynet/` | Sikkerhet og GDPR/personvern. Fast og obligatorisk for `verkstedet/`s prosjekter (to faste punkter i rollekjeden), på forespørsel for de øvrige avdelingene og for eierens egne idéer. |

Nye avdelinger legges til som en ny toppmappe med egen `CLAUDE.md`. Se
`docs/eksempel-charter.md` for et eksempel på en avdeling som bare har et charter.
Mapper med `CLAUDE.md` på toppnivå regnes som avdelinger og lastes med `--add-dir`
når Varde startes.

## Eierskap på tvers av avdelinger

- En fil kan fysisk ligge ett sted i repoet selv om den innholdsmessig er en annen
  avdelings sak (f.eks. en delt konfigurasjonsfil i roten som innholdsmessig hører
  til en avdeling for maskin/drift). Den avdelingen filen *innholdsmessig* tilhører,
  har alene-eierskap. Andre avdelinger kobles bare inn ved faktisk uenighet, ikke med
  fast dobbel-signering på hver endring.
- Oppstår det en sak som er genuint uklar mellom avdelinger, eller som spenner over
  flere av dem uten noen opplagt leder: eskaler til **Varde** (Stabssjefen i
  `organisasjon/`, se `organisasjon/CLAUDE.md`). Dette er ikke en ny rolle lagt oppå
  avdelingene, bare en bruk av Vardes eksisterende mandat som eierens representant.
- Når `verkstedet/` bygger et skript/verktøy på bestilling for en annen avdelings
  eget domenebruk (ikke en frittstående applikasjon til allmenn bruk), og verktøyet er
  tett koblet til den bestillende avdelingens egne data (spesifikasjoner, rapporter,
  logger), plasseres det fysisk i den bestillende avdelingens mappe. Kode-eierskapet
  forblir likevel verkstedets, uavhengig av plassering (samme figur som over).

## Konvensjoner

- Bash-skript: `set -Eeuo pipefail` øverst.
- Norsk i svar og dokumentasjon, uansett hvilken avdeling du jobber i.
