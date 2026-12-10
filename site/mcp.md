# MCP-servere

En MCP-server gir agenten tilgang til et verktøy utenfor samtalen, for eksempel Figma eller Nais. Grillmester virker uten, så koble bare til dem du trenger.

Bruk bare servere som står i [Navs verktøykatalog](https://ki-utvikling.nav.no/verktoy?type=mcp#catalog).

## Hvilke trenger du?

Designere trenger Figma når Los skal arbeide i Figma. Utviklere kobler til Nais når agenten skal lese fra plattformen. Aksel er valgfri, for agenten slår opp i de installerte pakkene og på aksel.nav.no uten serveren.

| Server | Koble til når | Uten den |
| :--- | :--- | :--- |
| Figma | Los skal lese eller lage Figma-skisser | Los lager et utkast, og Figma-fila står urørt |
| Aksel | du vil ha oppslag i komponenter, props, tokens og ikoner | Agenten henter det samme fra [aksel.nav.no](https://aksel.nav.no) |
| Nais | du kjører `/security-triage`, eller agenten skal lese fra Nais | Sikkerhetstriagen sier hvilke arbeidslaster som ikke er sjekket |
| Chrome DevTools | agenten skal undersøke ytelse, nettverk eller konsoll i en egen Chrome | Agenten bruker nettleserfanen, som mangler verktøy for ytelse, nettverk og konsoll |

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
| Chrome DevTools | `chrome-devtools` | **Local** | **Command**: `npx` og **Arguments**: `-y chrome-devtools-mcp@1.10.1 --isolated --no-usage-statistics --no-performance-crux` |

Serveren står etterpå under **MCP Servers** i samme fane. Bryteren til høyre slår den av og på.

### Figma

Figma ber deg logge inn og godkjenne tilgangen første gang.

Los leser fra Figma uten å spørre. Den oppretter eller endrer en Figma-fil bare når du har bedt om det.

Viser appen Figma som tilkoblet uten at Los finner verktøyene, velger du Figma-integrasjonen i meldingen og prøver igjen.

### Aksel

Aksel-serveren er valgfri og trenger ingen innlogging. Den gir agenten oppslag i Aksels dokumentasjon, komponenter, tokens og ikoner.

### Nais

Nais-serveren kjører Nais CLI på maskinen din og bruker innloggingen din til å lese fra plattformen. Installer [Nais CLI](https://github.com/nais/cli) og logg inn med `nais login -n` før du legger til serveren. [Nais' egen veiledning](https://github.com/nais/cli/blob/main/MCP.md) viser hva serveren kan.

Har du ikke serveren, kan du gi sikkerhetstriagen et datert og maskert uttrekk fra noen som har innsyn.

### Chrome DevTools

Chrome DevTools-serveren åpner en egen Chrome med en midlertidig profil, uten innloggingene dine. Profilen slettes når Chrome lukkes. Serveren trenger Google Chrome og Node.js 22.12 eller nyere.

Versjonen i tabellen er den som står i Navs verktøykatalog nå. Står det en nyere versjon der, bruker du den.

## Sider som krever innlogging

Nettleserfanen i appen når ikke testmiljøene til Nav eller andre sider som krever innlogging. Skal agenten arbeide der, kan du slå på browser use. Da styrer agenten din egen Chrome eller Edge. Browser use er en funksjon i Copilot-appen, ikke en server du legger til.

1. Installer utvidelsen [GitHub Copilot](https://chromewebstore.google.com/detail/github-copilot/hblomdgalaelcilcdepgohfcogjiijhe) i Chrome eller Edge.
2. Åpne innstillingene i appen, og velg **Computer Use**.
3. Slå på **Enable Computer Use** hvis den er av, og deretter **Enable Browser Use**.

Browser use trenger Node.js 22 eller nyere og er i public preview. [GitHubs veiledning](https://docs.github.com/en/copilot/how-tos/github-copilot-app/browser-use) viser hvordan du bruker det.

Alt agenten leser i nettleseren, går til modellen. Bruk browser use bare i testmiljøer med syntetiske data, aldri på sider med ekte brukerdata.

## Bruker du Copilot CLI fra før?

Servere du har satt opp for Copilot CLI, dukker opp i appen av seg selv. De står under **Installed**, merket **Custom configuration**. Da trenger du ikke legge dem til på nytt.

[Navs felles guide](https://github.com/navikt/copilot/blob/main/docs/README.mcp.md) viser hvordan du kobler til servere i VS Code og Copilot CLI.
