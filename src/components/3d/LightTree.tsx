import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useNirdStore } from '@/store/useNirdStore';

interface LightTreeProps {
  position?: [number, number, number];
  color?: string;
  scale?: number;
}

export const LightTree = ({ 
  position = [0, 0, 0], 
  color = '#895af6',
  scale = 1 
}: LightTreeProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const leavesRef = useRef<THREE.Group>(null);
  const reducedMotion = useNirdStore((state) => state.reducedMotion);

  useFrame((state) => {
    if (!leavesRef.current || reducedMotion) return;
    const t = state.clock.getElapsedTime();
    
    // Gentle swaying
    leavesRef.current.rotation.z = Math.sin(t * 0.5) * 0.05;
    leavesRef.current.rotation.x = Math.cos(t * 0.3) * 0.03;
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Trunk - like a server rack */}
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.08, 0.12, 0.8, 8]} />
        <meshStandardMaterial
          color="#8b4513"
          metalness={0.3}
          roughness={0.7}
        />
      </mesh>

      {/* Server lights on trunk */}
      {[0.1, 0.3, 0.5, 0.7].map((y, i) => (
        <mesh key={i} position={[0.1, y, 0]}>
          <boxGeometry args={[0.02, 0.02, 0.02]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? '#22c55e' : color}
            emissive={i % 2 === 0 ? '#22c55e' : color}
            emissiveIntensity={0.8}
          />
        </mesh>
      ))}

      {/* Canopy - data cloud */}
      <group ref={leavesRef} position={[0, 1, 0]}>
        {/* Main foliage sphere */}
        <mesh position={[0, 0, 0]}>
          <icosahedronGeometry args={[0.5, 1]} />
          <meshStandardMaterial
            color="#22c55e"
            emissive="#22c55e"
            emissiveIntensity={0.3}
            transparent
            opacity={0.8}
            wireframe
          />
        </mesh>

        {/* Inner glow */}
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.35, 16, 16]} />
          <meshStandardMaterial
            color="#22c55e"
            emissive="#22c55e"
            emissiveIntensity={0.5}
            transparent
            opacity={0.6}
          />
        </mesh>

        {/* Secondary foliage */}
        <mesh position={[0.25, 0.2, 0]}>
          <icosahedronGeometry args={[0.25, 1]} />
          <meshStandardMaterial
            color="#22c55e"
            emissive="#22c55e"
            emissiveIntensity={0.4}
            transparent
            opacity={0.7}
            wireframe
          />
        </mesh>

        <mesh position={[-0.2, 0.15, 0.15]}>
          <icosahedronGeometry args={[0.2, 1]} />
          <meshStandardMaterial
            color="#22c55e"
            emissive="#22c55e"
            emissiveIntensity={0.4}
            transparent
            opacity={0.7}
            wireframe
          />
        </mesh>
      </group>

      {/* Point light */}
      <pointLight
        color="#22c55e"
        intensity={0.5}
        distance={3}
        position={[0, 1, 0]}
      />
    </group>
  );
};
