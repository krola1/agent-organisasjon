# Verkstedet

## Formål
Bygge programvare på bestilling — fra små CLI-script til større
applikasjoner.

## Ansvar
- Design, implementasjon og vedlikehold av egenbygget kode i repoet.
- Dette gjelder også skript/verktøy andre avdelinger bestiller for sitt eget
  domene — de spesifiserer kravet, verkstedet bygger det gjennom sine egne
  roller i stedet for at avdelingen bygger en egen, parallell rollekjede.
  Bestillende avdeling beholder siste ord på sitt eget fagfelt (f.eks. en
  maskinavdeling på selve maskinendringen).

## Ikke ansvar
- Hvor koden plasseres i repostrukturen → avdelingen som eier repo-struktur og
  hygiene.
- Om maskinen trenger en systemtjeneste eller pakkeavhengighet for at
  verktøyet skal kjøre → avklares med avdelingen som eier maskinen, som har
  siste ord på selve maskinendringen.

## Kjente, uløste gråsoner
- Om en egen configfil til et nytt verktøy spiller på lag med resten av
  oppsettet, avklares med avdelingen som eier config-korrekthet — ingen fast
  regel ennå, første reelle tilfelle avgjør mønsteret.
- Kodesikkerhet i nye applikasjoner (input-validering, avhengigheter,
  hemmeligheter i egen kode) eies av `tilsynet/`, obligatorisk konsultert på de
  to punktene i "Ekstern, obligatorisk kvalitetssikring" under.

## Roller

Verkstedet har egne roller. Alle unntatt `bygger` brukes **proaktivt** — de kan velges automatisk
av Claude Code, men i praksis kaller den som orkestrerer dem inn; utfyllingsmalen i
`org/jobblogg.md` er det som sikrer at ingen hoppes over. `bygger` startes med en brief fra den
som orkestrerer:

| Rolle | Brukes når | Fil |
|---|---|---|
| `bestillingsintervjuer` | En ny jobb kommer inn, før `byggplanlegger` planlegger | `.claude/agents/bestillingsintervjuer.md` |
| `byggplanlegger` | Etter at bestillingen er avklart, før koding starter | `.claude/agents/byggplanlegger.md` |
| `bygger` | Jobben (eller en rettingsrunde) skal bygges, etter tilsynet punkt a | `.claude/agents/bygger.md` |
| `leveranse-kritiker` | En jobb meldes ferdig, før den leveres/committes | `.claude/agents/leveranse-kritiker.md` |
| `testverifiserer` | Jobblogg hevder et testresultat, før commit | `.claude/agents/testverifiserer.md` |

`bestillingsintervjuer`, `byggplanlegger` og `leveranse-kritiker` er rent lesende (ingen
`Edit`/`Write`/`Agent`); `testverifiserer` har i tillegg `Bash` for selv å kunne kjøre prosjektets
testkommando (se egen agentfil for grensene rundt det). `bygger` har `Edit`/`Write`/`Bash` og
committer, pusher, tagger og publiserer aldri; grensene er instruert, ikke håndhevet (se egen
agentfil). Se `org/agentmal.md` (egen fork av `organisasjon/org/agentmal.md`, deles ikke med
organisasjon) for kravene rollene følger. Historikk over jobber verkstedet har tatt på seg:
`org/jobblogg.md`.

Når `leveranse-kritiker` kalles, legg alltid ved `git diff` for leveransen som tekst i prompten
(eller som fil den kan lese) — den har ikke `Bash` og kan ellers ikke se hva som faktisk er endret.

Før `bygger` startes, noterer den som orkestrerer `git rev-parse HEAD` og `git tag` i
målprosjektet, og sjekker at begge er uendret når `bygger` er ferdig — kontrollrollene leser bare
diffen og ville ikke sett en commit. Når `bygger` er ferdig, fører den som orkestrerer rapporten
(særlig «Utenfor bestillingen» og påståtte kontrollresultater) inn i `org/jobblogg.md` før
kontrollrollene startes — de leser påstandene derfra. Den ene uavhengige testkontrollen før commit
er `testverifiserer`.

**Søk etter eksisterende løsninger:** Før `byggplanlegger` starter, søker den som orkestrerer selv
på nett etter eksisterende løsninger på det som er bestilt — ferdige programmer/biblioteker, og
kilder som bekrefter eller avkrefter påstander om at noe er umulig eller krever en bestemt vei.
Funnene (lenker, én linje hver, og «ingen funnet» hvis så) legges ved briefen til
`byggplanlegger`, og føres inn i jobbloggen. Finnes en ferdig løsning som dekker bestillingen,
legges den fram for eieren før det planlegges å bygge. Grunn: planleggingsrollene har ikke
`WebSearch`, og en ukontrollert «umulig»-påstand kan ellers styre hele planen.

Planen fra `byggplanlegger` sendes fast til organisasjonens `kritiker` (én gang per jobb, og
ved re-planlegging) før bygging starter.

For hvert delsteg fyller den som orkestrerer ut **utfyllingsmalen** øverst i
`org/jobblogg.md`. Ingen commit før malen er utfylt.

Disse er uavhengige av et eventuelt målprosjekts *egne* roller (f.eks. en
gjennomgangsagent i målprosjektet) — verkstedets roller sjekker mot
bestillingen, målprosjektets roller mot prosjektets egne konvensjoner.

## Ekstern, obligatorisk kvalitetssikring (tilsynet)

`tilsynet/` er koblet inn på to faste punkter i denne kjeden. Dette er en ekstern, autonom
avdeling (se `../tilsynet/CLAUDE.md`), ikke en rolle i tabellen over — konsultasjonen er
obligatorisk for verkstedet spesifikt, til forskjell fra den ad-hoc-ordningen `tilsynet/` har mot
øvrige avdelinger:

- **Før planlegging:** etter at `bestillingsintervjuer` har avklart bestillingen,
  før `byggplanlegger` planlegger prosjektet.
- **Etter ferdigstilling:** når jobben meldes ferdig. Tilsynets vurdering må være
  fullført og eventuelle blokkerende funn løst før deling, push, tag eller
  i bruk-tagning finner sted (lokale commits underveis er greit) — uavhengig av
  når `leveranse-kritiker` starter sin egen gjennomgang; de to er ikke samme steg
  og kjøres ikke om hverandre.

`tilsynet/` kan blokkere alvorlige sikkerhets-/personvernfunn, samme figur som
`kritiker` i organisasjonens eget lederteam: slike funn eskaleres til eieren (via
Stabssjef) før prosjektet går videre — avgjøres ikke alene av verkstedet.

Vurderingen gjøres av tilsynets rolle `risikovurderer`. Utfallet (inkludert «ingen funn») logges
i `../tilsynet/org/risikovurderinger.md`, med en én-linjes peker under jobbens egen oppføring i
`org/jobblogg.md`.

**Fritak for eget bruk:** Eieren kan avslå tilsynets vurdering ved bestilling for programmer som
bare skal brukes av eieren selv. `bestillingsintervjuer` spør om dette når målgruppen er eieren
alene. Fritaket logges under jobben i `org/jobblogg.md`, og faller bort hvis programmet senere
skal deles med andre (se `../tilsynet/CLAUDE.md`, «Fritak for eget bruk»).

**Når en risikovurdering finnes:** `leveranse-kritiker` bruker tilsynets tiltak som en
del av kriteriene for leveransen — se egen agentfil.

## Lager

Eksterne prosjekter med egen git-historikk og egen remote kan symlinkes inn i `lager/` som en
lokal peker. Selve koden blir liggende i sitt eget repo; symlinken følger ikke med hvis dette
repoet klones på en annen maskin uten at målmappa finnes der.

Skript/verktøy bygget direkte i dette repoet på bestilling for en annen avdelings eget
domenebruk hører **ikke** hjemme i `lager/` — de plasseres fysisk hos den bestillende
avdelingen (se `../CLAUDE.md`, "Eierskap på tvers av avdelinger").

## Vekst
Avdelingen vokser videre først når et nytt, reelt behov dukker opp — ikke
forhåndsbygd. Se `../CLAUDE.md` for avdelings-konvensjonen.
