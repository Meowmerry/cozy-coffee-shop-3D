import { useRef, useMemo, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'
import type { SceneConfig, Vec3 } from '../sceneConfig.ts'

interface HighlightProps {
  active: boolean
  children: ReactNode
  position?: Vec3
}

function Highlight({ active, children, position = [0, 0, 0] }: HighlightProps) {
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

interface PlantProps {
  position?: Vec3
  scale?: number
}

function Plant({ position = [0, 0, 0], scale = 1 }: PlantProps) {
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

interface FloorProps {
  width: number
  depth: number
  warmth: number
}

function Floor({ width, depth, warmth }: FloorProps) {
  const color = useMemo(() => {
    return new THREE.Color('#4a3122').lerp(new THREE.Color('#7a5a3a'), warmth)
  }, [warmth])
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <planeGeometry args={[width, depth]} />
      <meshStandardMaterial color={color} roughness={0.85} metalness={0.05} />
    </mesh>
  )
}

interface BrickWallProps {
  width: number
  height: number
  position: Vec3
  rotation: Vec3
  intensity: number
}

function BrickWall({ width, height, position, rotation, intensity }: BrickWallProps) {
  const color = useMemo(() => {
    return new THREE.Color('#6b3a2c').lerp(new THREE.Color('#8a5038'), intensity)
  }, [intensity])
  return (
    <mesh position={position} rotation={rotation} receiveShadow>
      <planeGeometry args={[width, height]} />
      <meshStandardMaterial color={color} roughness={0.95} />
    </mesh>
  )
}

interface ZoneProps {
  position: Vec3
  selected: boolean
}

function CounterArea({ position, selected }: ZoneProps) {
  return (
    <Highlight active={selected} position={position}>
      {/* base counter, ribbed front */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <boxGeometry args={[3.2, 1, 0.8]} />
        <meshStandardMaterial color="#3a2a1c" roughness={0.7} />
      </mesh>
      {Array.from({ length: 10 }).map((_, i) => (
        <mesh key={i} position={[-1.5 + i * 0.33, 0.5, 0.4]}>
          <boxGeometry args={[0.04, 0.95, 0.02]} />
          <meshStandardMaterial color="#1f140c" />
        </mesh>
      ))}
      {/* marble top */}
      <mesh position={[0, 1.03, 0]} castShadow>
        <boxGeometry args={[3.3, 0.08, 0.9]} />
        <meshStandardMaterial color="#e8e2d6" roughness={0.3} metalness={0.1} />
      </mesh>
      {/* espresso machine */}
      <mesh position={[-0.9, 1.25, 0]} castShadow>
        <boxGeometry args={[0.6, 0.45, 0.5]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.6} roughness={0.3} />
      </mesh>
      {/* pastry case */}
      <mesh position={[0.9, 1.25, 0]} castShadow>
        <boxGeometry args={[0.9, 0.4, 0.5]} />
        <meshStandardMaterial color="#cfd6db" transparent opacity={0.45} />
      </mesh>
      <pointLight position={[0, 2.2, 0]} intensity={6} color="#ffb347" distance={4} />
    </Highlight>
  )
}

function CozyNook({ position, selected }: ZoneProps) {
  const flicker = useRef<THREE.PointLight>(null)
  useFrame(({ clock }) => {
    if (flicker.current) {
      flicker.current.intensity = 5 + Math.sin(clock.elapsedTime * 6) * 1.5
    }
  })
  return (
    <Highlight active={selected} position={position}>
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
    </Highlight>
  )
}

function CommunalTable({ position, selected }: ZoneProps) {
  return (
    <Highlight active={selected} position={position}>
      <mesh position={[0, 0.55, 0]} castShadow>
        <boxGeometry args={[3, 0.08, 0.9]} />
        <meshStandardMaterial color="#5a3c24" roughness={0.6} />
      </mesh>
      {[-1.3, 1.3].map((x) => (
        <mesh key={x} position={[x, 0.27, 0]}>
          <boxGeometry args={[0.06, 0.55, 0.7]} />
          <meshStandardMaterial color="#1f1f1f" metalness={0.5} />
        </mesh>
      ))}
      {Array.from({ length: 6 }).map((_, i) => (
        <mesh key={i} position={[-1.25 + i * 0.5, 0.25, i % 2 === 0 ? 0.65 : -0.65]} castShadow>
          <cylinderGeometry args={[0.15, 0.12, 0.5, 10]} />
          <meshStandardMaterial color="#3d2a1a" roughness={0.7} />
        </mesh>
      ))}
    </Highlight>
  )
}

function BoothSeating({ position, selected }: ZoneProps) {
  return (
    <Highlight active={selected} position={position}>
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 1.3, 0, 0]}>
          <mesh position={[0, 0.4, 0.4 * side]} castShadow>
            <boxGeometry args={[0.9, 0.8, 0.4]} />
            <meshStandardMaterial color="#6b3526" roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.45, -0.4]}>
            <boxGeometry args={[1.2, 0.45, 0.55]} />
            <meshStandardMaterial color="#7a4226" roughness={0.55} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 0.45, 0]} castShadow>
        <boxGeometry args={[1.4, 0.06, 0.8]} />
        <meshStandardMaterial color="#4a3220" roughness={0.6} />
      </mesh>
    </Highlight>
  )
}

interface CafeSceneProps {
  config: SceneConfig
  selectedId: string
}

export default function CafeScene({ config, selectedId }: CafeSceneProps) {
  const { spaceWidth, brickIntensity, floorWarmth } = config.layout
  const depth = spaceWidth * 0.85
  const zoneById = Object.fromEntries(config.zones.map((z) => [z.id, z]))

  return (
    <group>
      <Floor width={spaceWidth} depth={depth} warmth={floorWarmth} />

      <BrickWall
        width={spaceWidth}
        height={4}
        position={[0, 2, -depth / 2]}
        rotation={[0, 0, 0]}
        intensity={brickIntensity}
      />
      <BrickWall
        width={depth}
        height={4}
        position={[-spaceWidth / 2, 2, 0]}
        rotation={[0, Math.PI / 2, 0]}
        intensity={brickIntensity}
      />

      <CounterArea position={zoneById.counter.position} selected={selectedId === 'counter'} />
      <CozyNook position={zoneById.nook.position} selected={selectedId === 'nook'} />
      <CommunalTable position={zoneById.communal.position} selected={selectedId === 'communal'} />
      <BoothSeating position={zoneById.booths.position} selected={selectedId === 'booths'} />

      <Plant position={[-spaceWidth / 2 + 1.5, 0, depth / 2 - 1.5]} />
      <Plant position={[spaceWidth / 2 - 1, 0, -depth / 2 + 1]} scale={0.85} />
      <Plant position={[1.8, 0, -1.5]} scale={0.7} />

      {/* hanging edison bulbs */}
      {(
        [
          [-2, -1.2],
          [0.5, 0.5],
          [3, -2],
        ] as [number, number][]
      ).map(([x, z], i) => (
        <group key={i} position={[x, 2.8, z]}>
          <mesh>
            <sphereGeometry args={[0.06, 8, 8]} />
            <meshStandardMaterial color="#fff2c0" emissive="#ffb347" emissiveIntensity={1.2} />
          </mesh>
          <pointLight intensity={2.2} color="#ffb347" distance={3} />
        </group>
      ))}

      <Text
        position={[0, 3.1, -depth / 2 + 0.05]}
        fontSize={0.32}
        color="#F5A623"
        anchorX="center"
        anchorY="middle"
      >
        THE COZY CUP COFFEE
      </Text>

      <ambientLight intensity={0.35} color="#ffe4b5" />
      <directionalLight
        position={[6, 8, 4]}
        intensity={0.6}
        castShadow
        color="#ffe9c7"
        shadow-mapSize={[1024, 1024]}
      />
    </group>
  )
}
