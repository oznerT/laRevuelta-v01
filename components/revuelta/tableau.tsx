"use client";

/**
 * Abstract tableau: a long table with 13 geometric silhouettes.
 * Figure #7 (center) is "la anomalia" - subtle yellow glow.
 * All others are dark gray.
 */
export function Tableau({
  opacity = 1,
  className = "",
}: {
  opacity?: number;
  className?: string;
}) {
  const figureColor = "#1A1A1A";
  const anomalyColor = "#FBC30A";
  const tableColor = "#111111";

  // 13 figures evenly spaced across the table
  // Each is a different geometric shape
  const figures = [
    // 1 - tall rectangle (pillar)
    { type: "rect", x: 80, w: 16, h: 50 },
    // 2 - triangle
    { type: "tri", x: 130, w: 22, h: 44 },
    // 3 - circle
    { type: "circle", x: 182, r: 14 },
    // 4 - diamond
    { type: "diamond", x: 230, w: 20, h: 42 },
    // 5 - pentagon
    { type: "pent", x: 280, r: 16 },
    // 6 - narrow tall rect
    { type: "rect", x: 330, w: 12, h: 56 },
    // 7 - THE ANOMALY (hexagon, center)
    { type: "hex", x: 380, r: 20 },
    // 8 - wide short rect
    { type: "rect", x: 430, w: 22, h: 38 },
    // 9 - triangle inverted
    { type: "triInv", x: 480, w: 22, h: 44 },
    // 10 - circle small
    { type: "circle", x: 530, r: 12 },
    // 11 - cross
    { type: "cross", x: 578, w: 20, h: 48 },
    // 12 - diamond small
    { type: "diamond", x: 628, w: 16, h: 36 },
    // 13 - trapezoid
    { type: "trap", x: 678, w: 24, h: 40 },
  ];

  const tableY = 180;
  const tableW = 720;

  function renderFigure(
    fig: (typeof figures)[number],
    index: number
  ) {
    const isAnomaly = index === 6;
    const fill = isAnomaly ? anomalyColor : figureColor;
    const figOpacity = isAnomaly ? 0.15 : 1;
    const baseY = tableY - 4;

    const el = (() => {
      switch (fig.type) {
        case "rect": {
          const f = fig as { x: number; w: number; h: number };
          return (
            <rect
              x={f.x - f.w / 2}
              y={baseY - f.h}
              width={f.w}
              height={f.h}
              fill={fill}
              opacity={figOpacity}
            />
          );
        }
        case "tri": {
          const f = fig as { x: number; w: number; h: number };
          return (
            <polygon
              points={`${f.x},${baseY - f.h} ${f.x - f.w / 2},${baseY} ${f.x + f.w / 2},${baseY}`}
              fill={fill}
              opacity={figOpacity}
            />
          );
        }
        case "triInv": {
          const f = fig as { x: number; w: number; h: number };
          return (
            <polygon
              points={`${f.x - f.w / 2},${baseY - f.h} ${f.x + f.w / 2},${baseY - f.h} ${f.x},${baseY}`}
              fill={fill}
              opacity={figOpacity}
            />
          );
        }
        case "circle": {
          const f = fig as { x: number; r: number };
          return (
            <circle
              cx={f.x}
              cy={baseY - f.r}
              r={f.r}
              fill={fill}
              opacity={figOpacity}
            />
          );
        }
        case "diamond": {
          const f = fig as { x: number; w: number; h: number };
          return (
            <polygon
              points={`${f.x},${baseY - f.h} ${f.x + f.w / 2},${baseY - f.h / 2} ${f.x},${baseY} ${f.x - f.w / 2},${baseY - f.h / 2}`}
              fill={fill}
              opacity={figOpacity}
            />
          );
        }
        case "pent": {
          const f = fig as { x: number; r: number };
          const pts = Array.from({ length: 5 }, (_, i) => {
            const angle = (Math.PI * 2 * i) / 5 - Math.PI / 2;
            return `${f.x + f.r * Math.cos(angle)},${baseY - f.r - f.r * Math.sin(angle) + f.r}`;
          }).join(" ");
          return (
            <polygon points={pts} fill={fill} opacity={figOpacity} />
          );
        }
        case "hex": {
          const f = fig as { x: number; r: number };
          const pts = Array.from({ length: 6 }, (_, i) => {
            const angle = (Math.PI * 2 * i) / 6 - Math.PI / 2;
            return `${f.x + f.r * Math.cos(angle)},${baseY - f.r - f.r * Math.sin(angle) + f.r}`;
          }).join(" ");
          return (
            <polygon points={pts} fill={fill} opacity={figOpacity} />
          );
        }
        case "cross": {
          const f = fig as { x: number; w: number; h: number };
          const cw = f.w / 3;
          return (
            <path
              d={`M${f.x - cw / 2} ${baseY - f.h}h${cw}v${(f.h - cw) / 2}h${(f.w - cw) / 2}v${cw}h-${(f.w - cw) / 2}v${(f.h - cw) / 2}h-${cw}v-${(f.h - cw) / 2}h-${(f.w - cw) / 2}v-${cw}h${(f.w - cw) / 2}z`}
              fill={fill}
              opacity={figOpacity}
            />
          );
        }
        case "trap": {
          const f = fig as { x: number; w: number; h: number };
          return (
            <polygon
              points={`${f.x - f.w / 4},${baseY - f.h} ${f.x + f.w / 4},${baseY - f.h} ${f.x + f.w / 2},${baseY} ${f.x - f.w / 2},${baseY}`}
              fill={fill}
              opacity={figOpacity}
            />
          );
        }
        default:
          return null;
      }
    })();

    return (
      <g key={index}>
        {/* Glow for the anomaly */}
        {isAnomaly && (
          <circle
            cx={fig.x}
            cy={baseY - 20}
            r={40}
            fill={anomalyColor}
            opacity={0.06}
            filter="url(#anomalyGlow)"
          />
        )}
        {el}
      </g>
    );
  }

  return (
    <svg
      viewBox={`0 0 ${tableW + 40} 240`}
      className={className}
      style={{ opacity }}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <filter id="anomalyGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="12" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* The long table */}
      <rect
        x={20}
        y={tableY}
        width={tableW}
        height={6}
        fill={tableColor}
        rx={1}
      />
      {/* Table legs */}
      <rect x={60} y={tableY + 6} width={4} height={30} fill={tableColor} />
      <rect x={tableW - 30} y={tableY + 6} width={4} height={30} fill={tableColor} />

      {/* Figures */}
      {figures.map((fig, i) => renderFigure(fig, i))}
    </svg>
  );
}
