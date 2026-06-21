import { useMemo } from 'react'
import * as THREE from 'three'

interface FloorProps {
  width: number
  depth: number
  warmth: number
}

export default function Floor({ width, depth, warmth }: FloorProps) {
  const color = useMemo(() => {
    return new THREE.Color('#8a6440').lerp(new THREE.Color('#c9a06a'), warmth)
  }, [warmth])
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[width, depth]} />
        <meshStandardMaterial color={color} roughness={0.85} metalness={0.05} />
      </mesh>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[width / 2 - 1.6, 0.005, depth / 2 - 1.6]}
        receiveShadow
      >
        <planeGeometry args={[3.2, 3.2]} />
        <meshStandardMaterial color="#d9d2c2" roughness={0.55} />
      </mesh>
    </>
  )
}
