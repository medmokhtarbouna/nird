import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export type DataTentacleProps = {
  startPoint: [number, number, number];
  endPoint: [number, number, number];
  progress?: number;
  reversed?: boolean;
};

export const DataTentacles = ({
  startPoint,
  endPoint,
  progress: externalProgress,
  reversed = false,
}: DataTentacleProps) => {
  const progressRef = useRef(externalProgress ?? 0);
  const curveRef = useRef<THREE.CatmullRomCurve3 | null>(null);

  // Create a curved path between start and end points
  const createCurve = () => {
    const start = new THREE.Vector3(...startPoint);
    const end = new THREE.Vector3(...endPoint);
    
    // Create a slightly sinusoidal curve
    const midPoint = start.clone().lerp(end, 0.5);
    midPoint.y += 1; // Arc upward
    midPoint.x += (Math.random() - 0.5) * 2; // Random horizontal offset
    midPoint.z += (Math.random() - 0.5) * 2;

    const points = [start, midPoint, end];
    return new THREE.CatmullRomCurve3(points);
  };

  if (!curveRef.current) {
    curveRef.current = createCurve();
  }

  useFrame(() => {
    if (externalProgress !== undefined) {
      progressRef.current = reversed ? 1 - externalProgress : externalProgress;
    } else {
      // Auto-animate progress
      if (!reversed) {
        progressRef.current = Math.min(progressRef.current + 0.005, 1);
      } else {
        progressRef.current = Math.max(progressRef.current - 0.005, 0);
      }
    }
  });

  const color = '#ec4899'; // Pink/magenta for data tentacles

  // Get point along curve based on progress
  const getPointAtProgress = (prog: number) => {
    if (!curveRef.current) return startPoint;
    const point = curveRef.current.getPoint(prog);
    return [point.x, point.y, point.z] as [number, number, number];
  };

  const tubeGeometryRef = useRef<THREE.TubeGeometry | null>(null);
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (!curveRef.current || !meshRef.current) return;

    const currentEnd = getPointAtProgress(progressRef.current);

    // Create a new curve from start to current progress point
    const visibleCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(...startPoint),
      new THREE.Vector3(...currentEnd).lerp(new THREE.Vector3(...startPoint), 0.5).add(new THREE.Vector3(0, 0.5, 0)),
      new THREE.Vector3(...currentEnd),
    ]);

    // Update tube geometry
    if (tubeGeometryRef.current) {
      tubeGeometryRef.current.dispose();
    }
    tubeGeometryRef.current = new THREE.TubeGeometry(visibleCurve, 20, 0.05, 8, false);
    meshRef.current.geometry = tubeGeometryRef.current;

    // Update tip position
    if (meshRef.current.parent) {
      const tipMesh = meshRef.current.parent.children.find(
        (child) => child.userData.isTip
      ) as THREE.Mesh | undefined;
      if (tipMesh && progressRef.current > 0.1) {
        tipMesh.position.set(...currentEnd);
        tipMesh.visible = true;
      } else if (tipMesh) {
        tipMesh.visible = false;
      }
    }
  });

  // Initial geometry
  const initialCurve = useMemo(() => {
    const currentEnd = getPointAtProgress(0);
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(...startPoint),
      new THREE.Vector3(...currentEnd).lerp(new THREE.Vector3(...startPoint), 0.5).add(new THREE.Vector3(0, 0.5, 0)),
      new THREE.Vector3(...currentEnd),
    ]);
  }, [startPoint]);

  const initialGeometry = useMemo(
    () => new THREE.TubeGeometry(initialCurve, 20, 0.05, 8, false),
    [initialCurve]
  );

  if (!tubeGeometryRef.current) {
    tubeGeometryRef.current = initialGeometry;
  }

  const initialEnd = getPointAtProgress(0);

  return (
    <group>
      <mesh ref={meshRef} geometry={initialGeometry}>
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.6}
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>
      
      {/* Glow effect at the tip */}
      <mesh position={initialEnd} userData={{ isTip: true }} visible={false}>
        <sphereGeometry args={[0.1, 8, 8]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1}
        />
      </mesh>
    </group>
  );
};

