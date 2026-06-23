"use client";

import { useMemo, useRef } from "react";
import { useFrame, Canvas } from "@react-three/fiber";
import * as THREE from "three";

function Stars({ count = 2000 }) {
  const points = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = THREE.MathUtils.randFloatSpread(360);
      const phi = THREE.MathUtils.randFloatSpread(360);
      arr[i * 3] = Math.sin(theta) * Math.cos(phi) * 50;
      arr[i * 3 + 1] = Math.sin(theta) * Math.sin(phi) * 50;
      arr[i * 3 + 2] = Math.cos(theta) * 50;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!points.current) return;
    points.current.rotation.y = state.clock.elapsedTime * 0.02;
    points.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.1;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        color="#ffffff"
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
}

function ShootingStar() {
  const ref = useRef<THREE.Mesh>(null);
  const velocity = useRef({ x: -0.5, y: 0.3, z: 0 });

  useFrame((state) => {
    if (!ref.current) return;

    ref.current.position.x += velocity.current.x;
    ref.current.position.y += velocity.current.y;

    if (ref.current.position.x < -30 || ref.current.position.y > 30) {
      ref.current.position.set(
        20 + Math.random() * 10,
        -10 + Math.random() * 10,
        -10 - Math.random() * 10
      );
      velocity.current.x = -0.3 - Math.random() * 0.5;
      velocity.current.y = 0.2 + Math.random() * 0.3;
    }
  });

  return (
    <mesh ref={ref} position={[20, -10, -10]}>
      <sphereGeometry args={[0.05, 8, 8]} />
      <meshBasicMaterial color="#00F5FF" />
    </mesh>
  );
}

export function StarField() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 30], fov: 60 }}>
        <Stars count={3000} />
        <ShootingStar />
        <ShootingStar />
        <ShootingStar />
      </Canvas>
    </div>
  );
}
