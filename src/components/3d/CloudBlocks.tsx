import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export type CloudBlockProps = {
  center?: [number, number, number];
  initialPosition?: [number, number, number];
  floatAmplitude?: number;
  approachSpeed?: number;
  stopped?: boolean;
};

export const CloudBlocks = ({
  center = [0, 0, 0],
  initialPosition = [0, 5, 0],
  floatAmplitude = 0.3,
  approachSpeed = 0.02,
  stopped = false,
}: CloudBlockProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const currentPosition = useRef<THREE.Vector3>(
    new THREE.Vector3(...initialPosition)
  );
  const centerVec = useRef<THREE.Vector3>(new THREE.Vector3(...center));
  const floatOffset = useRef<THREE.Vector3>(new THREE.Vector3(
    (Math.random() - 0.5) * 0.5,
    (Math.random() - 0.5) * 0.5,
    (Math.random() - 0.5) * 0.5
  ));

  // Generate cluster of small shapes
  const clusterCount = 8;
  const shapes: Array<{
    position: [number, number, number];
    scale: number;
    shape: 'sphere' | 'icosahedron';
  }> = [];

  for (let i = 0; i < clusterCount; i++) {
    shapes.push({
      position: [
        (Math.random() - 0.5) * 1.5,
        (Math.random() - 0.5) * 1.5,
        (Math.random() - 0.5) * 1.5,
      ],
      scale: 0.3 + Math.random() * 0.4,
      shape: Math.random() > 0.5 ? 'sphere' : 'icosahedron',
    });
  }

  useFrame((state) => {
    if (!groupRef.current) return;

    const t = state.clock.getElapsedTime();

    // Floating animation
    const floatY = Math.sin(t * 0.8 + floatOffset.current.x * 10) * floatAmplitude;
    const floatX = Math.cos(t * 0.6 + floatOffset.current.y * 10) * floatAmplitude * 0.5;
    const floatZ = Math.sin(t * 0.7 + floatOffset.current.z * 10) * floatAmplitude * 0.5;

    // Approach center if not stopped
    if (!stopped) {
      const direction = centerVec.current.clone().sub(currentPosition.current);
      const distance = direction.length();

      if (distance > 2) {
        direction.normalize();
        currentPosition.current.add(direction.multiplyScalar(approachSpeed));
      }
    }

    // Apply position with floating
    groupRef.current.position.set(
      currentPosition.current.x + floatX,
      currentPosition.current.y + floatY,
      currentPosition.current.z + floatZ
    );

    // Gentle rotation
    groupRef.current.rotation.y += 0.005;
    groupRef.current.rotation.x = Math.sin(t * 0.3) * 0.1;
  });

  const color = '#3b82f6'; // Blue cloud

  return (
    <group ref={groupRef} position={initialPosition}>
      {shapes.map((shape, index) => (
        <mesh key={index} position={shape.position}>
          {shape.shape === 'sphere' ? (
            <sphereGeometry args={[0.15 * shape.scale, 8, 8]} />
          ) : (
            <icosahedronGeometry args={[0.15 * shape.scale, 0]} />
          )}
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.5}
            metalness={0.3}
            roughness={0.7}
          />
        </mesh>
      ))}
      <pointLight color={color} intensity={0.5} distance={3} decay={2} />
    </group>
  );
};

