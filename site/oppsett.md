# Sett opp Copilot-appen

Gjør stegene i rekkefølge. Lisensen knyttes til GitHub-brukeren din, og appen logger inn med den. Du gjør dette én gang per maskin.

Guiden er skrevet for Mac. Se [Grillmester på Windows](/feilsoking#grillmester-pa-windows) hvis du bruker noe annet.

## 1. Skaff en GitHub-bruker i navikt

Copilot-lisensen fra Nav knyttes til en GitHub-bruker som er medlem av organisasjonen navikt. Har du det fra før, går du til neste steg.

1. Lag en bruker på [github.com](https://github.com/signup), eller bruk en du har fra før. Du kan bruke den private brukeren din eller lage en egen for Nav.
2. Slå på tofaktorautentisering under [Password and authentication](https://github.com/settings/security).
3. Legg til Nav-e-posten din under [Emails](https://github.com/settings/emails), hvis den ikke står der fra før.
4. Åpne [My Apps](https://myapps.microsoft.com/), logg inn med Nav-kontoen og velg appen for GitHub. Følg innloggingen til du er medlem av navikt.

Finner du ikke GitHub-appen i My Apps, ber du om den under **Legg til apper**.

Stegene er hentet fra [Ny i Nav](https://navikt.github.io/ny-i-nav/en-nais-device.html#tilgang-til-github). Står du fast, spør i `#github-support` på Slack.

## 2. Gi deg selv Copilot-lisens

Gå til [abonnementssiden](https://ki-utvikling.nav.no/abonnement), logg inn med Nav-kontoen og gi deg selv tilgang til GitHub Copilot Business. Lisensen er tilgjengelig for ansatte i Utvikling og Data så lenge Nav har ledige lisenser.

På [github.com/settings/copilot](https://github.com/settings/copilot) ser du om lisensen er aktiv.

Bruk Nav-lisensen. Private abonnementer og verktøy med egen API-nøkkel er ikke tillatt.

## 3. Installer Git

Copilot-appen trenger Git, og Git er ikke installert på en ny Mac. macOS installerer det for deg første gang du spør etter det:

1. Åpne Terminal. Trykk ⌘ og mellomrom, skriv «Terminal» og trykk Enter.
2. Skriv kommandoen under og trykk Enter.

   ```bash
   git --version
   ```

3. macOS spør om du vil installere kommandolinjeverktøy for utviklere. Velg å installere, godta vilkårene og vent til installasjonen er ferdig. Det kan ta noen minutter.
4. Skriv `git --version` en gang til. Får du et versjonsnummer, er Git på plass.

Får du et versjonsnummer allerede i punkt 2, har du Git fra før. Kommer det ikke noe spørsmål, skriver du `xcode-select --install` i Terminal.

## 4. Installer Copilot-appen

1. Last ned appen fra [GitHubs hurtigstart](https://docs.github.com/en/copilot/get-started/quickstart-copilot-app) og åpne den.
2. Velg **Sign in to GitHub**, og logg inn med GitHub-brukeren som har Nav-lisensen.

## 5. Installer Grillmester

1. [Legg til Grillmester-markedsplassen](https://github.com/copilot/app/launch?open=ghapp%3A%2F%2Fplugins%2Fmarketplace%2Fadd%3Fsource%3Dnavikt%252Fgrillmester)
2. [Installer Grillmester](https://github.com/copilot/app/launch?open=ghapp%3A%2F%2Fplugins%2Finstall%3Fsource%3Dgrillmester%2540grillmester)

Begge lenkene åpner **Plugins** under **Customize** i appen, med verdien ferdig utfylt. Ingenting installeres før du bekrefter.

Appen oppdaterer ikke pluginen selv. Velg **Update** samme sted når du vil ha siste versjon.

## 6. Legg til et prosjekt og slå på sandkassen

Et prosjekt er et repo du har lagt til i appen. Navs regler krever at agenter som kjører kommandoer på maskinen din, kjører i sandkasse, og sandkassen slås på for ett prosjekt om gangen.

1. Legg til repoet du skal arbeide i. Velg **File** i menylinjen og **Add from GitHub**, og finn repoet. Har du repoet på maskinen fra før, velger du **Add Local Folder or Repository**.
2. Start en økt i prosjektet og skriv:

   ```text
   /app-sandbox-setup
   ```

Skillen lager først en plan og forklarer hva som blir endret. Ingenting skrives før du bekrefter i samtalen. Endringen gjelder nye økter, så skillen kontrollerer oppsettet i en ny økt etterpå. Den bruker Python, som følger med kommandolinjeverktøyene fra steg 3.

Underveis spør den om du bygger, tester eller kjører apper lokalt. Svar ja hvis du skal bruke Los, agenten for design, med en kjørende app. Da må sandkassen slippe gjennom tilkoblinger til din egen maskin, og skillen forklarer hva det betyr for GitHub-tokenet før du bekrefter.

Nye prosjekter starter uten sandkasse. Gjør dette steget på nytt hver gang du legger til et prosjekt i appen.

## 7. Velg agent

Start en ny økt i prosjektet og velg **Los**, **Grillmester** eller **Doctor Who**.

Første gang du åpner et repo, spør appen om du stoler på det. Velg å stole på repoer du kjenner. Hopper du over spørsmålet, ber appen om godkjenning for hver handling.

Fortsett med [For designere](/designer) eller [For utviklere](/utvikler). Der står det også hvilke [MCP-servere](/mcp) du bør koble til.
