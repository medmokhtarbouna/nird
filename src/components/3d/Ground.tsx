import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useNirdStore } from '@/store/useNirdStore';

interface GroundProps {
  showGrass?: boolean;
}

export const Ground = ({ showGrass = false }: GroundProps = {}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const reducedMotion = useNirdStore((state) => state.reducedMotion);

  useFrame((state) => {
    if (!meshRef.current || reducedMotion) return;
    const material = meshRef.current.material as THREE.ShaderMaterial;
    if (material.uniforms) {
      material.uniforms.uTime.value = state.clock.getElapsedTime();
    }
  });

  // Custom shader for animated grid
  const gridShader = {
    uniforms: {
      uTime: { value: 0 },
      uColor1: { value: new THREE.Color('#0ea5e9') },
      uColor2: { value: new THREE.Color('#895af6') },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uColor1;
      uniform vec3 uColor2;
      varying vec2 vUv;
      
      void main() {
        vec2 uv = vUv * 30.0;
        
        float gridX = smoothstep(0.95, 1.0, fract(uv.x));
        float gridY = smoothstep(0.95, 1.0, fract(uv.y));
        float grid = max(gridX, gridY);
        
        // Animated pulse
        float pulse = sin(uTime * 0.5 + length(vUv - 0.5) * 10.0) * 0.5 + 0.5;
        
        // Distance fade
        float dist = length(vUv - 0.5) * 2.0;
        float fade = 1.0 - smoothstep(0.3, 1.0, dist);
        
        vec3 color = mix(uColor1, uColor2, pulse);
        float alpha = grid * fade * 0.3;
        
        gl_FragColor = vec4(color, alpha);
      }
    `,
  };

  // Village center area radius (where grass should appear) - smaller circle
  const villageRadius = 6;

  return (
    <group>
      {/* Base ground - make it slightly transparent to show grass only if showGrass is true */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial
          color="#0f172a"
          metalness={0.5}
          roughness={0.8}
          transparent={showGrass}
          opacity={showGrass ? 0.85 : 1}
        />
      </mesh>

      {/* Grass base layer - only in village center area - only if showGrass is true */}
      {showGrass && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.51, 0]}>
          <planeGeometry args={[villageRadius * 2, villageRadius * 2, 16, 16]} />
          <meshStandardMaterial
            color="#1e3a0f"
            roughness={1}
            metalness={0}
          />
        </mesh>
      )}
      
      {/* 3D Grass blades - only within village center radius - extremely dense - only if showGrass is true */}
      {showGrass && Array.from({ length: 4000 }).map((_, i) => {
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * villageRadius;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const height = 0.08 + Math.random() * 0.12;
        const width = 0.012 + Math.random() * 0.022;
        
        return (
          <mesh
            key={i}
            position={[x, -0.5 + height / 2, z]}
            rotation={[0, Math.random() * Math.PI * 2, 0]}
          >
            <boxGeometry args={[width, height, width]} />
            <meshStandardMaterial
              color={['#3d6b1f', '#2d5016', '#1e3a0f', '#4a7c2a', '#5a8c3a', '#6b9d4a'][Math.floor(Math.random() * 6)]}
              roughness={1}
              metalness={0}
            />
          </mesh>
        );
      })}

      {/* Additional grass tufts (cones) for variety - extremely dense */}
      {showGrass && Array.from({ length: 1500 }).map((_, i) => {
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * villageRadius;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const height = 0.06 + Math.random() * 0.1;
        
        return (
          <mesh
            key={`tuft-${i}`}
            position={[x, -0.5 + height / 2, z]}
            rotation={[0, Math.random() * Math.PI * 2, 0]}
          >
            <coneGeometry args={[0.03, height, 6]} />
            <meshStandardMaterial
              color={['#3d6b1f', '#2d5016', '#4a7c2a', '#5a8c3a', '#6b9d4a'][Math.floor(Math.random() * 5)]}
              roughness={1}
              metalness={0}
            />
          </mesh>
        );
      })}
      
      {/* Extra small grass patches for maximum density */}
      {showGrass && Array.from({ length: 2500 }).map((_, i) => {
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * villageRadius;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const height = 0.04 + Math.random() * 0.07;
        const width = 0.008 + Math.random() * 0.018;
        
        return (
          <mesh
            key={`small-${i}`}
            position={[x, -0.5 + height / 2, z]}
            rotation={[0, Math.random() * Math.PI * 2, 0]}
          >
            <boxGeometry args={[width, height, width]} />
            <meshStandardMaterial
              color={['#2d5016', '#1e3a0f', '#3d6b1f', '#4a7c2a'][Math.floor(Math.random() * 4)]}
              roughness={1}
              metalness={0}
            />
          </mesh>
        );
      })}
      
      {/* Extra tiny grass for ultra density */}
      {showGrass && Array.from({ length: 2000 }).map((_, i) => {
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * villageRadius;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const height = 0.03 + Math.random() * 0.05;
        const width = 0.006 + Math.random() * 0.012;
        
        return (
          <mesh
            key={`tiny-${i}`}
            position={[x, -0.5 + height / 2, z]}
            rotation={[0, Math.random() * Math.PI * 2, 0]}
          >
            <boxGeometry args={[width, height, width]} />
            <meshStandardMaterial
              color={['#1e3a0f', '#2d5016', '#3d6b1f'][Math.floor(Math.random() * 3)]}
              roughness={1}
              metalness={0}
            />
          </mesh>
        );
      })}

      {/* Animated grid overlay */}
      <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.49, 0]}>
        <planeGeometry args={[50, 50]} />
        <shaderMaterial
          {...gridShader}
          transparent
          depthWrite={false}
        />
      </mesh>
    </group>
  );
};
