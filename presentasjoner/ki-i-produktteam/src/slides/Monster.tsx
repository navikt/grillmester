import type { Slide } from "@navikt/lysark";
import { Glyph } from "../visuals/Glyph";
import { Patchwork } from "../visuals/Patchwork";

function Arrow() {
  return (
    <svg className="pattern__arrow" viewBox="0 0 96 32" aria-hidden="true">
      <path d="M4 16h84M74 4l14 12-14 12" />
    </svg>
  );
}

/** A codebase goes in, an agent works, and a pull request comes out. */
function Row({ ordered, says }: { ordered?: boolean; says: string }) {
  return (
    <>
      <Patchwork shape="strip" cell={70} ordered={ordered} />
      <Arrow />
      <span className="pattern__agent" aria-hidden="true" />
      <Arrow />
      <div className="card pattern__pr" aria-hidden="true">
        <span className="pattern__pr-head">
          <Glyph name="pr" />
          <span />
        </span>
        <Patchwork shape="row" cell={64} ordered={ordered} />
      </div>
      <p className="pattern__says" data-ordered={ordered ? "" : undefined}>
        {says}
      </p>
    </>
  );
}

/**
 * An agent follows the patterns it finds. Step 1 is the same agent in a
 * codebase the team has taken ownership of, and says it in words.
 */
function Monster() {
  return (
    <div className="slide">
      <h2 className="slide-title">
        Agentene følger mønstrene som ligger i appene
      </h2>
      <div className="pattern">
        <p className="pattern__head">Kodebasen</p>
        <p className="pattern__head pattern__head--agent">Agenten</p>
        <p className="pattern__head pattern__head--pr">Pull requesten</p>
        <div className="pattern__row">
          <Row says="Blanding inn, blanding ut" />
        </div>
        <div className="pattern__row" data-from={1}>
          <Row ordered says="Våre valg inn, våre valg ut" />
        </div>
      </div>
      <p
        className="slide-lead slide-lead--strong slide-lead--wide"
        data-from={1}
      >
        Ta eierskap til kodebasene, så de følger arkitekturen, teknologien og
        designet vi ønsker i teamet
      </p>
    </div>
  );
}

export const monster: Slide = {
  id: "monster",
  title: "Agentene følger mønstrene som ligger i appene",
  chapter: "04 Nå",
  steps: 1,
  Component: Monster,
};
