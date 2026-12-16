# Presentasjoner

Foredrag om Grillmester, laget med [Lysark](https://github.com/navikt/lysark).
De bygges sammen med nettstedet og ligger på GitHub Pages:

| Foredrag | Adresse |
| --- | --- |
| KI i produktteam | <https://navikt.github.io/grillmester/presentasjoner/ki-i-produktteam/> |
| Design med GitHub Copilot | <https://navikt.github.io/grillmester/presentasjoner/design-og-ki/> |

«Design med GitHub Copilot» finnes også som en side du ruller gjennom:
`design-og-ki/rull.html`.

Alt på lysbildene er offentlig. Bruk testdata i skjermbilder, og ta ikke med
personopplysninger eller interne lenker.

## Kjøre lokalt

`@navikt/lysark` hentes fra GitHub Packages, så `NPM_AUTH_TOKEN` må være et
token med `read:packages`, som for andre `@navikt`-pakker.

```bash
cd presentasjoner
pnpm install
pnpm --filter ki-i-produktteam dev
```

`pnpm --filter <navn> build` bygger til `<navn>/dist`, og
`pnpm --filter <navn> preview` viser den bygde versjonen uten nett. Det er
tryggest før et foredrag.

## Lage lysbilder med GitHub Copilot

[`AGENTS.md`](AGENTS.md) forteller Copilot hvordan lysbildene er bygd, hvordan
den ser på dem, og hvordan kommentarene tas. Trykk K mens `pnpm dev` kjører,
klikk der noe skal endres, og skriv en kommentar. Be så Copilot ta
kommentarene.

## Ny presentasjon

```bash
cd presentasjoner
pnpm create @navikt/lysark <navn> --tittel "Tittel"
pnpm install
```

Mappenavnet blir id-en og adressen til presentasjonen. Workflowen `Site`
bygger alle mappene her og legger dem under
`/grillmester/presentasjoner/<navn>/`.
