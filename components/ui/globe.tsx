"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function AnimatedSphere() {
    const meshRef = useRef<THREE.Mesh>(null);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const materialRef = useRef<any>(null);

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        if (meshRef.current && materialRef.current) {
            materialRef.current.distort = 0.3 + Math.sin(t) * 0.2;
            meshRef.current.rotation.x = t * 0.1;
            meshRef.current.rotation.y = t * 0.1;
        }
    });

    return (
        <Sphere visible args={[1, 64, 64]} scale={2.2} ref={meshRef}>
            <MeshDistortMaterial
                ref={materialRef}
                color="#8b5cf6"
                attach="material"
                distort={0.4}
                speed={1.5}
                roughness={0}
                metalness={0.9}
                wireframe
            />
        </Sphere>
    );
}

export function Globe() {
    return (
        <div className="w-full h-full min-h-[500px] flex items-center justify-center">
            <Canvas camera={{ position: [0, 0, 4.5] }} gl={{ alpha: true, antialias: true }} dpr={[1, 2]}>
                <ambientLight intensity={1} />
                <directionalLight position={[2, 5, 2]} intensity={2} />
                <AnimatedSphere />
            </Canvas>
        </div>
    );
}
