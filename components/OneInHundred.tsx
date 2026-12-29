const RED = 17;

/** A hundred dots, one of them red. */
export function OneInHundred() {
  return (
    <svg viewBox="0 0 100 100" role="img" aria-label="A hundred dots, with one in red" className="block w-full">
      {Array.from({ length: 100 }, (_, i) => (
        <circle
          key={i}
          cx={(i % 10) * 10 + 5}
          cy={Math.floor(i / 10) * 10 + 5}
          r={i === RED ? 4.3 : 2.5}
          className={i === RED ? "fill-accent" : "fill-ink"}
        />
      ))}
    </svg>
  );
}
