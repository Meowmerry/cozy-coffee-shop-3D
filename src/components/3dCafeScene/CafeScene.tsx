import type { SceneConfig } from '../../sceneConfig.ts'
import Floor from './Floor.tsx'
import BrickWall from './BrickWall.tsx'
import WindowWall from './WindowWall.tsx'
import CounterArea from './CounterArea.tsx'
import CozyNook from './CozyNook.tsx'
import CommunalTable from './CommunalTable.tsx'
import BoothSeating from './BoothSeating.tsx'
import Plant from './Plant.tsx'
import BistroTable from './BistroTable.tsx'
import SideTable from './SideTable.tsx'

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
      <WindowWall
        width={depth}
        height={4}
        position={[-spaceWidth / 2, 2, 0]}
        rotation={[0, Math.PI / 2, 0]}
      />

      <CounterArea position={zoneById.counter.position} selected={selectedId === 'counter'} />
      <CozyNook position={zoneById.nook.position} selected={selectedId === 'nook'} />
      <CommunalTable position={zoneById.communal.position} selected={selectedId === 'communal'} />
      <BoothSeating position={zoneById.booths.position} selected={selectedId === 'booths'} />

      <Plant position={[-spaceWidth / 2 + 1.5, 0, depth / 2 - 1.5]} />
      <Plant position={[spaceWidth / 2 - 1, 0, -depth / 2 + 1]} scale={0.85} />
      <Plant position={[1.8, 0, -1.5]} scale={0.7} />
      <Plant position={[spaceWidth / 2 - 1.6, 0, depth / 2 - 3]} scale={0.6} />
      <Plant position={[-1.6, 0, depth / 2 - 0.8]} scale={0.5} />

      {/* window-side seating */}
      <BistroTable position={[-spaceWidth / 2 + 1.6, 0, -0.8]} rotationY={Math.PI / 2} />
      <BistroTable position={[-spaceWidth / 2 + 1.6, 0, 2.6]} rotationY={Math.PI / 2} />

      {/* entrance accent table */}
      <SideTable position={[-2.4, 0, depth / 2 - 0.7]} />

      {/* hanging edison bulbs */}
      {(
        [
          [-2, -1.2],
          [0.5, 0.5],
          [3, -2],
          [-3.5, 1.5],
          [2.5, 2.2],
          [-0.5, 2.5],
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

      <ambientLight intensity={0.9} color="#fff1d9" />
      <hemisphereLight args={['#ffffff', '#6b4a30', 0.7]} />
      <directionalLight
        position={[6, 8, 4]}
        intensity={1.1}
        castShadow
        color="#fff4df"
        shadow-mapSize={[1024, 1024]}
      />
    </group>
  )
}
