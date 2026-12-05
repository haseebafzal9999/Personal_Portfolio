"use client";

import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { useMediaQuery } from "@/lib/hooks";

function Studio() {
  return (
    <Environment resolution={128}>
      <Lightformer form="rect" intensity={5} position={[0, 6, -4]} scale={[14, 6, 1]} />
      <Lightformer form="rect" intensity={3.2} position={[-7, 1, 3]} scale={[4, 8, 1]} color="#fff1c9" />
      <Lightformer form="circle" intensity={3.6} position={[6, -2, 4]} scale={4} color="#ffe2a0" />
      <Lightformer form="ring" intensity={2.4} position={[0, -5, 2]} scale={6} />
    </Environment>
  );
}

function Shapes() {
  const group = useRef<THREE.Group>(null);
  const knot = useRef<THREE.Mesh>(null);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const on = (e: PointerEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", on, { passive: true });
    return () => window.removeEventListener("pointermove", on);
  }, []);

  useFrame((_, d) => {
    if (knot.current) {
      knot.current.rotation.x += d * 0.22;
      knot.current.rotation.y += d * 0.32;
    }
    if (group.current) {
      group.current.rotation.y += (mouse.current.x * 0.6 - group.current.rotation.y) * 0.04;
      group.current.rotation.x += (-mouse.current.y * 0.4 - group.current.rotation.x) * 0.04;
    }
  });

  return (
    <group ref={group}>
      <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.8}>
        <mesh ref={knot}>
          <torusKnotGeometry args={[1.25, 0.38, 240, 32, 2, 3]} />
          <meshStandardMaterial color="#e0aa30" metalness={0.7} roughness={0.22} emissive="#8a5a00" emissiveIntensity={0.35} />
        </mesh>
      </Float>

      <Float speed={2.2} rotationIntensity={1.2} floatIntensity={1.4} position={[-2.6, 2.1, -1]}>
        <mesh>
          <octahedronGeometry args={[0.55, 0]} />
          <meshStandardMaterial color="#1d2f6e" metalness={0.5} roughness={0.3} flatShading />
        </mesh>
      </Float>
      <Float speed={1.8} rotationIntensity={1} floatIntensity={1.2} position={[2.5, -2, -0.5]}>
        <mesh>
          <icosahedronGeometry args={[0.6, 0]} />
          <meshStandardMaterial color="#f2b33d" metalness={0.6} roughness={0.25} emissive="#8a5a00" emissiveIntensity={0.3} flatShading />
        </mesh>
      </Float>
      <Float speed={2.6} rotationIntensity={1.4} floatIntensity={1} position={[2.4, 2.6, -2]}>
        <mesh rotation={[1.1, 0.3, 0]}>
          <torusGeometry args={[0.55, 0.07, 16, 56]} />
          <meshStandardMaterial color="#1d2f6e" metalness={0.5} roughness={0.3} />
        </mesh>
      </Float>
      <Float speed={1.4} rotationIntensity={0.8} floatIntensity={1.1} position={[-2.4, -2.4, -1.5]}>
        <mesh>
          <boxGeometry args={[0.7, 0.7, 0.7]} />
          <meshStandardMaterial color="#e0a028" metalness={0.6} roughness={0.25} emissive="#8a5a00" emissiveIntensity={0.3} />
        </mesh>
      </Float>
    </group>
  );
}

export default function ShapesScene({ active }: { active: boolean }) {
  const mobile = useMediaQuery("(max-width: 767px)");
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={mobile ? 1 : [1, 1.75]}
      camera={{ position: [0, 0, 9.5], fov: 48 }}
      gl={{ antialias: !mobile, alpha: true, powerPreference: mobile ? "low-power" : "high-performance" }}
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 6]} intensity={1.6} color="#fff4d6" />
      <Studio />
      <Shapes />
      {!mobile && <Sparkles count={45} scale={[12, 8, 5]} size={3} speed={0.3} opacity={0.9} color="#e0a028" />}
    </Canvas>
  );
}
