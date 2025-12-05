import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Stars, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { VillageBuilding, BuildingData } from '../3d/VillageBuilding';
import { LightTree } from '../3d/LightTree';
import { FloatingParticles } from '../3d/FloatingParticles';
import { Ground } from '../3d/Ground';
import { DigitalBee } from '../3d/DigitalBee';
import { PostProcessing } from '../3d/PostProcessing';
import { BigTechForces } from '../3d/BigTechForces';
import { NirdShield } from '../3d/NirdShield';
import { useNirdStore } from '@/store/useNirdStore';
import { useSimulationStore } from '@/store/useSimulationStore';

const buildings: BuildingData[] = [
  {
    id: 'school',
    name: 'École NIRD',
    description: 'Établissement scolaire au cœur du village numérique résistant.',
    color: '#895af6',
    emissiveColor: '#895af6',
    position: [0, 0, 0],
    icon: '🏫',
  },
  {
    id: 'inclusion',
    name: 'Inclusion Numérique',
    description: 'Rendre le numérique accessible à tous, sans discrimination.',
    color: '#0ea5e9',
    emissiveColor: '#0ea5e9',
    position: [-3, 0, -2],
    icon: '🌐',
  },
  {
    id: 'responsibility',
    name: 'Responsabilité',
    description: 'Usage éthique et conscient des technologies numériques.',
    color: '#895af6',
    emissiveColor: '#895af6',
    position: [0, 0, -3],
    icon: '⚖️',
  },
  {
    id: 'durability',
    name: 'Durabilité',
    description: 'Minimiser l\'impact environnemental du numérique.',
    color: '#22c55e',
    emissiveColor: '#22c55e',
    position: [3, 0, -2],
    icon: '🌱',
  },
  {
    id: 'liberation',
    name: 'Libération Big Tech',
    description: 'Alternatives open-source et souveraineté numérique.',
    color: '#ec4899',
    emissiveColor: '#ec4899',
    position: [-2, 0, 1],
    icon: '🔓',
  },
  {
    id: 'reuse',
    name: 'Réemploi & Sobriété',
    description: 'Linux, logiciels libres, et prolongation de vie des équipements.',
    color: '#f59e0b',
    emissiveColor: '#f59e0b',
    position: [2, 0, 1],
    icon: '♻️',
  },
];

const treePositions: { position: [number, number, number]; color: string }[] = [
  { position: [-5, 0, 0], color: '#0ea5e9' },
  { position: [5, 0, 0], color: '#895af6' },
  { position: [0, 0, 3], color: '#ec4899' },
  { position: [-4, 0, -4], color: '#22c55e' },
  { position: [4, 0, -4], color: '#f59e0b' },
];

export const VillageScene = () => {
  const { setSelectedBuilding, setShowOverlay, setOverlayContent, reducedMotion, currentScene, setNirdScore } = useNirdStore();
  const { phase, reset, scoreNIRD } = useSimulationStore();
  const lightRef = useRef<THREE.PointLight>(null);
  
  // Reset simulation when entering village scene
  useEffect(() => {
    if (currentScene === 'village') {
      reset();
    }
  }, [currentScene, reset]);
  
  // Sync NIRD score to main store
  useEffect(() => {
    setNirdScore(Math.round(scoreNIRD));
  }, [scoreNIRD, setNirdScore]);

  const handleBuildingClick = (building: BuildingData) => {
    // Only allow building clicks in simulation phase or if not in intro
    if (phase === 'simulation' || phase === 'introVillage') {
      setSelectedBuilding(building.id);
      setOverlayContent('info');
      setShowOverlay(true);
    }
  };

  // Adjust lighting based on phase
  useFrame(() => {
    if (!lightRef.current) return;
    
    switch (phase) {
      case 'introVillage':
        // Calm, soft lighting
        lightRef.current.intensity = 0.5;
        lightRef.current.color.set('#895af6');
        break;
      case 'introAttack':
        // More contrast, cooler tones
        lightRef.current.intensity = 0.7;
        lightRef.current.color.set('#60a5fa');
        break;
      case 'introShield':
        // Glow effect on shield
        lightRef.current.intensity = 0.8;
        lightRef.current.color.set('#a78bfa');
        break;
      case 'simulation':
        // Stable, clear lighting
        lightRef.current.intensity = 0.6;
        lightRef.current.color.set('#895af6');
        break;
    }
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 5, 10]} fov={60} />
      <OrbitControls
        enablePan={phase === 'simulation'}
        enableZoom={true}
        minDistance={5}
        maxDistance={20}
        maxPolarAngle={Math.PI / 2.2}
        autoRotate={!reducedMotion && phase === 'introVillage'}
        autoRotateSpeed={0.3}
      />

      {/* Lighting - phase-aware */}
      <ambientLight intensity={phase === 'introAttack' ? 0.4 : 0.3} />
      <directionalLight
        position={[10, 15, 10]}
        intensity={phase === 'introAttack' ? 0.7 : 0.6}
        castShadow
        color="#ffffff"
      />
      <pointLight 
        ref={lightRef}
        position={[0, 5, 0]} 
        intensity={0.5} 
        color="#895af6" 
        distance={15} 
      />

      {/* Environment */}
      <fog attach="fog" args={['#0f172a', 10, 40]} />
      <Stars
        radius={100}
        depth={50}
        count={reducedMotion ? 500 : 1500}
        factor={4}
        saturation={0}
        fade
        speed={reducedMotion ? 0 : 0.3}
      />

      {/* Village buildings - always visible */}
      {buildings.map((building) => {
        const scale = building.id === 'school' ? 1.5 : 1;
        return (
          <group key={building.id} scale={scale}>
            <VillageBuilding
              data={building}
              onClick={() => handleBuildingClick(building)}
            />
          </group>
        );
      })}

      {/* Light trees (server trees) - always visible */}
      {treePositions.map((tree, index) => (
        <LightTree
          key={index}
          position={tree.position}
          color={tree.color}
          scale={0.8 + Math.random() * 0.4}
        />
      ))}

      {/* Central bee mascot - hide during attack phases */}
      {phase !== 'introAttack' && (
        <DigitalBee position={[0, 3, 0]} scale={0.6} />
      )}

      {/* Floating particles - reduce during attack */}
      <FloatingParticles 
        count={phase === 'introAttack' ? 50 : 100} 
        spread={15} 
      />

      {/* Big Tech Forces - visible during attack and shield phases */}
      <BigTechForces center={[0, 0, 0]} shieldActive={phase === 'introShield'} />

      {/* NIRD Shield - visible during shield and simulation phases */}
      <NirdShield />

      {/* Ground - with grass in village */}
      <Ground showGrass={true} />

      {/* Post-processing */}
      <PostProcessing />
    </>
  );
};
