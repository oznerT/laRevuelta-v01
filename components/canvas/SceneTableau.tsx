'use client';

import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { useScrollStore } from '../ScrollRig';
import * as THREE from 'three';
import { useRef, useEffect } from 'react';

// Intentar cargar el modelo - probar ambas rutas posibles
const MODEL_PATH = '/mesa_personas.glb/mesa_con_personas/base_basic_pbr.glb';

// Pre-cargar
useGLTF.preload(MODEL_PATH);

export default function SceneTableau() {
    const sceneRef = useRef<THREE.Group>(null);
    const heroLightRef = useRef<THREE.SpotLight>(null);
    const rimLightRef = useRef<THREE.SpotLight>(null);

    const modelo = useGLTF(MODEL_PATH);

    // Encontrar el mesh del "héroe" central al montar
    useEffect(() => {
        if (!sceneRef.current) return;

        // Recorrer el modelo para aplicar materiales mejorados
        sceneRef.current.traverse((child) => {
            if (child instanceof THREE.Mesh) {
                // Asegurar que tenga material PBR
                if (child.material instanceof THREE.MeshStandardMaterial) {
                    child.material.roughness = 0.7;
                    child.material.metalness = 0.2;
                    child.castShadow = true;
                    child.receiveShadow = true;
                }
            }
        });
    }, []);

    useFrame(() => {
        const scrollP = useScrollStore.getState().progress;

        if (!sceneRef.current) return;

        // ═══ APARICIÓN + ZOOM (0.00 -> 0.30) ═══
        if (scrollP < 0.30) {
            sceneRef.current.visible = true;

            // Opacity: 0 -> 1 (primeros 10% de scroll)
            const fadeInProgress = Math.min(scrollP * 10, 1);

            // Scale: 1.0 -> 2.0 (zoom in dramático desde tamaño visible)
            const scaleProgress = scrollP / 0.30;
            const scale = THREE.MathUtils.lerp(1.0, 2.0, scaleProgress);
            sceneRef.current.scale.setScalar(scale);

            // Aplicar fade in a todos los materiales
            sceneRef.current.traverse((child) => {
                if (child instanceof THREE.Mesh && child.material) {
                    child.material.transparent = true;
                    child.material.opacity = fadeInProgress;
                }
            });

        } else if (scrollP < 0.35) {
            // Mantener visible
            sceneRef.current.visible = true;

        } else if (scrollP < 0.45) {
            // ═══ FADE OUT (0.35 -> 0.45) ═══
            const fadeOutProgress = (scrollP - 0.35) / 0.10;
            const opacity = THREE.MathUtils.lerp(1, 0, fadeOutProgress);

            sceneRef.current.traverse((child) => {
                if (child instanceof THREE.Mesh && child.material) {
                    child.material.transparent = true;
                    child.material.opacity = opacity;
                }
            });

        } else {
            // Ocultar completamente
            sceneRef.current.visible = false;
        }

        // ═══ ILUMINACIÓN DINÁMICA (Hero Light) ═══
        if (heroLightRef.current && scrollP < 0.35) {
            // Micro-scroll: intensidad aumenta inmediatamente
            const t = Math.min(scrollP * 50, 1);
            heroLightRef.current.intensity = THREE.MathUtils.lerp(3, 18, t);
        }

        // Rim light intensity
        if (rimLightRef.current && scrollP < 0.35) {
            const t = Math.min(scrollP * 30, 1);
            rimLightRef.current.intensity = THREE.MathUtils.lerp(2, 8, t);
        }
    });

    if (!modelo || !modelo.scene) {
        return null;
    }

    return (
        <group position={[0, 0, 0]}>
            {/* MODELO COMPLETO (mesa + personas) */}
            <primitive
                ref={sceneRef}
                object={modelo.scene.clone()}
                position={[0, 0, -2]}
                scale={1.5}
                rotation={[0, 0, 0]}
            />

            {/* ═══ ILUMINACIÓN CINEMATOGRÁFICA ═══ */}

            {/* Hero Spotlight (centro, dorado) */}
            <spotLight
                ref={heroLightRef}
                position={[0, 6, 2]}
                target-position={[0, 0, -2]}
                angle={0.3}
                penumbra={0.95}
                intensity={5}
                color="#FBC30A"
                castShadow
                shadow-mapSize-width={2048}
                shadow-mapSize-height={2048}
            />

            {/* Rim Light (trasero, azul frío para contraste) */}
            <spotLight
                ref={rimLightRef}
                position={[0, 3, 3]}
                target-position={[0, 0, -4]}
                angle={0.8}
                penumbra={0.7}
                intensity={2}
                color="#4A90E2"
            />

            {/* Fill Light (frontal suave) */}
            <directionalLight
                position={[0, 4, 8]}
                intensity={0.8}
                color="#ffffff"
            />

            {/* Ambient Light (base) */}
            <ambientLight intensity={0.3} color="#E5E5E5" />

            {/* Luz de ambiente cálida desde atrás */}
            <pointLight
                position={[0, 2, -8]}
                intensity={1}
                color="#FF8C00"
                distance={15}
                decay={2}
            />

            {/* Volumetric back lights para atmósfera */}
            <pointLight
                position={[-3, 2, -6]}
                intensity={2}
                color="#E5E5E5"
                distance={12}
            />
            <pointLight
                position={[3, 2, -6]}
                intensity={2}
                color="#E5E5E5"
                distance={12}
            />
        </group>
    );
}
