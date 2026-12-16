import type { Slide } from "@navikt/lysark";
import { IssueCard, IssueSection } from "../visuals/IssueCard";

/** The headings in the issue that are not written out on the card. */
const MORE = ["Hvorfor", "Åpne spørsmål", "Skisse"];

/**
 * Two real issues in navikt/dialogmote-frontend, eight months apart. Step 1
 * brings the one the team made together, with the user story in full.
 */
function IssueForEtter() {
  return (
    <div className="slide">
      <h2 className="slide-title">
        Så lager vi oppgaver <span className="shared">sammen</span>
      </h2>
      <div className="issues">
        <div className="issues__column issues__before">
          <p className="issues__label">Februar</p>
          <IssueCard
            title="Legg til informasjon i møtebehovskjema for arbeidsgiver om journalføring"
            meta="#1597"
          >
            <p className="issue__text">TODO: … oppdaterer beskrivelse</p>
          </IssueCard>
        </div>
        <div className="issues__column" data-from={1}>
          <p className="issues__label issues__label--after">Oktober</p>
          <IssueCard
            className="issues__after"
            title="Dialogmøte 1 forklart for den sykmeldte, med hjelp til å forberede seg"
            meta="#2089"
          >
            <IssueSection heading="Brukerhistorie">
              <p className="issue__text issue__story">
                <span>Som</span> sykmeldt ansatt <span>ønsker jeg</span> å vite
                hva dialogmøte 1 er, når lederen skal kalle meg inn, hva jeg har
                rett og plikt til, og hvordan jeg kan forberede meg,{" "}
                <span>slik at</span> jeg vet hva som gjelder for meg, er trygg
                på hva jeg vil dele og ikke dele, og møter forberedt.
              </p>
            </IssueSection>
            <IssueSection heading="Hypotese og måling">
              <p className="issue__text issue__story">
                <span>Vi ser at det virker når</span> flere første planer blir
                oppdatert sammen med den ansatte rundt uke 7 …
              </p>
            </IssueSection>
            <p className="issue__more">
              {MORE.map((heading) => (
                <span key={heading}>{heading}</span>
              ))}
            </p>
          </IssueCard>
        </div>
      </div>
    </div>
  );
}

export const issueForEtter: Slide = {
  id: "issue-for-etter",
  title: "Så lager vi oppgaver sammen",
  chapter: "04 Nå",
  steps: 1,
  Component: IssueForEtter,
};
