# MCP-servere

En MCP-server gir agenten tilgang til et verktøy utenfor samtalen, for eksempel Figma eller Nais. Grillmester virker uten, så koble bare til dem du trenger.

Bruk bare servere som står i [Navs verktøykatalog](https://ki-utvikling.nav.no/verktoy?type=mcp#catalog).

## Hvilke trenger du?

Designere trenger Figma for å arbeide i Figma. Utviklere kobler til Nais når agenten skal lese fra plattformen. Aksel er valgfri, for agenten slår opp i de installerte pakkene og på aksel.nav.no uten serveren.

| Server | Koble til når | Uten den |
| :--- | :--- | :--- |
| Figma | Designer-agenten skal lese eller lage Figma-skisser | Agenten lager et utkast, og Figma-fila står urørt |
| Aksel | du vil ha oppslag i komponenter, props, tokens og ikoner | Agenten henter det samme fra [aksel.nav.no](https://aksel.nav.no) |
| Nais | du kjører `/security-triage`, eller agenten skal lese fra Nais | Sikkerhetstriagen sier hvilke arbeidslaster som ikke er sjekket |
| Playwright | klienten mangler nettleserfane, som Copilot CLI | Trengs ikke i Copilot-appen |

GitHub-serveren følger med Copilot, så den trenger du ikke koble til. Den står ikke i listen over servere i appen. Agenten bruker den til å lese varsler, issues og pull requests.

## Koble til en server i Copilot-appen

Du legger til serveren selv, med verdiene fra Navs verktøykatalog. Stegene er de samme for alle serverne:

1. Velg **Customize** i sidemenyen, og fanen **Installed** øverst.
2. Velg **Add server** ved **MCP Servers**, og deretter **Add custom server**.
3. Fyll ut skjemaet med verdiene fra tabellen under. La de andre feltene stå tomme.
4. Velg **Add server**.

| Server | Server name | Server type | Fyll inn |
| :--- | :--- | :--- | :--- |
| Figma | `figma` | **HTTP** | **URL**: `https://mcp.figma.com/mcp` |
| Aksel | `aksel` | **HTTP** | **URL**: `https://aksel-mcp.nav.no/mcp` |
| Nais | `nais` | **Local** | **Command**: `nais` og **Arguments**: `alpha mcp serve` |

Serveren står etterpå under **MCP Servers** i samme fane. Bryteren til høyre slår den av og på.

### Figma

Figma ber deg logge inn og godkjenne tilgangen første gang.

Designer-agenten leser fra Figma uten å spørre. Den oppretter eller endrer en Figma-fil bare når du har bedt om det.

Viser appen Figma som tilkoblet uten at agenten finner verktøyene, velger du Figma-integrasjonen i meldingen og prøver igjen.

### Aksel

Aksel-serveren er valgfri og trenger ingen innlogging. Den gir agenten oppslag i Aksels dokumentasjon, komponenter, tokens og ikoner.

### Nais

Nais-serveren kjører Nais CLI på maskinen din og bruker innloggingen din til å lese fra plattformen. Installer [Nais CLI](https://github.com/nais/cli) og logg inn med `nais login -n` før du legger til serveren. [Nais' egen veiledning](https://github.com/nais/cli/blob/main/MCP.md) viser hva serveren kan.

Har du ikke serveren, kan du gi sikkerhetstriagen et datert og maskert uttrekk fra noen som har innsyn.

## Bruker du Copilot CLI fra før?

Servere du har satt opp for Copilot CLI, dukker opp i appen av seg selv. De står under **Installed**, merket **Custom configuration**. Da trenger du ikke legge dem til på nytt.

[Navs felles guide](https://github.com/navikt/copilot/blob/main/docs/README.mcp.md) viser hvordan du kobler til servere i VS Code og Copilot CLI.
