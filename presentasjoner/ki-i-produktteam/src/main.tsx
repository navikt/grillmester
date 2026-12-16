import { startDeck } from "@navikt/lysark";
import { slides } from "./slides";
import "./theme.css";

startDeck({
  id: "ki-i-produktteam",
  title: "KI i produktteam",
  slides,
  styles: [
    { id: "natt", name: "Natt" },
    { id: "dag", name: "Dag" },
    { id: "papir", name: "Papir" },
  ],
  print: { style: "papir" },
});
