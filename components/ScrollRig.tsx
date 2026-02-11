'use client';

import { create } from 'zustand';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollState {
    progress: number;
    stage: 'Tableau' | 'Transition' | 'City';
    setProgress: (p: number) => void;
    setStage: (s: 'Tableau' | 'Transition' | 'City') => void;
}

export const useScrollStore = create<ScrollState>((set) => ({
    progress: 0,
    stage: 'Tableau',
    setProgress: (p) => set({ progress: p }),
    setStage: (s) => set({ stage: s }),
}));

export default function ScrollRig() {
    const { setProgress, setStage } = useScrollStore();

    useEffect(() => {
        const spacer = document.getElementById('scroll-wrapper');
        if (!spacer) {
            console.error('Spacer not found');
            return;
        }

        // ROBUST: ScrollTrigger + RAF backup
        const totalHeight = window.innerHeight * 6; // 600vh
        const maxScroll = totalHeight - window.innerHeight;

        // Helper
        const updateStore = (p: number) => {
            setProgress(p);
            if (p < 0.35) setStage('Tableau');
            else if (p < 0.70) setStage('Transition');
            else setStage('City');

            // Animar wordmark con scroll
            const wordmarkEl = document.getElementById('wordmark-container');
            if (wordmarkEl) {
                const wordmarkOpacity = 1 - Math.min(p * 5, 1);
                const wordmarkY = p * 100;
                wordmarkEl.style.opacity = wordmarkOpacity.toString();
                wordmarkEl.style.transform = `translateX(-50%) translateY(-${wordmarkY}px)`;
            }
        };

        // A) ScrollTrigger
        const trigger = ScrollTrigger.create({
            trigger: spacer,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.3,
            onUpdate: (self) => {
                updateStore(self.progress);
            }
        });

        // B) RAF backup (catches edge cases)
        let rAF = -1;
        const loop = () => {
            const currentY = window.scrollY;
            const rawP = gsap.utils.clamp(0, 1, currentY / maxScroll);

            // Only update if ST isn't active or progress is stuck
            const storeP = useScrollStore.getState().progress;
            if (currentY > 10 && storeP === 0) {
                updateStore(rawP);
            }

            rAF = requestAnimationFrame(loop);
        };
        loop();

        return () => {
            trigger.kill();
            cancelAnimationFrame(rAF);
        };
    }, [setProgress, setStage]);

    return null; // Spacer is now in page.tsx
}
