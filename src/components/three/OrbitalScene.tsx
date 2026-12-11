"use client";

import { useMemo, useRef, useState, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

/* ------------------------------------------------------------------
   PROCEDURAL ORBITAL INTELLIGENCE SCULPTURE
   Central faceted core + orbiting nodes + luminous connections.
   All geometry & materials generated in code — no stock assets.
------------------------------------------------------------------ */

const LIME = "#C8F36A";
const COBALT = "#536DFF";
const CORAL = "#FF765E";

function Core({ quality }: { quality: "high" | "low" }) {
  const ref = useRef<THREE.Mesh>(null);
  const geo = useMemo(() => new THREE.IcosahedronGeometry(1.35, quality === "high" ? 1 : 0), []);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.18;
    ref.current.rotation.x += delta * 0.05;
    // subtle scroll-linked transformation
    const p = state.pointer;
    ref.current.rotation.x += (p.y * 0.12 - ref.current.rotation.x) * 0;
  });

  return (
    <Float speed={1.1} rotationIntensity={0.25} floatIntensity={0.5}>
      <mesh ref={ref} geometry={geo} castShadow={false}>
        <meshPhysicalMaterial
          color="#1c2230"
          metalness={0.85}
          roughness={0.32}
          clearcoat={0.6}
          clearcoatRoughness={0.25}
          flatShading
          envMapIntensity={0.7}
        />
      </mesh>
      {/* inner wire shell */}
      <mesh scale={1.22}>
        <icosahedronGeometry args={[1.35, 1]} />
        <meshBasicMaterial color={COBALT} wireframe transparent opacity={0.16} />
      </mesh>
    </Float>
  );
}

function OrbitNode({
  radius,
  speed,
  size,
  tilt,
  phase,
  shape,
  color,
}: {
  radius: number;
  speed: number;
  size: number;
  tilt: number;
  phase: number;
  shape: "octa" | "tetra" | "box";
  color: string;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const angle = useRef(phase);

  useFrame((_, delta) => {
    if (!ref.current) return;
    angle.current += delta * speed;
    const a = angle.current;
    ref.current.position.set(
      Math.cos(a) * radius,
      Math.sin(a) * radius * tilt,
      Math.sin(a) * radius * 0.6
    );
    ref.current.rotation.x += delta * 1.2;
    ref.current.rotation.y += delta * 0.8;
    const s = hovered ? 1.5 : 1;
    ref.current.scale.lerp(new THREE.Vector3(s, s, s), 0.12);
  });

  return (
    <mesh
      ref={ref}
      scale={1}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {shape === "octa" ? (
        <octahedronGeometry args={[size, 0]} />
      ) : shape === "tetra" ? (
        <tetrahedronGeometry args={[size, 0]} />
      ) : (
        <boxGeometry args={[size, size, size]} />
      )}
      <meshStandardMaterial
        color={color}
        metalness={0.6}
        roughness={0.3}
        emissive={color}
        emissiveIntensity={hovered ? 0.85 : 0.25}
      />
    </mesh>
  );
}

function ConnectionLines({ quality }: { quality: "high" | "low" }) {
  const ref = useRef<THREE.LineSegments>(null);

  const geo = useMemo(() => {
    // luminous lines linking orbit positions to core
    const pts: number[] = [];
    const count = quality === "high" ? 26 : 14;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const r = 2.1 + (i % 3) * 0.35;
      const x = Math.cos(a) * r;
      const y = Math.sin(a * 0.7) * r * 0.3;
      const z = Math.sin(a) * r * 0.5;
      pts.push(0, 0, 0, x * 0.55, y * 0.55, z * 0.55); // core -> midpoint
      pts.push(x * 0.55, y * 0.55, z * 0.55, x, y, z); // midpoint -> node
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, [quality]);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.05;
    (ref.current.material as THREE.LineBasicMaterial).opacity =
      0.28 + Math.sin(state.clock.elapsedTime * 0.8) * 0.08;
  });

  return (
    <lineSegments ref={ref} geometry={geo}>
      <lineBasicMaterial color={LIME} transparent opacity={0.3} />
    </lineSegments>
  );
}

function Particles({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);

  const geo = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 2.4 + Math.random() * 1.8;
      const h = (Math.random() - 0.5) * 3;
      positions[i * 3] = Math.cos(a) * r;
      positions[i * 3 + 1] = h;
      positions[i * 3 + 2] = Math.sin(a) * r;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    return g;
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.03;
  });

  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial color={COBALT} size={0.02} transparent opacity={0.55} sizeAttenuation />
    </points>
  );
}

function Rig({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null);
  const scroll = useRef(0);

  useFrame((state, delta) => {
    if (!group.current) return;
    // mouse gently influences camera group
    const targetX = state.pointer.y * 0.12;
    const targetY = state.pointer.x * 0.2;
    group.current.rotation.x += (targetX - group.current.rotation.x) * 0.04;
    group.current.rotation.y += (targetY - group.current.rotation.y) * 0.04;
    // scroll-driven subtle scene transform (read without re-render)
    const p = window.scrollY / Math.max(window.innerHeight, 1);
    scroll.current += (p - scroll.current) * 0.05;
    group.current.position.y = scroll.current * 1.2;
    group.current.rotation.z = scroll.current * 0.15;
    void delta;
  });

  return <group ref={group}>{children}</group>;
}

export interface OrbitalSceneProps {
  className?: string;
  interactive?: boolean;
}

export default function OrbitalScene({ className }: OrbitalSceneProps) {
  const quality: "high" | "low" =
    typeof window !== "undefined" && window.innerWidth < 768 ? "low" : "high";

  return (
    <div className={className} aria-hidden="true">
      <Canvas
        dpr={quality === "high" ? [1, 1.75] : [1, 1.25]}
        camera={{ position: [0, 0.4, 6.4], fov: 42 }}
        gl={{ antialias: quality === "high", alpha: true, powerPreference: "high-performance" }}
        style={{ pointerEvents: "none" }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[4, 6, 4]} intensity={1.1} color={LIME} />
          <directionalLight position={[-5, -2, -3]} intensity={0.9} color={COBALT} />
          <pointLight position={[0, 0, 0]} intensity={0.6} color={CORAL} distance={4} />
          <Rig>
            <Core quality={quality} />
            <OrbitNode radius={2.2} speed={0.55} size={0.16} tilt={0.25} phase={0} shape="octa" color={LIME} />
            <OrbitNode radius={2.65} speed={0.4} size={0.13} tilt={-0.35} phase={2.1} shape="box" color={COBALT} />
            <OrbitNode radius={2.05} speed={0.62} size={0.11} tilt={0.45} phase={4.2} shape="tetra" color={CORAL} />
            {quality === "high" && (
              <>
                <OrbitNode radius={3.0} speed={0.32} size={0.1} tilt={0.15} phase={1.2} shape="octa" color={COBALT} />
                <OrbitNode radius={2.4} speed={0.48} size={0.09} tilt={-0.2} phase={3.1} shape="box" color={LIME} />
              </>
            )}
            <ConnectionLines quality={quality} />
            <Particles count={quality === "high" ? 220 : 90} />
          </Rig>
        </Suspense>
      </Canvas>
    </div>
  );
}
