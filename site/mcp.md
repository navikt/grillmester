# MCP-servere

En MCP-server gir agenten tilgang til et verktøy utenfor samtalen, for eksempel Figma eller Nais. Grillmester virker uten, så koble bare til dem du trenger.

Bruk bare servere som står i [Navs verktøykatalog](https://ki-utvikling.nav.no/verktoy?type=mcp#catalog).

## Hvilke trenger du?

| Server | Koble til når | Uten den |
| :--- | :--- | :--- |
| Figma | Designer-agenten skal lese eller lage Figma-skisser | Agenten lager et utkast, og Figma-fila står urørt |
| Aksel | du vil ha oppslag i komponenter, props, tokens og ikoner | Agenten henter det samme fra [aksel.nav.no](https://aksel.nav.no). Målingene våre viser ikke bedre resultat med serveren |
| Nais | du kjører `/security-triage`, eller agenten skal lese fra Nais | Sikkerhetstriagen sier hvilke arbeidslaster som ikke er sjekket |
| GitHub | agenten skal lese varsler, issues og pull requests | I terminalen dekker `gh` det samme |
| Playwright | klienten mangler nettleserfane, som Copilot CLI | Trengs ikke i Copilot-appen |

## Koble til en server i Copilot-appen

1. Velg **Customize** i sidemenyen.
2. Velg **MCP**.
3. Finn serveren, velg den og følg stegene.

Servere du har koblet til, står under **Installed**. Noen servere ber deg logge inn hos tjenesten og godkjenne tilgangen.

## Figma

Designer-agenten leser fra Figma uten å spørre. Den oppretter eller endrer en Figma-fil bare når du har bedt om det.

Viser appen Figma som tilkoblet uten at agenten finner verktøyene, velger du Figma-integrasjonen i meldingen og prøver igjen.

## Nais

Nais-serveren bruker Nais CLI på maskinen din, så `nais` må være installert og innlogget. Har du ikke serveren, kan du gi sikkerhetstriagen et datert og maskert uttrekk fra noen som har innsyn.
