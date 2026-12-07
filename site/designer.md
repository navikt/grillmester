# For designere

Designer-agenten åpner appen din i en nettleserfane ved siden av samtalen. Du peker på det du vil endre og skriver hva du ønsker. Forslaget lages med appens egne komponenter og vises i samme fane. Det lages i en kopi av appen, så prosjektet til utviklerne står urørt.

## Dette trenger du i tillegg

Gjør først [Sett opp Copilot-appen](/oppsett). Som designer trenger du to ting til:

- Node.js 18 eller nyere, som agenten bruker for å starte apper. Installer gjeldende LTS-versjon fra [nodejs.org](https://nodejs.org), og start Copilot-appen på nytt etterpå.
- [Figma-serveren](/mcp#figma), hvis agenten skal lese eller lage Figma-skisser.

## Første økt

1. Åpne prosjektet med appen du vil arbeide med. Har du ikke lagt det til ennå, gjør du [steg 6 i oppsettet](/oppsett#_6-legg-til-et-prosjekt-og-sla-pa-sandkassen) for det først.
2. Start en økt med **Designer**, og skriv «Kjør demoen». Agenten lager en kopi av appen, starter den med testdata og åpner den i nettleserfanen.
3. Trykk ⌘⇧C, eller **Pick & Polish** i fanen, og klikk på det du vil endre. Hold Shift for å velge et område.
4. Skriv ønsket i samtalen, for eksempel «gjør feilmeldingen kortere og flytt den over knappen».
5. Se forslaget i samme fane. Appen i repoet er ikke endret.

Be om justeringer til du er fornøyd. En liten justering gir ikke nye varianter eller en ny runde med spørsmål.

## Se flere retninger

Be om to eller tre retninger når du står foran et valg. Hver retning får sin egen fane, ved siden av dagens app. Når du har valgt, tar agenten bort de andre.

Vil du se før og etter, ber du om dagens app i en egen fane.

## Start uten en app

Har du en idé som ikke hører hjemme i en eksisterende app, beskriver du den. Agenten bygger en liten app med ekte Aksel-komponenter og viser den på samme måte.

Vil du leke fritt uten Aksel-regler, sier du det. Da lager agenten vanlige HTML-filer, og det virker også uten Node.js. Resultatet må bearbeides før det kan inn i en Nav-tjeneste.

## Arbeid i Figma

Figma kan være arbeidsflaten fra start, eller stedet der et forslag ender. Lim inn lenken til Figma-fila og be agenten bygge videre der.

Med skrivetilgang bruker agenten redigerbare Aksel-komponenter. Uten skrivetilgang lager den et utkast, og Figma-fila står urørt. Overføringen skjer én gang, så endringer du gjør i Figma etterpå, kommer ikke tilbake til forslaget i appen.

## Få flere øyne på designet

Agenten kan sette sammen et panel som vurderer design, flyt eller tekst fra hvert sitt ståsted, for eksempel UX, innholdsdesign og universell utforming. Du kan også be om syntetiske personas. De er hypoteser og erstatter ikke brukerinnsikt.

## Behold forslaget eller gi det videre

Et forslag er midlertidig. Si fra når du vil beholde det, og hvor det skal ligge. Da lagres endringene som en patch-fil sammen med en kort brief. Briefen beskriver designspørsmålet, retningen du valgte, hva som er endret og hva som gjenstår, så en utvikler kan bygge videre.

Agenten endrer ikke selve prosjektet før du sier uttrykkelig at det skal endres, for eksempel «implementer dette i repoet». Prosjektet er utviklernes, så avtal det med dem.

## Dette kan du be om

Du trenger ikke kunne navn på skills. Beskriv hva du vil ha, så velger agenten metode selv.

- «Kjør demoen»
- «Utforsk tre tydelig forskjellige måter å hjelpe brukeren videre etter denne feilen. Bruk Aksel-prinsipper, vis tradeoffs og anbefal én retning.»
- «Vis dagens app i en egen fane, så jeg kan sammenligne»
- «Gjør teksten i dette varselet kortere og tydeligere»
- «Sett sammen et panel med en UX-ekspert, en innholdsdesigner og en UU-ekspert, og la dem vurdere denne siden»
- «Jeg har en idé til en ny oversiktsside. Lag en skisse med Aksel-komponenter»
- «Bygg videre på forslaget i denne Figma-fila»
- «Behold dette forslaget»

## Bare testdata i nettleserfanen

Når du peker på noe, eller agenten leser siden, sendes sidens tekst, HTML og adresse til modellen. Åpne bare demoer med syntetiske data og offentlige sider i fanen. Ikke logg inn i tjenester med ekte brukerdata der.
