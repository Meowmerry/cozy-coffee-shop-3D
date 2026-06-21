import * as THREE from 'three'
import type { Vec3 } from '../../sceneConfig.ts'

interface PendantLightProps {
  position: Vec3
  color?: string
}

export default function PendantLight({ position, color = '#ffb347' }: PendantLightProps) {
  return (
    <group position={position}>
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.01, 0.01, 0.6, 6]} />
        <meshStandardMaterial color="#1f1f1f" />
      </mesh>
      <mesh position={[0, -0.04, 0]}>
        <coneGeometry args={[0.18, 0.2, 12, 1, true]} />
        <meshStandardMaterial color="#2a2a2a" side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, -0.13, 0]}>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshStandardMaterial color="#fff2c0" emissive="#ffb347" emissiveIntensity={1.4} />
      </mesh>
      <pointLight position={[0, -0.15, 0]} intensity={2.4} color={color} distance={3} />
    </group>
  )
}
