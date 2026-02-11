"use client";

/**
 * 1px yellow progress bar at the bottom.
 * Hidden at the start, appears during transition (after ~100vh scroll).
 */
export function ProgressBar({
  progress,
  scrollY,
  vh,
}: {
  progress: number;
  scrollY: number;
  vh: number;
}) {
  // Only appear after scrolling past hero
  const showAfter = vh * 0.8;
  const opacity = scrollY < showAfter ? 0 : Math.min(1, (scrollY - showAfter) / (vh * 0.3));

  return (
    <div
      className="fixed bottom-0 left-0 right-0 h-px z-50"
      style={{ opacity }}
      role="progressbar"
      aria-valuenow={Math.round(progress * 100)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full bg-revuelta-accent"
        style={{
          width: `${progress * 100}%`,
          transition: "width 0.05s linear",
        }}
      />
    </div>
  );
}
