import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export type SubscriptionCubeProps = {
  center?: [number, number, number];
  initialPosition?: [number, number, number];
  approachSpeed?: number;
  rotationSpeed?: number;
  stopped?: boolean;
};

export const SubscriptionCubes = ({
  center = [0, 0, 0],
  initialPosition = [0, 2, 0],
  approachSpeed = 0.015,
  rotationSpeed = 0.02,
  stopped = false,
}: SubscriptionCubeProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const cubeRef = useRef<THREE.Mesh>(null);
  const torusRef = useRef<THREE.Mesh>(null);
  const currentPosition = useRef<THREE.Vector3>(
    new THREE.Vector3(...initialPosition)
  );
  const centerVec = useRef<THREE.Vector3>(new THREE.Vector3(...center));

  useFrame(() => {
    if (!groupRef.current || !cubeRef.current || !torusRef.current) return;

    // Rotate torus continuously
    torusRef.current.rotation.x += rotationSpeed;
    torusRef.current.rotation.z += rotationSpeed * 0.7;

    // Approach center if not stopped
    if (!stopped) {
      const direction = centerVec.current.clone().sub(currentPosition.current);
      const distance = direction.length();

      if (distance > 1.5) {
        direction.normalize();
        currentPosition.current.add(direction.multiplyScalar(approachSpeed));
      }
    }

    // Apply position
    groupRef.current.position.copy(currentPosition.current);

    // Slight cube rotation
    cubeRef.current.rotation.y += 0.01;
  });

  const color = '#ef4444'; // Red for subscription/lock-in

  return (
    <group ref={groupRef} position={initialPosition}>
      {/* Main cube (contract) */}
      <mesh ref={cubeRef}>
        <boxGeometry args={[0.6, 0.6, 0.6]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.4}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Torus ring (endless cycle) */}
      <mesh ref={torusRef} position={[0, 0, 0]}>
        <torusGeometry args={[0.5, 0.05, 8, 32]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.6}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      <pointLight color={color} intensity={0.4} distance={4} decay={2} />
    </group>
  );
};

