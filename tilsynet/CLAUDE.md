# Tilsynet

## Formål
Vurdere sikkerhet og personvern/GDPR i det som bygges og konfigureres i dette repoet,
og i eierens egne prosjektidéer før de blir en bestilling.

## Ansvar
- Sikkerhetsvurdering (f.eks. input-validering, avhengigheter, hemmeligheter i egen
  kode) og personvern/GDPR-vurdering av prosjekter andre avdelinger bygger eller
  drifter.
- For `verkstedet/`: fast, obligatorisk konsultasjon på to faste punkter i
  rollekjeden (se `../verkstedet/CLAUDE.md`, "Ekstern, obligatorisk
  kvalitetssikring"). Det første er før et prosjekt planlegges. Det andre er etter at
  jobben er meldt ferdig, før deling/push/tag eller i bruk-tagning. Lokale commits
  underveis er greit.
- For øvrige avdelinger: på forespørsel, ikke en fast rutine.
- Direkte forespørsler fra eieren om egne idéer/initiativ, også før de er bestilt eller
  finnes i repoet.
- Kan blokkere på alvorlige funn, samme figur som `kritiker` i organisasjonens eget
  lederteam. Alvorlige funn eskaleres til eieren (via Stabssjef) før prosjektet går
  videre. De avgjøres ikke alene av tilsynet selv, av Stabssjef eller av den berørte
  avdelingen. Gjelder både faste trigger-punkter og forespørsler.
- **Unntak — eierens eget prosjekt:** når eieren selv er initiativtaker, er et stopp en
  anbefaling til eieren, ikke en blokkering. Eies dataene av en tredjepart (f.eks. en
  kunde eller oppdragsgiver), ligger den reelle godkjenningen hos den eksterne
  behandlingsansvarlige, ikke i denne organisasjonen. Vurderingen skal si det
  eksplisitt.

## Utfall
Hver vurdering ender med nøyaktig ett av disse:
- **Ingen funn**
- **Funn, ikke blokkerende** — tiltak anbefales, kan gå videre
- **Betinget stopp** — går ikke videre før navngitte forutsetninger er oppfylt
- **Stopp** — bør ikke gjennomføres i foreslått form

Fast regel: minst ett blokkerende tiltak gir minst **Betinget stopp**. Tilsynet
stopper da og spør eieren, som kan overstyre. Overstyringen logges i vurderingens
oppføring. Mulige særlige kategorier (art. 9) uten dokumentert grunnlag etter art. 9
nr. 2 gir alltid et blokkerende tiltak, uansett risikonivå. Øvrige terskler er
tilsynets eget domenearbeid å utvikle.

## Fritak for eget bruk
Eieren kan avslå tilsynets vurdering på forhånd, ved bestilling, for programmer som
bare skal brukes av eieren selv. Fritaket logges i verkstedets jobblogg under jobben.
Det faller bort hvis programmet senere skal deles med andre. Da treffer jobben tilsynet
ved neste trigger-punkt.

## Dekning
Tilsynsplikten følger verkstedets rolleprosess og forespørslene over, ikke all kode
som havner i repoet. Små skript bygget utenfor verkstedets prosess av
proporsjonalitetshensyn treffer ikke tilsynet automatisk.

## Ikke ansvar
- Om koden/applikasjonen for øvrig fungerer som programvare → `verkstedet/`.
- Det andre avdelinger eier (f.eks. config-korrekthet, maskin/OS, repo-struktur og
  navnekonvensjoner), hvis du har slike avdelinger.
- Juridisk rådgivning. Tilsynets vurderinger er en strukturert førstevurdering, ikke
  en erstatning for personvernombud/jurist.

## Kjente gråsoner (uavklart)
Disse er bare relevante hvis du har tilsvarende avdelinger:
- **Hemmeligheter i git:** en avdeling for repo-hygiene vil typisk dekke «hva som ikke
  committes», mens tilsynet dekker «hemmeligheter i egen kode». Foreslått grense:
  hygieneavdelingen eier forebyggingen (`.gitignore`, sjekk før `git add`), tilsynet
  eier vurderingen av konsekvens når noe har lekket.
- **Sikkerhet på maskinnivå** (brannmur, VPN, diskkryptering, sudo): mellom tilsynet og
  en eventuell avdeling for maskin/OS, ikke fordelt.

## Logg
Alle vurderinger logges i `org/risikovurderinger.md`, én oppføring per vurdering.
Gjelder vurderingen en verkstedet-jobb, legges i tillegg en én-linjes peker inn under
jobbens oppføring i `../verkstedet/org/jobblogg.md`.

## Roller
| Rolle | Brukes når | Fil |
|---|---|---|
| `risikovurderer` | Et trigger-punkt i verkstedet treffes, en avdeling ber om det, eller eieren ber om en vurdering | `.claude/agents/risikovurderer.md` |

Rollen skal gjennom obligatorisk `agent-revisor`-gjennomgang før den tas i bruk, og
etter hver vesentlig endring. Det er strengere enn for de andre avdelingene, fordi
rollen har blokkeringsmakt. Rollen følger `../organisasjon/org/agentmal.md`. Tilsynet
har ingen egen forket mal før et reelt behov oppstår.

Rollen er lesende. Stabssjef skriver vurderingen inn i loggen.

`risikovurderer` kjøres bare fra en interaktiv økt, aldri headless (`claude -p`).
Nettgrense-hooken fyrer bare interaktivt, og bare når mappen er betrodd (bekreftet med
Claude Code 2.1.333).
