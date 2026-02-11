"use client";

import { useRef, useState, useEffect } from "react";

const bloques = [
  {
    num: "I",
    titulo: "Diagnostico brutal",
    desc: "No empezamos con workshops. Empezamos con preguntas incomodas. Lo que no se dice es lo que mas importa.",
    detalle: "Duracion: 1-2 semanas / Output: mapa de tensiones",
  },
  {
    num: "II",
    titulo: "Prototipo de caos",
    desc: "Construimos rapido, rompemos mas rapido. Cada iteracion descarta lo seguro y amplifica lo raro.",
    detalle: "Duracion: 3-4 semanas / Output: 3 rutas divergentes",
  },
  {
    num: "III",
    titulo: "La mesa",
    desc: "Sentamos a todos los que importan. Sin PowerPoint. Sin agenda. Solo la verdad sobre la mesa.",
    detalle: "Duracion: 1 sesion / Output: decision final",
  },
];

function MetodoBloque({
  bloque,
  index,
}: {
  bloque: (typeof bloques)[number];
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
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="border border-revuelta-muted p-8 flex flex-col justify-between"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: `opacity 0.7s ease ${index * 0.15}s, transform 0.7s ease ${index * 0.15}s`,
      }}
    >
      <div>
        <span className="font-mono text-revuelta-accent text-lg font-semibold block mb-6">
          {bloque.num}
        </span>
        <h3 className="text-xl font-bold text-revuelta-text mb-4">
          {bloque.titulo}
        </h3>
        <p className="font-mono text-sm text-revuelta-dim leading-relaxed">
          {bloque.desc}
        </p>
      </div>
      <p className="font-mono text-[10px] text-revuelta-dim tracking-[0.2em] uppercase mt-8 pt-4 border-t border-revuelta-muted">
        {bloque.detalle}
      </p>
    </div>
  );
}

export function MetodoSection() {
  return (
    <section id="metodo" className="relative px-8 py-32 max-w-[1200px] mx-auto">
      <div className="mb-20">
        <span className="font-mono text-xs text-revuelta-dim tracking-[0.4em] uppercase block mb-4">
          {"Metodo"}
        </span>
        <h2 className="text-5xl font-bold text-revuelta-text leading-tight max-w-lg">
          {"Tres movimientos. Sin red."}
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {bloques.map((bloque, i) => (
          <MetodoBloque key={bloque.num} bloque={bloque} index={i} />
        ))}
      </div>
    </section>
  );
}
