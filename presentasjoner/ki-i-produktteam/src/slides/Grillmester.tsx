import type { Slide } from "@navikt/lysark";
import picture from "../assets/grillmester.jpg";

/**
 * Grillmester as a poster. The picture is the one in the repository, and
 * the slide borrows its two colours so the text sits in the drawing.
 */
function Grillmester() {
  return (
    <div className="slide poster">
      <img
        className="poster__picture"
        src={picture}
        alt="En robot med kokkehatt står ved en grill der det ligger dokumenter og diagrammer."
        width={1920}
        height={960}
      />
      <div className="poster__text">
        <h2 className="poster__title">Grillmester</h2>
        <p className="poster__lead">
          Sterkt inspirert av skillsene til Matt Pocock, men tilpasset
          produktteam i Nav, med GitHub Copilot.
        </p>
      </div>
      <p className="poster__foot">
        <code>github.com/navikt/grillmester</code>
      </p>
    </div>
  );
}

export const grillmester: Slide = {
  id: "grillmester",
  title: "Grillmester",
  chapter: "03 Vi endrer arbeidsmåte",
  Component: Grillmester,
};
