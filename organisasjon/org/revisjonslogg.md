# Revisjonslogg

Skrives av `agent-revisor`. Én oppføring per gjennomgang eller endring av en agentfil eller
agentmalen. Nyeste øverst.

Feltet «Gap-sjekk» er obligatorisk ved *hver* revisjon, uansett utfall: er det et gap mellom en
instruert grense i agentfilen («skriver bare i Y») og det `tools`-feltet teknisk sett tillater?
Feltet er bevisst ett ord, så rutinesjekker ikke blåser opp loggen.

```
## ÅÅÅÅ-MM-DD – <agent> v<x> → v<y>
- Type: formulering | krav om rolleendring | krav om oppdeling | godkjent uten endring
- Før (utdrag):
- Etter (utdrag):
- Begrunnelse (henvis til punkt i agentmalen):
- Eval-resultat før/etter (hvis kjørt):
- Gap-sjekk (instruert grense vs. teknisk håndhevet `tools`-tilgang): funnet / ikke funnet
```

## ÅÅÅÅ-MM-DD – (eksempel, slett) arkitekt v1 → v1.1
- Type: formulering
- Før (utdrag): «Sterk: Ser helheten.»
- Etter (utdrag): «Sterk: Finner den enkleste strukturen som løser målet.»
- Begrunnelse (henvis til punkt i agentmalen): KRAV 4 (sterke sider skal være konkrete).
- Eval-resultat før/etter (hvis kjørt): ikke kjørt, ren formulering.
- Gap-sjekk (instruert grense vs. teknisk håndhevet `tools`-tilgang): ikke funnet
