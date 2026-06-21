import Highlight from './Highlight.tsx'
import ChalkboardSign from './ChalkboardSign.tsx'
import HangingPlantShelf from './HangingPlantShelf.tsx'
import type { ZoneProps } from '../../lib/types.ts'

export default function CounterArea({ position, selected }: ZoneProps) {
  return (
    <Highlight active={selected} position={position}>
      {/* base counter, ribbed front */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <boxGeometry args={[3.2, 1, 0.8]} />
        <meshStandardMaterial color="#3a2a1c" roughness={0.7} />
      </mesh>
      {Array.from({ length: 10 }).map((_, i) => (
        <mesh key={i} position={[-1.5 + i * 0.33, 0.5, 0.4]}>
          <boxGeometry args={[0.04, 0.95, 0.02]} />
          <meshStandardMaterial color="#1f140c" />
        </mesh>
      ))}
      {/* marble top */}
      <mesh position={[0, 1.03, 0]} castShadow>
        <boxGeometry args={[3.3, 0.08, 0.9]} />
        <meshStandardMaterial color="#e8e2d6" roughness={0.3} metalness={0.1} />
      </mesh>
      {/* espresso machine */}
      <mesh position={[-0.9, 1.25, 0]} castShadow>
        <boxGeometry args={[0.6, 0.45, 0.5]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.6} roughness={0.3} />
      </mesh>
      {/* pastry case */}
      <mesh position={[0.9, 1.25, 0]} castShadow>
        <boxGeometry args={[0.9, 0.4, 0.5]} />
        <meshStandardMaterial color="#cfd6db" transparent opacity={0.45} />
      </mesh>
      <ChalkboardSign position={[0, 2.1, -0.42]} />
      <HangingPlantShelf position={[0, 1.85, 0.3]} width={3.2} />
      <pointLight position={[0, 2.2, 0]} intensity={6} color="#ffb347" distance={4} />
    </Highlight>
  )
}
