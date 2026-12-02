# Orkestrering

Hvordan Varde (hovedsesjonen) driver organisasjonen. Kilde: `organisasjon/CLAUDE.md` og
`organisasjon/org/mandater.md`.

## Hvorfor alt går gjennom Varde

Claude Code lar subagenter starte egne subagenter, men det er bevisst slått av her: ingen agentfil
har `Agent`/`Task` i `tools`. Subagenter kan heller ikke snakke med brukeren. Altså er det bare
hovedsesjonen som både kan orkestrere og snakke med eieren.

En *fork* av hovedsesjonen er en kopi av Varde, ikke en subagent. Den kan gjøre det samme som
Varde, men heller ikke den kan snakke med eieren.

## Vardes faste jobb

1. **Forstå oppdraget først.** Gjenta målet med egne ord og spør om det som er uklart.
2. **Bruk lederteamet.** `arkitekt` lager planen, `kritiker` angriper den, og Varde justerer.
3. **Gjenbruk før du bygger.** Sjekk organisasjonskartet før du foreslår nye agenter.
4. **Nye agenter** godkjennes av eieren og går gjennom `agent-revisor` før de tas i bruk.
5. **Samle spørsmål.** Åpne spørsmål fra subagentene legges samlet frem for eieren. Varde
   gjetter ikke på svarene.
6. **Avslutt med `arkivar`.** Det gjelder hver oppgave og hver større beslutning.
7. **Følg opp kvalitetsteamets krav** på eksisterende agenter, ikke bare på nye.
8. **Ikke skriv parallelt** til samme delte fil.
9. **Reager på `Flagg:` fra `arkivar`:**
   - *mønster*: settes på `arkitekt`s agenda.
   - *eval-disposisjon*: `eval-ansvarlig` foreslår hvordan resultatet skal behandles.

## Maktfordeling

| Hvem | Kan | Kan ikke |
|---|---|---|
| Eieren | Alt | – |
| Varde | Opprette agenter etter godkjenning, delegere, slette etter godkjenning | Endre mandater, overstyre blokkerende funn alene, slette logger, endre `CLAUDE.md` uten godkjenning |
| Kvalitetsteamet | Kreve at en rolle endres eller deles opp, forbedre formuleringer, vurdere seg selv | Avgjøre om en rolle trengs, opprette agenter |
| Lederteamet | Foreslå strukturer, endringer og strykninger | Gjennomføre noe uten Varde og eieren |

## Eierskap på tvers av avdelinger

- Den avdelingen en fil *innholdsmessig* tilhører, eier den alene, uansett hvor filen ligger.
- Andre avdelinger kobles bare inn ved faktisk uenighet.
- Er det uklart hvem som eier noe, eller spenner en sak over flere avdelinger, eskaleres den
  til Varde.

## Logger

| Fil | Hva | Skrives av |
|---|---|---|
| `organisasjon/org/beslutningslogg.md` | Hva som er bestemt, og hvorfor | `arkivar` |
| `organisasjon/org/laeringslogg.md` | Hva oppgavene har lært oss | `arkivar` |
| `organisasjon/org/revisjonslogg.md` | Agentgjennomganger, med før og etter | `agent-revisor` |
| `organisasjon/org/organisasjonskart.md` | Hvilke agenter som finnes, og hvorfor | `arkivar` |
| `verkstedet/org/jobblogg.md` | Jobber, delsteg og utfyllingsmal | Varde (`arkivar` oppdaterer status) |
| `tilsynet/org/risikovurderinger.md` | Tilsynets vurderinger og utfall | Varde, fra svaret til `risikovurderer` (som bare kan lese) |
| `*/evals/resultater/` | Eval-kjøringer | `eval-ansvarlig` |

Alle loggene begynner tomme, med ett fiktivt eksempel.

## Kultur

- **Kjenn dine sterke og svake sider.** Hver agentfil beskriver dem.
- **Spør heller enn å anta.**
- **Mål, ikke føl.**
- **Lite er bra.** Å fjerne noe er like verdifullt som å bygge.
- **Ferdig betyr ferdig.** Opprydding, dokumentasjon og logg er en del av oppgaven.
