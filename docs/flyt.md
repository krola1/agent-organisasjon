# Flyter

To flyter går igjen i organisasjonen:
1. En **ny bestilling** til verkstedet, fra idé til levert kode.
2. En **agentoppgradering**, når en agent skal endres eller en ny skal inn.

Kildene er `verkstedet/CLAUDE.md`, `tilsynet/CLAUDE.md`, `organisasjon/CLAUDE.md` og
`organisasjon/org/mandater.md`. Står det noe annet der enn her, er det kildene som gjelder.

## 1. Ny bestilling

```mermaid
flowchart TD
    A[Eieren bestiller] --> B[bestillingsintervjuer<br/>mål, suksesskriterier, avgrensning,<br/>risikotoleranse, målgruppe, evt. fritak]
    B --> F{Bare til eget bruk<br/>og fritak gitt?}
    F -- nei --> T1[tilsynet / risikovurderer<br/>punkt a: før planlegging]
    F -- ja --> S
    T1 --> S[Varde søker etter eksisterende løsninger<br/>funnene legges ved briefen]
    S --> X{Finnes en ferdig løsning?}
    X -- ja --> E[Legges frem for eieren<br/>før noe planlegges]
    X -- nei --> P[byggplanlegger<br/>delmål, leveranser, rekkefølge]
    E -- bygg likevel --> P
    P --> K[kritiker<br/>angriper planen]
    K --> BY[bygger<br/>per delmål, committer aldri]
    BY --> J[Varde fører byggerens rapport<br/>inn i jobbloggen]
    J --> TV[testverifiserer<br/>kjører testene selv]
    J --> LK[leveranse-kritiker<br/>leveranse mot bestilling, får git diff]
    TV --> R{Funn?}
    LK --> R
    R -- ja, blokkerende om omfang --> EI[Eieren avgjør] --> BY
    R -- ja --> BY
    R -- nei --> T2[tilsynet / risikovurderer<br/>punkt b: før deling, push eller tag]
    T2 --> C[Commit / levering<br/>når utfyllingsmalen er komplett]
    C --> AR[arkivar logger]
```

### Faste regler i kjeden

- **Utfyllingsmalen** øverst i `verkstedet/org/jobblogg.md` fylles ut for hvert delsteg.
  Ingen commit før hver linje har en verdi, «ja» eller «ikke aktuelt: grunn».
- **HEAD- og tag-sjekk:** Varde noterer `git rev-parse HEAD` og `git tag` før `bygger` starter,
  og sjekker at begge er uendret etterpå. Kontrollrollene ser bare diffen og ville ikke merket
  en commit.
- **Søk før planlegging:** planleggingsrollene har ikke nettsøk, så Varde søker selv. Det
  hindrer at en ukontrollert påstand om at noe er umulig styrer hele planen.
- **Tilsynets utfall** er ett av fire:
  - *Ingen funn*
  - *Funn, ikke blokkerende*
  - *Betinget stopp*
  - *Stopp*

  Minst ett blokkerende tiltak gir minst *Betinget stopp*, og da spør tilsynet eieren.
  Særlige kategorier personopplysninger (art. 9) uten dokumentert grunnlag gir alltid et
  blokkerende tiltak.
- **Fritak for eget bruk** faller bort hvis programmet senere skal deles. Da må jobben gjennom
  tilsynet før delingen.
- **Blokkerende funn** fra `kritiker` eller `tilsynet` avgjøres aldri av Varde alene. De går
  til eieren.

## 2. Agentoppgradering

Prinsippet er **mål, ikke føl**. En rolleendring regnes bare som en forbedring når testoppgavene
i `evals/` bekrefter det. Rene formuleringsendringer trenger ikke eval.

```mermaid
flowchart TD
    A[Behov oppstår] --> A1[agent-forsker: ny beste praksis<br/>eller ny Claude Code-funksjon]
    A --> A2[arkivar: Flagg mønster/eval-disposisjon]
    A --> A3[kvalitetsteamet krever endring<br/>eller oppdeling]
    A --> A4[eieren eller Varde ser et problem]
    A1 & A2 & A3 & A4 --> G{Formulering<br/>eller rolleendring?}
    G -- formulering --> R1[agent-revisor<br/>forbedrer og logger før/etter]
    G -- rolleendring<br/>eller tvil --> L[arkitekt foreslår, kritiker angriper]
    L --> E[Eieren godkjenner]
    E --> EV1[eval-ansvarlig<br/>eval før endring = baseline]
    EV1 --> CH[Endringen gjøres]
    CH --> R2[agent-revisor<br/>sjekker mot agentmalen]
    R2 --> EV2[eval-ansvarlig<br/>eval etter + foreslått disposisjon]
    EV2 --> D{Disposisjon}
    D -- bekreftet forbedring --> AR[arkivar logger<br/>versjonslinje i agentfilen]
    D -- akseptert som baseline --> AR
    D -- avvist --> RB[Rulles tilbake] --> AR
    D -- kjør på nytt --> EV2
    R1 --> AR
```

### Grensen mellom formulering og rolleendring

Det er en **rolleendring** hvis endringen påvirker noe av dette:
- formål
- ansvarsområde
- verktøy
- hvem agenten leverer til
- hva den har lov til

Alt annet regnes som formulering. **Er du i tvil, regnes det som rolleendring.** Felt som gir
agenten mer makt (nye `tools`, `permissionMode`, `memory`, `mcpServers` m.fl., se agentmalen)
krever alltid godkjenning fra eieren.

### Ny agent

Samme løp som rolleendring, med disse stegene i tillegg:
1. Varde sjekker `organisasjon/org/organisasjonskart.md` først, slik at det gjenbrukes før noe
   nytt bygges.
2. Eieren godkjenner forslaget med begrunnelse.
3. `agent-revisor` går gjennom agentfilen mot `org/agentmal.md` **før** agenten tas i bruk.
4. `arkivar` oppdaterer organisasjonskartet.

Like viktig er å **fjerne** agenter og regler som ikke gir verdi. Det er like verdifullt som å
bygge.
