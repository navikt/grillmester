import type { Slide } from "@navikt/lysark";

/**
 * The skill itself, as an editor window: the whole file as it stood in
 * mattpocock/skills (MIT) in March 2026, before it was split up. Beside it,
 * who wrote it. The rest is said out loud.
 */
function GrillMe() {
  return (
    <div className="slide">
      <h2 className="slide-title slide-title--wide">
        grill-me: agenten spør, du bestemmer
      </h2>
      <div className="origin">
        <figure className="editor grill">
          <figcaption className="editor__bar">
            <span className="editor__dots" aria-hidden="true" />
            mattpocock/skills · grill-me/SKILL.md · mars 2026
          </figcaption>
          <div className="editor__body" lang="en">
            <blockquote className="editor__quote">
              <p className="editor__line">
                Interview me relentlessly about every aspect of this plan until
                we reach a shared understanding. Walk down each branch of the
                design tree, resolving dependencies between decisions
                one-by-one. For each question, provide your recommended answer.
              </p>
              <p className="editor__line">Ask the questions one at a time.</p>
              <p className="editor__line">
                If a question can be answered by exploring the codebase, explore
                the codebase instead.
              </p>
            </blockquote>
          </div>
        </figure>
        <div className="person">
          <h3 className="person__name">Matt Pocock</h3>
          <ul className="chips chips--small">
            <li>Total TypeScript</li>
            <li>AI Hero</li>
            <li>mattpocock/skills</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export const grillMe: Slide = {
  id: "grill-me",
  title: "Matt Pocock og grill-me",
  chapter: "03 Vi endrer arbeidsmåte",
  Component: GrillMe,
};
