'use client';

import { useScrollStore } from '../ScrollRig';
// import { useFrame } from '@react-three/fiber'; // Removed unused import 
// Actually, we can just use useScrollStore in a rAF loop or use addEffect from fiber, 
// OR simpler: just subscribe to the store if it updates frequently enough? 
// No, store updates on scroll. We can use a simple rAF or useFrame if it was inside Canvas, but it is not.
// However, since we are using Zustand, we can subscribe to changes, BUT for 60fps animation it's better to read ref.
// Let's use `useFrame` if we can render this inside Canvas? No, it's UI.
// Effective approach for UI syncing with ScrollTrigger without Canvas: 
// We can use `useScrollStore` combined with `useLayoutEffect` or `requestAnimationFrame`.
// Since `ScrollRig` updates the store, we can subscribe.
// BETTER: The store updates on `onUpdate`. That is frequent.
// Let's use `useScrollStore(state => state.progress)` directly? 
// Might be too many renders. 
// OPTIMIZATION: Use `useScrollStore.getState().progress` in a `useLayoutEffect` loop or `requestAnimationFrame`.

import { useEffect, useRef } from 'react';

export default function Wordmark() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let rAF = -1;

        const update = () => {
            const progress = useScrollStore.getState().progress;
            if (!containerRef.current) return;

            // ANIMATION LOGIC
            // 0.00 - 0.02: Visible (opacity 0.85, scale 1)
            // 0.02 - 0.06: Fade out + Scale up (1 -> 1.06)
            // > 0.06: Hidden (pointer-events-none)

            if (progress <= 0.02) {
                containerRef.current.style.opacity = '0.85';
                containerRef.current.style.transform = 'scale(1)';
                containerRef.current.style.pointerEvents = 'auto';
            } else if (progress < 0.06) {
                // Normalize 0.02-0.06 to 0-1
                const t = (progress - 0.02) / 0.04;
                // Fade 0.85 -> 0
                const opacity = 0.85 * (1 - t);
                // Scale 1 -> 1.06
                const scale = 1 + (0.06 * t);

                containerRef.current.style.opacity = opacity.toFixed(3);
                containerRef.current.style.transform = `scale(${scale})`;
                containerRef.current.style.pointerEvents = 'none';
            } else {
                containerRef.current.style.opacity = '0';
                containerRef.current.style.pointerEvents = 'none';
            }

            rAF = requestAnimationFrame(update);
        };

        update();
        return () => cancelAnimationFrame(rAF);
    }, []);

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center mix-blend-difference transition-transform will-change-transform"
        >
            <svg
                viewBox="0 0 800 120"
                className="w-[70vw] max-w-[640px] h-auto text-[#E5E5E5]"
                fill="currentColor"
            >
                <defs>
                    <filter id="grain">
                        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" result="noise" />
                        <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.5 0" />
                        <feComposite operator="in" in2="SourceGraphic" result="grain" />
                        <feBlend mode="multiply" in="grain" in2="SourceGraphic" />
                    </filter>
                </defs>

                {/* LA REVUELTA - Custom Stencil Paths */}
                <g style={{ filter: "url(#grain)" }}>
                    {/* L */}
                    <path d="M50,20 V90 H90" stroke="currentColor" strokeWidth="8" fill="none" />
                    {/* A */}
                    <path d="M110,90 L130,20 L150,90 M115,70 H145" stroke="currentColor" strokeWidth="8" fill="none" />

                    {/* R (Yellow Accent) */}
                    <path d="M190,90 V20 H220 C240,20 240,55 220,55 H190 L230,90" stroke="#FBC30A" strokeWidth="8" fill="none" />

                    {/* E */}
                    <path d="M250,90 V20 H290 M250,55 H280 M250,90 H290" stroke="currentColor" strokeWidth="8" fill="none" />
                    {/* V */}
                    <path d="M310,20 L330,90 L350,20" stroke="currentColor" strokeWidth="8" fill="none" />
                    {/* U */}
                    <path d="M370,20 V80 C370,95 410,95 410,80 V20" stroke="currentColor" strokeWidth="8" fill="none" />
                    {/* E */}
                    <path d="M430,90 V20 H470 M430,55 H460 M430,90 H470" stroke="currentColor" strokeWidth="8" fill="none" />
                    {/* L */}
                    <path d="M490,20 V90 H530" stroke="currentColor" strokeWidth="8" fill="none" />
                    {/* T */}
                    <path d="M550,20 H610 M580,20 V90" stroke="currentColor" strokeWidth="8" fill="none" />
                    {/* A */}
                    <path d="M630,90 L650,20 L670,90 M635,70 H665" stroke="currentColor" strokeWidth="8" fill="none" />
                </g>
            </svg>
        </div>
    );
}
