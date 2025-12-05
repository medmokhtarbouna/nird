import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { useNirdStore } from '@/store/useNirdStore';

export type ThreatIconsProps = {
  position?: [number, number, number];
};

export const ThreatIcons = ({ position = [0, 0, -8] }: ThreatIconsProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const { reducedMotion } = useNirdStore();

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) return;
    const t = state.clock.getElapsedTime();
    // Gentle floating animation
    groupRef.current.position.y = position[1] + Math.sin(t * 0.5) * 0.2;
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Lock Icon (Left) */}
      <group position={[-2, 0, 0]}>
        {/* Lock body */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.4, 0.5, 0.2]} />
          <meshStandardMaterial
            color="#ef4444"
            emissive="#ef4444"
            emissiveIntensity={0.4}
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>
        {/* Lock shackle (arc) */}
        <mesh position={[0, 0.25, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.2, 0.05, 8, 16, Math.PI]} />
          <meshStandardMaterial
            color="#ef4444"
            emissive="#ef4444"
            emissiveIntensity={0.5}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
        {/* Text above */}
        <Html
          position={[0, 1.5, 0]}
          center
          transform
          occlude
          style={{
            pointerEvents: 'none',
            userSelect: 'none',
          }}
        >
          <div className="text-center">
            <p className="text-white text-sm font-semibold whitespace-nowrap bg-black/60 px-3 py-1 rounded-lg backdrop-blur-sm border border-white/20">
              Abonnements et verrouillage
            </p>
          </div>
        </Html>
        {/* Light */}
        <pointLight color="#ef4444" intensity={0.3} distance={2} decay={2} />
      </group>

      {/* Eye Icon (Center) */}
      <group position={[0, 0, 0]}>
        {/* Main eye sphere */}
        <mesh>
          <sphereGeometry args={[0.5, 16, 16]} />
          <meshStandardMaterial
            color="#f59e0b"
            emissive="#f59e0b"
            emissiveIntensity={0.3}
            metalness={0.6}
            roughness={0.4}
            transparent
            opacity={0.9}
          />
        </mesh>
        {/* Pupil (circle plane) */}
        <mesh position={[0, 0, 0.4]}>
          <circleGeometry args={[0.15, 16]} />
          <meshStandardMaterial
            color="#000000"
            emissive="#000000"
            emissiveIntensity={0.8}
          />
        </mesh>
        {/* Text above */}
        <Html
          position={[0, 1.5, 0]}
          center
          transform
          occlude
          style={{
            pointerEvents: 'none',
            userSelect: 'none',
          }}
        >
          <div className="text-center">
            <p className="text-white text-sm font-semibold whitespace-nowrap bg-black/60 px-3 py-1 rounded-lg backdrop-blur-sm border border-white/20">
              Surveillance et tracking
            </p>
          </div>
        </Html>
        {/* Light */}
        <pointLight color="#f59e0b" intensity={0.4} distance={2.5} decay={2} />
      </group>

      {/* Cloud Icon (Right) */}
      <group position={[2, 0, 0]}>
        {/* Cloud cluster - multiple overlapping spheres */}
        {[
          { pos: [0, 0, 0], scale: 0.4 },
          { pos: [-0.3, 0.1, 0], scale: 0.35 },
          { pos: [0.3, 0.1, 0], scale: 0.35 },
          { pos: [0, 0.2, 0], scale: 0.3 },
          { pos: [-0.15, -0.1, 0], scale: 0.3 },
          { pos: [0.15, -0.1, 0], scale: 0.3 },
        ].map((cloud, index) => (
          <mesh key={index} position={cloud.pos as [number, number, number]}>
            <icosahedronGeometry args={[cloud.scale, 0]} />
            <meshStandardMaterial
              color="#3b82f6"
              emissive="#3b82f6"
              emissiveIntensity={0.4}
              metalness={0.3}
              roughness={0.7}
            />
          </mesh>
        ))}
        {/* Text above */}
        <Html
          position={[0, 1.5, 0]}
          center
          transform
          occlude
          style={{
            pointerEvents: 'none',
            userSelect: 'none',
          }}
        >
          <div className="text-center">
            <p className="text-white text-sm font-semibold whitespace-nowrap bg-black/60 px-3 py-1 rounded-lg backdrop-blur-sm border border-white/20">
              Cloud centralisé
            </p>
          </div>
        </Html>
        {/* Light */}
        <pointLight color="#3b82f6" intensity={0.3} distance={2} decay={2} />
      </group>
    </group>
  );
};

