import type { Slide } from "@navikt/lysark";

/** The question of the talk, asked about the years before. Step 1 answers it. */
function Eie() {
  return (
    <div className="slide slide--center">
      <h2 className="question">
        Hvordan har vi egentlig greid å forvalte og eie alt dette?
      </h2>
      <div className="answer" data-from={1}>
        <p className="slide-lead slide-lead--strong">
          Til dels har vi ikke greid det.
        </p>
        <ul className="chips chips--risk">
          <li>Teknisk gjeld</li>
          <li>Designgjeld</li>
          <li>Sårbarheter</li>
          <li>Masse vi aldri har tid til å ta tak i</li>
        </ul>
      </div>
    </div>
  );
}

export const eie: Slide = {
  id: "eie",
  title: "Hvordan har vi greid å forvalte og eie alt dette?",
  chapter: "01 Før agentisk utvikling",
  steps: 1,
  Component: Eie,
};
