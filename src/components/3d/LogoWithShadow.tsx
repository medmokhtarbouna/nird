import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { useNirdStore } from '@/store/useNirdStore';

interface LogoWithShadowProps {
  position?: [number, number, number];
  scale?: number;
}

export const LogoWithShadow = ({ position = [0, 0, 0], scale = 1 }: LogoWithShadowProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const reducedMotion = useNirdStore((state) => state.reducedMotion);
  const logoTexture = useTexture('/logo.png');

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) return;
    const t = state.clock.getElapsedTime();
    
    // Gentle floating and rotation
    groupRef.current.rotation.y = Math.sin(t * 0.3) * 0.1;
    
    if (meshRef.current) {
      meshRef.current.position.y = Math.sin(t * 2) * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Shadow layers - elegant soft shadow similar to NIRD text glow */}
      {[0.5, 0.4, 0.3, 0.2, 0.1].map((opacity, i) => {
        const size = 1.3 + i * 0.15;
        const yPos = -0.06 - i * 0.008;
        return (
          <mesh
            key={i}
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, yPos, 0]}
          >
            <planeGeometry args={[size, size, 16, 16]} />
            <meshStandardMaterial
              color={i < 2 ? '#895af6' : '#000000'}
              transparent
              opacity={opacity * 0.5}
              roughness={1}
              metalness={0}
            />
          </mesh>
        );
      })}
      
      {/* Main shadow plane - darker center */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.1, 0]}
      >
        <planeGeometry args={[1.5, 1.5]} />
        <meshStandardMaterial
          color="#000000"
          transparent
          opacity={0.4}
          roughness={1}
        />
      </mesh>

      {/* Logo plane */}
      <mesh ref={meshRef} position={[0, 0, 0]}>
        <planeGeometry args={[1.2, 1.2]} />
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
      <pointLight color="#ec4899" intensity={0.8} distance={4} position={[0.8, 0, 0]} />
      <pointLight color="#0ea5e9" intensity={0.8} distance={4} position={[-0.8, 0, 0]} />
    </group>
  );
};

