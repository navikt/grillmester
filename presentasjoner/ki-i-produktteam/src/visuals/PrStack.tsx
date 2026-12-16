import type { CSSProperties, ReactNode } from "react";
import { Glyph } from "./Glyph";
import "./PrStack.css";

const numbers = new Intl.NumberFormat("nb-NO");

interface PrCardProps {
  /** Changed lines. Leave both out to show no diff. */
  added?: number;
  removed?: number;
  /** Width of the title line, in percent. */
  title?: number;
  /** Rotation in degrees, for a card lying in a pile. */
  tilt?: number;
  children?: ReactNode;
}

/** A pull request: the open symbol, a title nobody reads and the size of the diff. */
export function PrCard({
  added,
  removed,
  title = 60,
  tilt = 0,
  children,
}: PrCardProps) {
  return (
    <div
      className="pr-card"
      style={{ "--tilt": `${tilt}deg` } as CSSProperties}
    >
      <Glyph name="pr" className="pr-card__icon" />
      <span className="pr-card__title" style={{ width: `${title}%` }} />
      {added !== undefined && removed !== undefined ? (
        <span className="pr-card__diff">
          <span className="pr-card__added">+{numbers.format(added)}</span>{" "}
          <span className="pr-card__removed">−{numbers.format(removed)}</span>
        </span>
      ) : null}
      {children}
    </div>
  );
}

interface PrStackProps {
  /** How many pull requests come in at each build step, from step 0. */
  groups: readonly number[];
  /** What the picture shows, for screen readers. */
  label: string;
  className?: string;
}

/** Made-up pull requests, each with thousands of changed lines. */
const CARDS = Array.from({ length: 24 }, (_, index) => ({
  id: `pr-${index}`,
  added: 2400 + ((index * 3917) % 12400),
  removed: 300 + ((index * 1213) % 3900),
  title: 40 + ((index * 23) % 44),
  tilt: ((index * 7) % 5) - 2,
  shift: ((index * 53) % 9) - 4,
}));

/** A pile of pull requests that grows past the slide. */
export function PrStack({ groups, label, className }: PrStackProps) {
  const steps = groups.flatMap((size, step) =>
    Array.from({ length: size }, () => step),
  );
  const cards = CARDS.slice(0, steps.length);

  return (
    <div
      className={className ? `pr-stack ${className}` : "pr-stack"}
      role="img"
      aria-label={label}
    >
      <ol className="pr-stack__pile">
        {cards.map((card, index) => (
          <li
            key={card.id}
            className="pr-stack__item"
            data-from={steps[index] || undefined}
            style={
              {
                "--i": index,
                "--n": index - steps.indexOf(steps[index]),
                "--shift": card.shift,
              } as CSSProperties
            }
          >
            <PrCard
              added={card.added}
              removed={card.removed}
              title={card.title}
              tilt={card.tilt}
            />
          </li>
        ))}
      </ol>
    </div>
  );
}
