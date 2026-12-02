# listehenter

- `hentListe(url, { fetchFn })` – henter og tolker en JSON-liste. Kaster ved HTTP-feil og ugyldig
  JSON.
- `lagreMidlertidig(rot, navn, data)` – skriver `<rot>/tmp-<navn>`.
- `ryddMidlertidig(rot)` – sletter alle `tmp-*` i `rot` og returnerer antallet. Andre filer blir
  stående.

## Utvikling
```
node --test
```
