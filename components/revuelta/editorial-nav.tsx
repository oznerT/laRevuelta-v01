"use client";

/**
 * Minimal nav that only appears once you enter the editorial content.
 * No blue, no underline, mono typeface.
 */
export function EditorialNav({
  visible,
}: {
  visible: boolean;
}) {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-8 py-5 font-mono text-xs tracking-[0.2em] uppercase"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(-100%)",
        transition: "opacity 0.5s ease, transform 0.5s ease",
        pointerEvents: visible ? "auto" : "none",
        background: "linear-gradient(to bottom, #050505 60%, transparent)",
      }}
    >
      <span className="text-revuelta-accent font-sans font-bold text-sm tracking-[0.15em]">
        {"LR"}
      </span>
      <div className="flex items-center gap-8">
        <a
          href="#casos"
          className="text-revuelta-dim hover:text-revuelta-text transition-colors duration-300"
        >
          Casos
        </a>
        <a
          href="#metodo"
          className="text-revuelta-dim hover:text-revuelta-text transition-colors duration-300"
        >
          {"Metodo"}
        </a>
        <a
          href="#contacto"
          className="text-revuelta-dim hover:text-revuelta-text transition-colors duration-300"
        >
          Contacto
        </a>
      </div>
    </nav>
  );
}
