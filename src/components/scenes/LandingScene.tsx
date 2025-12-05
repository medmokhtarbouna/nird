import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, Stars, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { LogoWithShadow } from '../3d/LogoWithShadow';
import { NirdLogoSimple } from '../3d/NirdLogo3D';
import { FloatingParticles } from '../3d/FloatingParticles';
import { Ground } from '../3d/Ground';
import { PostProcessing } from '../3d/PostProcessing';
import { useNirdStore } from '@/store/useNirdStore';

export const LandingScene = () => {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);
  const { currentScene, reducedMotion } = useNirdStore();

  useFrame((state) => {
    if (!cameraRef.current || reducedMotion) return;
    const t = state.clock.getElapsedTime();
    
    // Gentle camera movement
    cameraRef.current.position.x = Math.sin(t * 0.1) * 0.5;
    cameraRef.current.position.y = 2 + Math.sin(t * 0.15) * 0.2;
    cameraRef.current.lookAt(0, 0, 0);
  });

  return (
    <>
      <PerspectiveCamera
        ref={cameraRef}
        makeDefault
        position={[0, 2, 8]}
        fov={60}
      />

      {/* Lighting */}
      <ambientLight intensity={0.2} />
      <directionalLight
        position={[5, 10, 5]}
        intensity={0.5}
        castShadow
        color="#895af6"
      />
      <directionalLight
        position={[-5, 10, -5]}
        intensity={0.3}
        color="#0ea5e9"
      />

      {/* Environment */}
      <fog attach="fog" args={['#0f172a', 8, 30]} />
      <Stars
        radius={100}
        depth={50}
        count={reducedMotion ? 500 : 2000}
        factor={4}
        saturation={0}
        fade
        speed={reducedMotion ? 0 : 0.5}
      />

      {/* Main content */}
      <group position={[0, 0, 0]}>
        {/* NIRD Logo */}
        <NirdLogoSimple position={[0, 1.5, 0]} />

        {/* Logo with shadow - replacing DigitalBee */}
        <LogoWithShadow position={[2.5, 2, 1]} scale={0.6} />

        {/* Floating particles */}
        <FloatingParticles count={150} spread={12} />

        {/* Ground - no grass in landing */}
        <Ground showGrass={false} />
      </group>

      {/* Post-processing */}
      <PostProcessing />
    </>
  );
};
