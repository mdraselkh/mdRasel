"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Text, Stars } from "@react-three/drei";
import { useRef, useState } from "react";
import * as THREE from "three";

// --- Floating Monitor ---
function Monitor({
  position,
  code,
}: {
  position: [number, number, number];
  code: string;
}) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const [hovered, setHovered] = useState(false);

  useFrame(({ mouse }) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = hovered
        ? mouse.x * 0.5
        : Math.sin(performance.now() * 0.001) * 0.1;
      meshRef.current.rotation.x = hovered
        ? mouse.y * 0.5
        : Math.cos(performance.now() * 0.001) * 0.05;
    }
  });

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <boxGeometry args={[1.2, 0.8, 0.1]} />
        <meshStandardMaterial
          color={hovered ? "#10b981" : "#111827"}
          metalness={0.6}
          roughness={0.3}
        />
      </mesh>
      {/* ✅ Use a bundled font from drei */}
      <Text
        font="/fonts/Roboto-Bold.ttf" // make sure to put this in public/fonts
        fontSize={0.1}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {code}
      </Text>
    </group>
  );
}

// --- AI Orb ---
function AiOrb({
  position,
  color = "#f472b6",
}: {
  position: [number, number, number];
  color?: string;
}) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const { mouse } = useThree();

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
      meshRef.current.position.x = position[0] + mouse.x * 0.5;
      meshRef.current.position.y = position[1] + mouse.y * 0.5;
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.3, 32, 32]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.8}
        metalness={0.8}
        roughness={0.2}
      />
    </mesh>
  );
}

// --- Desktop Scene ---
function DesktopScene() {
  const codeSnippets = [
    "<Header />",
    "useState()",
    "map()",
    "const x = 10;",
    "<Footer />",
  ];

  return (
    <>
      <mesh position={[0, -0.5, 0]}>
        <boxGeometry args={[4, 0.2, 2]} />
        <meshStandardMaterial color="#374151" metalness={0.3} roughness={0.6} />
      </mesh>

      <Monitor position={[-1, 0.3, 0]} code={codeSnippets[0]} />
      <Monitor position={[1, 0.3, 0]} code={codeSnippets[1]} />

      <AiOrb position={[0, 1, -0.5]} color="#f472b6" />
      <AiOrb position={[0.8, 1.5, 0.5]} color="#22d3ee" />

      {codeSnippets.map((c, idx) => (
        <Text
          key={idx}
          position={[
            Math.random() * 3 - 1.5,
            1 + Math.random(),
            Math.random() * 3 - 1.5,
          ]}
          font="/fonts/Roboto-Bold.ttf"
          fontSize={0.1}
          color={`hsl(${Math.random() * 360}, 100%, 60%)`}
          anchorX="center"
          anchorY="middle"
        >
          {c}
        </Text>
      ))}
    </>
  );
}

// --- Hero3D Component ---
export default function Hero3D() {
  return (
    <div className="w-full h-full">
      {" "}
      {/* ✅ Give explicit height */}
      <Canvas camera={{ position: [0, 2, 6], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} />
        <pointLight position={[-3, 2, 5]} intensity={1} color="#6366f1" />

        <Stars
          radius={50}
          depth={50}
          count={500}
          factor={4}
          saturation={0.5}
          fade
          speed={1}
        />

        <DesktopScene />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.1}
        />
      </Canvas>
    </div>
  );
}
