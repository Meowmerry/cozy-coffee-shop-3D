import Plant from './Plant.tsx'
import type { Vec3 } from '../../sceneConfig.ts'

export default function HangingPlantShelf({ position, width }: { position: Vec3; width: number }) {
  const count = Math.max(2, Math.round(width / 1.1))
  return (
    <group position={position}>
      <mesh>
        <boxGeometry args={[width, 0.04, 0.28]} />
        <meshStandardMaterial color="#1f140c" />
      </mesh>
      {Array.from({ length: count }).map((_, i) => (
        <Plant
          key={i}
          position={[-width / 2 + (i + 0.5) * (width / count), 0.04, 0]}
          scale={0.4}
        />
      ))}
    </group>
  )
}
