import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export type DataDiskProps = {
  position?: [number, number, number];
  rotationSpeed?: number;
  emitPackets?: boolean;
  targetCenter?: [number, number, number];
};

type DataPacket = {
  id: number;
  position: THREE.Vector3;
  target: THREE.Vector3;
  speed: number;
};

export const DataDisks = ({
  position = [0, 3, -10],
  rotationSpeed = 0.02,
  emitPackets = true,
  targetCenter = [0, 0, 0],
}: DataDiskProps) => {
  const diskRef = useRef<THREE.Group>(null);
  const [packets, setPackets] = useState<DataPacket[]>([]);
  const packetIdRef = useRef(0);
  const lastEmitTime = useRef(0);

  const targetVec = useRef<THREE.Vector3>(new THREE.Vector3(...targetCenter));

  useFrame((state) => {
    if (!diskRef.current) return;

    const t = state.clock.getElapsedTime();

    // Rotate disk
    diskRef.current.rotation.y += rotationSpeed;

    // Emit packets periodically
    if (emitPackets && t - lastEmitTime.current > 1.5) {
      const newPacket: DataPacket = {
        id: packetIdRef.current++,
        position: new THREE.Vector3(...position),
        target: targetVec.current.clone(),
        speed: 0.03 + Math.random() * 0.02,
      };
      setPackets((prev) => [...prev, newPacket]);
      lastEmitTime.current = t;
    }

    // Update packets
    setPackets((prev) =>
      prev
        .map((packet) => {
          const direction = packet.target.clone().sub(packet.position);
          const distance = direction.length();

          if (distance > 0.2) {
            direction.normalize();
            packet.position.add(direction.multiplyScalar(packet.speed));
            return packet;
          }
          return null; // Remove when reached target
        })
        .filter((p): p is DataPacket => p !== null)
    );
  });

  const color = '#10b981'; // Green for data disks

  return (
    <group>
      {/* Main disk */}
      <group ref={diskRef} position={position}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.8, 0.8, 0.1, 32]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.4}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Data tracks (lines on surface) */}
        {[0, 1, 2, 3].map((i) => (
          <mesh
            key={i}
            rotation={[Math.PI / 2, 0, (i * Math.PI) / 2]}
            position={[0, 0.06, 0]}
          >
            <boxGeometry args={[0.6, 0.02, 0.02]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={0.8}
            />
          </mesh>
        ))}

        <pointLight color={color} intensity={0.5} distance={4} decay={2} />
      </group>

      {/* Data packets */}
      {packets.map((packet) => (
        <mesh key={packet.id} position={packet.position.toArray()}>
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={1}
          />
        </mesh>
      ))}
    </group>
  );
};

