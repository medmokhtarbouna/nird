import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { useNirdStore } from '@/store/useNirdStore';

interface DigitalBeeProps {
  position?: [number, number, number];
  scale?: number;
}

export const DigitalBee = ({ position = [0, 0, 0], scale = 1 }: DigitalBeeProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const wingLeftRef = useRef<THREE.Mesh>(null);
  const wingRightRef = useRef<THREE.Mesh>(null);
  const reducedMotion = useNirdStore((state) => state.reducedMotion);

  // NIRD gradient colors
  const colors = useMemo(() => ({
    ocean: new THREE.Color('#0ea5e9'),
    violet: new THREE.Color('#895af6'),
    pink: new THREE.Color('#ec4899'),
    amber: new THREE.Color('#f59e0b'),
  }), []);

  useFrame((state) => {
    if (reducedMotion) return;
    
    const t = state.clock.getElapsedTime();
    
    // Gentle floating movement
    if (groupRef.current) {
      groupRef.current.position.y = position[1] + Math.sin(t * 2) * 0.1;
      groupRef.current.rotation.y = Math.sin(t * 0.5) * 0.2;
    }
    
    // Wing flapping
    if (wingLeftRef.current && wingRightRef.current) {
      const wingSpeed = 15;
      wingLeftRef.current.rotation.z = Math.sin(t * wingSpeed) * 0.5 + 0.3;
      wingRightRef.current.rotation.z = -Math.sin(t * wingSpeed) * 0.5 - 0.3;
    }
  });

  return (
    <Float
      speed={reducedMotion ? 0 : 2}
      rotationIntensity={reducedMotion ? 0 : 0.2}
      floatIntensity={reducedMotion ? 0 : 0.5}
    >
      <group ref={groupRef} position={position} scale={scale}>
        {/* Body - Main thorax */}
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.35, 32, 32]} />
          <MeshDistortMaterial
            color={colors.violet}
            emissive={colors.violet}
            emissiveIntensity={0.3}
            distort={reducedMotion ? 0 : 0.1}
            speed={2}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Head */}
        <mesh position={[0.35, 0.1, 0]}>
          <sphereGeometry args={[0.22, 32, 32]} />
          <meshStandardMaterial
            color={colors.ocean}
            emissive={colors.ocean}
            emissiveIntensity={0.4}
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>

        {/* Eyes */}
        <mesh position={[0.48, 0.18, 0.12]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive="#ffffff"
            emissiveIntensity={0.8}
          />
        </mesh>
        <mesh position={[0.48, 0.18, -0.12]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive="#ffffff"
            emissiveIntensity={0.8}
          />
        </mesh>

        {/* Abdomen with stripes */}
        <mesh position={[-0.4, -0.05, 0]}>
          <sphereGeometry args={[0.3, 32, 32]} />
          <meshStandardMaterial
            color={colors.amber}
            emissive={colors.amber}
            emissiveIntensity={0.2}
            metalness={0.6}
            roughness={0.3}
          />
        </mesh>

        {/* Digital stripes on abdomen */}
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[-0.35 - i * 0.08, -0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[0.28 - i * 0.03, 0.02, 8, 32]} />
            <meshStandardMaterial
              color={colors.pink}
              emissive={colors.pink}
              emissiveIntensity={0.5}
            />
          </mesh>
        ))}

        {/* Wings - Left */}
        <mesh ref={wingLeftRef} position={[0, 0.25, 0.25]} rotation={[0.3, 0, 0.3]}>
          <planeGeometry args={[0.5, 0.25]} />
          <meshStandardMaterial
            color={colors.ocean}
            emissive={colors.ocean}
            emissiveIntensity={0.3}
            transparent
            opacity={0.6}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Wings - Right */}
        <mesh ref={wingRightRef} position={[0, 0.25, -0.25]} rotation={[-0.3, 0, -0.3]}>
          <planeGeometry args={[0.5, 0.25]} />
          <meshStandardMaterial
            color={colors.ocean}
            emissive={colors.ocean}
            emissiveIntensity={0.3}
            transparent
            opacity={0.6}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Antennae */}
        <mesh position={[0.45, 0.3, 0.08]} rotation={[0, 0, -0.5]}>
          <cylinderGeometry args={[0.015, 0.015, 0.2]} />
          <meshStandardMaterial color={colors.violet} emissive={colors.violet} emissiveIntensity={0.5} />
        </mesh>
        <mesh position={[0.45, 0.3, -0.08]} rotation={[0, 0, -0.5]}>
          <cylinderGeometry args={[0.015, 0.015, 0.2]} />
          <meshStandardMaterial color={colors.violet} emissive={colors.violet} emissiveIntensity={0.5} />
        </mesh>

        {/* Antenna tips */}
        <mesh position={[0.55, 0.4, 0.08]}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshStandardMaterial color={colors.pink} emissive={colors.pink} emissiveIntensity={0.8} />
        </mesh>
        <mesh position={[0.55, 0.4, -0.08]}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshStandardMaterial color={colors.pink} emissive={colors.pink} emissiveIntensity={0.8} />
        </mesh>

        {/* Digital glow effect */}
        <pointLight color={colors.violet} intensity={0.5} distance={2} />
      </group>
    </Float>
  );
};
