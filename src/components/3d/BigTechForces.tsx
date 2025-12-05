import { useSimulationStore } from '@/store/useSimulationStore';
import { useNirdStore } from '@/store/useNirdStore';
import { SurveillanceOrbs } from './SurveillanceOrbs';

export type BigTechForcesProps = {
  center?: [number, number, number];
  shieldActive?: boolean;
};

export const BigTechForces = ({
  center = [0, 0, 0],
  shieldActive = false,
}: BigTechForcesProps) => {
  const { phase } = useSimulationStore();
  const { reducedMotion } = useNirdStore();

  // Only show eyes during introAttack phase, hide when shield is active
  const isVisible = phase === 'introAttack';
  const shouldMove = phase === 'introAttack' && !reducedMotion;

  if (!isVisible) return null;

  // Multiple SurveillanceOrbs (eyes) positioned around the village
  const orbPositions: Array<[number, number, number]> = [
    [-10, 4, -12],
    [10, 5, -12],
    [-8, 4, 10],
    [8, 5, 10],
    [-12, 4, 0],
    [12, 5, 0],
    [0, 6, -15],
    [-6, 4, -8],
    [6, 4, -8],
  ];

  return (
    <group>
      {/* SurveillanceOrbs (Eyes) only */}
      {orbPositions.map((pos, index) => (
        <SurveillanceOrbs
          key={`orb-${index}`}
          center={center}
          initialPosition={pos}
          floatAmplitude={0.2}
          moveSpeed={shouldMove ? 0.01 : 0}
          stopped={false}
        />
      ))}
    </group>
  );
};

