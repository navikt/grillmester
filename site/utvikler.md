# For utviklere

Grillmester-agenten tar en utviklingsoppgave gjennom undersøkelse, plan, implementering og verifikasjon i samme samtale. Den skriver koden selv og spør deg når et valg er ditt å ta.

## Oppsett

Gjør [Sett opp Copilot-appen](/oppsett). Når `/app-sandbox-setup` spør, svarer du at du bygger og tester lokalt. Planen ber deg ta stilling til to ting:

- Med maskering av GitHub-tokenet stopper Gradle-daemonen, Testcontainers og utviklingsservere. Nye oppsett har derfor maskeringen av når du bygger lokalt.
- Slipper du til Docker-socketen, har agenten i praksis tilgang til hele maskinen. Velg bort Docker hvis du ikke bruker Testcontainers.

Koble til [Nais-serveren](/mcp#nais) når agenten skal lese fra plattformen. GitHub-serveren følger med Copilot.

### Copilot CLI

Foretrekker du terminalen, installerer du Grillmester fra pluginmarkedsplassen:

```bash
copilot plugin marketplace add navikt/grillmester#marketplace
copilot plugin install grillmester@grillmester
```

Start Copilot slik du pleier i Nav, åpne `/agent` og velg `grillmester:grillmester`. Automatisk oppdatering, versjonslåsing, OpenCode og nav-pilot er beskrevet i [installasjonsveiledningen](https://github.com/navikt/grillmester/blob/main/docs/installation.md).

## Slik arbeider Grillmester

Beskriv resultatet du vil ha, konteksten og avgrensningene:

> Rett valideringen som er beskrevet i issue #123. Undersøk repoets mønstre, gjennomfør den avklarte endringen og kjør relevante tester. Spør bare hvis et vesentlig valg fortsatt står åpent.

Grillmester sjekker først fakta, ønsket resultat og en relevant feilcase. Deretter går arbeidet gjennom fem faser. Faser som ikke trengs, hoppes over, men alle endringer kontrolleres.

| Fase | Skills | Når |
| :--- | :--- | :--- |
| Avklare | `grilling`, `domain-modeling`, `wayfinder` | Målet eller et viktig valg er uklart |
| Bygge | `tdd` | Før oppførsel endres |
| Feilsøke | `diagnosing-bugs` | Noe er galt og årsaken er uklar |
| Kontrollere | `review`, `security-review` | Etter siste endring, og når sikkerhet berøres |
| Levere | `pull-request` | Når du har bestilt en pull request |

Små, lokale valg tar Grillmester selv og nevner dem i sluttmeldingen. Den spør før den fjerner noe som er lagt inn med vilje, og før den endrer en offentlig kontrakt, et skjema, en migrering, autentisering, databehandling eller utrulling utover det du ba om.

Ved endringer med høyere risiko spør Grillmester om du vil ha uavhengig review. Sier du ja, leser Grill-inspektør hele diffen i egen kontekst. Review bruker modellbudsjett, så valget er ditt med mindre repoet krever det.

## Skills du kan kalle direkte

Grillmester laster skills selv ut fra det du ber om. Disse er nyttige å kunne navnet på:

| Når du vil | Skriv |
| :--- | :--- |
| grille en plan og få begreper og beslutninger skrevet ned underveis | `/grill-with-docs` |
| gå gjennom en diff sammen med agenten | `/guided-review` |
| vurdere sikkerhet og personvern i en endring eller et funn | `/security-review` |
| prioritere teamets sikkerhetsarbeid | `/security-triage` |
| bygge på eller feilsøke Nais, Texas, TokenX, Kafka, Cloud SQL eller observability | `/nav-platform` |
| dele avklart arbeid i issues | `/issue-management` |
| flytte arbeidet til en annen økt eller en kollega | `/handoff` |
| sjekke om repoet er klart for Grillmester | `/doctor` |
| få forrige svar forklart enklere | `/wait-what` |
| forbedre agentmiljøet etter en økt som gikk tungt | `/agent-retro` |

Hele listen står i [Agenter og skills](https://github.com/navikt/grillmester/blob/main/docs/agents-and-skills.md).

## Sikkerhetstriage

`/security-triage` gir en rangert liste over sikkerhetstiltak, med berørte repoer, ansvar og ferdigkriterier. Rapporten gjør rede for hvert CRITICAL- og HIGH-funn i produksjon. Triagen bare leser. Den trenger lesetilgang to steder:

| Kilde | Dette leser den | I appen | I terminalen |
| :--- | :--- | :--- | :--- |
| GitHub | varsler fra avhengighets-, kode- og hemmelighetsskanning, og åpne Dependabot-PR-er | GitHub-serveren, som følger med Copilot | `gh` |
| Nais | sårbarheter i imagene som kjører | [Nais-serveren](/mcp#nais) | `nais` |

Mangler tilgangen til Nais, sier rapporten hvilke arbeidslaster som ikke er sjekket. Det som ikke er sjekket, står som ukjent.

| Omfang | Skriv |
| :--- | :--- |
| Teamet ditt | `/security-triage` |
| Et navngitt team | `/security-triage Vurder sikkerheten i alle repoene til <teamnavn>.` |
| Ett repo | `/security-triage Hva bør vi prioritere i dette repoet?` |
| Et utvalg | `/security-triage Vurder sikkerheten i <app A> og <app B>.` |

Den korte bestillingen bruker teamet ditt i Nais. Er du medlem av flere team, spør agenten hvilket du mener.

Skillen kom i versjon 0.18.0. Finner du den ikke, [oppdaterer du pluginen](/feilsoking#en-skill-mangler-eller-er-utdatert).
