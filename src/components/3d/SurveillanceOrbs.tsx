import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export type SurveillanceOrbProps = {
  center?: [number, number, number];
  initialPosition?: [number, number, number];
  floatAmplitude?: number;
  moveSpeed?: number;
  stopped?: boolean;
};

export const SurveillanceOrbs = ({
  center = [0, 0, 0],
  initialPosition = [0, 5, 0],
  floatAmplitude = 0.2,
  moveSpeed = 0.01,
  stopped = false,
}: SurveillanceOrbProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const sphereRef = useRef<THREE.Mesh>(null);
  const eyeRef = useRef<THREE.Mesh>(null);
  const currentPosition = useRef<THREE.Vector3>(
    new THREE.Vector3(...initialPosition)
  );
  const centerVec = useRef<THREE.Vector3>(new THREE.Vector3(...center));
  const lookAtTarget = useRef<THREE.Vector3>(new THREE.Vector3(...center));

  useFrame((state) => {
    if (!groupRef.current || !sphereRef.current || !eyeRef.current) return;

    const t = state.clock.getElapsedTime();

    // Floating animation
    const floatY = Math.sin(t * 0.5) * floatAmplitude;

    // Approach center if not stopped
    if (!stopped) {
      const direction = centerVec.current.clone().sub(currentPosition.current);
      const distance = direction.length();

      if (distance > 3) {
        direction.normalize();
        currentPosition.current.add(direction.multiplyScalar(moveSpeed));
      }
    }

    // Apply position with floating
    groupRef.current.position.set(
      currentPosition.current.x,
      currentPosition.current.y + floatY,
      currentPosition.current.z
    );

    // Look at center (village)
    lookAtTarget.current.copy(centerVec.current);
    groupRef.current.lookAt(lookAtTarget.current);

    // Eye position follows look direction
    const eyeDirection = lookAtTarget.current.clone().sub(groupRef.current.position).normalize();
    eyeRef.current.position.set(
      eyeDirection.x * 0.4,
      eyeDirection.y * 0.4,
      eyeDirection.z * 0.4
    );
  });

  const color = '#ef4444'; // Red for surveillance

  return (
    <group ref={groupRef} position={initialPosition}>
      {/* Main sphere */}
      <mesh ref={sphereRef}>
        <sphereGeometry args={[0.8, 16, 16]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.3}
          metalness={0.6}
          roughness={0.4}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Eye/pupil (circle plane) */}
      <mesh ref={eyeRef}>
        <circleGeometry args={[0.15, 16]} />
        <meshStandardMaterial
          color="#000000"
          emissive="#000000"
          emissiveIntensity={0.8}
        />
      </mesh>

      <pointLight color={color} intensity={0.6} distance={5} decay={2} />
    </group>
  );
};

