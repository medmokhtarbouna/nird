import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import * as THREE from 'three';
import { useNirdStore } from '@/store/useNirdStore';

export interface BuildingData {
  id: string;
  name: string;
  description: string;
  color: string;
  emissiveColor: string;
  position: [number, number, number];
  icon: string;
}

interface VillageBuildingProps {
  data: BuildingData;
  onClick?: () => void;
}

export const VillageBuilding = ({ data, onClick }: VillageBuildingProps) => {
  const meshRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const { setHoveredObject, reducedMotion } = useNirdStore();

  useFrame((state) => {
    if (!meshRef.current || reducedMotion) return;
    const t = state.clock.getElapsedTime();
    
    if (hovered) {
      meshRef.current.position.y = data.position[1] + Math.sin(t * 3) * 0.05 + 0.1;
      meshRef.current.scale.setScalar(1.1);
    } else {
      meshRef.current.position.y = data.position[1];
      meshRef.current.scale.setScalar(1);
    }
  });

  const handlePointerOver = () => {
    setHovered(true);
    setHoveredObject(data.id);
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = () => {
    setHovered(false);
    setHoveredObject(null);
    document.body.style.cursor = 'auto';
  };

  return (
    <Float
      speed={reducedMotion ? 0 : 1}
      rotationIntensity={reducedMotion ? 0 : 0.1}
      floatIntensity={reducedMotion ? 0 : 0.2}
    >
      <group
        ref={meshRef}
        position={data.position}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={onClick}
      >
        {/* Base platform */}
        <mesh position={[0, -0.3, 0]}>
          <cylinderGeometry args={[0.8, 1, 0.1, 32]} />
          <meshStandardMaterial
            color={data.color}
            emissive={data.emissiveColor}
            emissiveIntensity={hovered ? 0.5 : 0.2}
            metalness={0.3}
            roughness={0.7}
          />
        </mesh>

        {/* Main building body - wider for school */}
        <mesh position={[0, 0.4, 0]}>
          <boxGeometry args={data.id === 'school' ? [1.2, 1, 1.2] : [0.8, 0.8, 0.8]} />
          <meshStandardMaterial
            color={data.color}
            emissive={data.emissiveColor}
            emissiveIntensity={hovered ? 0.4 : 0.15}
            metalness={0.5}
            roughness={0.5}
          />
        </mesh>

        {/* Roof - flat roof for school, pyramid for others */}
        {data.id === 'school' ? (
          // Flat roof for school
          <mesh position={[0, 1.1, 0]}>
            <boxGeometry args={[1.3, 0.1, 1.3]} />
            <meshStandardMaterial
              color="#8b4513"
              emissive={data.emissiveColor}
              emissiveIntensity={hovered ? 0.3 : 0.15}
              metalness={0.3}
              roughness={0.8}
            />
          </mesh>
        ) : (
          // Pyramid roof for other buildings
          <mesh position={[0, 0.9, 0]} rotation={[0, Math.PI / 4, 0]}>
            <coneGeometry args={[0.7, 0.5, 4]} />
            <meshStandardMaterial
              color={data.emissiveColor}
              emissive={data.emissiveColor}
              emissiveIntensity={hovered ? 0.6 : 0.3}
              metalness={0.7}
              roughness={0.3}
            />
          </mesh>
        )}

        {/* Windows - multiple for school */}
        {data.id === 'school' ? (
          <>
            {/* Front windows */}
            <mesh position={[-0.3, 0.5, 0.61]}>
              <planeGeometry args={[0.2, 0.25]} />
              <meshStandardMaterial
                color="#ffffff"
                emissive="#ffffff"
                emissiveIntensity={0.8}
                transparent
                opacity={0.9}
              />
            </mesh>
            <mesh position={[0, 0.5, 0.61]}>
              <planeGeometry args={[0.2, 0.25]} />
              <meshStandardMaterial
                color="#ffffff"
                emissive="#ffffff"
                emissiveIntensity={0.8}
                transparent
                opacity={0.9}
              />
            </mesh>
            <mesh position={[0.3, 0.5, 0.61]}>
              <planeGeometry args={[0.2, 0.25]} />
              <meshStandardMaterial
                color="#ffffff"
                emissive="#ffffff"
                emissiveIntensity={0.8}
                transparent
                opacity={0.9}
              />
            </mesh>
            {/* Side windows */}
            <mesh position={[0.61, 0.5, -0.2]}>
              <planeGeometry args={[0.2, 0.25]} />
              <meshStandardMaterial
                color="#ffffff"
                emissive="#ffffff"
                emissiveIntensity={0.6}
                transparent
                opacity={0.8}
              />
            </mesh>
            <mesh position={[0.61, 0.5, 0.2]}>
              <planeGeometry args={[0.2, 0.25]} />
              <meshStandardMaterial
                color="#ffffff"
                emissive="#ffffff"
                emissiveIntensity={0.6}
                transparent
                opacity={0.8}
              />
            </mesh>
          </>
        ) : (
          // Single window for other buildings
          <mesh position={[0, 0.3, 0.41]}>
            <planeGeometry args={[0.3, 0.3]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive="#ffffff"
              emissiveIntensity={0.8}
              transparent
              opacity={0.9}
            />
          </mesh>
        )}

        {/* Door - larger for school */}
        <mesh position={[0, 0.1, data.id === 'school' ? 0.61 : 0.41]}>
          <planeGeometry args={data.id === 'school' ? [0.3, 0.5] : [0.2, 0.4]} />
          <meshStandardMaterial
            color={data.id === 'school' ? '#8b4513' : data.emissiveColor}
            emissive={data.emissiveColor}
            emissiveIntensity={0.5}
          />
        </mesh>

        {/* School flag pole */}
        {data.id === 'school' && (
          <>
            <mesh position={[0.5, 0.4, 0.5]}>
              <cylinderGeometry args={[0.01, 0.01, 0.8]} />
              <meshStandardMaterial
                color="#8b4513"
                metalness={0.5}
                roughness={0.5}
              />
            </mesh>
            <mesh position={[0.5, 0.8, 0.5]}>
              <boxGeometry args={[0.15, 0.1, 0.01]} />
              <meshStandardMaterial
                color={data.emissiveColor}
                emissive={data.emissiveColor}
                emissiveIntensity={0.5}
              />
            </mesh>
          </>
        )}

        {/* Decorative antenna/spire - only for non-school buildings */}
        {data.id !== 'school' && (
          <>
            <mesh position={[0, 1.3, 0]}>
              <cylinderGeometry args={[0.02, 0.02, 0.3]} />
              <meshStandardMaterial
                color={data.emissiveColor}
                emissive={data.emissiveColor}
                emissiveIntensity={0.8}
              />
            </mesh>
            <mesh position={[0, 1.5, 0]}>
              <sphereGeometry args={[0.05, 8, 8]} />
              <meshStandardMaterial
                color="#ffffff"
                emissive={data.emissiveColor}
                emissiveIntensity={1}
              />
            </mesh>
          </>
        )}

        {/* Light source */}
        <pointLight
          color={data.emissiveColor}
          intensity={hovered ? 1 : 0.3}
          distance={3}
          position={[0, 0.5, 0]}
        />

        {/* Label on hover */}
        {hovered && (
          <Html position={[0, 1.8, 0]} center distanceFactor={5}>
            <div className="glass-panel rounded-lg px-4 py-2 whitespace-nowrap animate-fade-in">
              <p className="font-display text-sm text-foreground flex items-center gap-2">
                <span>{data.icon}</span>
                <span>{data.name}</span>
              </p>
            </div>
          </Html>
        )}
      </group>
    </Float>
  );
};
