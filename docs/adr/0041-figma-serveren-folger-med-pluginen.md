---
status: accepted
date: 2026-12-07
---

# Figma-serveren følger med pluginen

Erstatter delvis ADR 0038. Resten gjelder.

ADR 0038 slo fast at pluginen ikke leverer noen MCP-server. For Figma ga det en
dårlig start. Designer-agenten trenger Figma-serveren for å lese eller lage
Figma-skisser, og uten den stopper flyten i et utkast. I Copilot-appen måtte hver
designer åpne **Add custom server** og fylle inn navn, type og adresse fra Navs
verktøykatalog før første økt.

Derfor:

- Pluginen deklarerer én MCP-server, `com.figma/figma-mcp`, i `plugin/.mcp.json`.
  `plugin.json` peker på filen.
- Navn, adresse og verktøyvalg er de samme som i Navs MCP-register. Copilot viser
  da én server, ikke to, hos den som alt har oppføringen derfra.
- `scripts/validate.py` godtar bare denne ene serveren. En ny eller endret server
  krever en ny beslutning.
- Det fokuserte Copilot-målet for lokale modeller utelater serveren, slik at
  tillitsgrensen i ADR 0006 står. OpenCode-målet og nav-pilot-kontrakten er
  uendret. Der eier Navs oppsett MCP, som i ADR 0001.
- Aksel-serveren følger ikke med. Målingene bak ADR 0038 viser ingen gevinst, og
  på Haiku ble `aksel` lastet sjeldnere når serveren var tilkoblet.

Serveren gir ingen verktøy før brukeren har logget inn hos Figma og godkjent
tilgangen. Verktøyene omfatter også skriving til Figma. Etter innlogging er det
klientens godkjenninger, der de er slått på, og write-gaten i `design-prototype`
som holder skrivingen tilbake. Write-gaten er en promptregel og ikke en teknisk
sperre.

Vi vurderte tre andre veier:

- **Bare leseverktøy.** Da må den som vil ha redigerbart design i Figma, legge til
  serveren en gang til under et annet navn, og får to.
- **Fortsatt manuelt oppsett.** Det holder pluginen fri for eksterne tjenester,
  men lar hver designer gjøre det samme oppsettet for hånd.
- **En skill som skriver i brukerens `mcp-config.json`.** Det er en ny livssyklus
  som endrer brukerens konfigurasjon, for noe klienten alt kan laste fra pluginen.

Konsekvensen er at alle som har Grillmester, får serveren, også de som ikke bruker
Figma. De kan slå den av med bryteren under **Installed** i appen, eller med
`copilot mcp disable com.figma/figma-mcp`. Hos den som har samme oppføring fra
før, er det pluginens som gjelder. Endrer Figma adressen, eller Nav navnet i
registeret, må pluginen ut i ny versjon.

Prøvd med Copilot CLI 1.0.109 i et isolert hjemmeområde: serveren listes etter
installasjon fra katalogen, den dobles ikke hos en bruker som har oppføringen fra
før, og den kan slås av. Ikke prøvd: innloggingen hos Figma fra tom tilstand, og
hva appen viser for en bruker som aldri logger inn.
