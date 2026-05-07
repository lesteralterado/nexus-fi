"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Bar({ position, height, delay }: { position: [number, number, number]; height: number; delay: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.elapsedTime + delay;
      const scale = Math.min(1, Math.max(0.1, (t % 3) / 2)) * height;
      meshRef.current.scale.y = scale;
      meshRef.current.position.y = position[1] + scale / 2;
    }
  });

  return (
    <mesh ref={meshRef} position={[position[0], position[1], position[2]]}>
      <boxGeometry args={[0.15, 1, 0.15]} />
      <meshStandardMaterial
        color="#FFFFFF"
        emissive="#FFFFFF"
        emissiveIntensity={0.3}
        roughness={0.2}
        metalness={0.8}
      />
    </mesh>
  );
}

function GridPlane() {
  return (
    <group>
      {/* Grid lines */}
      {Array.from({ length: 11 }).map((_, i) => (
        <line key={`h-${i}`}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[
                new Float32Array([-2, 0, i - 5, 2, 0, i - 5]),
                3,
              ]}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#666666" opacity={0.2} transparent />
        </line>
      ))}
      {Array.from({ length: 11 }).map((_, i) => (
        <line key={`v-${i}`}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[
                new Float32Array([i - 5, 0, -2, i - 5, 0, 2]),
                3,
              ]}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#666666" opacity={0.2} transparent />
        </line>
      ))}
    </group>
  );
}

function Bars() {
  const bars = [
    { position: [-1.5, 0, 0] as [number, number, number], height: 1.2, delay: 0 },
    { position: [-1.0, 0, 0] as [number, number, number], height: 1.8, delay: 0.2 },
    { position: [-0.5, 0, 0] as [number, number, number], height: 1.4, delay: 0.4 },
    { position: [0, 0, 0] as [number, number, number], height: 2.2, delay: 0.6 },
    { position: [0.5, 0, 0] as [number, number, number], height: 1.9, delay: 0.8 },
    { position: [1.0, 0, 0] as [number, number, number], height: 2.8, delay: 1.0 },
    { position: [1.5, 0, 0] as [number, number, number], height: 2.5, delay: 1.2 },
  ];

  return (
    <>
      {bars.map((bar, i) => (
        <Bar key={i} {...bar} />
      ))}
    </>
  );
}

export default function FeatureCanvas3() {
  return (
    <Canvas
      camera={{ position: [0, 3, 5], fov: 50 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
    >
      <color attach="background" args={["transparent"]} />
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={0.8} color="#FFFFFF" />
      
      <Bars />
      <GridPlane />
    </Canvas>
  );
}
