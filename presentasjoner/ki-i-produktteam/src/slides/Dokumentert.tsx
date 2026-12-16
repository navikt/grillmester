import type { Slide, SlideProps } from "@navikt/lysark";
import { Glyph } from "../visuals/Glyph";
import { Timeline } from "../visuals/Timeline";

/**
 * The picture of the team a last time. Step 1 draws the line that stays,
 * the one for what is written down, and then looks past today, where
 * someone leaves and someone new begins. The second question from the
 * pile of pull requests sits above, now with an answer.
 */
function Dokumentert({ step }: SlideProps) {
  return (
    <div className="slide">
      <p className="asked asked--chip">
        Hvorfor er disse valgene tatt?
        <Glyph name="check" className="asked__check" />
      </p>
      <h2 className="slide-title">
        Automatisk dokumentasjon av viktige beslutninger
      </h2>
      <Timeline
        scale="zoomed"
        leavers
        agents
        docs={step >= 1}
        ahead={step >= 1}
        label="Illustrasjon: den samme tidslinja. Fra august 2026 går en ny linje under: ADR og domeneterminologi i repoene. Den fortsetter når én slutter og en ny begynner."
      />
      <p
        className="slide-lead slide-lead--strong slide-lead--wide"
        data-from={1}
      >
        Når noen slutter eller begynner, er de viktige tingene dokumentert, for
        både mennesker og agenter
      </p>
    </div>
  );
}

export const dokumentert: Slide = {
  id: "dokumentert",
  title: "Automatisk dokumentasjon av viktige beslutninger",
  chapter: "04 Nå",
  steps: 1,
  Component: Dokumentert,
};
