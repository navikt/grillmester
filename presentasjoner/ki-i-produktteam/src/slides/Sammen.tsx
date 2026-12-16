import type { Slide } from "@navikt/lysark";
import { Session } from "../visuals/Session";

/**
 * How the team sits now: most often two, sometimes three, the whole team
 * when it matters. Each group has its own agent.
 */
function Sammen() {
  return (
    <div className="slide">
      <h2 className="slide-title">
        Vi sitter <span className="shared">sammen</span> og griller og designer
      </h2>
      <div className="sessions">
        <Session people={2} width={360} caption="Ofte to og to" named />
        <Session people={3} width={440} caption="Kanskje tre" />
        <Session
          people={7}
          width={740}
          caption="Noen få ganger hele teamet"
          detail="om det er noe ekstra viktig"
        />
      </div>
      <p className="slide-lead slide-lead--strong slide-lead--wide">
        Ulike konstellasjoner, avhengig av oppgaven
      </p>
    </div>
  );
}

export const sammen: Slide = {
  id: "sammen",
  title: "Vi sitter sammen og griller og designer",
  chapter: "04 Nå",
  Component: Sammen,
};
