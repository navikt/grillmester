import type { Slide } from "@navikt/lysark";
import { Timeline } from "../visuals/Timeline";

/**
 * The same picture as before, with room for 2026 and a mark in January.
 * Step 1 is what stayed the same, and the one thing that changed.
 */
function Januar() {
  return (
    <div className="slide">
      <h2 className="slide-title slide-title--wide">
        Januar 2026: agentisk utvikling
      </h2>
      <Timeline
        scale="zoomed"
        leavers
        agents
        label="Illustrasjon: den samme tidslinja, der 2026 har fått mer plass. Et merke i januar 2026 viser når agentene kom."
      />
      <ul className="chips" data-from={1}>
        <li>Samme kodebaser</li>
        <li>Samme design</li>
        <li>Samme måte å jobbe på</li>
      </ul>
      <ul className="notes">
        <li data-from={1}>
          <span className="notes__mark notes__mark--agent" aria-hidden="true" />
          Men med utviklere som kunne lage pull requests mye fortere
        </li>
      </ul>
    </div>
  );
}

export const januar: Slide = {
  id: "januar",
  title: "Januar 2026: agentisk utvikling",
  chapter: "02 Januar 2026",
  steps: 1,
  Component: Januar,
};
