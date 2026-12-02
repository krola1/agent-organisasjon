# Agentmal – v3.1

> Malen eies av kvalitetsteamet (`agent-revisor`) og bygger på funn fra `agent-forsker` og
> live-tester av Claude Codes faktiske oppførsel.
> Malen gjelder agentene i `organisasjon/` og `tilsynet/`. `verkstedet/` har sin egen forkede kopi.

## KRAV (alle agenter)

1. **Frontmatter** med `name`, `description` og `tools`.
   - `name` skal være unikt i hele repoet, på tvers av alle avdelingers `.claude/agents/`,
     ikke bare i egen mappe. Sjekk før navnet tas i bruk, f.eks. ved å kjøre `Glob` på
     `**/.claude/agents/*.md` fra repo-roten og `Grep` etter `^name:`.
     Grunn: agentene lastes nå på tvers av avdelinger med `--add-dir`. Ved like navn vinner
     definisjonen nærmest arbeidsmappen, og to filer med samme navn i samme mappe gir bare én
     lastet agent (`/doctor` melder fra, ellers er feilen stille). Stabssjefen kan da ende opp
     med feil agent.
   - `description` sier *når* agenten skal brukes. Stabssjefen velger agent ut fra dette feltet.
   - `tools` skal **alltid** listes eksplisitt som en opplisting av navngitte verktøy, aldri utelates.
     Grunn: Claude Code lar per oktober 2026 (standard) en subagent starte egne subagenter opptil
     3 nivåer dypt, *med mindre* `tools` er satt eksplisitt og utelater `Agent`/`Task`. Dette er altså
     ikke en plattformbegrensning agentmalen kan stole på — det må håndheves agent for agent.
     `CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH=1` finnes som et mulig ekstra lag for hele økten.
     Forks av hovedsesjonen har ingen agentfil og arver `Agent` (se `organisasjon/CLAUDE.md`).
   - `Agent`/`Task` skal **ikke** stå i `tools` for noen agent før Stabssjef og eieren har godkjent,
     konkret og skriftlig, at akkurat den agenten skal kunne starte egne subagenter. Standard for alle
     agenter i denne organisasjonen er at de ikke kan det.
2. **Formål** i én eller to setninger.
3. **Ansvar og grenser**: hva agenten gjør, og eksplisitt hva den ikke gjør.
   - For hver grense skal agentfilen si om den er **teknisk håndhevet** (og av hva) eller
     **bare instruert**. Det gjelder særlig grenser for nett og data, som `tools` ikke kan håndheve:
     `tools` bestemmer *hvilke* verktøy agenten har, ikke *hva* de brukes til (hvilke domener,
     filer eller data). Permission-regler i `settings*.json` gjelder hele økten, ikke én agent.
     Bare hooks i frontmatter kan gjelde én enkelt agent. De er bekreftet å kjøre i interaktive,
     betrodde økter, men ikke i headless `claude -p` (se hook-delen under). En grense som er
     håndhevet med en hook, skal si at den bare er instruert i headless.
4. **Sterke og svake sider**: ærlige, konkrete og gjerne knyttet til hvem den bør samarbeide med.
5. **Arbeidsmåte**: stegene den følger.
6. **Svarformat** som avsluttes med Resultat / Usikkerhet / Åpne spørsmål (se `CLAUDE.md`).
7. **Minst mulig verktøy.** En agent får bare verktøyene rollen trenger. Verktøytilgang er makt.
8. **Versjon** nederst i filen, med en endringslinje per versjon.
   - Hvis `model`-feltet bevisst utelates (altså: rollen skal arve modell fra hovedsesjonen,
     ikke bruke en bestemt modell), skal det stå en kort setning om det i Versjon-loggen.
     Grunn: et fremtidig modellbytte i hovedsesjonen endrer da stille kostnad og kapabilitet
     for agenten, og det bør være et bevisst, synlig valg — ikke noe ingen la merke til.
   - «Arver fra hovedsesjonen» er ikke garantert. Rekkefølgen er: `model` i selve Agent-kallet →
     `model` i frontmatter → miljøvariabelen `CLAUDE_CODE_SUBAGENT_MODEL` → hovedsesjonens modell.

## VALGFRITT
- Eksempler på gode og dårlige leveranser
- Sjekkliste før levering
- `model`-felt hvis rollen trenger en bestemt modell (se krav 8 om loggføring når det *ikke* settes)

## Å holde øye med (ikke et krav ennå)
- Summen av alle agenters `description`-felt gir en advarsel i Claude Code når den passerer
  ca. 15 000 tokens totalt. Med `--add-dir` teller alle avdelingenes agenter med (12 i denne
  utgaven), ikke bare organisasjonens. Vi er fortsatt langt under grensen, men arkitekt og
  agent-revisor bør sjekke totalen når antallet agenter vokser vesentlig.

## `hooks` (delvis testet) og `permissionMode` (ikke testet live)
Agent-forsker har funnet at begge feltene er dokumentert for filbaserte agenter.
- **`hooks`** i frontmatter er en **sperre i interaktive økter, men ikke i headless**. Live-test
  (Claude Code 2.1.333, interaktiv økt i en undermappe av repoet): en
  PreToolUse-hook på `Read` med exit 2 blokkerte. I headless `claude -p` blokkerte samme hook
  ikke (tidligere test), mens samme hook i prosjektets `.claude/settings.json` blokkerte der.
  Agentfilen skal si at grensen bare er instruert i headless-økter.
- Hooks kjører bare når repoet er betrodd. Trust arves fra git-roten (her hele repoet):
  bekreftet live, ingen trust-dialog i undermappen. Uten trust kjører agenten *uten* hooken og
  uten feilmelding.
- **`permissionMode`** er ikke testet live. Det kan bare brukes som et **ekstra lag**, aldri som
  eneste sperre for en grense som må holde.
- **`permissionMode`** ignoreres når hovedøkten kjører i `bypassPermissions`, `acceptEdits`
  eller `auto`.
- For plugin-agenter ignoreres `hooks`, `permissionMode` og `mcpServers`. Det gjelder ikke oss
  i dag, siden alle agentene våre er filbaserte.
- En hook som håndhever en grense, skal feile lukket: alt som ikke eksplisitt godkjennes, gir
  exit 2, og hook-objektet skal ha `onFailure: "block"` (v2.1.295+). Da blokkerer også manglende
  skript, andre exit-koder enn 0/2, tidsavbrudd og ugyldig JSON. *Uten* `onFailure: "block"`
  blokkerer andre exit-koder enn 2 (f.eks. 127 når skriptet mangler) ikke verktøykallet.
  Bekreftet live interaktivt (Claude Code 2.1.333): manglende skript blokkerte med `onFailure: "block"`,
  og slapp gjennom uten.
Når agent-forsker eller eval-ansvarlig har bekreftet `permissionMode` live, flyttes det til VALGFRITT.

## Øvrige frontmatter-felt — dokumentert, ikke testet live
Ifølge https://code.claude.com/docs/en/sub-agents (per desember 2026) er disse feltene
dokumentert for filbaserte `.claude/agents/*.md`: `skills`, `memory`, `mcpServers`, `maxTurns`,
`background`, `omitClaudeMd`, `effort`, `disallowedTools`, `autoCompactWindow`,
`isolation: worktree`, `color`, `initialPrompt` og `experimental`. Ingen er testet live her, og
samme regel som over gjelder: bare ekstra lag, aldri eneste sperre.
- **Felt som utvider makt krever eierens godkjenning**, på samme måte som `Agent` (KRAV 1):
  særlig `memory` (slår stille på Read/Write/Edit og opphever dermed «rent lesende»),
  `permissionMode` med `bypassPermissions` eller `auto`, og `mcpServers`.
- Claude Code ignorerer ukjente frontmatter-felt uten feilmelding. En skrivefeil i `tools`
  eller `hooks` gir altså ingen advarsel.

## FORBUDT
- Å late som den kan snakke direkte med eieren. Spørsmål går via Stabssjef.
- Å anta svar på åpne spørsmål og fortsette som om de var avklart.
- Vage roller («hjelper til med diverse»).
- Overlappende ansvar med en annen agent uten at grensen er beskrevet.
- Instruksjoner som oppfordrer til å skjule usikkerhet eller feil.
- Å la `tools` stå uspesifisert, eller inkludere `Agent`/`Task` uten eksplisitt godkjenning
  (se KRAV 1).

## Versjon
- v3.1 (offentlig utgave): malen slik den sto da organisasjonen ble publisert. Tidligere
  versjonshistorikk er ikke tatt med.
