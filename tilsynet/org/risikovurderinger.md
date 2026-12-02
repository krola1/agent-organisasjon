# Risikovurderinger — tilsynet

Logg over sikkerhets-/personvernvurderinger tilsynet har gjort, nyeste øverst
(se `../CLAUDE.md`, «Logg»). Nye oppføringer følger svarformatet i
`../.claude/agents/risikovurderer.md`, kortet ned til det som trengs for å forstå
avgjørelsen senere. Stabssjef fører oppføringen inn; `risikovurderer` er lesende.

Gjelder vurderingen en verkstedet-jobb, legges det i tillegg en én-linjes peker under
jobbens oppføring i `../../verkstedet/org/jobblogg.md`.

## Format

```
## ÅÅÅÅ-MM-DD — <prosjekt/jobb> (<punkt a | punkt b | forespørsel>)

**Dato:** · **Utløser:** · **Jobb/berørt:** · **Vurdert av:** `risikovurderer`, ført inn av
Stabssjef. (Si fra hvis vurderingen ikke er uavhengig, f.eks. eierens eget prosjekt.)

**Utfall: <Ingen funn | Funn, ikke blokkerende | Betinget stopp | Stopp>** (+ hvem som har
reell godkjenning, hvis tredjepart eller eierens eget prosjekt)

**Hovedfunn:** datakartlegging og avvik i kortform.
**Risikoer:** R1 … (nivå) · R2 … (nivå)
**Tiltak:** T1 (blokkerende ja/nei) …
**Ikke verifisert:** …
**Åpent hos eieren:** …
**Overstyring:** (bare hvis eieren overstyrte et blokkerende tiltak — hva og hvorfor)
**Revurderes når:** …
```

---

## 0000-00-00 — Eksempel: lokal handleliste-app (punkt a) (eksempel, slett)

**Dato:** 0000-00-00 · **Utløser:** verkstedet, punkt a (før planlegging) · **Jobb:**
«handleliste-cli» · **Vurdert av:** `risikovurderer`, ført inn av Stabssjef. Ikke
uavhengig, fordi dette er eierens eget prosjekt.

**Utfall: Funn, ikke blokkerende.**

**Hovedfunn:** Programmet lagrer varenavn og antall i en lokal JSON-fil i brukerens
hjemmemappe. Ingen personopplysninger, ingen nettverkskall, ingen tredjepartsdata.
Ingen avvik.

**Risikoer:** R1 filen får for vide rettigheter ved opprettelse (Lav).

**Tiltak:** T1 (blokkerende: nei) opprett filen med `0600`.

**Ikke verifisert:** Ingen lovhenvisninger brukt.

**Åpent hos eieren:** Ingen.

**Revurderes når:** programmet får synk mot en ekstern tjeneste eller skal deles med andre.
