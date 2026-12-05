"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Html, Lightformer, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { useMediaQuery } from "@/lib/hooks";

type Vec3 = [number, number, number];

const GOLD = "#d9a52c";
const NAVY = "#14204a";

function Studio() {
  // Procedural studio lighting so metals reflect nicely — no network needed.
  return (
    <Environment resolution={128}>
      <Lightformer form="rect" intensity={5} position={[0, 6, -4]} scale={[14, 6, 1]} />
      <Lightformer form="rect" intensity={3.2} position={[-7, 1, 3]} scale={[4, 8, 1]} color="#fff1c9" />
      <Lightformer form="circle" intensity={3.6} position={[6, -2, 4]} scale={4} color="#ffe2a0" />
      <Lightformer form="ring" intensity={2.4} position={[0, -5, 2]} scale={6} />
    </Environment>
  );
}

function useMouse() {
  const m = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const on = (e: PointerEvent) => {
      m.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      m.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", on, { passive: true });
    return () => window.removeEventListener("pointermove", on);
  }, []);
  return m;
}

interface RingNode {
  label: string;
  angle: number;
  navy?: boolean;
}

function OrbitRing({
  radius,
  tilt,
  speed,
  nodes,
  showLabels,
}: {
  radius: number;
  tilt: Vec3;
  speed: number;
  nodes: RingNode[];
  showLabels: boolean;
}) {
  const spin = useRef<THREE.Group>(null);
  useFrame((_, d) => {
    if (spin.current) spin.current.rotation.z += d * speed;
  });

  return (
    <group rotation={tilt}>
      <group ref={spin}>
        <mesh>
          <torusGeometry args={[radius, 0.014, 12, 220]} />
          <meshBasicMaterial color={GOLD} />
        </mesh>
        {nodes.map((n) => (
          <group key={n.label} position={[Math.cos(n.angle) * radius, Math.sin(n.angle) * radius, 0]}>
            <mesh>
              <sphereGeometry args={[0.17, 32, 32]} />
              <meshStandardMaterial color={n.navy ? "#1d2f6e" : GOLD} metalness={0.5} roughness={0.3} emissive={n.navy ? "#0b1433" : "#8a5a00"} emissiveIntensity={0.45} />
            </mesh>
            <mesh>
              <sphereGeometry args={[0.36, 24, 24]} />
              <meshBasicMaterial color={n.navy ? "#3b63e8" : "#f2b33d"} transparent opacity={0.14} />
            </mesh>
            {showLabels && (
              <Html center distanceFactor={10} position={[0, 0.62, 0]} zIndexRange={[10, 0]} style={{ pointerEvents: "none" }}>
                <div className="whitespace-nowrap rounded-full border border-gold/40 bg-white/95 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.08em] text-navy shadow-[0_8px_22px_-10px_rgba(20,32,74,0.5)]">
                  {n.label}
                </div>
              </Html>
            )}
          </group>
        ))}
      </group>
    </group>
  );
}

function Drifters() {
  // small floating gems for depth
  const items = useMemo(
    () => [
      { p: [-4.2, 2.6, -1.5] as Vec3, s: 0.3, c: GOLD },
      { p: [4.3, -2.4, -1] as Vec3, s: 0.26, c: NAVY },
      { p: [3.6, 3.2, -2] as Vec3, s: 0.2, c: GOLD },
      { p: [-3.8, -3.1, -1.2] as Vec3, s: 0.24, c: NAVY },
    ],
    []
  );
  return (
    <>
      {items.map((it, i) => (
        <Float key={i} speed={1.5 + i * 0.3} rotationIntensity={1.4} floatIntensity={1.2} position={it.p}>
          <mesh>
            <octahedronGeometry args={[it.s, 0]} />
            <meshStandardMaterial color={it.c === NAVY ? "#1d2f6e" : it.c} metalness={0.55} roughness={0.28} emissive={it.c === NAVY ? "#0b1433" : "#8a5a00"} emissiveIntensity={0.4} flatShading />
          </mesh>
        </Float>
      ))}
    </>
  );
}

function Rig({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null);
  const mouse = useMouse();
  useFrame(() => {
    if (!group.current) return;
    group.current.rotation.y += (mouse.current.x * 0.35 - group.current.rotation.y) * 0.05;
    group.current.rotation.x += (-mouse.current.y * 0.25 - group.current.rotation.x) * 0.05;
  });
  return <group ref={group}>{children}</group>;
}

export default function HeroScene({ active }: { active: boolean }) {
  const mobile = useMediaQuery("(max-width: 767px)");
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={mobile ? 1 : [1, 2]}
      camera={{ position: [0, 0, 11], fov: 45 }}
      gl={{ antialias: !mobile, alpha: true, powerPreference: mobile ? "low-power" : "high-performance" }}
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 6]} intensity={1.6} color="#fff4d6" />
      <Studio />
      <Rig>
        <OrbitRing
          radius={3.3}
          tilt={[1.15, 0.25, 0]}
          speed={0.28}
          showLabels={!mobile}
          nodes={[
            { label: "ASP.NET Core", angle: 0.6 },
            { label: "RAG", angle: Math.PI + 0.5, navy: true },
          ]}
        />
        <OrbitRing
          radius={3.75}
          tilt={[0.55, -0.6, 0.3]}
          speed={-0.2}
          showLabels={!mobile}
          nodes={[
            { label: "FastAPI", angle: 1.2, navy: true },
            { label: "LangGraph", angle: 4.2 },
          ]}
        />
        <OrbitRing
          radius={4.2}
          tilt={[1.55, 0.5, 0.1]}
          speed={0.14}
          showLabels={!mobile}
          nodes={[
            { label: "React", angle: 2.3 },
            { label: "PostgreSQL", angle: 5.4, navy: true },
          ]}
        />
        <Drifters />
      </Rig>
      {!mobile && <Sparkles count={60} scale={[11, 11, 4]} size={3} speed={0.35} opacity={0.9} color="#e0a028" />}
    </Canvas>
  );
}
