import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Ring } from '@react-three/drei';
import * as THREE from 'three';
import { useSimulationStore } from '@/store/useSimulationStore';
import { useNirdStore } from '@/store/useNirdStore';

export const NirdShield = () => {
  const { phase } = useSimulationStore();
  const { reducedMotion } = useNirdStore();
  const groupRef = useRef<THREE.Group>(null);
  
  const isVisible = phase === 'introShield' || phase === 'simulation';
  
  // Animation: scale from 0 to 1 when appearing
  useFrame((state) => {
    if (!groupRef.current || !isVisible) return;
    
    const t = state.clock.getElapsedTime();
    
    if (phase === 'introShield' && !reducedMotion) {
      // Animate appearance
      const targetScale = 1;
      const currentScale = groupRef.current.scale.x;
      const diff = targetScale - currentScale;
      
      if (Math.abs(diff) > 0.01) {
        groupRef.current.scale.setScalar(
          currentScale + diff * 0.05
        );
      } else {
        groupRef.current.scale.setScalar(targetScale);
      }
    } else if (phase === 'simulation') {
      // Stable in simulation mode
      groupRef.current.scale.setScalar(1);
      
      // Subtle pulse effect
      if (!reducedMotion) {
        const pulse = 1 + Math.sin(t * 0.5) * 0.02;
        groupRef.current.scale.setScalar(pulse);
      }
    }
  });
  
  if (!isVisible) {
    if (groupRef.current) {
      groupRef.current.scale.setScalar(0);
    }
    return null;
  }
  
  // Primary color
  const primaryColor = '#895af6';
  
  // Wall dimensions: thin and tall, matching building height
  const wallHeight = 3; // Same height as buildings
  const wallThickness = 0.1; // Thin wall
  const wallRadius = 7; // Radius around village
  
  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Realistic wall segments - thin and tall */}
      {Array.from({ length: 16 }).map((_, i) => {
        const angle = (i / 16) * Math.PI * 2;
        const x = Math.cos(angle) * wallRadius;
        const z = Math.sin(angle) * wallRadius;
        
        return (
          <mesh
            key={i}
            position={[x, wallHeight / 2, z]}
            rotation={[0, angle + Math.PI / 2, 0]}
          >
            <boxGeometry args={[wallThickness, wallHeight, 0.5]} />
            <meshStandardMaterial
              color={primaryColor}
              emissive={primaryColor}
              emissiveIntensity={0.5}
              metalness={0.7}
              roughness={0.3}
            />
          </mesh>
        );
      })}
      
      {/* Top edge of the wall */}
      <Ring
        args={[wallRadius - 0.05, wallRadius + 0.05, 64]}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, wallHeight, 0]}
      >
        <meshStandardMaterial
          color={primaryColor}
          emissive={primaryColor}
          emissiveIntensity={0.6}
          metalness={0.8}
          roughness={0.2}
        />
      </Ring>
      
      {/* Glow effect at the center */}
      <pointLight
        color={primaryColor}
        intensity={0.5}
        distance={15}
        position={[0, wallHeight / 2, 0]}
      />
    </group>
  );
};

