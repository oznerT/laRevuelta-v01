'use client';

import { useFrame } from '@react-three/fiber';
import { useScrollStore } from '../ScrollRig';
import * as THREE from 'three';
import { useRef, useMemo, useEffect } from 'react';

const boxGeo = new THREE.BoxGeometry(1, 1, 1);
const cityMat = new THREE.MeshStandardMaterial({ color: "#222", roughness: 0.9, metalness: 0 });

export default function SceneCity() {
    const meshRef = useRef<THREE.InstancedMesh>(null);
    const goldRef = useRef<THREE.Mesh>(null);
    const count = 50;
    const tempDummy = useMemo(() => new THREE.Object3D(), []);

    useEffect(() => {
        if (!meshRef.current) return;

        // Random City Layout
        for (let i = 0; i < count; i++) {
            const x = (Math.random() - 0.5) * 30;
            const z = (Math.random() - 0.5) * 30 - 10; // Behind
            const h = Math.random() * 5 + 1;

            tempDummy.position.set(x, h / 2, z);
            tempDummy.scale.set(1 + Math.random(), h, 1 + Math.random());
            tempDummy.updateMatrix();
            meshRef.current.setMatrixAt(i, tempDummy.matrix);
        }
        meshRef.current.instanceMatrix.needsUpdate = true;
    }, []);

    useFrame(() => {
        const scrollP = useScrollStore.getState().progress;

        // Fade in logic (Transition start at 0.45)
        const visible = scrollP > 0.45;

        if (meshRef.current) meshRef.current.visible = visible;
        if (goldRef.current) goldRef.current.visible = visible;

        if (goldRef.current && visible) {
            // Maybe rotate or float the gold building
            goldRef.current.rotation.y += 0.001;
        }
    });

    return (
        <group position={[0, -5, -10]}>
            {/* City Instances */}
            <instancedMesh ref={meshRef} args={[boxGeo, cityMat, count]} />

            {/* Golden Building (Target) - Brutalist Setbacks */}
            <group position={[5, 1, 0]} rotation={[0, -0.5, 0]}>
                {/* Base */}
                <mesh ref={goldRef} position={[0, 4, 0]} castShadow receiveShadow>
                    <boxGeometry args={[4, 8, 4]} />
                    <meshStandardMaterial
                        color="#DAA520"
                        metalness={0.9} // Higher metalness for gold
                        roughness={0.1}
                        emissive="#DAA520"
                        emissiveIntensity={0.2}
                    />
                </mesh>
                {/* Mid Section setback */}
                <mesh position={[0.5, 9, 0.5]} castShadow receiveShadow>
                    <boxGeometry args={[3, 4, 3]} />
                    <meshStandardMaterial color="#B8860B" metalness={0.8} roughness={0.2} />
                </mesh>
                {/* Top Section setback */}
                <mesh position={[-0.5, 12, -0.5]} castShadow receiveShadow>
                    <boxGeometry args={[2, 3, 2]} />
                    <meshStandardMaterial color="#FFD700" metalness={1} roughness={0.1} />
                </mesh>
                {/* Side protrusion */}
                <mesh position={[2, 6, 0]}>
                    <boxGeometry args={[1, 6, 2]} />
                    <meshStandardMaterial color="#CD853F" metalness={0.6} roughness={0.3} />
                </mesh>
            </group>
        </group>
    );
}
