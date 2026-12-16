import type { Slide } from "@navikt/lysark";

/** What the team wanted more of: the what and the how. */
function HvaOgHvordan() {
  return (
    <div className="slide slide--center">
      <p className="lead-in">Vi ønsket å ta mer eierskap som team til</p>
      <p className="own__line">
        <strong>hva</strong> som skal løses
      </p>
      <p className="own__line">
        og <strong>hvordan</strong> det skal løses
      </p>
    </div>
  );
}

export const hvaOgHvordan: Slide = {
  id: "hva-og-hvordan",
  title: "Mer eierskap som team til hva og hvordan",
  chapter: "03 Vi endrer arbeidsmåte",
  Component: HvaOgHvordan,
};
