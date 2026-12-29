const PIXELS = ["..R..", ".W.W.", ".W.W.", "W...W", "WWWWW", "W...W"];

/** The pixel A from the favicon. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 5 6" shapeRendering="crispEdges" className={className}>
      {PIXELS.flatMap((row, y) =>
        [...row].map(
          (pixel, x) =>
            pixel !== "." && (
              <rect
                key={`${x}-${y}`}
                x={x}
                y={y}
                width={1}
                height={1}
                className={pixel === "R" ? "fill-accent" : "fill-ink"}
              />
            )
        )
      )}
    </svg>
  );
}
