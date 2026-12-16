import type { ReactNode } from "react";
import "./Flow.css";

/** A person (white circle), the team together (three circles) or an agent. */
export type FlowActor = "person" | "team" | "ki";

export interface FlowStep {
  id: string;
  label: ReactNode;
  detail?: ReactNode;
  /** The build step the box comes in at. Leave out to show it at once. */
  from?: number;
  /** Drawn dashed: a step that is only there in name. */
  ghost?: boolean;
  /** Who does the step, shown above the box. */
  actors?: readonly FlowActor[];
}

/**
 * Boxes in a row with arrows between them, and who does each step above.
 * A box the team does together gets the colour for what the team shares.
 */
export function Flow({ steps }: { steps: readonly FlowStep[] }) {
  return (
    <ol className="flow" data-count={steps.length}>
      {steps.map((step, index) => {
        const classes = ["flow__step"];
        if (step.ghost) classes.push("flow__step--ghost");
        if (step.actors?.includes("team")) classes.push("flow__step--shared");
        return (
          <li key={step.id} className={classes.join(" ")} data-from={step.from}>
            {index > 0 ? (
              <svg
                className="flow__arrow"
                viewBox="0 0 96 32"
                aria-hidden="true"
              >
                <path d="M4 16h84M74 4l14 12-14 12" />
              </svg>
            ) : null}
            <div className="flow__item">
              <span className="flow__actors" aria-hidden="true">
                {(step.actors ?? []).map((actor) => (
                  <span
                    key={actor}
                    className={`flow__actor flow__actor--${actor}`}
                  />
                ))}
              </span>
              <div className="flow__node">
                <span className="flow__label">{step.label}</span>
                {step.detail ? (
                  <span className="flow__detail">{step.detail}</span>
                ) : null}
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
