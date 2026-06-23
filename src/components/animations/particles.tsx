"use client";

import { useEffect, useRef, useState } from "react";
import { useFrame, Canvas } from "@react-three/fiber";
import * as THREE from "three";

function Particles({ count = 500 }) {
  const mesh = useRef<THREE.Points>(null);
  const positions = useRef<Float32Array>(new Float32Array(count * 3));
  const velocities = useRef<Float32Array>(new Float32Array(count * 3));

  useEffect(() => {
    for (let i = 0; i < count; i++) {
      positions.current[i * 3] = (Math.random() - 0.5) * 20;
      positions.current[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions.current[i * 3 + 2] = (Math.random() - 0.5) * 20;

      velocities.current[i * 3] = (Math.random() - 0.5) * 0.01;
      velocities.current[i * 3 + 1] = (Math.random() - 0.5) * 0.01;
      velocities.current[i * 3 + 2] = (Math.random() - 0.5) * 0.01;
    }
  }, [count]);

  useFrame(() => {
    if (!mesh.current) return;

    const geometry = mesh.current.geometry;
    const positionAttribute = geometry.getAttribute("position") as THREE.BufferAttribute;
    const positionArray = positionAttribute.array as Float32Array;

    for (let i = 0; i < count; i++) {
      positionArray[i * 3] += velocities.current[i * 3];
      positionArray[i * 3 + 1] += velocities.current[i * 3 + 1];
      positionArray[i * 3 + 2] += velocities.current[i * 3 + 2];

      if (Math.abs(positionArray[i * 3]) > 10) velocities.current[i * 3] *= -1;
      if (Math.abs(positionArray[i * 3 + 1]) > 10) velocities.current[i * 3 + 1] *= -1;
      if (Math.abs(positionArray[i * 3 + 2]) > 10) velocities.current[i * 3 + 2] *= -1;
    }

    positionAttribute.needsUpdate = true;
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions.current, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#00F5FF"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

function FloatingParticlesCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 75 }}
      style={{ position: "fixed", top: 0, left: 0, pointerEvents: "none", zIndex: 0 }}
    >
      <Particles count={1000} />
      <ambientLight intensity={0.5} />
    </Canvas>
  );
}

export function FloatingParticles() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return <FloatingParticlesCanvas />;
}
