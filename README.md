# agent-organisasjon

En organisasjon av Claude Code-subagenter, styrt av én hovedsesjon (**Varde**, Stabssjefen).
Agentene er delt inn i **avdelinger** med eget charter, egne roller og egne logger. Alt som
skal overleve fra én økt til den neste, skrives ned i filer, ikke bare husket.

Oppsettet er et øyeblikksbilde av et privat oppsett som er i daglig bruk. Det er renset for
personlige data og prosjekter. Loggene følger med som maler, med ett fiktivt eksempel hver.
Alt er på norsk.

## Hvem er hvem

```mermaid
flowchart TD
    E[Eieren = styret<br/>setter mål, godkjenner, siste ord]
    V[Varde / Stabssjef<br/>hovedsesjonen, orkestrerer]
    E <--> V
    V --> L[Lederteamet<br/>arkitekt · kritiker · arkivar]
    V --> K[Kvalitetsteamet<br/>agent-revisor · eval-ansvarlig · agent-forsker]
    V --> W[verkstedet/<br/>bestillingsintervjuer · byggplanlegger · bygger<br/>leveranse-kritiker · testverifiserer]
    V --> T[tilsynet/<br/>risikovurderer]
    W -. to faste punkter .-> T
```

- **Eieren** er deg. Du setter mål, godkjenner nye agenter og har siste ord.
- **Varde** er hovedsesjonen. Det er den eneste som kan starte subagenter og snakke med deg.
  Ingen agentfil har `Agent`/`Task` i `tools`, så alt går gjennom Varde.
- **Subagentene** svarer alltid med `Resultat` / `Usikkerhet` / `Åpne spørsmål`.
  Varde samler de åpne spørsmålene og legger dem frem for deg, uten å gjette svarene.

## Avdelinger

| Mappe | Ansvar | Agenter |
|---|---|---|
| `organisasjon/` | Grunnloven, Vardes jobb, lederteam og kvalitetsteam, mandater, agentmal, evals | 6 |
| `verkstedet/` | Bygger programvare på bestilling, fra småskript til større programmer | 5 |
| `tilsynet/` | Sikkerhet og personvern (GDPR). Fast i verkstedets kjede, ellers på forespørsel | 1 |

En avdeling er en toppmappe med egen `CLAUDE.md`. Den starter med bare et charter og får egne
agenter og logger først når et reelt behov dukker opp. Se `docs/eksempel-charter.md` for en
avdeling som bare har et charter.

## Dokumentasjon

- [`docs/flyt.md`](docs/flyt.md): flyten for en ny bestilling og for å oppgradere en agent
- [`docs/orkestrering.md`](docs/orkestrering.md): hvordan Varde jobber, maktfordeling og logger
- [`organisasjon/CLAUDE.md`](organisasjon/CLAUDE.md): grunnloven, som er kilden til alt det andre
- [`organisasjon/org/agentmal.md`](organisasjon/org/agentmal.md): kravene alle agenter må oppfylle
- [`organisasjon/org/mandater.md`](organisasjon/org/mandater.md): hvem som kan gjøre hva

## Kom i gang

**Du trenger:**
- Claude Code, testet med 2.1.333. `hooks` med `onFailure` krever minst 2.1.295.
- `bash` og `git`
- `jq`. Nettgrensen til `risikovurderer` bruker den. Uten `jq` blokkeres alt nettsøk for den agenten.
- Node.js. Det trengs bare hvis du skal kjøre verkstedets evals.

```bash
git clone https://github.com/krola1/agent-organisasjon.git
cd agent-organisasjon
./varde.sh
```

`varde.sh` gjør dette:
1. Starter Claude Code i `organisasjon/`, slik at grunnloven lastes.
2. Legger til de andre avdelingene med `--add-dir`, slik at agentene deres blir tilgjengelige.
3. Setter `CLAUDE_CODE_ADDITIONAL_DIRECTORIES_CLAUDE_MD=1`, slik at avdelingenes charter også lastes.
   Dette er nytt i den offentlige utgaven. Originaloppsettet lot Varde lese charterne ved behov.

Argumenter sendes videre til `claude`, for eksempel `./varde.sh --model opus`.

**Slik gjør du det for hånd:**
```bash
cd organisasjon
CLAUDE_CODE_ADDITIONAL_DIRECTORIES_CLAUDE_MD=1 claude --add-dir ../verkstedet --add-dir ../tilsynet
```

**Sjekk at det virker:** Spør Varde *«Hva heter du, og hvilke subagent-typer kan du starte? Ikke
les filer.»* Den skal svare at den er Varde, og liste de 12 agentene (pluss Claude Codes innebygde
og eventuelle egne fra `~/.claude/agents/`). Prøv deretter et oppdrag, for eksempel:

> Jeg vil ha et lite CLI-verktøy som teller ord i markdown-filer.

Varde skal da sende bestillingen gjennom verkstedets kjede, se [`docs/flyt.md`](docs/flyt.md).

## Forbehold

- **Start interaktivt første gang, og godta tillit (trust)** for `organisasjon/` når Claude Code
  spør. Før mappen er betrodd, lastes ikke grunnloven (`CLAUDE.md`), og `./varde.sh -p "…"` gir
  da en økt der Varde ikke vet at den er Varde, uten noen feilmelding. Uten tillit kjører heller
  ikke hooks, og `risikovurderer` søker da på nettet uten nettgrensen.
- **Start fra `organisasjon/`** (det gjør `varde.sh`). Nettgrensen finnes via
  `$CLAUDE_PROJECT_DIR/../tilsynet/`. Starter du et annet sted, blokkeres alt nettsøk for
  `risikovurderer`. Det er trygt, men rollen slutter å virke.
- **Hooks i agentfilenes frontmatter kjører ikke i headless-modus (`claude -p`).** Kjør
  `risikovurderer` interaktivt.
- **Ikke kopier `risikovurderer.md` til `~/.claude/agents/`.** Hook-stien forutsetter denne
  mappestrukturen.
- **Grensene er instruert, ikke håndhevet.** At `bygger` aldri committer, er en instruks i
  agentfilen og ingen teknisk sperre. Det opprinnelige oppsettet godtok den risikoen. Ta stilling
  selv før du bruker det, og les agentfilene før du gir dem mer makt.
- **Evals er utkast.** Testoppgavene i `*/evals/` er ikke kalibrert for denne utgaven, og
  `resultater/` er tom.

## Tilpass til deg

- **Navnet på Stabssjefen:** «Varde» står i `CLAUDE.md`-filene, organisasjonskartet og dokumentene.
  Bytt det gjerne, for eksempel med `grep -rl Varde .`.
- **Ny avdeling:** lag en toppmappe med `CLAUDE.md` (se `docs/eksempel-charter.md`). `varde.sh`
  tar den med automatisk. Legg til og oppdater `CLAUDE.md` på rot.
- **Ny agent:** følg `organisasjon/org/agentmal.md`, og la `agent-revisor` gå gjennom den før
  den tas i bruk. Se oppgraderingsflyten i [`docs/flyt.md`](docs/flyt.md).
- **Loggene** (`org/*logg.md`, `org/risikovurderinger.md`) har ett fiktivt eksempel hver,
  merket «(eksempel, slett)». Slett eksemplet når du begynner å bruke loggen.

## Lisens

MIT, se [`LICENSE`](LICENSE).
