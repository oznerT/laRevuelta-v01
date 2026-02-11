"use client";

import { useInView } from "@/hooks/use-in-view";

const casos = [
  {
    id: "01",
    title: "CASO 01",
    tags: "BRANDING \u2014 DIGITAL",
  },
  {
    id: "02",
    title: "CASO 02",
    tags: "IDENTIDAD \u2014 ESTRATEGIA",
  },
  {
    id: "03",
    title: "CASO 03",
    tags: "EDITORIAL \u2014 WEB",
  },
  {
    id: "04",
    title: "CASO 04",
    tags: "PACKAGING \u2014 SISTEMA",
  },
];

function CasoCard({
  caso,
  delay,
}: {
  caso: (typeof casos)[number];
  delay: number;
}) {
  const { ref, isVisible } = useInView(0.1);

  return (
    <div
      ref={ref}
      className="animate-in-view group cursor-pointer"
      style={{
        transitionDelay: `${delay}ms`,
        ...(isVisible ? { opacity: 1, transform: "translateY(0)" } : {}),
      }}
    >
      {/* Image placeholder 16:9 */}
      <div className="relative aspect-video overflow-hidden bg-revuelta-muted">
        <div
          className="absolute inset-0 bg-revuelta-muted transition-transform duration-500 ease-out group-hover:scale-105"
          aria-hidden="true"
        >
          {/* Subtle grid pattern inside placeholder */}
          <div className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(#E5E5E5 1px, transparent 1px), linear-gradient(90deg, #E5E5E5 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>
      </div>

      {/* Card info */}
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="font-sans text-lg font-semibold tracking-wide text-revuelta-text transition-colors">
          <span className="relative">
            {caso.title}
            <span className="absolute bottom-0 left-0 h-px w-0 bg-revuelta-accent transition-all duration-300 ease-out group-hover:w-full" />
          </span>
        </h3>
        <span className="shrink-0 font-mono text-xs tracking-widest text-revuelta-dim">
          {caso.tags}
        </span>
      </div>
    </div>
  );
}

export function CasosSection() {
  const { ref: titleRef, isVisible: titleVisible } = useInView();

  return (
    <section id="casos" className="px-[4%] py-24 md:py-32">
      <div
        ref={titleRef}
        className="animate-in-view mb-16 md:mb-20"
        style={titleVisible ? { opacity: 1, transform: "translateY(0)" } : {}}
      >
        <h2 className="font-sans text-4xl font-bold tracking-tight text-revuelta-text md:text-5xl">
          Casos
        </h2>
        <div className="mt-3 h-px w-12 bg-revuelta-accent" />
      </div>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-8">
        {casos.map((caso, i) => (
          <CasoCard key={caso.id} caso={caso} delay={i * 100} />
        ))}
      </div>
    </section>
  );
}
