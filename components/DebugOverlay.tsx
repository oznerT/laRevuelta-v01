'use client';

import { useScrollStore } from "./ScrollRig";
import { useEffect, useState } from "react";

export default function DebugOverlay() {
    const { progress, stage } = useScrollStore();
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    if (process.env.NODE_ENV === 'production') return null;

    return (
        <div className="fixed top-4 left-4 z-[9999] bg-black/80 text-green-500 font-mono text-xs p-2 border border-green-900 pointer-events-none">
            <div>SCROLL Y: {scrollY.toFixed(0)}px</div>
            <div>PROGRESS: {progress.toFixed(3)}</div>
            <div>STAGE: {stage}</div>
        </div>
    );
}
