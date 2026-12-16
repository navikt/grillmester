import type { CSSProperties } from "react";
import "./Session.css";

const PEOPLE = ["a", "b", "c", "d", "e", "f", "g", "h"];

interface SessionProps {
  /** How many sit together. */
  people: number;
  /** How often, under the picture. */
  caption: string;
  /** A line under the caption, when it needs one. */
  detail?: string;
  /** Writes the name of the agent on the screen. */
  named?: boolean;
  /** The build step the session comes in at. */
  from?: number;
  /** The width of the room, in pixels. */
  width: number;
}

/**
 * People in front of one screen, seen from behind. Every session has its
 * own agent: the team does not share one.
 */
export function Session({
  people,
  caption,
  detail,
  named,
  from,
  width,
}: SessionProps) {
  return (
    <figure className="session" data-from={from}>
      <div
        className="session__room"
        role="img"
        aria-label={`${people} personer foran én skjerm med en agent`}
        style={{ width, "--crowd": people } as CSSProperties}
      >
        <div className="session__screen">
          <span className="session__agent" />
          {named ? <span className="session__name">Copilot</span> : null}
        </div>
        <div className="session__people">
          {PEOPLE.slice(0, people).map((id) => (
            <span key={id} className="session__person" />
          ))}
        </div>
      </div>
      <figcaption>
        {caption}
        {detail ? <small>{detail}</small> : null}
      </figcaption>
    </figure>
  );
}
