"use client";

import React from "react"

/**
 * SVG stencil/industrial wordmark for "LA REVUELTA".
 * Each letter is hand-crafted with internal cuts, notches, and "windows".
 * The "R" in REVUELTA is yellow (#FBC30A), everything else is #E5E5E5.
 */
export function Wordmark({
  trackingOffset = 0,
  rScale = 1,
  className = "",
}: {
  trackingOffset?: number;
  rScale?: number;
  className?: string;
}) {
  const textColor = "#E5E5E5";
  const accentColor = "#FBC30A";

  // Letter width/spacing config
  const letterH = 80;
  const gap = 6 + trackingOffset;

  // Each letter as a stencil path with internal cuts
  const letters = [
    // L
    {
      char: "L",
      w: 48,
      color: textColor,
      paths: [
        "M0 0h14v62h34v18H0z",
        // stencil cut
        "M6 6h2v20h-2z",
      ],
      cuts: ["M6 8h3v14h-3z"],
    },
    // A
    {
      char: "A",
      w: 56,
      color: textColor,
      paths: [
        "M0 80L20 0h16l20 80h-15l-4-16H19l-4 16H0z",
        // crossbar
      ],
      cuts: ["M23 48h10v6H23z", "M18 30l3-12h14l3 12H18z"],
    },
    // space
    { char: " ", w: 24, color: "none", paths: [], cuts: [] },
    // R (accent)
    {
      char: "R",
      w: 52,
      color: accentColor,
      paths: [
        "M0 0h36q16 0 16 18t-16 18H28l24 44H36L14 38H14v42H0z",
      ],
      cuts: ["M14 14h16q4 0 4 5t-4 5H14z", "M5 6h4v22H5z"],
    },
    // E
    {
      char: "E",
      w: 44,
      color: textColor,
      paths: ["M0 0h44v16H14v16h24v14H14v16h30v18H0z"],
      cuts: ["M6 20h3v8H6z"],
    },
    // V
    {
      char: "V",
      w: 52,
      color: textColor,
      paths: ["M0 0h15l11 52L37 0h15L33 80H19z"],
      cuts: ["M24 60h4v6h-4z"],
    },
    // U
    {
      char: "U",
      w: 48,
      color: textColor,
      paths: [
        "M0 0h14v54q0 10 10 10t10-10V0h14v56q0 26-24 26T0 56z",
      ],
      cuts: ["M5 6h4v18H5z"],
    },
    // E
    {
      char: "E2",
      w: 44,
      color: textColor,
      paths: ["M0 0h44v16H14v16h24v14H14v16h30v18H0z"],
      cuts: ["M6 52h3v8H6z"],
    },
    // L
    {
      char: "L2",
      w: 48,
      color: textColor,
      paths: ["M0 0h14v62h34v18H0z"],
      cuts: ["M6 34h2v20h-2z"],
    },
    // T
    {
      char: "T",
      w: 48,
      color: textColor,
      paths: ["M0 0h48v18H31v62H17V18H0z"],
      cuts: ["M22 24h4v8h-4z"],
    },
    // A
    {
      char: "A2",
      w: 56,
      color: textColor,
      paths: ["M0 80L20 0h16l20 80h-15l-4-16H19l-4 16H0z"],
      cuts: ["M23 48h10v6H23z", "M18 30l3-12h14l3 12H18z"],
    },
  ];

  // Calculate total width
  let totalW = 0;
  for (const l of letters) {
    totalW += l.w + gap;
  }
  totalW -= gap;

  // Build SVG
  let x = 0;
  const elements: React.ReactNode[] = [];

  for (let i = 0; i < letters.length; i++) {
    const l = letters[i];
    if (l.color === "none") {
      x += l.w + gap;
      continue;
    }

    const isR = l.char === "R";
    const scale = isR ? rScale : 1;
    const offsetY = isR ? (1 - scale) * (letterH / 2) : 0;
    const offsetX = isR ? (1 - scale) * (l.w / 2) : 0;

    elements.push(
      <g
        key={l.char}
        transform={`translate(${x + offsetX}, ${offsetY}) scale(${scale})`}
      >
        {/* Main letter shape */}
        {l.paths.map((d, pi) => (
          <path key={`p-${l.char}-${pi}`} d={d} fill={l.color} />
        ))}
        {/* Stencil cuts - these are "windows" cut into the letters */}
        {l.cuts.map((d, ci) => (
          <path
            key={`c-${l.char}-${ci}`}
            d={d}
            fill="#050505"
            opacity={0.9}
          />
        ))}
      </g>
    );
    x += l.w + gap;
  }

  return (
    <svg
      viewBox={`0 0 ${totalW} ${letterH}`}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-label="LA REVUELTA"
      role="img"
    >
      {elements}
    </svg>
  );
}
