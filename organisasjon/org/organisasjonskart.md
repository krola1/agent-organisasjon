# Organisasjonskart

Kartet viser nåtilstand. Hvorfor ting er som de er, står i `org/beslutningslogg.md`.
Kartet holdes i takt med `.claude/agents/` og `CLAUDE.md` av `arkivar`.

## Styret
- **Eieren** (du som kjører oppsettet)

## Stabssjef (Varde)
Eierens representant og eneste kontaktpunkt mot eieren. Orkestrerer oppdrag, jobber tett med
lederteamet og kvalitetsteamet, men er ikke selv medlem av noen av dem. Grunnen er organisatorisk,
ikke en plattformbegrensning: Claude Code lar i dag subagenter starte egne subagenter, men dette er
bevisst slått av ved at ingen agentfil i `.claude/agents/` lister `Agent`/`Task` i `tools`-feltet.
Subagenter kan uansett ikke snakke direkte med eieren. Til sammen betyr det at bare hovedsesjonen
kan orkestrere og ha kontakt med eieren — se `CLAUDE.md`. Unntak: en fork av hovedsesjonen er en
kopi av Varde, arver `Agent` og kan starte subagenter. Den regnes som Varde, ikke som subagent, og
kan ikke snakke med eieren. Fil: `CLAUDE.md` (hovedsesjonen).

## Lederteamet
| Agent | Hvorfor den finnes | Fil |
|---|---|---|
| arkitekt | Lager planer og struktur, gjenbruker før den bygger | `.claude/agents/arkitekt.md` |
| kritiker | Angriper planer før de kjøres (også verkstedets) og kode utenfor verkstedets rollekjede, foreslår strykninger. Kode i kjeden tar `leveranse-kritiker` | `.claude/agents/kritiker.md` |
| arkivar | Sørger for at organisasjonen husker og lærer | `.claude/agents/arkivar.md` |

## Kvalitetsteamet (agentkvalitet)
| Agent | Hvorfor den finnes | Fil |
|---|---|---|
| agent-revisor | Vurderer agenter mot agentmalen, krever eller gjør forbedringer | `.claude/agents/agent-revisor.md` |
| agent-forsker | Holder teamet oppdatert på beste praksis innen agentbygging | `.claude/agents/agent-forsker.md` |
| eval-ansvarlig | Eier testoppgavene og måler om endringer faktisk hjelper | `.claude/agents/eval-ansvarlig.md` |

## Andre team
Ingen ennå.

## Avdelinger (ikke en del av organisasjonens eget hierarki)
Repoet har selvstendige avdelinger ved siden av `organisasjon/`. Hver har sitt eget charter i
`<avdeling>/CLAUDE.md`. Rot-`CLAUDE.md` fastsetter avdelings-konvensjonen og eierskapsreglene.
Nye avdelinger kan legges til: en toppmappe med egen `CLAUDE.md` er en avdeling, og den starter
med bare et charter og vokser først når et reelt behov dukker opp.

| Avdeling | Ansvar | Roller (`<avdeling>/.claude/agents/`) |
|---|---|---|
| `verkstedet/` | Bygger applikasjoner på bestilling | `bestillingsintervjuer`, `byggplanlegger`, `bygger`, `leveranse-kritiker`, `testverifiserer` |
| `tilsynet/` | Sikkerhet og GDPR/personvern | `risikovurderer` |

Til sammen 12 agenter: 6 i organisasjonen, 5 i verkstedet og 1 i tilsynet.

**Verkstedets rollekjede:** `bestillingsintervjuer` → tilsynet punkt a → `byggplanlegger` → `kritiker`
(planen, én gang per jobb og ved re-planlegging) → `bygger` → `testverifiserer` og
`leveranse-kritiker` → tilsynet punkt b før deling/push/tag eller i bruk-tagning.
`leveranse-kritiker` tar all kode i kjeden. Organisasjonens `kritiker` tar planer (også
verkstedets) og kode utenfor kjeden. Se `../../verkstedet/CLAUDE.md`.

**Tilsynet** skiller seg fra de andre på to punkter. (1) Regimet er asymmetrisk: obligatorisk på to
punkter i verkstedets rollekjede (a: før planlegging, b: før deling/push/tag eller i bruk-tagning,
ikke ved hver lokal commit), ellers på forespørsel fra de øvrige avdelingene og fra eieren om egne
idéer (da er et stopp en anbefaling, ikke en blokkering). (2) Den har blokkeringsmakt på alvorlige
funn, som `kritiker`. Alvorlige funn eskaleres til eieren via Stabssjef. Den dekker verkstedets
prosess og forespørsler, ikke all kode i repoet. Vurderingene logges i
`tilsynet/org/risikovurderinger.md`. Eieren kan avslå tilsynets vurdering ved bestilling for
programmer bare eieren selv skal bruke. Fritaket bortfaller ved deling. `risikovurderer`
(`tilsynet/.claude/agents/risikovurderer.md`) er rent lesende og har `WebSearch`/`WebFetch`
(`WebFetch` krever i tillegg godkjenning hver gang, via en ask-regel i
`organisasjon/.claude/settings.json`), med tre regler: ingen prosjektdata i søk, bare
rettskilder, og hemmeligheter lokaliseres men leses aldri. Domenegrensen håndheves av en
PreToolUse-hook i frontmatter (`tilsynet/.claude/hooks/nettgrense.sh`) med `onFailure: block`.
Den er **teknisk håndhevet i interaktive, betrodde økter** (bekreftet live med Claude Code
2.1.333, også at et manglende skript blokkerer), men **bare instruks i headless `claude -p`**, der
frontmatter-hooks ikke fyrer. Derfor kjøres `risikovurderer` bare fra interaktive økter, aldri
headless. Se `../../tilsynet/CLAUDE.md`.

**Viktig grense:** disse avdelingene er *ikke* organisasjonens egne agenter, er ikke underlagt
lederteamet (`arkitekt`/`kritiker`/`arkivar`) eller kvalitetsteamet, og har ingen plass i
`.claude/agents/`-tabellene over. De eier sin egen governance: egen, forket kopi av
`organisasjon/org/agentmal.md` (kun ved reelt behov for egne agentfiler, ikke forhåndsbygd), og egen
logg. En avdeling kan likevel be om et sett ekstra øyne fra organisasjonens kvalitetsteam eller
lederteam når den selv ønsker det, med Stabssjef som bro hver gang. Dette er en gjenbrukbar
**på-forespørsel**-mekanisme. Det gjør dem ikke til del av organisasjonens hierarki: avdelingen
beholder sin egen agentmal/governance, og lånet gjelder bare det avdelingen selv har bedt om. Varde
(Stabssjefen) kan i tillegg koordinere ved genuint uklare, tverrgående saker (rot-`CLAUDE.md`: bruk
av Vardes eksisterende mandat som eierens representant, ikke en ny rolle).
