# For designere

Designer-agenten åpner appen din i en nettleserfane ved siden av samtalen. Du peker på det du vil endre og skriver hva du ønsker. Forslaget lages med appens egne komponenter og vises i samme fane. Det lages i en kopi av appen, så den ekte appen står urørt.

## Dette trenger du i tillegg

Gjør først [Sett opp Copilot-appen](/oppsett). Som designer trenger du dette i tillegg:

- Node.js 18 eller nyere, som agenten bruker for å starte apper. Installer gjeldende LTS-versjon fra [nodejs.org](https://nodejs.org), og start Copilot-appen på nytt etterpå.
- [Figma-serveren](/mcp#figma), som lar agenten lese og lage Figma-skisser.
- [Aksel-serveren](/mcp#aksel), som gir agenten oppslag i komponenter, tokens og ikoner.

Figma og Aksel er MCP-servere. [MCP-servere](/mcp#koble-til-en-server-i-copilot-appen) viser steg for steg hvordan du legger dem til i appen.

## Første økt

1. Åpne prosjektet med appen du vil arbeide med. Har du ikke lagt det til ennå, gjør du [steg 6 i oppsettet](/oppsett#_6-legg-til-et-prosjekt-og-sla-pa-sandkassen) for det først.
2. Start en økt med **Designer**, og skriv «Kjør demoen». Agenten lager en kopi av appen, starter den med testdata og åpner den i nettleserfanen.
3. Trykk ⌘⇧C, eller **Pick & Polish** i fanen, og klikk på det du vil endre. Hold Shift for å velge et område.
4. Skriv ønsket i samtalen, for eksempel «gjør feilmeldingen kortere og flytt den over knappen».
5. Se forslaget i samme fane. Appen i repoet er ikke endret.

Be om justeringer til du er fornøyd. En liten justering gir ikke nye varianter eller en ny runde med spørsmål.

Du trenger ikke kunne navn på skills. Beskriv hva du vil ha, så velger agenten metode selv. Under står det hva du kan skrive i hver situasjon.

## Se flere retninger

Be om to eller tre retninger når du står foran et valg. Hver retning får sin egen fane, ved siden av dagens app. Når du har valgt, tar agenten bort de andre. Skriv for eksempel:

> Utforsk tre tydelig forskjellige måter å hjelpe brukeren videre etter denne feilen. Bruk Aksel-prinsipper, vis tradeoffs og anbefal én retning.

Vil du se før og etter, ber du om dagens app i en egen fane:

> Vis dagens app i en egen fane, så jeg kan sammenligne.

## Start uten en app

Har du en idé som ikke hører hjemme i en eksisterende app, beskriver du den. Agenten bygger en liten app med ekte Aksel-komponenter og viser den på samme måte. Skriv for eksempel:

> Jeg har en idé til en ny oversiktsside. Lag en skisse med Aksel-komponenter.

Vil du leke fritt uten Aksel-regler, sier du det. Da lager agenten vanlige HTML-filer, og det virker også uten Node.js. Resultatet må bearbeides før det kan inn i en Nav-tjeneste.

> Jeg vil leke fritt uten Aksel. Lag tre helt ulike forsider for denne ideen.

## Arbeid i Figma

Figma kan være arbeidsflaten fra start, eller stedet der et forslag ender. Lim inn lenken til Figma-fila og si hva agenten skal gjøre der. Vil du starte i Figma, skriver du for eksempel:

> Bygg videre på skissen i denne Figma-fila: (lenke til fila)

Vil du ha et forslag fra appen over i Figma:

> Lag forslaget som redigerbart design i denne Figma-fila: (lenke til fila)

Med skrivetilgang bruker agenten redigerbare Aksel-komponenter. Uten skrivetilgang lager den et utkast, og Figma-fila står urørt. Overføringen skjer én gang, så endringer du gjør i Figma etterpå, kommer ikke tilbake til forslaget i appen.

## Få flere øyne på designet

Agenten kan sette sammen et panel som vurderer design, flyt eller tekst fra hvert sitt ståsted, for eksempel UX, innholdsdesign og universell utforming. Si hvem du vil ha med, og hva de skal vurdere:

> Sett sammen et panel med en UX-ekspert, en innholdsdesigner og en UU-ekspert, og la dem vurdere denne siden. Vis hvor de er uenige.

Du kan også be om syntetiske personas. De er hypoteser og erstatter ikke brukerinnsikt.

> Lag tre syntetiske personas som kan komme til å bruke denne siden, og la dem gå gjennom flyten hver for seg.

## Hva gjør du med forslaget?

Forslagene er skisser til bruk og kast. De lages i en kopi av appen, og den ekte appen endres ikke før du ber om det. Du velger selv hva som skjer videre:

| Du vil | Slik gjør du |
| --- | --- |
| forkaste forslaget | Ingenting. Kopien ryddes bort når demoen stoppes. |
| ta vare på det | Skriv for eksempel «Behold dette forslaget i en designmappe i prosjektet». Agenten lagrer endringene med en kort oppsummering av hva du ville løse, hva du valgte og hva som gjenstår. |
| ha det i Figma | Be om redigerbart design i en Figma-fil. Se [Arbeid i Figma](#arbeid-i-figma). |
| få det inn i appen | Skriv for eksempel «Implementer dette i repoet og lag en pull request». Agenten gjør endringen i den ekte appen, og teamet kan se over den før den går ut. |

## Bare testdata i nettleserfanen

Når du peker på noe, eller agenten leser siden, sendes sidens tekst, HTML og adresse til modellen. Åpne bare demoer med syntetiske data og offentlige sider i fanen. Ikke logg inn i tjenester med ekte brukerdata der.
