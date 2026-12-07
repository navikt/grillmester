# Når noe ikke virker

## Appen starter ikke i nettleserfanen

Designer-agenten sier hva som stopper. Dette er de vanligste årsakene:

- Node.js mangler. Installer gjeldende LTS-versjon fra [nodejs.org](https://nodejs.org), og start Copilot-appen på nytt.
- Sandkassen stopper tilkoblinger til din egen maskin. Kjør `/app-sandbox-setup` for prosjektet og svar at du kjører apper lokalt. Endringen gjelder nye økter.
- Appen henter pakker som krever innlogging. Be en utvikler på teamet om hjelp til å sette opp tilgangen.

Kan appen ikke startes, tilbyr agenten å bygge en liten Aksel-app av delen du pekte på. Finnes det en publisert demo med testdata, kan agenten åpne den i stedet, men forslag vises ikke der.

## Designer-agenten finner ikke Figma

Sjekk at [Figma-serveren](/mcp#figma) står under **Installed** og er slått på. Står den ikke der, velger du **Update** ved Grillmester under **Plugins**. Viser appen Figma som tilkoblet, velger du Figma-integrasjonen i meldingen og prøver igjen.

## En skill mangler eller er utdatert

Appen oppdaterer ikke pluginen selv. Velg **Customize**, så **Plugins**, og trykk **Update**.

Hjelper ikke det, kjører du `/doctor`. Den leser oppsettet uten å endre noe, og viser hvor skillen hentes fra. En eldre kopi av en skill i repoet eller i hjemmemappen din kan skygge for den i pluginen.

## Appen ber om godkjenning for hver handling

Du har hoppet over spørsmålet om å stole på repoet. Velg å stole på repoer du kjenner.

## Grillmester på Windows

Grillmester er bare prøvd på Mac. Copilot-appen og sandkassen finnes for Windows, men to deler av Grillmester virker ikke der i dag:

- `/app-sandbox-setup` er skrevet for macOS.
- Hjelperen som starter apper for Designer-agenten, stopper med en feilmelding på Windows. Da får du ikke forslag i en kjørende app.

Samtale, Figma og de andre skillsene er ikke bundet til Mac, men er ikke prøvd på Windows. Snarveien for Pick & Polish er Ctrl+Shift+C på Windows og Linux.

## Finner du ikke svaret?

[Opprett et issue](https://github.com/navikt/grillmester/issues/new/choose), og beskriv hva du gjorde og hva som skjedde. Issuene er offentlige, så ikke legg hemmeligheter eller personopplysninger i dem.

Spørsmål om Copilot i Nav kan du stille i `#ki-produktutvikling-diskusjon` på Slack.
