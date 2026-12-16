import type { CSSProperties, ReactNode } from "react";
import "./IssueCard.css";

interface IssueCardProps {
  title: ReactNode;
  /** Number, repository and date, under the title. */
  meta?: ReactNode;
  children?: ReactNode;
  className?: string;
}

/** A GitHub issue as a card: the open symbol, the title and the body. */
export function IssueCard({
  title,
  meta,
  children,
  className,
}: IssueCardProps) {
  return (
    <article className={className ? `issue ${className}` : "issue"}>
      <header className="issue__header">
        <svg className="issue__icon" viewBox="0 0 32 32" aria-hidden="true">
          <circle className="issue__ring" cx="16" cy="16" r="12" />
          <circle cx="16" cy="16" r="4" />
        </svg>
        <div className="issue__heading-group">
          <h3 className="issue__title">{title}</h3>
          {meta ? <p className="issue__meta">{meta}</p> : null}
        </div>
      </header>
      {children ? <div className="issue__body">{children}</div> : null}
    </article>
  );
}

interface IssueSectionProps {
  heading: string;
  children: ReactNode;
}

/** A section of the body, under its heading. */
export function IssueSection({ heading, children }: IssueSectionProps) {
  return (
    <section className="issue__section">
      <h4 className="issue__heading">{heading}</h4>
      {children}
    </section>
  );
}

/** Text not filled in yet, as grey lines. The widths are percentages. */
export function Lines({ widths }: { widths: readonly number[] }) {
  return (
    <span className="issue__lines" aria-hidden="true">
      {widths.map((width) => (
        <span
          key={width}
          className="issue__line"
          style={{ width: `${width}%` }}
        />
      ))}
    </span>
  );
}

interface ChecksProps {
  /** The widths of the lines, in percent. */
  widths: readonly number[];
  /** Ticks every box, as when a pull request does what was agreed. */
  checked?: boolean;
}

/** A checklist not filled in yet. The boxes tick one after another. */
export function Checks({ widths, checked = false }: ChecksProps) {
  return (
    <span className="issue__lines" aria-hidden="true">
      {widths.map((width, index) => (
        <span key={width} className="issue__check">
          <span
            className="issue__box"
            data-checked={checked ? "" : undefined}
            style={{ "--i": index } as CSSProperties}
          />
          <span className="issue__line" style={{ width: `${width}%` }} />
        </span>
      ))}
    </span>
  );
}

/** Links on the issue, such as the decision record and the sketch. */
export function Chips({ names }: { names: readonly string[] }) {
  return (
    <span className="issue__chips">
      {names.map((name) => (
        <span key={name} className="issue__chip">
          {name}
        </span>
      ))}
    </span>
  );
}
