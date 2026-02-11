"use client";

import { useInView } from "@/hooks/use-in-view";

export function ContactoSection() {
  const { ref, isVisible } = useInView(0.2);

  return (
    <section id="contacto" className="px-[4%] py-32 md:py-44">
      <div
        ref={ref}
        className="animate-in-view flex flex-col items-start gap-8"
        style={isVisible ? { opacity: 1, transform: "translateY(0)" } : {}}
      >
        <h2 className="font-sans text-5xl font-bold leading-none tracking-tight text-revuelta-text md:text-7xl lg:text-8xl">
          Inicia el caos.
        </h2>

        <a
          href="mailto:hola@larevuelta.studio"
          className="group relative inline-flex items-center gap-2 font-mono text-sm tracking-widest text-revuelta-accent transition-colors hover:text-revuelta-text"
        >
          <span className="relative">
            ESCRIBINOS
            <span className="absolute -bottom-0.5 left-0 h-px w-full bg-revuelta-accent transition-all duration-300 group-hover:bg-revuelta-text" />
          </span>
          <svg
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
            viewBox="0 0 14 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M1 7h12M8 2l5 5-5 5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </section>
  );
}
