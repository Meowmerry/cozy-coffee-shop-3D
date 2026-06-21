import Highlight from './Highlight.tsx'
import Plant from './Plant.tsx'
import PendantLight from './PendantLight.tsx'
import type { ZoneProps } from '../../lib/types.ts'

export default function BoothSeating({ position, selected }: ZoneProps) {
  return (
    <Highlight active={selected} position={position}>
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 1.3, 0, 0]}>
          <mesh position={[0, 0.4, 0.4 * side]} castShadow>
            <boxGeometry args={[0.9, 0.8, 0.4]} />
            <meshStandardMaterial color="#6b3526" roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.45, -0.4]}>
            <boxGeometry args={[1.2, 0.45, 0.55]} />
            <meshStandardMaterial color="#7a4226" roughness={0.55} />
          </mesh>
          <PendantLight position={[0, 2.5, 0]} />
        </group>
      ))}
      <mesh position={[0, 0.45, 0]} castShadow>
        <boxGeometry args={[1.4, 0.06, 0.8]} />
        <meshStandardMaterial color="#4a3220" roughness={0.6} />
      </mesh>
      <Plant position={[0, 0, 1.3]} scale={0.55} />
    </Highlight>
  )
}
