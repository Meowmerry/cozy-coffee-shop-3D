import { useMemo } from 'react'
import type { Vec3 } from '../../sceneConfig.ts'

interface WindowWallProps {
  width: number
  height: number
  position: Vec3
  rotation: Vec3
}

export default function WindowWall({ width, height, position, rotation }: WindowWallProps) {
  const paneCount = Math.max(3, Math.round(width / 1.6))
  const paneWidth = width / paneCount
  const bokeh = useMemo(
    () =>
      Array.from({ length: 10 }).map(() => ({
        x: (Math.random() - 0.5) * width,
        y: Math.random() * height * 0.5,
        r: 0.04 + Math.random() * 0.05,
      })),
    [width, height],
  )
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, height / 2 - 0.2, -0.15]}>
        <planeGeometry args={[width, height * 0.6]} />
        <meshBasicMaterial color="#aab2bb" />
      </mesh>
      {bokeh.map((b, i) => (
        <mesh key={i} position={[b.x, b.y, -0.1]}>
          <circleGeometry args={[b.r, 8]} />
          <meshBasicMaterial color="#fff7e0" transparent opacity={0.45} />
        </mesh>
      ))}
      {/* lower brick band */}
      <mesh position={[0, height * 0.1, 0]}>
        <planeGeometry args={[width, height * 0.3]} />
        <meshStandardMaterial color="#9a5c42" roughness={0.95} />
      </mesh>
      {/* mullions */}
      {Array.from({ length: paneCount + 1 }).map((_, i) => (
        <mesh key={i} position={[-width / 2 + i * paneWidth, height * 0.18, 0]}>
          <boxGeometry args={[0.06, height * 0.72, 0.08]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.4} roughness={0.5} />
        </mesh>
      ))}
      <mesh position={[0, height * 0.55, 0]}>
        <boxGeometry args={[width, 0.1, 0.1]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      <mesh position={[0, -height * 0.02, 0]}>
        <boxGeometry args={[width, 0.1, 0.1]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      {/* glass */}
      <mesh position={[0, height * 0.3, 0.03]}>
        <planeGeometry args={[width, height * 0.5]} />
        <meshPhysicalMaterial color="#cfe8ff" transparent opacity={0.18} roughness={0.05} />
      </mesh>
    </group>
  )
}
