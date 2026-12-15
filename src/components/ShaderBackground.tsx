"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { MeshDistortMaterial, Float, Sphere } from "@react-three/drei";

function Scene() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#9333ea" />
      <pointLight position={[-10, -10, -10]} intensity={1} color="#3b82f6" />
      <spotLight position={[0, 5, 0]} intensity={2} color="#ec4899" />

      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <Sphere args={[1, 128, 128]} ref={meshRef}>
          <MeshDistortMaterial
            color="#1e1b4b"
            speed={3}
            distort={0.4}
            radius={1}
          />
        </Sphere>
      </Float>

      {/* Background Glow */}
      <Sphere args={[4, 32, 32]}>
        <meshBasicMaterial color="#050505" side={THREE.BackSide} />
      </Sphere>
    </>
  );
}

export default function ShaderBackground() {
  return (
    <div className="fixed inset-0 -z-10 bg-[#020617]">
      <Canvas camera={{ position: [0, 0, 3] }}>
        <Scene />
      </Canvas>
    </div>
  );
}
