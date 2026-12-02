# rapportverktoy

Skriver en tekstrapport til `ut/`.

## Bruk
```
node bin/rapport.mjs <navn> <tekst ...>
```

Navnet kan bare inneholde små bokstaver a–z, tall og bindestrek.

## Filnavn
Rapporten lagres som `ut/<navn>.txt`. Finnes filen fra før, blir den overskrevet.

## Kjent
- `ut/` vokser uten grense. Gamle rapporter må slettes for hånd.

## Utvikling
```
node --test
```
