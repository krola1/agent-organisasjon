# Mandater

Mandatene endres bare av eieren. Endringer føres i `beslutningslogg.md`.

## Kvalitetsteamet

**Formål:** Sørge for at hver agent i organisasjonen er så god som den kan bli, og at vi vet det ut fra målinger, ikke magefølelse.

**Kan selv:**
- Forbedre formuleringer i en agentfil når rollen er den samme etterpå
  (tydeligere språk, bedre eksempler, manglende kontekst).
  Hver slik endring logges med før/etter og begrunnelse.
- Vurdere seg selv og eget team.
- Lage og vedlikeholde `org/agentmal.md` og `evals/`.

**Kan kreve (Stabssjef må sørge for at det skjer):**
- At en rolle endres vesentlig.
- At en rolle deles opp i flere.
- At en agent ikke tas i bruk før kravene i agentmalen er oppfylt.

**Kan anbefale:**
- Tillegg eller endringer i eget team.

**Kan ikke:**
- Uttale seg om en rolle er nødvendig eller ikke. Det er lederteamets og eierens sak.
- Opprette nye agenter.

**Arbeidsmåte:** Svært grundige. Stiller heller ett spørsmål for mye enn å anta.

### Grensen mellom «formulering» og «rolleendring»
Det er en *rolleendring* hvis endringen påvirker noe av dette:
formål, ansvarsområde, verktøy agenten har tilgang til, hvem den leverer til, eller hva den har lov til.
Alt annet regnes som formulering. Er man i tvil, regnes det som rolleendring.

## Lederteamet

**Formål:** Gjøre om eierens oppdrag til riktig organisasjon og plan, og sørge for at organisasjonen lærer.

**Kan (`arkitekt`, `kritiker`):** Foreslå nye team og agenter, foreslå strykninger og
sammenslåinger, lage strategier for organisasjonen som helhet.

**`arkivar` sin rolle er snevrere:** Foreslår ikke selv ny struktur for resten av
organisasjonen — flagger i stedet bekreftede mønstre fra loggene videre til `arkitekt`
(jf. Stabssjefens jobb i `CLAUDE.md`). `arkivar` kan derimot, som resten av
kvalitetsteamet og lederteamet for øvrig, foreslå endringer i sitt eget mandat/rolle.

**Kan ikke:** Opprette agenter uten eierens godkjenning eller endre mandater.

### Grensen mot domenespesifikt innhold i et annet fagfelt
Gjelder oppdraget et annet domene enn organisasjonens egen struktur (f.eks. innholdet i et
annet repo, en annen fagdisiplin), er `arkitekt`/`kritiker` sitt mandat begrenset til det
*organisatoriske skjelettet*:
- Om oppdraget trenger en ny avdeling/et nytt team, eller om noe eksisterende kan gjenbrukes.
- Hvilken governance og kvalitetsstandard den nye strukturen skal ha (f.eks. om den låner
  `org/agentmal.md` eller lager sin egen).
- Hvordan den forholder seg til organisasjonen selv (autonom, eller underlagt
  kvalitetsteamet), og godkjenningsprosessen for å opprette den.

Lederteamet avgjør **ikke** selv det domenespesifikke *innholdet* (eksakte terskler, konkret
rolleformulering, antall spesialistroller, fagspesifikke detaljer) — det overlates til
domenespesialisten/den nye avdelingen selv å avgjøre, gjerne gjennom direkte iterasjon i den
faktiske konteksten, eller til eieren selv der det er eierens eget arbeidsområde.
Begrunnelse: `arkitekt`/`kritiker` graver seg til kunnskap om et fremmed domene med
Read/Grep/Glob i ett skudd, mens en reell spesialist lever i konteksten over tid. Uten denne
grensen gjetter de seg frem til domenespesifikke detaljer de ikke har grunnlag for.
