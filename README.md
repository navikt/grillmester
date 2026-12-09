# Grillmester 🔥

<p align="center">
  <img src="docs/assets/grillmester-hero.jpg" alt="En retro robotgrillmester ved en kullgrill i et norsk landskap" width="100%">
</p>

Grillmester er et agentteam for GitHub Copilot, tilpasset arbeid i produktteam i Nav: én hovedagent for utvikling, egne innganger for design og produktarbeid, tre interne roller og 30 skills, blant annet for Aksel, Nais og klarspråk.

## Kom i gang

Følg [oppsettsguiden](https://navikt.github.io/grillmester/). Den tar deg gjennom GitHub-tilgang, lisens, Copilot-appen, sandkasse og MCP-servere, med egne sider for designere og utviklere.

Har du Copilot fra før, kan du installere Grillmester direkte.

### Copilot app

1. [Legg til Grillmester-markedsplassen](https://github.com/copilot/app/launch?open=ghapp%3A%2F%2Fplugins%2Fmarketplace%2Fadd%3Fsource%3Dnavikt%252Fgrillmester)
2. [Installer Grillmester](https://github.com/copilot/app/launch?open=ghapp%3A%2F%2Fplugins%2Finstall%3Fsource%3Dgrillmester%2540grillmester)

Lenkene åpner **Customize → Plugins** med ferdig utfylt verdi. Ingenting installeres før du bekrefter.

### Copilot CLI

```bash
copilot plugin marketplace add navikt/grillmester#marketplace
copilot plugin install grillmester@grillmester
```

Oppdatering, automatisk oppdatering i CLI og pinning står i [installasjonsguiden](docs/installation.md).

## Velg agent

| Agent | Bruk når |
| --- | --- |
| **Grillmester** 🔥 | Undersøker, planlegger, implementerer og verifiserer utviklingsoppgaver i samme samtale. Avklarer vesentlige valg og bruker uavhengig review etter risiko. |
| **Los** 🎨 | Du vil utforske eller forbedre apper, brukerflyt og konsepter med ekte komponenter. Bruker nettleserfanen eller Figma, og kan implementere når du ber om det. |
| **Doctor Who** 🕰️ | Du trenger støtte til discovery, mål, prioritering, workshops, teamhelse, produktfag eller Nav-arkitektur. |

Beskriv ønsket resultat, kontekst og avgrensninger. Agenten laster normalt
riktige skills selv. Grill-inspektør gir uavhengig review hvis du vil; Researcher og
Perspektiv brukes ved behov. Barista og Kokk er erstattet av Grillmester, og Designer heter nå Los.
[Se alle agenter og skills](docs/agents-and-skills.md).

## Støtte og avgrensninger

Copilot app med lokal sandbox er teamets hovedvei; GitHub Copilot CLI er
referanseklienten. OpenCode 2 og cplt er støttet for dem som vil bruke dem.
Linux og VS Code er utenfor release-løftet. Hver modell må kvalitetsvalideres
separat. Se [klientstatus og
releasegater](docs/trust-and-client-support.md).

Grillmester kan brukes sammen med `navikt/copilot`. Se hvordan [repo-eid kontekst,
overlapp og kollisjoner](docs/repository-context.md#samspill-med-naviktcopilot) håndteres.

## Dokumentasjon

- **Komme i gang:** [Oppsettsguide for designere og utviklere](https://navikt.github.io/grillmester/)
- **Installere:** [Pluginoppsett, oppdatering og pinning](docs/installation.md)
- **Bruke agentteamet:** [Agenter og skills](docs/agents-and-skills.md) · [valgfritt MCP-oppsett](docs/mcp-setup.md)
- **Forstå og bidra:** [Repo-kontekst](docs/repository-context.md) · [utvikling](docs/development.md)

Problemer eller forslag? [Opprett et issue](https://github.com/navikt/grillmester/issues/new/choose). Ikke legg secrets, personopplysninger eller sårbarhetsdetaljer i et offentlig issue; bruk [private vulnerability reporting](SECURITY.md) for sårbarheter.

Grillmester vedlikeholdes av Team eSyfo for Nav og er tilgjengelig under
[MIT-lisensen](LICENSE). Se [proveniens og tredjepartslisenser](PROVENANCE.md).

Pågående arbeid: [nav-pilot, OpenCode og lokale modeller](docs/nav-pilot.md).
