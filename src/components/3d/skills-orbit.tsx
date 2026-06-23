"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text, Float, Billboard } from "@react-three/drei";
import * as THREE from "three";
import { skills } from "@/data";

function SkillNode({ position, skill, index }: { position: [number, number, number]; skill: typeof skills[0]; index: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current || !ringRef.current) return;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
    ringRef.current.rotation.z = state.clock.elapsedTime * 0.3;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
      <group position={position}>
        {/* Core sphere */}
        <mesh ref={meshRef}>
          <icosahedronGeometry args={[0.3, 1]} />
          <meshStandardMaterial
            color={skill.color}
            emissive={skill.color}
            emissiveIntensity={0.3}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
        {/* Ring */}
        <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.4, 0.02, 16, 100]} />
          <meshStandardMaterial color={skill.color} emissive={skill.color} emissiveIntensity={0.5} transparent opacity={0.6} />
        </mesh>
        {/* Skill name */}
        <Billboard>
          <Text
            position={[0, 0.6, 0]}
            fontSize={0.15}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
            font="/fonts/Inter-Regular.ttf"
          >
            {skill.name}
          </Text>
        </Billboard>
      </group>
    </Float>
  );
}

function OrbitalRings() {
  const ringRefs = useRef<THREE.Mesh[]>([]);

  useFrame((state) => {
    ringRefs.current.forEach((ring, i) => {
      if (!ring) return;
      ring.rotation.x = state.clock.elapsedTime * (0.1 + i * 0.05);
      ring.rotation.y = state.clock.elapsedTime * (0.05 + i * 0.02);
    });
  });

  return (
    <>
      {[2, 3, 4, 5].map((radius, i) => (
        <mesh
          key={i}
          ref={(el) => { if (el) ringRefs.current[i] = el; }}
          rotation={[Math.PI / 4, Math.PI / 4, 0]}
        >
          <torusGeometry args={[radius, 0.01, 16, 100]} />
          <meshStandardMaterial
            color={`hsl(${180 + i * 30}, 100%, 50%)`}
            emissive={`hsl(${180 + i * 30}, 100%, 50%)`}
            emissiveIntensity={0.2}
            transparent
            opacity={0.3}
          />
        </mesh>
      ))}
    </>
  );
}

function SkillsOrbitScene() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
  });

  // Calculate positions in an orbital pattern
  const positions = useMemo(() => {
    return skills.map((_, i) => {
      const radius = 2 + (i % 3) * 1.5;
      const angle = (i / skills.length) * Math.PI * 2;
      const y = (i % 3 - 1) * 1;
      return [
        Math.cos(angle) * radius,
        y,
        Math.sin(angle) * radius,
      ] as [number, number, number];
    });
  }, []);

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00F5FF" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#7B61FF" />

      <OrbitalRings />

      {/* Center core */}
      <mesh>
        <icosahedronGeometry args={[0.8, 1]} />
        <meshStandardMaterial
          color="#00F5FF"
          emissive="#00F5FF"
          emissiveIntensity={0.5}
          wireframe
        />
      </mesh>

      <group ref={groupRef}>
        {skills.slice(0, 12).map((skill, i) => (
          <SkillNode key={skill.name} position={positions[i]} skill={skill} index={i} />
        ))}
      </group>
    </>
  );
}

export function SkillsOrbit() {
  return (
    <div className="w-full h-[600px]">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <SkillsOrbitScene />
      </Canvas>
    </div>
  );
}
