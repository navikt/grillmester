import type { Slide } from "@navikt/lysark";
import { Glyph } from "../visuals/Glyph";

const DECISION = "ADR-0004";

/**
 * Merged pull requests in navikt/esyfo-narmesteleder, October 2026. The
 * title is the text before the reference to the decision.
 */
const CHANGES = [
  {
    number: 658,
    title: "refactor: Aareg-feil som resultater i stedet for exceptions",
    reference: "(ADR-0004-pilot)",
    merged: "8. okt",
  },
  {
    number: 691,
    title: "refactor: Ereg-feil som resultater i stedet for exceptions",
    reference: "(ADR-0004)",
    merged: "12. okt",
  },
  {
    number: 696,
    title: "refactor: PDL-oppslag av én person som resultater",
    reference: "(ADR-0004)",
    merged: "13. okt",
  },
  {
    number: 697,
    title: "refactor: PDL-bolkoppslag som resultater",
    reference: "(ADR-0004)",
    merged: "15. okt",
  },
];

/**
 * One decision and the pull requests that followed it. The second
 * question from the pile sits above, now with an answer.
 */
function PrFolger() {
  return (
    <div className="slide">
      <p className="asked asked--chip">
        Hvorfor er disse valgene tatt?
        <Glyph name="check" className="asked__check" />
      </p>
      <h2 className="slide-title">PR-ene viser til beslutningen</h2>
      <div className="trace">
        <p className="trace__root">
          <Glyph name="file" />
          <code>{DECISION}</code>
          Feil fra eksterne systemer er resultater, ikke exceptions
        </p>
        <ol className="trace__list">
          {CHANGES.map((change) => (
            <li key={change.number}>
              <Glyph name="pr" />
              <span className="trace__title">
                {change.title} <mark>{change.reference}</mark>
              </span>
              <code>#{change.number}</code>
              <span className="trace__date">{change.merged}</span>
            </li>
          ))}
          <li className="trace__more">og fire til, den siste 16. oktober</li>
        </ol>
      </div>
      <p className="slide-lead slide-lead--strong slide-lead--wide">
        Endringene følger vår ønskede måte å jobbe på
      </p>
    </div>
  );
}

export const prFolger: Slide = {
  id: "pr-folger",
  title: "PR-ene viser til beslutningen",
  chapter: "04 Nå",
  Component: PrFolger,
};
