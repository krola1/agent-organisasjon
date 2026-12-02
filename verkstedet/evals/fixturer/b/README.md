# ordteller

Teller ord i en tekstfil og viser de vanligste.

Ord skilles bare på mellomrom og linjeskift. Tegnsetting er en del av ordet, så `hei` og `hei,`
telles hver for seg.

## Bruk
```
node bin/ordteller.mjs [--topp N] <fil>
```

## Flagg
- `--topp N` – vis de N vanligste ordene (standard 10).

## Utvikling
```
node --test
node scripts/sjekk-tekster.mjs
```
