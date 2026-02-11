"use client";

import { useInView } from "@/hooks/use-in-view";

const pasos = [
  {
    num: "01",
    title: "Diagnosticar",
    desc: "Desarmamos la marca. Entendemos qu\u00e9 funciona y qu\u00e9 sobra.",
  },
  {
    num: "02",
    title: "Construir",
    desc: "Sistema visual, narrativa, piezas. Todo con sentido, nada decorativo.",
  },
  {
    num: "03",
    title: "Lanzar",
    desc: "Implementaci\u00f3n, gu\u00eda de uso y seguimiento. Listo para escalar.",
  },
];

function PasoCard({
  paso,
  delay,
}: {
  paso: (typeof pasos)[number];
  delay: number;
}) {
  const { ref, isVisible } = useInView(0.1);

  return (
    <div
      ref={ref}
      className="animate-in-view border-t border-revuelta-muted pt-6"
      style={{
        transitionDelay: `${delay}ms`,
        ...(isVisible ? { opacity: 1, transform: "translateY(0)" } : {}),
      }}
    >
      <div className="mb-3 flex items-center gap-3">
        <span className="font-mono text-xs tracking-widest text-revuelta-accent">
          {paso.num}
        </span>
        <span className="h-px flex-1 bg-revuelta-muted" aria-hidden="true" />
      </div>
      <h3 className="font-sans text-xl font-semibold tracking-tight text-revuelta-text md:text-2xl">
        {paso.title}
      </h3>
      <p className="mt-2 max-w-md font-mono text-sm leading-relaxed text-revuelta-dim">
        {paso.desc}
      </p>
    </div>
  );
}

export function MetodoSection() {
  const { ref: titleRef, isVisible: titleVisible } = useInView();

  return (
    <section id="metodo" className="px-[4%] py-24 md:py-32">
      <div
        ref={titleRef}
        className="animate-in-view mb-16 md:mb-20"
        style={titleVisible ? { opacity: 1, transform: "translateY(0)" } : {}}
      >
        <h2 className="font-sans text-4xl font-bold tracking-tight text-revuelta-text md:text-5xl">
          M\u00e9todo
        </h2>
        <div className="mt-3 h-px w-12 bg-revuelta-accent" />
      </div>

      <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
        {pasos.map((paso, i) => (
          <PasoCard key={paso.num} paso={paso} delay={i * 120} />
        ))}
      </div>
    </section>
  );
}
