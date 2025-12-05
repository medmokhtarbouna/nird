import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useSimulationStore } from '@/store/useSimulationStore';
import { useNirdStore } from '@/store/useNirdStore';

interface InvaderData {
  position: [number, number, number];
  targetPosition: [number, number, number];
  shape: 'dodecahedron' | 'box' | 'sphere';
  color: string;
  speed: number;
}

const invaders: InvaderData[] = [
  {
    position: [-15, 2, -15],
    targetPosition: [-2, 0, -2],
    shape: 'dodecahedron',
    color: '#3b82f6', // Blue (corporate)
    speed: 0.3,
  },
  {
    position: [15, 2, -15],
    targetPosition: [2, 0, -2],
    shape: 'box',
    color: '#ef4444', // Red (corporate)
    speed: 0.25,
  },
  {
    position: [0, 2, -20],
    targetPosition: [0, 0, -3],
    shape: 'sphere',
    color: '#f59e0b', // Orange (corporate)
    speed: 0.35,
  },
  {
    position: [-12, 2, 12],
    targetPosition: [-2, 0, 1],
    shape: 'box',
    color: '#895af6', // Purple (corporate)
    speed: 0.28,
  },
  {
    position: [12, 2, 12],
    targetPosition: [2, 0, 1],
    shape: 'sphere',
    color: '#10b981', // Green (corporate)
    speed: 0.32,
  },
];

export const BigTechInvaders = () => {
  const { phase } = useSimulationStore();
  const { reducedMotion } = useNirdStore();
  
  const isVisible = phase === 'introAttack' || phase === 'introShield';
  const shouldMove = phase === 'introAttack';
  const isBlocked = phase === 'introShield';
  
  if (!isVisible) return null;
  
  return (
    <group>
      {invaders.map((invader, index) => (
        <Invader
          key={index}
          invader={invader}
          shouldMove={shouldMove && !reducedMotion}
          isBlocked={isBlocked}
        />
      ))}
    </group>
  );
};

interface InvaderProps {
  invader: InvaderData;
  shouldMove: boolean;
  isBlocked: boolean;
}

const Invader = ({ invader, shouldMove, isBlocked }: InvaderProps) => {
  const meshRef = useRef<THREE.Group>(null);
  const currentPosition = useRef<THREE.Vector3>(
    new THREE.Vector3(...invader.position)
  );
  const targetPosition = useRef<THREE.Vector3>(
    new THREE.Vector3(...invader.targetPosition)
  );
  const blockedPosition = useRef<THREE.Vector3 | null>(null);
  
  useFrame((state) => {
    if (!meshRef.current) return;
    
    const t = state.clock.getElapsedTime();
    
    // Rotation animation
    if (!isBlocked) {
      meshRef.current.rotation.y += 0.01;
      meshRef.current.rotation.x = Math.sin(t * 0.5) * 0.1;
    }
    
    // Movement towards village
    if (shouldMove) {
      const direction = targetPosition.current.clone().sub(currentPosition.current);
      const distance = direction.length();
      
      if (distance > 0.5) {
        direction.normalize();
        currentPosition.current.add(direction.multiplyScalar(invader.speed * 0.05));
        meshRef.current.position.copy(currentPosition.current);
      } else {
        // Reached target, stop
        meshRef.current.position.copy(targetPosition.current);
      }
    } else if (isBlocked) {
      // Blocked by shield - stop at current position or slightly bounce back
      if (!blockedPosition.current) {
        blockedPosition.current = currentPosition.current.clone();
      }
      
      // Slight bounce effect
      const bounce = Math.sin(t * 2) * 0.05;
      meshRef.current.position.copy(blockedPosition.current);
      meshRef.current.position.y += bounce;
      
      // Slight rotation when blocked
      meshRef.current.rotation.y += 0.005;
    } else {
      // Static position
      meshRef.current.position.copy(currentPosition.current);
    }
  });
  
  const renderShape = () => {
    const material = (
      <meshStandardMaterial
        color={invader.color}
        emissive={invader.color}
        emissiveIntensity={0.6}
        metalness={0.8}
        roughness={0.2}
      />
    );
    
    switch (invader.shape) {
      case 'dodecahedron':
        return (
          <mesh>
            <dodecahedronGeometry args={[0.8, 0]} />
            {material}
          </mesh>
        );
      case 'box':
        return (
          <mesh>
            <boxGeometry args={[1, 1, 1]} />
            {material}
          </mesh>
        );
      case 'sphere':
        return (
          <mesh>
            <sphereGeometry args={[0.6, 16, 16]} />
            {material}
          </mesh>
        );
    }
  };
  
  return (
    <group ref={meshRef} position={invader.position}>
      {renderShape()}
      {/* Glow effect */}
      <pointLight
        color={invader.color}
        intensity={isBlocked ? 0.3 : 0.8}
        distance={5}
        decay={2}
      />
    </group>
  );
};

