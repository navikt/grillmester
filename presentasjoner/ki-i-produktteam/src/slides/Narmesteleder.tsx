import type { Slide } from "@navikt/lysark";
import { Glyph, type GlyphName } from "../visuals/Glyph";

interface Entry {
  id: string;
  glyph: GlyphName;
  name: string;
  title: string;
  tag?: string;
  /** Proposed, not yet decided. */
  quiet?: boolean;
}

/**
 * What lies in navikt/esyfo-narmesteleder, with the titles as they stand
 * there. The first row lists terms from the glossary.
 */
const ENTRIES: readonly Entry[] = [
  {
    id: "context",
    glyph: "file",
    name: "CONTEXT.md",
    title: "Narmestelederbehov, Narmestelederrelasjon, Organisasjonstilgang …",
    tag: "Domenespråket",
  },
  {
    id: "adr-1",
    glyph: "file",
    name: "ADR-0001",
    title: "Bruke REST for å bryte nærmeste leder-koblinger",
  },
  {
    id: "adr-2",
    glyph: "file",
    name: "ADR-0002",
    title: "Organiser backend som en kapabilitetsbasert modulær monolitt",
  },
  {
    id: "adr-3",
    glyph: "file",
    name: "ADR-0003",
    title:
      "Planlagt bakgrunnsarbeid bruker claim med lease, ikke leader election",
    tag: "Foreslått",
    quiet: true,
  },
  {
    id: "adr-4",
    glyph: "file",
    name: "ADR-0004",
    title: "Feil fra eksterne systemer er resultater, ikke exceptions",
  },
  {
    id: "epic",
    glyph: "issue",
    name: "#524",
    title: "Organiser backend som en kapabilitetsbasert modulær monolitt",
    tag: "Epic: hva og hvordan",
  },
];

/**
 * One repository where three of the team grilled hard: the domain
 * language, the decisions and an epic, all written down in the repository.
 */
function Narmesteleder() {
  return (
    <div className="slide">
      <h2 className="slide-title slide-title--wide">
        Tre stykker grillet hardt sammen
      </h2>
      <figure className="editor repo">
        <figcaption className="editor__bar">
          <span className="editor__dots" aria-hidden="true" />
          navikt/esyfo-narmesteleder
        </figcaption>
        <ul className="repo__rows">
          {ENTRIES.map((entry) => (
            <li key={entry.id} data-quiet={entry.quiet ? "" : undefined}>
              <Glyph name={entry.glyph} className="repo__glyph" />
              <code className="repo__name">{entry.name}</code>
              <span className="repo__title">{entry.title}</span>
              {entry.tag ? (
                <span className="repo__tag">{entry.tag}</span>
              ) : null}
            </li>
          ))}
        </ul>
      </figure>
      <p className="slide-lead slide-lead--strong slide-lead--wide">
        En struktur vi kjenner godt, som er god å jobbe med både for mennesker
        og agenter
      </p>
    </div>
  );
}

export const narmesteleder: Slide = {
  id: "narmesteleder",
  title: "Tre stykker grillet hardt sammen",
  chapter: "04 Nå",
  Component: Narmesteleder,
};
