"use client";

import { useRef, useState, useEffect } from "react";

const casos = [
  {
    id: "01",
    titulo: "Derrumbe Controlado",
    desc: "Reestructuramos la identidad de una marca de 40 anios en 6 semanas. Sin nostalgia, sin permiso.",
    tag: "Branding",
  },
  {
    id: "02",
    titulo: "La Silenciosa",
    desc: "Campaigna sin un solo post. Sin un solo ad. 200K impresiones organicas en 11 dias.",
    tag: "Estrategia",
  },
  {
    id: "03",
    titulo: "Ruido Blanco",
    desc: "Producto nuevo en mercado saturado. Posicionamos desde el caos, no desde la diferencia.",
    tag: "Lanzamiento",
  },
  {
    id: "04",
    titulo: "Mesa Larga",
    desc: "Conectamos 13 fundadores que no se conocian. Salieron 4 alianzas y un manifiesto.",
    tag: "Comunidad",
  },
];

function CasoCard({
  caso,
  index,
}: {
  caso: (typeof casos)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="group border-t border-revuelta-muted pt-6 pb-12"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(30px)",
        transition: `opacity 0.7s ease ${index * 0.1}s, transform 0.7s ease ${index * 0.1}s`,
      }}
    >
      <div className="flex items-start justify-between mb-4">
        <span className="font-mono text-xs text-revuelta-dim tracking-widest">
          {caso.id}
        </span>
        <span className="font-mono text-[10px] text-revuelta-dim tracking-[0.3em] uppercase border border-revuelta-muted px-3 py-1">
          {caso.tag}
        </span>
      </div>
      <h3 className="text-2xl font-bold text-revuelta-text mb-3 group-hover:text-revuelta-accent transition-colors duration-500">
        {caso.titulo}
      </h3>
      <p className="font-mono text-sm text-revuelta-dim leading-relaxed max-w-md">
        {caso.desc}
      </p>
    </div>
  );
}

export function CasosSection() {
  return (
    <section id="casos" className="relative px-8 py-32 max-w-[1200px] mx-auto">
      <div className="mb-20">
        <span className="font-mono text-xs text-revuelta-dim tracking-[0.4em] uppercase block mb-4">
          Casos
        </span>
        <h2 className="text-5xl font-bold text-revuelta-text leading-tight max-w-lg">
          {"Lo que hicimos cuando nadie miraba."}
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-4">
        {casos.map((caso, i) => (
          <CasoCard key={caso.id} caso={caso} index={i} />
        ))}
      </div>
    </section>
  );
}
