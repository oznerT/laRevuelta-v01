'use client';

import { Canvas } from '@react-three/fiber';
import { EffectComposer, Bloom, Noise } from '@react-three/postprocessing';
import { PerformanceMonitor } from '@react-three/drei';
import { useState, Suspense } from 'react';
import * as THREE from 'three';
import SceneTableau from './SceneTableau';
import SceneCity from './SceneCity';
import CameraRig from './CameraRig';

export default function Experience() {
    const [dpr, setDpr] = useState(1.5); // Default high-ish, will clamp to 1..1.25 on load/perf

    return (
        <Canvas
            shadows
            dpr={dpr}
            gl={{
                antialias: true,
                stencil: false,
                alpha: false,
                powerPreference: "high-performance",
                toneMapping: THREE.ACESFilmicToneMapping,
                toneMappingExposure: 1.2
            }}
            camera={{ position: [0, 1, 6], fov: 45 }}
            style={{ width: '100%', height: '100%' }}
        >

            <color attach="background" args={["#050505"]} />
            <fog attach="fog" args={["#1a1a1a", 3, 18]} />

            <PerformanceMonitor
                onIncline={() => setDpr(1.25)}
                onDecline={() => setDpr(1)}
            >
                <Suspense fallback={null}>
                    <group>
                        <SceneTableau />
                        <SceneCity />
                    </group>

                    <ambientLight intensity={0.3} color="#ffffff" />
                    <spotLight
                        position={[8, 12, 10]}
                        angle={0.5}
                        penumbra={0.7}
                        intensity={1.5}
                        castShadow
                        color="#ffffff"
                    />
                    <pointLight position={[-5, 5, -5]} intensity={0.5} color="#fff" />

                    <CameraRig />

                    <EffectComposer disableNormalPass>
                        <Bloom
                            luminanceThreshold={0.6}
                            mipmapBlur
                            intensity={0.8}
                            radius={0.9}
                            levels={8}
                        />
                        <Noise opacity={0.05} />
                    </EffectComposer>
                </Suspense>
            </PerformanceMonitor>
        </Canvas>
    );
}
