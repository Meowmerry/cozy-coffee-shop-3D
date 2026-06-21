import type { Vec3 } from '../../sceneConfig.ts'

interface BistroTableProps {
  position: Vec3
  rotationY?: number
}

export default function BistroTable({ position, rotationY = 0 }: BistroTableProps) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0.5, 0]} castShadow>
        <cylinderGeometry args={[0.04, 0.04, 1, 8]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.4} roughness={0.5} />
      </mesh>
      <mesh position={[0, 1.02, 0]} castShadow>
        <cylinderGeometry args={[0.34, 0.34, 0.04, 16]} />
        <meshStandardMaterial color="#4a321f" roughness={0.6} />
      </mesh>
      <mesh position={[-0.55, 0.32, 0]} castShadow>
        <boxGeometry args={[0.55, 0.6, 0.55]} />
        <meshStandardMaterial color="#5d7a4f" roughness={0.65} />
      </mesh>
      <mesh position={[0.55, 0.32, 0]} castShadow>
        <boxGeometry args={[0.55, 0.6, 0.55]} />
        <meshStandardMaterial color="#5d7a4f" roughness={0.65} />
      </mesh>
    </group>
  )
}
