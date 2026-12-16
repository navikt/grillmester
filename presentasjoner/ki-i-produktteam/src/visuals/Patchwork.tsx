import type { CSSProperties } from "react";
import "./Patchwork.css";

type Pattern = "kafka" | "api" | "next" | "spring" | "ktor" | "exposed" | "sql";

interface Tile {
  id: string;
  pattern: Pattern;
  /** Where the tile sits: [column, row, columns wide, rows high]. */
  at: readonly [number, number, number, number];
}

const NAMES: Record<Pattern, string> = {
  kafka: "Kafka",
  api: "API",
  next: "Next.js",
  spring: "Spring",
  ktor: "Ktor",
  exposed: "Exposed",
  sql: "SQL",
};

/** The same handful of choices, made differently in every corner. */
const WALL: readonly Tile[] = [
  { id: "kafka-a", pattern: "kafka", at: [1, 1, 2, 1] },
  { id: "spring-a", pattern: "spring", at: [3, 1, 2, 2] },
  { id: "next-a", pattern: "next", at: [5, 1, 2, 1] },
  { id: "sql-a", pattern: "sql", at: [1, 2, 1, 1] },
  { id: "api-a", pattern: "api", at: [2, 2, 1, 1] },
  { id: "api-b", pattern: "api", at: [5, 2, 1, 2] },
  { id: "ktor-a", pattern: "ktor", at: [6, 2, 1, 1] },
  { id: "exposed-a", pattern: "exposed", at: [1, 3, 2, 1] },
  { id: "kafka-b", pattern: "kafka", at: [3, 3, 1, 1] },
  { id: "sql-b", pattern: "sql", at: [4, 3, 1, 1] },
  { id: "sql-c", pattern: "sql", at: [6, 3, 1, 2] },
  { id: "next-b", pattern: "next", at: [1, 4, 2, 1] },
  { id: "exposed-b", pattern: "exposed", at: [3, 4, 2, 1] },
  { id: "ktor-b", pattern: "ktor", at: [5, 4, 1, 1] },
];

const STRIP: readonly Tile[] = [
  { id: "kafka-a", pattern: "kafka", at: [1, 1, 2, 1] },
  { id: "spring-a", pattern: "spring", at: [3, 1, 1, 2] },
  { id: "next-a", pattern: "next", at: [4, 1, 1, 1] },
  { id: "api-a", pattern: "api", at: [5, 1, 2, 1] },
  { id: "sql-a", pattern: "sql", at: [1, 2, 1, 1] },
  { id: "ktor-a", pattern: "ktor", at: [2, 2, 1, 1] },
  { id: "exposed-a", pattern: "exposed", at: [4, 2, 2, 1] },
  { id: "kafka-b", pattern: "kafka", at: [6, 2, 1, 1] },
];

const ROW: readonly Tile[] = [
  { id: "kafka-a", pattern: "kafka", at: [1, 1, 1, 1] },
  { id: "exposed-a", pattern: "exposed", at: [2, 1, 1, 1] },
  { id: "next-a", pattern: "next", at: [3, 1, 1, 1] },
  { id: "spring-a", pattern: "spring", at: [4, 1, 1, 1] },
];

const SHAPES = {
  /** Six by four, with the name of each choice on its tile. */
  wall: { columns: 6, tiles: WALL, named: true },
  /** Six by two, a codebase in small. */
  strip: { columns: 6, tiles: STRIP, named: false },
  /** Four in a row, what one change holds. */
  row: { columns: 4, tiles: ROW, named: false },
} as const;

export type PatchworkShape = keyof typeof SHAPES;

interface PatchworkProps {
  shape: PatchworkShape;
  /** One choice all the way through, instead of the mix. */
  ordered?: boolean;
  /** The side of one cell, in pixels. */
  cell?: number;
  /** What the picture shows, for screen readers. Leave out when it is decoration. */
  label?: string;
}

/** A codebase as a patchwork: one pattern per choice of technology. */
export function Patchwork({ shape, ordered, cell, label }: PatchworkProps) {
  const { columns, tiles, named } = SHAPES[shape];

  return (
    <div
      className="patchwork"
      {...(label
        ? { role: "img", "aria-label": label }
        : { "aria-hidden": true })}
      data-ordered={ordered ? "" : undefined}
      style={
        {
          "--columns": columns,
          ...(cell ? { "--cell": `${cell}px` } : {}),
        } as CSSProperties
      }
    >
      {tiles.map((tile, index) => (
        <span
          key={tile.id}
          className="patchwork__tile"
          data-pattern={ordered ? undefined : tile.pattern}
          style={
            {
              gridColumn: `${tile.at[0]} / span ${tile.at[2]}`,
              gridRow: `${tile.at[1]} / span ${tile.at[3]}`,
              "--tilt": `${(((index * 7) % 5) - 2) * 0.7}deg`,
            } as CSSProperties
          }
        >
          {named ? <span>{NAMES[tile.pattern]}</span> : null}
        </span>
      ))}
    </div>
  );
}
