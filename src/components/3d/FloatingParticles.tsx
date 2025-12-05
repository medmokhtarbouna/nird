import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useNirdStore } from '@/store/useNirdStore';

interface FloatingParticlesProps {
  count?: number;
  spread?: number;
}

export const FloatingParticles = ({ count = 200, spread = 15 }: FloatingParticlesProps) => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const reducedMotion = useNirdStore((state) => state.reducedMotion);

  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const position = new THREE.Vector3(
        (Math.random() - 0.5) * spread,
        (Math.random() - 0.5) * spread,
        (Math.random() - 0.5) * spread
      );
      const speed = Math.random() * 0.5 + 0.2;
      const offset = Math.random() * Math.PI * 2;
      const color = new THREE.Color().setHSL(
        0.6 + Math.random() * 0.3, // Hue from ocean to pink
        0.8,
        0.6
      );
      temp.push({ position, speed, offset, color });
    }
    return temp;
  }, [count, spread]);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state) => {
    if (!meshRef.current || reducedMotion) return;
    
    const time = state.clock.getElapsedTime();
    
    particles.forEach((particle, i) => {
      const { position, speed, offset } = particle;
      
      dummy.position.set(
        position.x + Math.sin(time * speed + offset) * 0.3,
        position.y + Math.cos(time * speed + offset) * 0.5,
        position.z + Math.sin(time * speed * 0.5 + offset) * 0.3
      );
      
      const scale = 0.02 + Math.sin(time * 2 + offset) * 0.01;
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color="#895af6" transparent opacity={0.6} />
    </instancedMesh>
  );
};
