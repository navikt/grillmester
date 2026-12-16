# Presentasjonene

Hver mappe her er en presentasjon laget med Lysark (`@navikt/lysark`).
Lysbildene er React-komponenter på en fast scene på 1920 × 1080 piksler, som
motoren skalerer til vinduet. Mål og plasser derfor alt i piksler for den
scenen.

Alt her publiseres på GitHub Pages. Bruk testdata i skjermbilder, og ta ikke
med personopplysninger eller interne lenker. Et nytt bilde skal føres i
`PROVENANCE.md` med hvor det kommer fra.

## Slik er en presentasjon bygd

- `startDeck` starter decken med tittel, lysbilder, rom, stiler og utskrift.
  Den kalles i `src/main.tsx`.
- Lysbildene ligger i `src/slides/`, ett per fil, i rekkefølge i
  `src/slides/index.ts`.
- `design-og-ki` er bygd annerledes: kapitlene står i `chapters` i
  `src/kart.jsx`, `Kart` tegner dem, og `src/visning.jsx` gjør dem til
  lysbilder. `rull.html` viser det samme kartet som en side du ruller
  gjennom.
- Et lysbilde er et objekt med `id`, `title` og `Component`. `id` står i
  adressen, så bruk små bokstaver, tall og bindestrek.
- Byggesteg: sett `steps` på lysbildet, og `data-from="2"` eller
  `<Reveal at={2}>` på det som skal komme på steg 2.
- Alt motoren kan, står i `node_modules/@navikt/lysark/README.md` i mappen
  til presentasjonen. Les den før du bruker noe decken ikke bruker fra før.

## Se på lysbildene

Kjør `pnpm --filter <navn> dev` i denne mappen. Decken kjører da på
adressen Vite skriver ut, vanligvis <http://localhost:5173/>. `#/<id>` åpner
et lysbilde, og `#/<id>/2` åpner det på steg 2. `?stil=dag` velger stil, og
`?print` viser alle lysbildene med alle steg. Se på lysbildet du har endret,
i hvert steg, før du sier at det er ferdig. I `design-og-ki` skal også
`/rull.html` se riktig ut.

## Kommentarer

Den som lager presentasjonen, kommenterer med K mens
`pnpm --filter <navn> dev` kjører. Kommentarene ligger i
`<navn>/.local-notes/kommentarer.json`. Når du blir bedt om å ta
kommentarene:

1. Ta dem som har `"status": "open"`. `page` er `id`-en til lysbildet,
   `step` er steget, og `target`, `x` og `y` viser hvor på scenen det ble
   klikket.
2. Rett lysbildet.
3. Sett `status` til `fixed`, og skriv kort i `reply` hva du gjorde, eller
   hvorfor du lot det være. Endre ikke de andre feltene.

## Før du er ferdig

Kjør `pnpm --filter <navn> build`, og `pnpm --filter <navn> typecheck` der
presentasjonen har det. Begge skal gå gjennom.
