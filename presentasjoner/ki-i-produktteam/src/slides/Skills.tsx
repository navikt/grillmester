import type { Slide } from "@navikt/lysark";
import { Glyph } from "../visuals/Glyph";

/** Six of the skills in Grillmester, with what each one does. */
const GROUPS = [
  {
    heading: "Arkitektur og domene",
    skills: [
      {
        name: "grill-with-docs",
        does: "Skriver ADR og ordliste for domenebegreper",
      },
      { name: "domain-modeling", does: "Skjerper domenespråket" },
      {
        name: "improve-codebase-architecture",
        does: "Dype moduler med enkle grensesnitt",
      },
    ],
  },
  {
    heading: "Teknologi og design",
    skills: [
      { name: "nav-platform", does: "Nais, TokenX, Kafka, Postgres" },
      { name: "aksel-design", does: "Aksel-komponenter, tokens og mønstre" },
      {
        name: "design-prototype",
        does: "Designforslag som kjører, med ekte komponenter",
      },
    ],
  },
];

/** What good looks like, written down so every agent on the team reads it. */
function Skills() {
  return (
    <div className="slide">
      <h2 className="slide-title">
        God arkitektur, teknologivalg og design som skills
      </h2>
      <div className="skills">
        {GROUPS.map((group) => (
          <section key={group.heading} className="skills__group">
            <h3 className="skills__heading">{group.heading}</h3>
            <ul className="skills__list">
              {group.skills.map((skill) => (
                <li key={skill.name} className="card skill">
                  <Glyph name="layers" className="skill__glyph" />
                  <code className="skill__name">{skill.name}</code>
                  <span className="skill__does">{skill.does}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

export const skills: Slide = {
  id: "skills",
  title: "God arkitektur, teknologivalg og design som skills",
  chapter: "04 Nå",
  Component: Skills,
};
