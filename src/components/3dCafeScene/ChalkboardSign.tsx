import { Text } from '@react-three/drei'
import type { Vec3 } from '../../sceneConfig.ts'

export default function ChalkboardSign({ position }: { position: Vec3 }) {
  return (
    <group position={position}>
      <mesh castShadow>
        <boxGeometry args={[1.9, 0.7, 0.05]} />
        <meshStandardMaterial color="#181818" roughness={0.9} />
      </mesh>
      <Text position={[0, 0.16, 0.04]} fontSize={0.17} color="#F5A623" anchorX="center" anchorY="middle">
        THE COZY CUP
      </Text>
      <Text position={[0, -0.15, 0.04]} fontSize={0.09} color="#e8e2d6" anchorX="center" anchorY="middle">
        COFFEE · ESPRESSO · PASTRIES
      </Text>
    </group>
  )
}
