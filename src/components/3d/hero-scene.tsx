"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, MeshTransmissionMaterial, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";
import { useMousePosition } from "@/hooks";

function Laptop() {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.05;
  });

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.6}>
      <group ref={meshRef} position={[-2.5, -0.5, 0]} scale={0.8}>
        <mesh position={[0, -0.5, 0]}>
          <boxGeometry args={[3, 0.1, 2]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[0, 0.9, -0.95]} rotation={[-0.2, 0, 0]}>
          <boxGeometry args={[3, 1.8, 0.1]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[0, 0.9, -0.89]} rotation={[-0.2, 0, 0]}>
          <planeGeometry args={[2.8, 1.6]} />
          <meshBasicMaterial color="#00F5FF" transparent opacity={0.8} />
        </mesh>
        <mesh position={[0, -0.44, 0.3]}>
          <boxGeometry args={[2.5, 0.05, 1]} />
          <meshStandardMaterial color="#0a0a0a" metalness={0.5} roughness={0.5} />
        </mesh>
        <group position={[0, 0.9, -0.87]} rotation={[-0.2, 0, 0]}>
          {[-0.8, -0.4, 0, 0.4, 0.8].map((y, i) => (
            <mesh key={i} position={[-0.5, y, 0]}>
              <planeGeometry args={[1.5 + Math.random() * 0.5, 0.08]} />
              <meshBasicMaterial color={i % 2 === 0 ? "#00F5FF" : "#7B61FF"} opacity={0.8} transparent />
            </mesh>
          ))}
        </group>
      </group>
    </Float>
  );
}

function Phone() {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.8}>
      <group ref={meshRef} position={[3, 0, -1]} rotation={[0, -0.5, 0]} scale={0.5}>
        <mesh>
          <boxGeometry args={[0.8, 1.8, 0.1]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[0, 0, 0.06]}>
          <planeGeometry args={[0.7, 1.6]} />
          <meshBasicMaterial color="#0a0a1a" />
        </mesh>
        <mesh position={[0, 0.75, 0.06]}>
          <planeGeometry args={[0.3, 0.1]} />
          <meshBasicMaterial color="#000" />
        </mesh>
      </group>
    </Float>
  );
}

function Monitor() {
  return (
    <Float speed={1.8} rotationIntensity={0.3} floatIntensity={0.5}>
      <group position={[0, 1.5, -2]} rotation={[0, 0.2, 0]} scale={0.7}>
        <mesh>
          <boxGeometry args={[4, 2.5, 0.2]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[0, 0, 0.11]}>
          <planeGeometry args={[3.8, 2.3]} />
          <meshBasicMaterial color="#6EE7B7" transparent opacity={0.8} />
        </mesh>
        <mesh position={[0, -1.7, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 1]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[0, -2.3, 0]}>
          <cylinderGeometry args={[0.8, 0.8, 0.1]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.1} />
        </mesh>
      </group>
    </Float>
  );
}

function TechLogo({ position, color, scale = 1 }: { position: [number, number, number]; color: string; scale?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const randomSpeed = useMemo(() => 0.5 + Math.random() * 0.5, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = state.clock.elapsedTime * randomSpeed;
    meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <octahedronGeometry args={[0.3, 0]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} metalness={0.8} roughness={0.2} />
      </mesh>
    </Float>
  );
}

function FloatingCode() {
  return (
    <Float speed={1} rotationIntensity={0} floatIntensity={0.3}>
      <group position={[0, 0.5, 2]}>
        {[...Array(15)].map((_, i) => (
          <mesh key={i} position={[(i % 5 - 2) * 0.5, Math.floor(i / 5) * 0.4 - 0.4, 0]}>
            <planeGeometry args={[0.3 + Math.random() * 0.5, 0.08]} />
            <meshBasicMaterial color={["#00F5FF", "#7B61FF", "#6EE7B7"][i % 3]} opacity={0.3 + Math.random() * 0.4} transparent />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function CameraRig() {
  const { camera } = useThree();
  const { x, y } = useMousePosition();
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useFrame(() => {
    if (windowSize.width === 0) return;
    const factor = 0.0001;
    const targetX = ((x - windowSize.width / 2) / windowSize.width) * 2 * factor * windowSize.width;
    const targetY = ((y - windowSize.height / 2) / windowSize.height) * factor * windowSize.height;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, -targetY, 0.05);
    camera.lookAt(0, 0, 0);
  });

  return null;
}

export function HeroScene() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00F5FF" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#7B61FF" />
        <spotLight position={[0, 10, 0]} intensity={1} angle={0.3} color="#6EE7B7" />

        <fog attach="fog" args={["#000011", 5, 30]} />

        <Laptop />
        <Monitor />
        <Phone />
        <FloatingCode />

        <TechLogo position={[-3, 1, 1]} color="#61DAFB" scale={1.2} />
        <TechLogo position={[4, 1.5, 0]} color="#000000" scale={1} />
        <TechLogo position={[-1, 2, -1]} color="#3178C6" scale={0.8} />
        <TechLogo position={[2, -1, 1]} color="#339933" scale={1} />
        <TechLogo position={[-2, -2, -2]} color="#2496ED" scale={0.9} />
        <TechLogo position={[3, -2, -1]} color="#FF9900" scale={0.8} />

        <CameraRig />

        <Environment preset="night" />
      </Canvas>
    </div>
  );
}
