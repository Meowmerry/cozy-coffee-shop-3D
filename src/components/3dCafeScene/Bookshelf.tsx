import type { Vec3 } from '../../sceneConfig.ts'

export default function Bookshelf({ position }: { position: Vec3 }) {
  const bookColors = ['#7a2e2e', '#2e4d3a', '#2e3a5f', '#6b4a23', '#4a2e5f', '#8a5a2e']
  return (
    <group position={position}>
      <mesh position={[0, 0.9, 0]} castShadow>
        <boxGeometry args={[0.7, 1.8, 0.32]} />
        <meshStandardMaterial color="#2e1f14" roughness={0.85} />
      </mesh>
      {[0.45, 0.95, 1.45].map((y, shelfI) => (
        <group key={shelfI} position={[0, y, 0.1]}>
          {Array.from({ length: 6 }).map((_, i) => (
            <mesh key={i} position={[-0.26 + i * 0.1, 0.1, 0]} castShadow>
              <boxGeometry args={[0.075, 0.18 + (i % 3) * 0.04, 0.2]} />
              <meshStandardMaterial color={bookColors[i % bookColors.length]} roughness={0.7} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  )
}
