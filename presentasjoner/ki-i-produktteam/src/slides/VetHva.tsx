import type { Slide } from "@navikt/lysark";
import { Flow } from "../visuals/Flow";
import { Glyph } from "../visuals/Glyph";

/**
 * Why the team knows what a pull request is for before it comes: they took
 * part in everything that led up to it. The question from the pile of pull
 * requests sits above, now with an answer.
 */
function VetHva() {
  return (
    <div className="slide">
      <p className="asked asked--chip">
        Hva gjør denne endringen?
        <Glyph name="check" className="asked__check" />
      </p>
      <h2 className="slide-title">
        Før PR-en kommer, vet teamet hva den skal løse
      </h2>
      <p className="slide-lead slide-lead--strong">
        Fordi de har vært med på å
      </p>
      <Flow
        steps={[
          {
            id: "grille",
            label: "grille beslutningene",
            actors: ["team", "ki"],
          },
          { id: "design", label: "lage design", actors: ["team", "ki"] },
          { id: "oppgave", label: "lage oppgaven", actors: ["team", "ki"] },
        ]}
      />
    </div>
  );
}

export const vetHva: Slide = {
  id: "vet-hva",
  title: "Før PR-en kommer, vet teamet hva den skal løse",
  chapter: "04 Nå",
  Component: VetHva,
};
