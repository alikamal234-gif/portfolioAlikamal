"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function InteractiveShape() {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHover] = useState(false);
  const [clicked, setClicked] = useState(false);

  useFrame((state, delta) => {
    if (meshRef.current) {
      // Base rotation
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.rotation.y += delta * 0.3;
      
      // Speed up rotation on hover or click
      if (hovered || clicked) {
        meshRef.current.rotation.x += delta * 1.5;
        meshRef.current.rotation.y += delta * 2;
      }
    }
  });

  return (
    <Float speed={2.5} rotationIntensity={0.5} floatIntensity={1}>
      <mesh
        ref={meshRef}
        onPointerOver={() => setHover(true)}
        onPointerOut={() => { setHover(false); setClicked(false); }}
        onPointerDown={() => setClicked(true)}
        onPointerUp={() => setClicked(false)}
        scale={hovered ? 1.2 : 1}
      >
        <torusKnotGeometry args={[1, 0.3, 128, 16]} />
        <MeshDistortMaterial 
          color={hovered ? "#22c55e" : "var(--accent-color, #16a34a)"} 
          distort={hovered || clicked ? 0.4 : 0.15} 
          speed={hovered ? 4 : 2} 
          roughness={0.1}
          metalness={0.8}
        />
      </mesh>
    </Float>
  );
}

export default function Logo3D() {
  return (
    <div style={{ width: "60px", height: "60px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "grab" }}>
      <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[10, 10, 10]} intensity={1.5} />
        <pointLight position={[-10, -10, -10]} intensity={1} />
        <InteractiveShape />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  );
}
