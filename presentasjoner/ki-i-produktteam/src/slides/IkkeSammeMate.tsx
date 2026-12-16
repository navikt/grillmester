import type { Slide } from "@navikt/lysark";

/** Where the story turns: what the team found out. */
function IkkeSammeMate() {
  return (
    <div className="slide slide--center">
      <p className="lead-in">Vi fant ut at</p>
      <h2 className="core">vi ikke kunne fortsette å jobbe på samme måte</h2>
    </div>
  );
}

export const ikkeSammeMate: Slide = {
  id: "ikke-samme-mate",
  title: "Vi kunne ikke fortsette å jobbe på samme måte",
  chapter: "02 Januar 2026",
  Component: IkkeSammeMate,
};
