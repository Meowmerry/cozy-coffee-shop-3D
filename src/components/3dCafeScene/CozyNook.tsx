import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import Highlight from './Highlight.tsx'
import Bookshelf from './Bookshelf.tsx'
import HangingPlantShelf from './HangingPlantShelf.tsx'
import type { ZoneProps } from '../../lib/types.ts'

export default function CozyNook({ position, selected }: ZoneProps) {
  const flicker = useRef<THREE.PointLight>(null)
  useFrame(({ clock }) => {
    if (flicker.current) {
      flicker.current.intensity = 5 + Math.sin(clock.elapsedTime * 6) * 1.5
    }
  })
  return (
    <Highlight active={selected} position={position}>
      {/* light wood-panel accent backdrop */}
      <mesh position={[0.2, 1.6, -0.55]}>
        <planeGeometry args={[3.6, 3.4]} />
        <meshStandardMaterial color="#a07a52" roughness={0.7} />
      </mesh>
      {/* fireplace mantle */}
      <mesh position={[0, 0.7, -0.4]} castShadow>
        <boxGeometry args={[1.4, 1.4, 0.4]} />
        <meshStandardMaterial color="#3a2a1f" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.5, -0.3]}>
        <boxGeometry args={[0.9, 0.8, 0.2]} />
        <meshStandardMaterial color="#1a0d08" />
      </mesh>
      <mesh position={[0, 0.35, -0.25]}>
        <sphereGeometry args={[0.25, 8, 8]} />
        <meshStandardMaterial color="#ff7b1a" emissive="#ff6a00" emissiveIntensity={1.5} />
      </mesh>
      <pointLight ref={flicker} position={[0, 0.5, 0]} color="#ff7a1a" distance={3.5} />
      {/* armchairs */}
      <mesh position={[-1.1, 0.35, 1]} castShadow>
        <boxGeometry args={[0.7, 0.7, 0.7]} />
        <meshStandardMaterial color="#2f4a2c" roughness={0.6} />
      </mesh>
      <mesh position={[1.1, 0.35, 1]} castShadow>
        <boxGeometry args={[0.7, 0.7, 0.7]} />
        <meshStandardMaterial color="#2f4a2c" roughness={0.6} />
      </mesh>
      {/* side table */}
      <mesh position={[0, 0.25, 1.2]}>
        <cylinderGeometry args={[0.25, 0.25, 0.5, 12]} />
        <meshStandardMaterial color="#4a321f" />
      </mesh>
      <Bookshelf position={[-1.7, 0, -0.5]} />
      <HangingPlantShelf position={[1.5, 1.9, -0.4]} width={1.2} />
    </Highlight>
  )
}
