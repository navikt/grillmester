import type { Slide, SlideProps } from "@navikt/lysark";
import { Timeline } from "../visuals/Timeline";

/**
 * The team since 2021, one line per person. Step 1 marks where people
 * left, and says what went with them and what changed each time.
 */
function Folk({ step }: SlideProps) {
  return (
    <div className="slide">
      <div className="title-row">
        <h2 className="slide-title">
          Mange ulike designere, mange ulike utviklere
        </h2>
        <p className="tag">Illustrasjon</p>
      </div>
      <Timeline
        scale="wide"
        leavers={step >= 1}
        label="Illustrasjon: en tidslinje fra 2021 til 2026 med én linje per person i teamet. Mange begynner og slutter underveis."
      />
      <ul className="notes">
        <li data-from={1}>
          <span className="notes__mark notes__mark--left" aria-hidden="true" />
          Kunnskap har bodd hos enkeltpersoner som har forlatt teamet
        </li>
        <li data-from={1}>
          <span
            className="notes__mark notes__mark--person"
            aria-hidden="true"
          />
          Måten vi jobbet på avhang av hvem som var i teamet
        </li>
      </ul>
    </div>
  );
}

export const folk: Slide = {
  id: "folk",
  title: "Mange ulike designere, mange ulike utviklere",
  chapter: "01 Før agentisk utvikling",
  steps: 1,
  Component: Folk,
};
