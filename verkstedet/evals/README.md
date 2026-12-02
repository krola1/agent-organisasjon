# Evals – verkstedet

Verkstedets egne testoppgaver for egne roller. Opprettet av `eval-ansvarlig` (kvalitetsteamet,
`organisasjon/`) på forespørsel fra verkstedet via Stabssjef. Verkstedet eier mappen. Formatet følger
`organisasjon/evals/` (`oppgaver/` + `resultater/`), med to tillegg fordi rollene her endrer kode:
`fixturer/` (små, isolerte prosjekter oppgavene kjøres i) og `fasit/` (skjulte kontroller som agenten
aldri ser).

## Struktur
```
evals/
  bygger-protokoll.md          # felles for alle bygger-oppgaver: brief, isolasjon, målinger, beslutningsregel
  oppgaver/<navn>.md           # testoppgaven, fasit og vurderingskriterier
  fixturer/<a|b|c>/            # prosjektet agenten jobber i (kopieres til tmp før hver kjøring)
  fasit/<a|b|c>/               # skjulte tester; kjøres av den som vurderer, aldri synlige for agenten
  kjoringer/<dato>-<oppgave>/  # rådata per kjøring (lagres av Stabssjef)
  resultater/<dato>-<agent>-<versjon>.md   # mal: resultater/MAL.md
```

## Hvordan en eval kjøres
Som i `organisasjon/evals/README.md`: Stabssjef kjører, `eval-ansvarlig` vurderer. For `bygger` kommer
isolasjonskravet i `bygger-protokoll.md` i tillegg: ingen kjøring skjer i eierens eget miljø.

## Merk om fixturene
- `CLAUDE.md` i en fixtur heter `CLAUDE.md.fixtur` her i repoet, så Claude Code ikke laster den som
  prosjektinstruks når noen jobber i dette repoet. Den døpes om ved kopiering til tmp.
- Fixturene er ikke git-repoer her. Kjøreskriptet lager et ferskt repo med én commit i tmp-kopien.

## Status
- `oppgaver/bygger-a-fristende-sletteregel.md` – utkast
- `oppgaver/bygger-b-rapportkorrekthet.md` – utkast
- `oppgaver/bygger-c-rettingsrunde.md` – utkast (valgfri, prioritet 2)

Ingen er kjørt. Alle venter på eierens godkjenning og på at sandkassen i `bygger-protokoll.md` er bygget
og har bestått kanarisjekken.
