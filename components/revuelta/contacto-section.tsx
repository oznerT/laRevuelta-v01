"use client";

import { useRef, useState, useEffect } from "react";

export function ContactoSection() {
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
    <section
      id="contacto"
      ref={ref}
      className="relative px-8 py-40 max-w-[1200px] mx-auto flex flex-col items-center text-center"
    >
      <div
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 0.8s ease, transform 0.8s ease",
        }}
      >
        <p className="font-mono text-xs text-revuelta-dim tracking-[0.4em] uppercase mb-6">
          Contacto
        </p>
        <h2 className="text-4xl md:text-6xl font-bold text-revuelta-text mb-8 leading-tight">
          {"Inicia el caos."}
        </h2>
        <a
          href="mailto:hola@larevuelta.co"
          className="inline-block font-mono text-sm text-revuelta-accent tracking-[0.2em] uppercase border border-revuelta-accent px-8 py-4 hover:bg-revuelta-accent hover:text-revuelta-bg transition-colors duration-500"
        >
          {"Escribinos"}
        </a>
      </div>

      {/* Footer line */}
      <div className="mt-32 w-full border-t border-revuelta-muted pt-6 flex items-center justify-between font-mono text-[10px] text-revuelta-dim tracking-[0.2em] uppercase">
        <span>{"LA REVUELTA"}</span>
        <span>{"2026"}</span>
      </div>
    </section>
  );
}
