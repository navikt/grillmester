import type { Slide } from "@navikt/lysark";

const YEARS = [2021, 2022, 2023, 2024, 2025, 2026];

/**
 * The title. It stays up while people join the call. The years along the
 * bottom are the stretch of time the talk walks through.
 */
function Forside() {
  return (
    <div className="slide slide--center">
      <h1 className="slide-display">
        KI i <span className="shared">produktteam</span>
      </h1>
      <p className="slide-lead slide-lead--strong">
        Hvordan beholder vi eierskapet til produktene våre?
      </p>
      <p className="slide-hint">Audun Sørheim · team eSyfo</p>
      <ol className="cover-years" aria-hidden="true">
        {YEARS.map((year) => (
          <li key={year}>{year}</li>
        ))}
      </ol>
    </div>
  );
}

export const forside: Slide = {
  id: "forside",
  title: "KI i produktteam",
  Component: Forside,
};
