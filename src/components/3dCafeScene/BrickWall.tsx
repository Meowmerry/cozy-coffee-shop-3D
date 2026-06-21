import { useMemo } from 'react'
import * as THREE from 'three'
import type { Vec3 } from '../../sceneConfig.ts'

interface BrickWallProps {
  width: number
  height: number
  position: Vec3
  rotation: Vec3
  intensity: number
}

export default function BrickWall({ width, height, position, rotation, intensity }: BrickWallProps) {
  const color = useMemo(() => {
    return new THREE.Color('#9a5c42').lerp(new THREE.Color('#bd7c52'), intensity)
  }, [intensity])
  return (
    <mesh position={position} rotation={rotation} receiveShadow>
      <planeGeometry args={[width, height]} />
      <meshStandardMaterial color={color} roughness={0.95} />
    </mesh>
  )
}
