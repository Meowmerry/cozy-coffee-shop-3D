import Highlight from './Highlight.tsx'
import Plant from './Plant.tsx'
import PendantLight from './PendantLight.tsx'
import type { ZoneProps } from '../../lib/types.ts'

export default function CommunalTable({ position, selected }: ZoneProps) {
  return (
    <Highlight active={selected} position={position}>
      <mesh position={[0, 0.55, 0]} castShadow>
        <boxGeometry args={[3, 0.08, 0.9]} />
        <meshStandardMaterial color="#5a3c24" roughness={0.6} />
      </mesh>
      {[-1.3, 1.3].map((x) => (
        <mesh key={x} position={[x, 0.27, 0]}>
          <boxGeometry args={[0.06, 0.55, 0.7]} />
          <meshStandardMaterial color="#1f1f1f" metalness={0.5} />
        </mesh>
      ))}
      {Array.from({ length: 6 }).map((_, i) => (
        <mesh key={i} position={[-1.25 + i * 0.5, 0.25, i % 2 === 0 ? 0.65 : -0.65]} castShadow>
          <cylinderGeometry args={[0.15, 0.12, 0.5, 10]} />
          <meshStandardMaterial color="#3d2a1a" roughness={0.7} />
        </mesh>
      ))}
      <Plant position={[0, 0.6, 0]} scale={0.3} />
      <PendantLight position={[0, 2.5, 0]} />
    </Highlight>
  )
}
