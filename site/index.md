---
layout: home
hero:
  name: Grillmester
  text: Et agentteam for produktteam i Nav
  tagline: "En plugin for GitHub Copilot med agenter for design, utvikling og produktarbeid, og skills for blant annet Aksel, Nais og klarspråk. Her står det hvordan du setter den opp i Copilot-appen."
  actions:
    - theme: brand
      text: Jeg er designer
      link: /designer
    - theme: brand
      text: Jeg er utvikler
      link: /utvikler
    - theme: alt
      text: Sett opp Copilot-appen
      link: /oppsett
features:
  - title: Designer
    details: Agenten for design. Åpner en kjørende app ved siden av samtalen. Du peker på det du vil endre, og ser forslaget med appens egne komponenter. Kan også arbeide i Figma.
    link: /designer
    linkText: For designere
  - title: Grillmester
    details: Agenten for utvikling. Tar en utviklingsoppgave fra undersøkelse til verifisert endring i én samtale, og spør når et valg er ditt å ta.
    link: /utvikler
    linkText: For utviklere
  - title: Doctor Who
    details: Agenten for produktarbeid. Hjelper med mål, prioritering, discovery, workshops og teamhelse.
---

## Dette trenger du

- en GitHub-bruker som er medlem av navikt
- Copilot-lisens fra Nav, som du gir deg selv
- GitHub Copilot-appen

[Sett opp Copilot-appen](/oppsett) tar deg gjennom oppsettet.

Guiden er skrevet for Mac. Grillmester er bare prøvd der, og [to deler virker ikke på Windows](/feilsoking#grillmester-pa-windows).

## Regler i Nav

Agenter som kjører kommandoer på maskinen din, skal kjøre i sandkasse. Ikke gi dem hemmeligheter eller personopplysninger, og bruk bare MCP-servere som Nav har godkjent. Reglene står samlet i [Dette må du vite](https://ki-utvikling.nav.no/ma-vite), og [retningslinjene](https://ki-utvikling.nav.no/retningslinjer) sier hvilke verktøy du har lov til å bruke.

## Hjelp og kontakt

Fant du en feil, eller har du et forslag? [Opprett et issue](https://github.com/navikt/grillmester/issues/new/choose). Issuene er offentlige, så ikke legg hemmeligheter eller personopplysninger i dem.

Spørsmål om Copilot i Nav kan du stille i `#ki-produktutvikling-diskusjon` på Slack.

Team eSyfo vedlikeholder Grillmester for Nav. Kildekoden ligger på [GitHub](https://github.com/navikt/grillmester).
