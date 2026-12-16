import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { detectWebGLCapabilities } from '../../lib/webgl';

function AmbientKnot({ reducedMotion }: { reducedMotion: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);

  const particleGeometry = useMemo(() => {
    const count = 80;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      particleGeometry.dispose();
    };
  }, [particleGeometry]);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    if (meshRef.current) {
      meshRef.current.rotation.y += dt * 0.14;
      meshRef.current.rotation.x += dt * 0.06;
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y -= dt * 0.03;
    }
  });

  return (
    <>
      <mesh ref={meshRef} position={[0, 0, -2]}>
        <torusKnotGeometry args={[2.1, 0.42, 72, 12]} />
        <meshBasicMaterial color="#3b82f6" wireframe transparent opacity={0.14} />
      </mesh>
      <points ref={pointsRef} geometry={particleGeometry}>
        <pointsMaterial size={0.05} color="#8b5cf6" transparent opacity={0.55} depthWrite={false} />
      </points>
    </>
  );
}

export default function AmbientSpaceCanvas() {
  const caps = useMemo(() => detectWebGLCapabilities(), []);
  const [contextLost, setContextLost] = useState(false);

  if (!caps.supported || contextLost) {
    return <div className="pointer-events-none absolute inset-0 -z-10 studio-grid-bg opacity-60" />;
  }

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 opacity-85" aria-hidden="true">
      <Canvas
        dpr={caps.isSoftwareGl ? 1 : [1, 1.25]}
        camera={{ position: [0, 0, 5.5], fov: 50 }}
        gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener(
            'webglcontextlost',
            (e) => {
              e.preventDefault();
              setContextLost(true);
            },
            false
          );
        }}
      >
        <AmbientKnot reducedMotion={caps.reducedMotion} />
      </Canvas>
    </div>
  );
}
