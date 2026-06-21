import type { ReactNode } from 'react'
import type { Vec3 } from '../../sceneConfig.ts'

interface HighlightProps {
  active: boolean
  children: ReactNode
  position?: Vec3
}

export default function Highlight({ active, children, position = [0, 0, 0] }: HighlightProps) {
  return (
    <group position={position}>
      {children}
      {active && (
        <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.4, 1.55, 32]} />
          <meshBasicMaterial color="#F5A623" transparent opacity={0.8} />
        </mesh>
      )}
    </group>
  )
}
