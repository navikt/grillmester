import type { Slide } from "@navikt/lysark";
import { Patchwork } from "../visuals/Patchwork";

/** What people have stood for, two and two against each other. */
const PAIRS = [
  { id: "flyt", one: "Asynk og Kafka", other: "Bare API og synk" },
  { id: "next", one: "Vil ha Next.js", other: "Hater Next.js" },
  { id: "stil", one: "Funksjonelt", other: "Ikke funksjonelt" },
  { id: "rammeverk", one: "Spring", other: "Ktor" },
  { id: "data", one: "Ren SQL", other: "Exposed" },
  { id: "design", one: "Kun bruk av Aksel", other: "Custom komponenter" },
];

/**
 * The preferences people brought with them, and what the codebases
 * became: a little of everything.
 */
function Preferanser() {
  return (
    <div className="slide">
      <h2 className="slide-title">De fleste med sine preferanser</h2>
      <div className="clash">
        <ul className="pairs">
          {PAIRS.map((pair) => (
            <li key={pair.id}>
              <span className="pairs__side pairs__side--one">{pair.one}</span>
              <span className="pairs__vs">vs</span>
              <span className="pairs__side">{pair.other}</span>
            </li>
          ))}
        </ul>
        <Patchwork
          shape="wall"
          label="En kodebase som et lappeteppe: Kafka, API, Next.js, Spring, Ktor, Exposed og SQL om hverandre."
        />
      </div>
      <p className="slide-lead slide-lead--strong slide-lead--wide">
        Kodebasene og produktene våre består av en blanding av alt dette
      </p>
    </div>
  );
}

export const preferanser: Slide = {
  id: "preferanser",
  title: "De fleste med sine preferanser",
  chapter: "01 Før agentisk utvikling",
  Component: Preferanser,
};
