import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text3D, Center, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { useNirdStore } from '@/store/useNirdStore';

interface NirdLogo3DProps {
  position?: [number, number, number];
}

export const NirdLogo3D = ({ position = [0, 0, 0] }: NirdLogo3DProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const reducedMotion = useNirdStore((state) => state.reducedMotion);

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(t * 0.3) * 0.1;
  });

  return (
    <group ref={groupRef} position={position}>
      <Center>
        <Text3D
          font="/fonts/Orbitron_Bold.json"
          size={0.8}
          height={0.2}
          curveSegments={12}
          bevelEnabled
          bevelThickness={0.02}
          bevelSize={0.02}
          bevelOffset={0}
          bevelSegments={5}
        >
          NIRD
          <meshStandardMaterial
            color="#895af6"
            emissive="#895af6"
            emissiveIntensity={0.3}
            metalness={0.8}
            roughness={0.2}
          />
        </Text3D>
      </Center>
      
      {/* Glow effect */}
      <pointLight color="#895af6" intensity={2} distance={5} position={[0, 0, 1]} />
      <pointLight color="#ec4899" intensity={1} distance={4} position={[2, 0, 0]} />
      <pointLight color="#0ea5e9" intensity={1} distance={4} position={[-2, 0, 0]} />
    </group>
  );
};

// Simple logo using real image
export const NirdLogoSimple = ({ position = [0, 0, 0] }: NirdLogo3DProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const reducedMotion = useNirdStore((state) => state.reducedMotion);
  const logoTexture = useTexture('/logo.png');

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(t * 0.3) * 0.1;
    
    // Gentle floating
    if (meshRef.current) {
      meshRef.current.position.y = Math.sin(t * 2) * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Logo plane */}
      <mesh ref={meshRef} position={[0, 0, 0]}>
        <planeGeometry args={[2, 2]} />
        <meshStandardMaterial
          map={logoTexture}
          transparent
          emissiveIntensity={0.3}
          metalness={0.5}
          roughness={0.3}
        />
      </mesh>

      {/* Glow effects */}
      <pointLight color="#895af6" intensity={1.5} distance={5} position={[0, 0, 1]} />
      <pointLight color="#ec4899" intensity={0.8} distance={4} position={[1, 0, 0]} />
      <pointLight color="#0ea5e9" intensity={0.8} distance={4} position={[-1, 0, 0]} />
    </group>
  );
};
