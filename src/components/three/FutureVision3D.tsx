import { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { detectWebGLCapabilities } from '../../lib/webgl';

function CreativePrismSculpture({ reducedMotion }: { reducedMotion: boolean }) {
  const coreRef = useRef<THREE.Mesh>(null);
  const cageRef = useRef<THREE.Mesh>(null);
  const primaryArcRef = useRef<THREE.Mesh>(null);
  const secondaryArcRef = useRef<THREE.Mesh>(null);
  const titaniumArcRef = useRef<THREE.Mesh>(null);
  const nodesGroupRef = useRef<THREE.Group>(null);

  const ideaNodes = useMemo(
    () => [
      { pos: [1.55, 0.35, 0.25] as const, color: '#60a5fa', emissive: '#3b82f6' },
      { pos: [-1.45, -0.25, 0.45] as const, color: '#a78bfa', emissive: '#8b5cf6' },
      { pos: [0.35, 1.38, -0.7] as const, color: '#93c5fd', emissive: '#2563eb' },
      { pos: [-0.4, -1.2, -0.75] as const, color: '#c4b5fd', emissive: '#7c3aed' },
      { pos: [0.9, -0.85, 1.1] as const, color: '#e2e8f0', emissive: '#60a5fa' },
    ],
    []
  );

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);

    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.32;
      coreRef.current.rotation.x = Math.sin(t * 0.65) * 0.16;
      coreRef.current.position.y = 1.05 + Math.sin(t * 1.15) * 0.06;
    }
    if (cageRef.current) {
      cageRef.current.rotation.y -= dt * 0.18;
      cageRef.current.rotation.z += dt * 0.1;
      cageRef.current.position.y = 1.05 + Math.sin(t * 1.15) * 0.06;
    }
    if (primaryArcRef.current) {
      primaryArcRef.current.rotation.z += dt * 0.24;
    }
    if (secondaryArcRef.current) {
      secondaryArcRef.current.rotation.y -= dt * 0.28;
    }
    if (titaniumArcRef.current) {
      titaniumArcRef.current.rotation.x += dt * 0.22;
    }
    if (nodesGroupRef.current) {
      nodesGroupRef.current.rotation.y += dt * 0.2;
    }
  });

  return (
    <group position={[0, -0.95, 0]}>
      {/* Grounded contact shadow & concentric architectural plinth */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <circleGeometry args={[1.9, 48]} />
        <meshBasicMaterial color="#02040a" transparent opacity={0.58} depthWrite={false} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[1.48, 1.54, 64]} />
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.34} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 0]}>
        <ringGeometry args={[0.92, 0.95, 64]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.28} />
      </mesh>

      {/* Primary faceted prism core representing emerging ideas */}
      <mesh ref={coreRef} position={[0, 1.05, 0]}>
        <octahedronGeometry args={[0.56, 0]} />
        <meshPhysicalMaterial
          color="#0f1f44"
          emissive="#2563eb"
          emissiveIntensity={0.45}
          metalness={0.86}
          roughness={0.14}
          clearcoat={1}
          clearcoatRoughness={0.08}
        />
      </mesh>

      {/* Minimal geodesic outer wireframe shell */}
      <mesh ref={cageRef} position={[0, 1.05, 0]}>
        <icosahedronGeometry args={[0.84, 0]} />
        <meshBasicMaterial color="#60a5fa" wireframe transparent opacity={0.26} />
      </mesh>

      {/* Converging creative orbital rings */}
      <group position={[0, 1.05, 0]}>
        <mesh ref={primaryArcRef} rotation={[Math.PI / 3, 0.25, 0]}>
          <torusGeometry args={[1.38, 0.026, 16, 84]} />
          <meshStandardMaterial
            color="#3b82f6"
            emissive="#2563eb"
            emissiveIntensity={0.5}
            metalness={0.82}
            roughness={0.2}
          />
        </mesh>

        <mesh ref={secondaryArcRef} rotation={[-Math.PI / 3.4, Math.PI / 4, 0]}>
          <torusGeometry args={[1.18, 0.02, 14, 72]} />
          <meshStandardMaterial
            color="#8b5cf6"
            emissive="#7c3aed"
            emissiveIntensity={0.44}
            metalness={0.7}
            roughness={0.32}
          />
        </mesh>

        <mesh ref={titaniumArcRef} rotation={[Math.PI / 2.1, -0.35, 0.2]}>
          <torusGeometry args={[0.98, 0.016, 12, 64]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.92} roughness={0.18} />
        </mesh>

        <group ref={nodesGroupRef}>
          {ideaNodes.map((node, index) => (
            <mesh key={index} position={node.pos}>
              <sphereGeometry args={[0.048, 14, 14]} />
              <meshStandardMaterial
                color={node.color}
                emissive={node.emissive}
                emissiveIntensity={1.1}
                roughness={0.2}
              />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
}

export function FutureVisionStaticFallback({ label }: { label?: string }) {
  return (
    <div
      aria-label={label}
      className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-slate-800/90 bg-[#040712]"
    >
      <div className="pointer-events-none absolute inset-0 studio-grid-bg opacity-65" />
      <div className="pointer-events-none relative flex h-56 w-56 items-center justify-center">
        <div className="absolute inset-0 rounded-full border border-blue-500/25 bg-radial from-blue-600/20 via-violet-600/10 to-transparent" />
        <div className="absolute inset-6 rotate-45 rounded-2xl border border-violet-400/25" />
        <div className="h-16 w-16 rotate-45 rounded-xl border border-blue-400/50 bg-[#0b1736]/90 shadow-[0_0_32px_-8px_rgba(59,130,246,0.75)]" />
      </div>
    </div>
  );
}

interface FutureVision3DProps {
  viewportLabel?: string;
  dragHint?: string;
}

export default function FutureVision3D({
  viewportLabel = 'YASSIN PROJECTS',
  dragHint = 'Drag to rotate 360°',
}: FutureVision3DProps) {
  const caps = useMemo(() => detectWebGLCapabilities(), []);
  const [contextLost, setContextLost] = useState(false);

  if (!caps.supported || contextLost) {
    return <FutureVisionStaticFallback label={viewportLabel} />;
  }

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-slate-800/90 bg-[#040712]">
      <Canvas
        dpr={caps.isSoftwareGl ? 1 : [1, 1.5]}
        camera={{ position: [2.5, 1.35, 3.3], fov: 38 }}
        gl={{ antialias: !caps.isSoftwareGl, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          const canvas = gl.domElement;
          const handleLost = (e: Event) => {
            e.preventDefault();
            setContextLost(true);
          };
          const handleRestored = () => setContextLost(false);
          canvas.addEventListener('webglcontextlost', handleLost, false);
          canvas.addEventListener('webglcontextrestored', handleRestored, false);
        }}
      >
        <color attach="background" args={['#040712']} />
        <fog attach="fog" args={['#040712', 5.5, 12]} />

        <Environment resolution={64}>
          <Lightformer
            form="rect"
            intensity={2.2}
            color="#60a5fa"
            position={[3, 3, 3]}
            scale={[4, 2, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.6}
            color="#a78bfa"
            position={[-3, 2, -2]}
            scale={[4, 2, 1]}
          />
        </Environment>

        <hemisphereLight args={['#93c5fd', '#0b1020', 0.85]} />
        <directionalLight position={[4, 5, 4]} intensity={1.7} color="#f8fafc" />
        <pointLight position={[-2.5, 1.8, 2.5]} intensity={1.9} color="#3b82f6" distance={10} />
        <pointLight position={[2.5, 1, -2.5]} intensity={1.5} color="#8b5cf6" distance={10} />

        <CreativePrismSculpture reducedMotion={caps.reducedMotion} />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping={!caps.isSoftwareGl}
          dampingFactor={0.05}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 1.95}
          autoRotate={!caps.reducedMotion}
          autoRotateSpeed={0.85}
        />
      </Canvas>

      <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-slate-400">
        <span>{viewportLabel}</span>
        <span>{dragHint}</span>
      </div>
    </div>
  );
}
