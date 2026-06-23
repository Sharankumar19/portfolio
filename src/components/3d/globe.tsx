"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function GlobeMesh() {
  const globeRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (!globeRef.current) return;
    globeRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  // Generate random points on sphere for location markers
  const pointsPositions = useMemo(() => {
    const count = 100;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const phi = Math.random() * Math.PI * 2;
      const theta = Math.random() * Math.PI;
      const radius = 1.02;
      positions[i * 3] = radius * Math.sin(theta) * Math.cos(phi);
      positions[i * 3 + 1] = radius * Math.sin(theta) * Math.sin(phi);
      positions[i * 3 + 2] = radius * Math.cos(theta);
    }
    return positions;
  }, []);

  // Connection lines between points
  const linesPositions = useMemo(() => {
    const positions: number[] = [];
    const pointCount = 20;
    for (let i = 0; i < pointCount; i++) {
      const phi1 = Math.random() * Math.PI * 2;
      const theta1 = Math.random() * Math.PI;
      const phi2 = Math.random() * Math.PI * 2;
      const theta2 = Math.random() * Math.PI;
      const radius = 1.02;

      positions.push(
        radius * Math.sin(theta1) * Math.cos(phi1),
        radius * Math.sin(theta1) * Math.sin(phi1),
        radius * Math.cos(theta1),
        radius * Math.sin(theta2) * Math.cos(phi2),
        radius * Math.sin(theta2) * Math.sin(phi2),
        radius * Math.cos(theta2)
      );
    }
    return new Float32Array(positions);
  }, []);

  return (
    <>
      {/* Globe sphere */}
      <Sphere ref={globeRef} args={[1, 64, 64]}>
        <MeshDistortMaterial
          color="#0a192f"
          emissive="#00F5FF"
          emissiveIntensity={0.1}
          roughness={0.8}
          metalness={0.2}
          distort={0.2}
          speed={2}
          wireframe
        />
      </Sphere>

      {/* Inner glow */}
      <Sphere args={[0.98, 32, 32]}>
        <meshBasicMaterial color="#00F5FF" transparent opacity={0.05} />
      </Sphere>

      {/* Location points */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[pointsPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial size={0.03} color="#00F5FF" sizeAttenuation transparent opacity={0.8} />
      </points>

      {/* Atmosphere */}
      <Sphere args={[1.2, 32, 32]}>
        <meshStandardMaterial
          color="#00F5FF"
          transparent
          opacity={0.1}
          side={THREE.BackSide}
        />
      </Sphere>
    </>
  );
}

export function Globe() {
  return (
    <div className="w-full h-[400px] relative">
      <Canvas
        camera={{ position: [0, 0, 3], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[5, 5, 5]} intensity={1} color="#00F5FF" />
        <pointLight position={[-5, -5, -5]} intensity={0.5} color="#7B61FF" />
        <GlobeMesh />
      </Canvas>
    </div>
  );
}
