import "./Timeline.css";

/** Today, 10 November 2026, as a fraction of a year. */
const NOW = 2026.86;
/** Where the axis ends when it looks ahead. */
const AHEAD = 2027.3;
const WIDTH = 1696;

/** The whole period at one scale, or the years before 2026 pressed together. */
export type TimelineScale = "wide" | "zoomed";

/** A time axis as anchor points, [year, pixels from the left], straight between them. */
const SCALES: Record<TimelineScale, readonly (readonly [number, number])[]> = {
  wide: [
    [2021, 0],
    [2026.25, WIDTH],
  ],
  zoomed: [
    [2021, 0],
    [2026, 600],
    [NOW, 1480],
    [AHEAD, WIDTH],
  ],
};

function position(scale: TimelineScale, year: number): number {
  const points = SCALES[scale];
  let index = 0;
  while (index < points.length - 2 && year >= points[index + 1][0]) index += 1;
  const [fromYear, fromX] = points[index];
  const [toYear, toX] = points[index + 1];
  const x = fromX + ((year - fromYear) / (toYear - fromYear)) * (toX - fromX);
  return Math.round(x * 10) / 10;
}

const YEARS = [2021, 2022, 2023, 2024, 2025, 2026];
const MONTHS = [
  "jan",
  "feb",
  "mar",
  "apr",
  "mai",
  "jun",
  "jul",
  "aug",
  "sep",
  "okt",
];

/**
 * Who was on the team when, one row per seat: [came, left]. No end means
 * the person is still here. The rows are made up; only the first is real.
 */
const SEATS: readonly (readonly (readonly [number, number?])[])[] = [
  [[2021.8]],
  [[2020.6, 2022.6], [2022.8, 2024.3], [2024.5]],
  [[2020.9, 2023.2], [2023.4, 2025.1], [2025.3]],
  [[2020.5, 2021.6], [2021.75, 2023.7], [2023.9, 2025.6], [2025.75]],
  [[2021.3, 2022.9], [2023.1, 2024.6], [2024.8]],
  [[2020.7, 2022.3], [2022.5, 2024.0], [2024.2, 2025.4], [2025.6]],
  [[2022.2, 2023.5], [2023.6, 2025.2], [2025.4]],
];

const STAYS = SEATS.flatMap((stays, lane) =>
  stays.map(([from, to], index) => ({
    id: `${lane}-${index}`,
    lane,
    from,
    to,
    me: lane === 0,
  })),
);

/** Looking ahead: someone leaves, and someone new takes the seat. */
const CHANGE_AHEAD = { lane: 4, leaves: 2027.0, arrives: 2027.08 };

const LANE_TOP = 60;
const LANE_GAP = 40;

/** When the first decision was written down in a repository: August 2026. */
const DOCS_FROM = 2026.64;

interface TimelineProps {
  scale: TimelineScale;
  /** Marks where people left, and fades their lines. */
  leavers?: boolean;
  /** The mark for January 2026. */
  agents?: boolean;
  /**
   * The line for what is written down in the repositories. Pass it from
   * the first step, also as false, so the picture has room for it.
   */
  docs?: boolean;
  /** The months after today. */
  ahead?: boolean;
  /** What the picture shows, for screen readers. */
  label: string;
}

function flag(on: boolean | undefined): "" | undefined {
  return on ? "" : undefined;
}

/**
 * The team over time: people come and go. The same picture comes back
 * through the talk, each time with one more thing in it.
 */
export function Timeline({
  scale,
  leavers,
  agents,
  docs,
  ahead,
  label,
}: TimelineProps) {
  const x = (year: number) => position(scale, year);
  const top = (lane: number) => LANE_TOP + lane * LANE_GAP;

  return (
    <div
      className="timeline"
      role="img"
      aria-label={label}
      data-scale={scale}
      data-leavers={flag(leavers)}
      data-agents={flag(agents)}
      data-docs={flag(docs)}
      data-ahead={flag(ahead)}
      data-lane={docs === undefined ? undefined : "docs"}
    >
      {YEARS.map((year) => (
        <span
          key={year}
          className="timeline__year"
          style={{ left: x(year) }}
          aria-hidden="true"
        >
          <span>{year}</span>
        </span>
      ))}
      {MONTHS.map((month, index) => (
        <span
          key={month}
          className="timeline__month"
          style={{ left: x(2026 + (index + 0.5) / 12) }}
          aria-hidden="true"
        >
          {month}
        </span>
      ))}

      <span
        className="timeline__today"
        style={{ left: x(NOW) }}
        aria-hidden="true"
      >
        <span>i dag</span>
      </span>

      <div className="timeline__lanes" aria-hidden="true">
        {STAYS.map((stay) => (
          <span
            key={stay.id}
            className="timeline__stay"
            data-me={flag(stay.me)}
            data-early={flag(stay.from < YEARS[0])}
            data-ended={flag(stay.to !== undefined)}
            style={{
              left: x(stay.from),
              width: x(stay.to ?? NOW) - x(stay.from),
              top: top(stay.lane),
            }}
          />
        ))}
        {STAYS.filter((stay) => stay.to === undefined).map((stay) => {
          const until =
            stay.lane === CHANGE_AHEAD.lane ? CHANGE_AHEAD.leaves : AHEAD;
          return (
            <span
              key={stay.id}
              className="timeline__later"
              data-ended={flag(stay.lane === CHANGE_AHEAD.lane)}
              style={{
                left: x(NOW),
                width: x(until) - x(NOW),
                top: top(stay.lane),
              }}
            />
          );
        })}
        <span
          className="timeline__later timeline__later--new"
          style={{
            left: x(CHANGE_AHEAD.arrives),
            width: x(AHEAD) - x(CHANGE_AHEAD.arrives),
            top: top(CHANGE_AHEAD.lane),
          }}
        />
        <span
          className="timeline__me"
          style={{ left: x(STAYS[0].from), top: top(0) }}
        >
          meg
        </span>
      </div>

      <span
        className="timeline__agents"
        style={{ left: x(2026) }}
        aria-hidden="true"
      />

      <div
        className="timeline__docs"
        style={{ left: x(DOCS_FROM) }}
        aria-hidden="true"
      >
        <span>ADR og domeneterminologi, i repoene</span>
      </div>
    </div>
  );
}
