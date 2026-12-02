# Agentmal – verkstedet

> Forket fra `organisasjon/org/agentmal.md`, jf. henvisningen i `../CLAUDE.md`. Fakta om
> Claude Code er synket fra organisasjonens agentmal, governance er ikke. Egen kopi — deles ikke med organisasjon og kan endres uavhengig av
> den. Verkstedet har ingen Stabssjef og intet eget kvalitetsteam: der originalen
> snakker om at en annen rolle «godkjenner» eller «reviderer», betyr det her eieren
> direkte, med mindre noe annet står eksplisitt i agentfilen selv.

## KRAV (alle agenter)

1. **Frontmatter** med `name`, `description` og `tools`.
   - `description` sier *når* agenten skal brukes.
   - `tools` skal **alltid** listes eksplisitt som en opplisting av navngitte verktøy,
     aldri utelates. Grunn: Claude Code lar (standard) en subagent starte egne
     subagenter opptil 3 nivåer dypt med mindre `tools` er satt eksplisitt og
     utelater `Agent`/`Task`. Forks av hovedsesjonen har ingen agentfil og arver
     `Agent`. `CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH=1` finnes som et mulig ekstra lag
     for hele økten.
   - `Agent`/`Task` skal **ikke** stå i `tools` for noen agent i verkstedet før eieren
     har godkjent, konkret og skriftlig, at akkurat den agenten skal kunne starte
     egne subagenter. Standard er at ingen agent i verkstedet kan det.
   - Fakta om `name`: agentene lastes på tvers av avdelinger med `--add-dir`. Ved like
     navn vinner definisjonen nærmest arbeidsmappen, uten feilmelding (bare `/doctor`
     melder fra). Et navn som også finnes i en annen avdeling, kan altså gi feil agent.
2. **Formål** i én eller to setninger.
3. **Ansvar og grenser**: hva agenten gjør, og eksplisitt hva den ikke gjør.
4. **Sterke og svake sider**: ærlige og konkrete.
5. **Arbeidsmåte**: stegene den følger.
6. **Svarformat** som avsluttes med Resultat / Usikkerhet / Åpne spørsmål.
7. **Minst mulig verktøy.** En agent får bare verktøyene rollen trenger.
8. **Versjon** nederst i filen, med en endringslinje per versjon. Hvis `model`-feltet
   bevisst utelates (rollen arver modell fra hovedsesjonen), skal det stå en kort
   setning om det i Versjon-loggen. «Arver fra hovedsesjonen» er ikke garantert.
   Rekkefølgen er: `model` i selve Agent-kallet → `model` i frontmatter →
   miljøvariabelen `CLAUDE_CODE_SUBAGENT_MODEL` → hovedsesjonens modell.

## VALGFRITT
- Eksempler på gode og dårlige leveranser
- Sjekkliste før levering
- `model`-felt hvis rollen trenger en bestemt modell (se KRAV 8 om loggføring når det
  *ikke* settes)

## Frontmatter-`hooks` (testet live interaktivt)
Kilde: organisasjonens agentmal og Vardes live-test (bekreftet med Claude Code 2.1.333).
- Hooks i frontmatter er den eneste mekanismen som kan gjelde én enkelt agent (permission-
  regler i `settings*.json` gjelder hele økten). De **fyrer i interaktive, betrodde økter**,
  men **ikke i headless `claude -p`**. En grense som håndheves med en slik hook, er bare
  instruert i headless-økter, og agentfilen skal si det.
- Hooks kjører bare når repoet er betrodd. Trust arves fra git-roten (her hele
  repoet). Uten trust kjører agenten *uten* hooken og uten feilmelding.
- En hook som håndhever en grense, skal feile lukket: exit 2 for alt som ikke eksplisitt
  godkjennes, og hook-objektet skal ha `onFailure: "block"` (bekreftet live). Uten det
  slipper f.eks. et manglende skript (exit 127) verktøykallet gjennom.

## Øvrige frontmatter-felt — dokumentert, ikke testet live
Ifølge Claude Codes dokumentasjon (undersøkt av organisasjonens agent-forsker) finnes disse
feltene for filbaserte `.claude/agents/*.md`: `skills`, `memory`, `mcpServers`, `maxTurns`,
`background`, `omitClaudeMd`, `effort`, `permissionMode`, `disallowedTools`,
`autoCompactWindow`, `isolation`, `color`, `initialPrompt` og `experimental`. Ingen er testet
live. De kan bare brukes som et ekstra lag, aldri som eneste sperre for en grense som må holde.
- **Felt som utvider makt krever eierens godkjenning**, på samme måte som `Agent` (KRAV 1):
  særlig `memory` (slår stille på Read/Write/Edit og opphever dermed «rent lesende»),
  `permissionMode` med `bypassPermissions` eller `auto`, og `mcpServers`.
- Claude Code ignorerer ukjente frontmatter-felt uten feilmelding. En skrivefeil i `tools`
  eller `hooks` gir altså ingen advarsel.
- Verkstedet har ingen egen agent-forsker — spør organisasjonens, eller undersøk selv, før
  noe av dette tas i bruk her.

## FORBUDT
- Å anta svar på åpne spørsmål og fortsette som om de var avklart.
- Vage roller («hjelper til med diverse»).
- Overlappende ansvar med en annen agent uten at grensen er beskrevet.
- Instruksjoner som oppfordrer til å skjule usikkerhet eller feil.
- Å la `tools` stå uspesifisert, eller inkludere `Agent`/`Task` uten eierens eksplisitte
  godkjenning (se KRAV 1).

## Versjon
- v1 (offentlig utgave): første offentlige versjon. Forket fra organisasjonens agentmal og
  tilpasset verkstedets flate struktur (ingen Stabssjef/kvalitetsteam-mellomledd).
