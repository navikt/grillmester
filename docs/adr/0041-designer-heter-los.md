---
status: accepted
date: 2026-12-09
---

# Designer heter Los

Designer var et generisk plassholdernavn. Det sa hva agenten arbeider med, ikke
hvem den er. Det kolliderte også med brukerrollen: prompten og dokumentasjonen
omtalte Designer, agenten, og designeren, mennesket, i samme setning.

Los er et navn, ikke en arbeidsbeskrivelse. En los kjenner farvannet og fører
skipet trygt inn, mens kapteinen bestemmer kursen. Slik viser agenten designeren
gjennom appen, forslagene og overleveringen, mens designeren eier retningen.

## Beslutning

- Agenten heter Los. ID-en er `los`, det kvalifiserte navnet er
  `grillmester:los` og filen er `plugin/agents/los.agent.md`. Emojien 🎨 beholdes.
- Atferd, modell, verktøy, forhåndslastede skills og delegering er uendret.
  Agenten omtaler seg selv som Los, og den eide kopien i `design-prototype`
  committer som Los. Rollen for mennesket, designeren, er uendret.
- Navnebyttet er rent. `designer` er ikke et alias. Et lagret valg av
  `designer` avvises med beskjed om å kjøre `grillmester choose`, og
  `--agent designer` avvises som ukjent agent.
- ADR-er og levende dokumentasjon bruker Los. Historiske målinger, prøvelogger
  og release-bevis beholder navnet de ble kjørt med.
- Proveniensen beholder `designer` som importert kilde-ID, og content-lock
  beholder Hovmester-kildestien `.github/agents/designer.agent.md`.

## Konsekvenser

Brukere som har valgt Designer, må velge Los på nytt. En bunt som er pakket ut
over en eldre installasjon, får ikke fjernet den gamle Designer-filen, så begge
rollene kan vises til brukeren installerer i en ny, tom mappe.

Los er Hovmester-importert innhold i rettighetsomfanget. Det nye navnet ligger
utenfor navngivningsomfanget til den underliggende rettighetsbeslutningen i #56.
Rettighetsjournalen kan derfor først bindes på nytt når en beslutning dekker
navnet `los`, i tillegg til gjennomgangen av gjeldende innhold.
