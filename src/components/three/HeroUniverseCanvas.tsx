import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { detectWebGLCapabilities } from '../../lib/webgl';

function createSoftParticleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.35, 'rgba(147, 197, 253, 0.7)');
    grad.addColorStop(1, 'rgba(59, 130, 246, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function FloatingParticleField({
  count,
  reducedMotion,
}: {
  count: number;
  reducedMotion: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const { geometry, texture } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const blue = new THREE.Color('#60a5fa');
    const violet = new THREE.Color('#a78bfa');

    for (let i = 0; i < count; i++) {
      const radius = 3.2 + Math.random() * 6.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6.5;
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta) - 1.2;

      const mixColor = i % 3 === 0 ? violet : blue;
      colors[i * 3] = mixColor.r;
      colors[i * 3 + 1] = mixColor.g;
      colors[i * 3 + 2] = mixColor.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const tex = createSoftParticleTexture();
    return { geometry: geo, texture: tex };
  }, [count]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      texture.dispose();
    };
  }, [geometry, texture]);

  useFrame((_, delta) => {
    if (!pointsRef.current || reducedMotion) return;
    pointsRef.current.rotation.y += delta * 0.04;
    pointsRef.current.rotation.x += delta * 0.012;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={0.14}
        map={texture}
        vertexColors
        transparent
        opacity={0.78}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

function KineticSculpture({
  reducedMotion,
  offsetX,
}: {
  reducedMotion: boolean;
  offsetX: number;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const middleRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const { camera } = useThree();

  const beaconPositions = useMemo(
    () => [
      [2.25, 0, 0] as const,
      [-2.25, 0, 0] as const,
      [0, 1.85, 0.4] as const,
      [0, -1.85, -0.4] as const,
      [1.3, 1.15, -1.1] as const,
      [-1.3, -1.15, 1.1] as const,
    ],
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    if (rootRef.current) {
      const targetRotY = state.pointer.x * 0.35;
      const targetRotX = -state.pointer.y * 0.22;
      rootRef.current.rotation.y = THREE.MathUtils.damp(
        rootRef.current.rotation.y,
        targetRotY,
        3.5,
        dt
      );
      rootRef.current.rotation.x = THREE.MathUtils.damp(
        rootRef.current.rotation.x,
        targetRotX,
        3.5,
        dt
      );
    }

    // Smooth camera parallax
    const camTargetX = state.pointer.x * 0.45;
    const camTargetY = 0.25 + state.pointer.y * 0.25;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, camTargetX, 2.5, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, camTargetY, 2.5, dt);
    camera.lookAt(offsetX * 0.25, 0, 0);

    if (reducedMotion) return;

    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.35;
      coreRef.current.rotation.z += dt * 0.15;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += dt * 0.22;
      outerRingRef.current.rotation.x += dt * 0.08;
    }
    if (middleRingRef.current) {
      middleRingRef.current.rotation.y -= dt * 0.32;
      middleRingRef.current.rotation.z += dt * 0.1;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.x += dt * 0.42;
    }
  });

  return (
    <group ref={rootRef} position={[offsetX, 0, 0]}>
      {/* Primary faceted quantum core */}
      <mesh ref={coreRef} castShadow>
        <icosahedronGeometry args={[0.92, 0]} />
        <meshPhysicalMaterial
          color="#0f1b38"
          emissive="#1d4ed8"
          emissiveIntensity={0.42}
          metalness={0.88}
          roughness={0.16}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* Geodesic wireframe meridian cage */}
      <mesh>
        <icosahedronGeometry args={[1.18, 1]} />
        <meshBasicMaterial color="#60a5fa" wireframe transparent opacity={0.28} />
      </mesh>

      {/* Outer electric blue gimbal ring */}
      <mesh ref={outerRingRef} rotation={[Math.PI / 3.2, 0.3, 0]}>
        <torusGeometry args={[2.25, 0.042, 18, 84]} />
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#2563eb"
          emissiveIntensity={0.55}
          metalness={0.78}
          roughness={0.22}
        />
      </mesh>

      {/* Middle subtle violet harmonic ring */}
      <mesh ref={middleRingRef} rotation={[-Math.PI / 4, Math.PI / 5, 0]}>
        <torusGeometry args={[1.82, 0.032, 16, 72]} />
        <meshStandardMaterial
          color="#8b5cf6"
          emissive="#7c3aed"
          emissiveIntensity={0.48}
          metalness={0.65}
          roughness={0.35}
        />
      </mesh>

      {/* Inner brushed titanium ring */}
      <mesh ref={innerRingRef} rotation={[Math.PI / 2.2, -0.4, 0.2]}>
        <torusGeometry args={[1.45, 0.025, 14, 64]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.92} roughness={0.18} />
      </mesh>

      {/* Orbiting beacon nodes */}
      {beaconPositions.map((pos, index) => (
        <mesh key={index} position={pos}>
          <sphereGeometry args={[0.055, 12, 12]} />
          <meshStandardMaterial
            color={index % 2 === 0 ? '#60a5fa' : '#a78bfa'}
            emissive={index % 2 === 0 ? '#3b82f6' : '#8b5cf6'}
            emissiveIntensity={1.2}
            roughness={0.2}
          />
        </mesh>
      ))}
    </group>
  );
}

export function HeroStaticFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#03050d]"
    >
      <div className="absolute inset-0 studio-grid-bg opacity-70" />
      <div className="absolute end-[8%] top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full border border-blue-500/20 bg-radial from-blue-600/20 via-violet-600/10 to-transparent blur-sm" />
      <div className="absolute end-[14%] top-1/2 h-[280px] w-[280px] -translate-y-1/2 rounded-full border border-violet-500/25" />
    </div>
  );
}

export default function HeroUniverseCanvas({ isRtl = false }: { isRtl?: boolean }) {
  const caps = useMemo(() => detectWebGLCapabilities(), []);
  const [contextLost, setContextLost] = useState(false);

  if (!caps.supported || contextLost) {
    return <HeroStaticFallback />;
  }

  const dpr: [number, number] = caps.isSoftwareGl ? [1, 1] : caps.isMobile ? [1, 1.25] : [1, 1.5];
  const particleCount = caps.isMobile ? 70 : 140;
  const sculptureOffsetX = caps.isMobile ? 0 : isRtl ? -1.45 : 1.45;

  return (
    <div className="absolute inset-0 h-full w-full" aria-hidden="true">
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 0.25, 6.4], fov: 44 }}
        gl={{
          antialias: !caps.isSoftwareGl,
          alpha: true,
          powerPreference: 'high-performance',
        }}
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
        <color attach="background" args={['#03050d']} />
        <fogExp2 attach="fog" args={['#03050d', 0.065]} />

        {/* Studio PBR environment without external HDR 404s */}
        <Environment resolution={64}>
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#60a5fa"
            position={[4, 3, 4]}
            scale={[5, 3, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.8}
            color="#a78bfa"
            position={[-4, -2, -3]}
            scale={[4, 3, 1]}
          />
          <Lightformer
            form="ring"
            intensity={1.5}
            color="#ffffff"
            position={[0, 5, 0]}
            rotation-x={Math.PI / 2}
            scale={[4, 4, 1]}
          />
        </Environment>

        {/* Three-point studio rig */}
        <hemisphereLight args={['#93c5fd', '#090d1e', 0.75]} />
        <directionalLight position={[5, 6, 5]} intensity={1.6} color="#f8fafc" />
        <pointLight position={[3.5, 1.5, 3]} intensity={2.2} color="#3b82f6" distance={14} />
        <pointLight position={[-3.5, -1.5, -2]} intensity={1.8} color="#8b5cf6" distance={14} />

        <KineticSculpture reducedMotion={caps.reducedMotion} offsetX={sculptureOffsetX} />
        <FloatingParticleField count={particleCount} reducedMotion={caps.reducedMotion} />
      </Canvas>
    </div>
  );
}
