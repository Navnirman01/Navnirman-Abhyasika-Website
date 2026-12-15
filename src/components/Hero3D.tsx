import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

function Book({ position, rotation, color = '#3767C8', scale = 1 }: { position: [number, number, number]; rotation?: [number, number, number]; color?: string; scale?: number }) {
  return (
    <Float speed={1.6} rotationIntensity={0.6} floatIntensity={1.2}>
      <group position={position} rotation={rotation} scale={scale}>
        <mesh><boxGeometry args={[0.9, 0.18, 0.65]} /><meshStandardMaterial color={color} roughness={0.5} /></mesh>
        <mesh position={[0.02, 0, 0]}><boxGeometry args={[0.86, 0.14, 0.6]} /><meshStandardMaterial color="#F5F7FC" /></mesh>
      </group>
    </Float>
  );
}

function GradCap({ position }: { position: [number, number, number] }) {
  return (
    <Float speed={1.4} rotationIntensity={0.8} floatIntensity={1.4}>
      <group position={position} rotation={[0.3, 0.5, 0]}>
        <mesh position={[0, 0.12, 0]}><boxGeometry args={[1, 0.06, 1]} /><meshStandardMaterial color="#14284B" roughness={0.4} /></mesh>
        <mesh><cylinderGeometry args={[0.32, 0.36, 0.22, 24]} /><meshStandardMaterial color="#203C68" /></mesh>
        <mesh position={[0.45, 0, 0.45]}><cylinderGeometry args={[0.015, 0.015, 0.4]} /><meshStandardMaterial color="#E99A32" /></mesh>
      </group>
    </Float>
  );
}

function Desk() {
  return (
    <group>
      <mesh position={[0, -0.05, 0]}><boxGeometry args={[3.4, 0.14, 1.8]} /><meshStandardMaterial color="#8a5a2b" roughness={0.6} /></mesh>
      {[[-1.5, -0.8], [1.5, -0.8], [-1.5, 0.8], [1.5, 0.8]].map(([x, z], i) => (
        <mesh key={i} position={[x, -0.85, z]}><boxGeometry args={[0.12, 1.5, 0.12]} /><meshStandardMaterial color="#5c3a1a" /></mesh>
      ))}
      {/* open book */}
      <group position={[-0.3, 0.1, 0.1]} rotation={[0, 0.2, 0]}>
        <mesh position={[-0.33, 0.02, 0]} rotation={[0, 0, 0.08]}><boxGeometry args={[0.65, 0.05, 0.9]} /><meshStandardMaterial color="#F5F7FC" /></mesh>
        <mesh position={[0.33, 0.02, 0]} rotation={[0, 0, -0.08]}><boxGeometry args={[0.65, 0.05, 0.9]} /><meshStandardMaterial color="#ffffff" /></mesh>
        <mesh position={[0, -0.01, 0]}><boxGeometry args={[1.5, 0.03, 1]} /><meshStandardMaterial color="#E99A32" /></mesh>
      </group>
      {/* lamp */}
      <group position={[1.1, 0.02, -0.3]}>
        <mesh><cylinderGeometry args={[0.28, 0.32, 0.06, 24]} /><meshStandardMaterial color="#14284B" metalness={0.5} roughness={0.3} /></mesh>
        <mesh position={[0, 0.55, 0]}><cylinderGeometry args={[0.03, 0.03, 1.1]} /><meshStandardMaterial color="#203C68" metalness={0.6} /></mesh>
        <mesh position={[-0.2, 1.15, 0]} rotation={[0, 0, 0.6]}><coneGeometry args={[0.38, 0.5, 24, 1, true]} /><meshStandardMaterial color="#E99A32" side={THREE.DoubleSide} emissive="#E99A32" emissiveIntensity={0.25} /></mesh>
        <pointLight position={[-0.3, 1.0, 0.1]} intensity={2.4} color="#ffc66b" distance={5} />
        <mesh position={[-0.3, 1.0, 0.05]}><sphereGeometry args={[0.1, 16, 16]} /><meshBasicMaterial color="#fff2c9" /></mesh>
      </group>
    </group>
  );
}

function Particles({ count = 70 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const a = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      a[i * 3] = (Math.random() - 0.5) * 8;
      a[i * 3 + 1] = (Math.random() - 0.3) * 4.5;
      a[i * 3 + 2] = (Math.random() - 0.5) * 5;
    }
    return a;
  }, [count]);
  useFrame((_, d) => {
    if (ref.current) ref.current.rotation.y += d * 0.03;
  });
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
      <pointsMaterial size={0.05} color="#ffd9a0" transparent opacity={0.8} sizeAttenuation />
    </points>
  );
}

function Stage() {
  const ring = useRef<THREE.Mesh>(null);
  useFrame((_, d) => { if (ring.current) ring.current.rotation.z += d * 0.25; });
  return (
    <group position={[0, -1.6, 0]}>
      <mesh><cylinderGeometry args={[2.1, 2.25, 0.16, 64]} /><meshStandardMaterial color="#0d1d3a" metalness={0.6} roughness={0.35} /></mesh>
      <mesh ref={ring} position={[0, 0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}><torusGeometry args={[2.02, 0.03, 12, 96]} /><meshBasicMaterial color="#E99A32" /></mesh>
      <mesh position={[0, 0.095, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[0.4, 2.0, 64]} /><meshBasicMaterial color="#3767C8" transparent opacity={0.18} /></mesh>
    </group>
  );
}

function Rig() {
  const g = useRef<THREE.Group>(null);
  useFrame((state, d) => {
    if (!g.current) return;
    const { x, y } = state.pointer;
    g.current.rotation.y += (x * 0.5 + state.clock.elapsedTime * 0.12 - g.current.rotation.y) * Math.min(1, d * 1.5);
    g.current.rotation.x += (-y * 0.15 - g.current.rotation.x) * Math.min(1, d * 2);
  });
  return (
    <group ref={g} position={[0, -0.2, 0]} rotation={[0, 0, 0]}>
      <Float speed={1.2} floatIntensity={0.6} rotationIntensity={0.05}>
        <Desk />
      </Float>
      <Book position={[-2.1, 1.3, -0.4]} rotation={[0.4, 0.5, 0.2]} color="#3767C8" />
      <Book position={[2.3, 1.8, 0.4]} rotation={[0.2, -0.6, 0.4]} color="#159B68" scale={0.8} />
      <Book position={[-1, 2.3, -1]} rotation={[0.6, 0.2, -0.3]} color="#E99A32" scale={0.7} />
      <GradCap position={[0.5, 2.0, -0.8]} />
    </group>
  );
}

export default function Hero3D({ active, onReady }: { active: boolean; onReady?: () => void }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 1.0, 8.6], fov: 44 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      onCreated={() => onReady?.()}
      aria-label="3D study desk illustration"
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 5, 4]} intensity={1.1} color="#cfe0ff" />
      <Stage />
      <Rig />
      <Particles />
    </Canvas>
  );
}
