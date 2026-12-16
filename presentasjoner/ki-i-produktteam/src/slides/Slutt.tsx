import { QrCode, type Slide } from "@navikt/lysark";

const GRILLMESTER = "https://github.com/navikt/grillmester";

/**
 * The last slide, up through the questions: the question from the title
 * slide with the three answers of the talk, and a code for Grillmester.
 */
function Slutt() {
  return (
    <div className="slide">
      <div className="ending">
        <div className="ending__text">
          <h2 className="slide-title">
            Hvordan beholder vi
            <br />
            <span className="shared">eierskapet</span> til
            <br />
            produktene våre?
          </h2>
          <ol className="exchange">
            <li className="exchange__row">
              <span
                className="exchange__who exchange__who--team"
                aria-hidden="true"
              />
              <p>Grill oppgaven sammen, før kode eller design</p>
            </li>
            <li className="exchange__row">
              <span
                className="exchange__who exchange__who--file"
                aria-hidden="true"
              />
              <p>Skriv ned beslutninger og domenespråk</p>
            </li>
            <li className="exchange__row">
              <span
                className="exchange__who exchange__who--code"
                aria-hidden="true"
              />
              <p>Ta eierskap til kodebasene</p>
            </li>
          </ol>
        </div>
        <figure className="ending__link">
          <QrCode
            text={GRILLMESTER}
            size={360}
            label="Lenke til navikt/grillmester på GitHub"
          />
          <figcaption>
            <code>github.com/navikt/grillmester</code>
          </figcaption>
          <p className="ending__credit">Bygger på mattpocock/skills (MIT)</p>
        </figure>
      </div>
    </div>
  );
}

export const slutt: Slide = {
  id: "slutt",
  title: "Hvordan beholder vi eierskapet til produktene våre?",
  Component: Slutt,
};
