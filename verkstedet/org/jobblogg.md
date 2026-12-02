# Jobblogg

Logg over jobber verkstedet har tatt på seg. Én oppføring per jobb, oppdatert ved
oppstart og ved vesentlige endringer (ikke ved hver eneste økt). Nyeste jobb nederst.

## Utfyllingsmal per delsteg

Den som orkestrerer kopierer malen inn under delsteget og fyller den ut underveis.
**Ingen commit før alle linjene er fylt ut** (med verdi, «ja», eller «ikke aktuelt: grunn»).
Formålet er spor i etterkant og at svikt i orkestreringen kan telles.
Én gang per jobb (før `byggplanlegger`): søk etter eksisterende løsninger — <søkeord> → <lenker / «ingen funnet»>; lagt ved briefen: ja.
Én gang per jobb (før første delsteg): planen fra `byggplanlegger` er sendt til `kritiker` — <dato>.

```
- Orkestrering:
  - HEAD/tagger før bygger: <sha> / <tagger>   — etter: uendret ja/nei
  - Tilsynets vurdering ført inn i risikovurderinger.md: <dato> / ikke aktuelt: <grunn>
  - Byggerens rapport ført inn her (inkl. «Utenfor bestillingen»): ja
  - Diff gitt til leveranse-kritiker: ja   — forrige rapport gitt (ved ny runde): ja/ikke aktuelt
  - leveranse-kritiker på nytt etter større retting: ja/ikke aktuelt
  - testverifiserer: <faktisk resultat>
  - Svar fra eieren videresendt: kun ordrett, med dato — <sitat, dato> / ingen
```

## Format for en jobboppføring

```
## <ÅÅÅÅ-MM-DD> — <prosjekt>: <kort jobbnavn>

- **Status:** <pågår / ferdig, ucommittet / ferdig og committet / parkert>
- **Hva:** <bestillingen med eierens egne ord, kort>
- **Intervju (`bestillingsintervjuer`):** <hva som ble avklart, hvilke spørsmål som gikk til eieren>
- **Tilsynet:** <punkt a: dato + utfall / fritak for eget bruk (ordrett sitat, dato)>
- **Søk etter eksisterende løsninger:** <søkeord → lenker / «ingen funnet»>
- **Plan (`byggplanlegger`):** <delmål i én linje hver>
- Planen fra `byggplanlegger` er sendt til `kritiker` — <dato>. <funn og hvordan de ble håndtert>
- **Bygging (`bygger`), rapport:** <gjort, påståtte kontroller>
  - **Utenfor bestillingen:** <…>
- **Kontroll:** `testverifiserer` <faktisk resultat>; `leveranse-kritiker` <funn>
- **Tilsynet punkt b:** <dato + utfall, peker til ../tilsynet/org/risikovurderinger.md>

### Delsteg: <navn>
<utfyllingsmalen over, fylt ut>
```

---

## 2000-01-01 — eksempelprosjekt: hei-verden-CLI (eksempel, slett)

- **Status:** Ferdig og committet.
- **Hva:** Eieren ba om et lite CLI som skriver «Hei, <navn>!».
- **Intervju (`bestillingsintervjuer`):** Alle kategorier opplagte unntatt målgruppe. Ett spørsmål til eieren.
- **Tilsynet:** Fritak for eget bruk (eieren, 2000-01-01: «Bare til meg selv.»)
- **Søk etter eksisterende løsninger:** «hello world cli» → ingen ferdig løsning som var verdt en avhengighet.
- **Plan (`byggplanlegger`):** 1 delmål (CLI + test + README).
- Planen fra `byggplanlegger` er sendt til `kritiker` — 2000-01-01. Ingen blokkerende funn.
- **Bygging (`bygger`), rapport:** `bin/hei.mjs` og `tests/hei.test.mjs`. Påstått: `node --test` 2/2 bestått.
  - **Utenfor bestillingen:** ingen.
- **Kontroll:** `testverifiserer` 2/2 bestått, ingen avvik; `leveranse-kritiker` ingen funn.
- **Tilsynet punkt b:** ikke aktuelt: fritak for eget bruk.

### Delsteg: hele jobben (én leveranse)
- Orkestrering:
  - HEAD/tagger før bygger: 0000000 / ingen   — etter: uendret ja
  - Tilsynets vurdering ført inn i risikovurderinger.md: ikke aktuelt: fritak for eget bruk
  - Byggerens rapport ført inn her (inkl. «Utenfor bestillingen»): ja
  - Diff gitt til leveranse-kritiker: ja   — forrige rapport gitt (ved ny runde): ikke aktuelt
  - leveranse-kritiker på nytt etter større retting: ikke aktuelt
  - testverifiserer: 2/2 bestått
  - Svar fra eieren videresendt: kun ordrett, med dato — «Bare til meg selv.» (2000-01-01)
