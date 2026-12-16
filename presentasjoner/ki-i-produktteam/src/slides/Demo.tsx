import type { Slide } from "@navikt/lysark";
import { useState } from "react";
import { Flow } from "../visuals/Flow";

const APP = "https://demo.ekstern.dev.nav.no/syk/aktivitetskrav";

/** What is pasted into Copilot to start the demo. */
const PROMPT =
  '/grilling Juleverksted! Siden "Din aktivitetsplikt" er nå litt trist og grå, og handler stort sett bare om plikt. Hvilke grep kan vi ta for å få brukeren maksimalt i julestemning? Dette skal kun være lokalt og i demo, ikke i prod.';

/**
 * What the live demo holds, shown before switching to Copilot: first we
 * grill a task together, then we make a design together. The prompt that
 * starts it can be copied from the slide.
 */
function Demo() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(PROMPT);
    setCopied(true);
  }

  return (
    <div className="slide slide--center">
      <h2 className="slide-title">Demo</h2>
      <p className="slide-lead slide-lead--wide">
        Juleverksted ·{" "}
        <a className="demo__link" href={APP} target="_blank" rel="noreferrer">
          demo.ekstern.dev.nav.no/syk/aktivitetskrav
        </a>
      </p>
      <Flow
        steps={[
          {
            id: "grilling",
            label: "Vi griller sammen",
            actors: ["team", "ki"],
          },
          {
            id: "design",
            label: "Vi lager design sammen",
            actors: ["team", "ki"],
          },
        ]}
      />
      <figure className="editor demo__prompt">
        <figcaption className="editor__bar">
          <span className="editor__dots" aria-hidden="true" />
          Copilot
          <button type="button" className="demo__copy" onClick={copy}>
            {copied ? "Kopiert" : "Kopier"}
          </button>
        </figcaption>
        <p className="demo__text">{PROMPT}</p>
      </figure>
    </div>
  );
}

export const demo: Slide = {
  id: "demo",
  title: "Demo",
  Component: Demo,
};
