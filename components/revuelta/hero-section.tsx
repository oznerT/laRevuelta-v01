"use client";

import { Wordmark } from "./wordmark";
import { Tableau } from "./tableau";
import { useMouseParallax } from "@/hooks/use-mouse-parallax";

export function HeroSection({
  scrollY,
  vh,
}: {
  scrollY: number;
  vh: number;
}) {
  const mouse = useMouseParallax(0.015);

  // Scroll-driven values
  // Micro-interaction: at 10px of scroll, tracking increases, R grows
  const microScroll = Math.min(scrollY / 10, 1); // 0–1 over first 10px
  const trackingOffset = microScroll * 2; // subtle spacing increase
  const rScale = 1 + microScroll * 0.03; // R grows 1–3%

  // From 100vh: tableau fades, desaturation
  const fadeStart = vh * 0.4;
  const fadeEnd = vh * 1.6;
  const tableauFade = scrollY < fadeStart ? 1 : scrollY > fadeEnd ? 0 : 1 - (scrollY - fadeStart) / (fadeEnd - fadeStart);

  // Wordmark fades later
  const wordFadeStart = vh * 0.8;
  const wordFadeEnd = vh * 2;
  const wordmarkOpacity = scrollY < wordFadeStart ? 1 : scrollY > wordFadeEnd ? 0 : 1 - (scrollY - wordFadeStart) / (wordFadeEnd - wordFadeStart);

  // Wordmark Y parallax (moves up on scroll)
  const wordmarkY = -scrollY * 0.15;

  return (
    <section
      className="fixed inset-0 flex items-center justify-center overflow-hidden"
      style={{ zIndex: 3, pointerEvents: scrollY > vh * 2 ? "none" : "auto" }}
      aria-label="Hero"
    >
      {/* Tableau behind wordmark */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          transform: `translate(${mouse.x * 0.5}px, ${mouse.y * 0.5 + wordmarkY * 0.6}px)`,
          opacity: tableauFade * 0.7,
          transition: "opacity 0.1s linear",
        }}
      >
        <Tableau
          opacity={1}
          className="w-full max-w-[900px] px-8"
        />
      </div>

      {/* Wordmark on top */}
      <div
        className="relative z-10 flex flex-col items-center gap-6"
        style={{
          transform: `translate(${mouse.x}px, ${mouse.y + wordmarkY}px)`,
          opacity: wordmarkOpacity,
          transition: "opacity 0.1s linear",
        }}
      >
        <Wordmark
          trackingOffset={trackingOffset}
          rScale={rScale}
          className="w-[min(80vw,900px)]"
        />

        {/* Subtitle */}
        <p
          className="font-mono text-xs tracking-[0.35em] uppercase text-revuelta-dim"
          style={{
            opacity: Math.max(0, 1 - scrollY / (vh * 0.5)),
          }}
        >
          {"Cuando todo cambia, todo empieza"}
        </p>
      </div>
    </section>
  );
}
