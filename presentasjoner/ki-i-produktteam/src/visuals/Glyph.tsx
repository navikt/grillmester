import "./Glyph.css";

const SHAPES = {
  /** A pull request. */
  pr: (
    <>
      <circle cx="8" cy="7" r="3.5" />
      <circle cx="8" cy="25" r="3.5" />
      <circle cx="24" cy="25" r="3.5" />
      <path d="M8 10.5v11M24 21.5V13a4 4 0 0 0-4-4h-6M17 5.5 13.5 9l3.5 3.5" />
    </>
  ),
  /** A file in a repository. */
  file: (
    <>
      <path d="M8 4h11l6 6v18H8z" />
      <path d="M19 4v6h6M12 17h9M12 22h9" />
    </>
  ),
  /** An issue. */
  issue: (
    <>
      <circle cx="16" cy="16" r="11" />
      <circle cx="16" cy="16" r="3" fill="currentColor" />
    </>
  ),
  /** A skill: knowledge in layers. */
  layers: (
    <>
      <path d="M16 5 4 11l12 6 12-6z" />
      <path d="M4 16l12 6 12-6M4 21l12 6 12-6" />
    </>
  ),
  check: <path d="M6 17l7 7L26 9" />,
} as const;

export type GlyphName = keyof typeof SHAPES;

/** A small line drawing, in the colour of the text around it. */
export function Glyph({
  name,
  className,
}: {
  name: GlyphName;
  className?: string;
}) {
  return (
    <svg
      className={className ? `glyph ${className}` : "glyph"}
      viewBox="0 0 32 32"
      aria-hidden="true"
    >
      {SHAPES[name]}
    </svg>
  );
}
