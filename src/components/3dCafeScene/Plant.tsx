import type { Vec3 } from '../../sceneConfig.ts'

interface PlantProps {
  position?: Vec3
  scale?: number
}

export default function Plant({ position = [0, 0, 0], scale = 1 }: PlantProps) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.18, 0.22, 0.3, 12]} />
        <meshStandardMaterial color="#3d2b1f" roughness={0.9} />
      </mesh>
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh
          key={i}
          position={[
            Math.cos((i / 5) * Math.PI * 2) * 0.12,
            0.4 + i * 0.06,
            Math.sin((i / 5) * Math.PI * 2) * 0.12,
          ]}
        >
          <sphereGeometry args={[0.16, 8, 8]} />
          <meshStandardMaterial color="#3c6b3a" roughness={0.8} />
        </mesh>
      ))}
    </group>
  )
}
