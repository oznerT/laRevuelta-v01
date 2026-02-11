'use client';

import { useFrame } from '@react-three/fiber';
import { useScrollStore } from '../ScrollRig';
import * as THREE from 'three';

export default function CameraRig() {
    const lookAtTarget = new THREE.Vector3();

    useFrame((state) => {
        const scrollP = useScrollStore.getState().progress;

        const parallaxX = state.pointer.x * 0.15;
        const parallaxY = state.pointer.y * 0.08;

        // Micro-dolly en primeros pixels
        const microDolly = Math.min(scrollP * 50, 1) * -0.3;

        if (scrollP < 0.35) {
            // TABLEAU - Cámara CERCA
            const t = scrollP / 0.35;
            const ease = t * t;

            state.camera.position.set(
                0 + parallaxX,
                THREE.MathUtils.lerp(0.5, 1.8, ease) + parallaxY,
                THREE.MathUtils.lerp(5, 7, ease) + microDolly
            );

            lookAtTarget.set(0, 0.3, -2);

        } else if (scrollP < 0.70) {
            // TRANSITION
            const t = (scrollP - 0.35) / 0.35;

            state.camera.position.set(
                THREE.MathUtils.lerp(0, 2, t) + parallaxX,
                THREE.MathUtils.lerp(2.5, 5, t) + parallaxY,
                THREE.MathUtils.lerp(8, 15, t)
            );

            lookAtTarget.set(
                THREE.MathUtils.lerp(0, 2, t),
                THREE.MathUtils.lerp(0.3, 3, t),
                -0.5
            );

        } else {
            // CITY
            const t = (scrollP - 0.70) / 0.30;

            state.camera.position.set(
                THREE.MathUtils.lerp(2, 5, t) + parallaxX,
                THREE.MathUtils.lerp(5, 8, t) + parallaxY,
                THREE.MathUtils.lerp(15, 25, t)
            );

            lookAtTarget.set(
                THREE.MathUtils.lerp(2, 5, t),
                THREE.MathUtils.lerp(3, 5, t),
                -5
            );
        }

        state.camera.lookAt(lookAtTarget);
    });

    return null;
}
