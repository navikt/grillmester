import type { Slide } from "@navikt/lysark";
import { PrStack } from "../visuals/PrStack";

/**
 * Step 1 lets the pile grow until it runs off the slide. Step 2 is the two
 * questions there was no longer time to ask.
 */
function PrHaug() {
  return (
    <div className="slide">
      <div className="title-row">
        <h2 className="slide-title">Store og mange endringer</h2>
        <p className="tag">Illustrasjon</p>
      </div>
      <div className="pile">
        <PrStack
          groups={[3, 15]}
          label="Illustrasjon: pull requests med tusenvis av endrede linjer hoper seg opp til de renner over kanten."
        />
        <p className="asked pile__asked pile__asked--what" data-from={2}>
          Hva gjør denne endringen?
        </p>
        <p className="asked pile__asked pile__asked--why" data-from={2}>
          Hvorfor er disse valgene tatt?
        </p>
      </div>
    </div>
  );
}

export const prHaug: Slide = {
  id: "pr-haug",
  title: "Store og mange endringer",
  chapter: "02 Januar 2026",
  steps: 2,
  Component: PrHaug,
};
