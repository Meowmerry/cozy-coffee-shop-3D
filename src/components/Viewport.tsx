import { useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { Sparkles } from 'lucide-react'
import CafeScene from './3dCafeScene/CafeScene.tsx'
import type { SceneConfig } from '../sceneConfig.ts'

interface ViewportProps {
  config: SceneConfig
  selectedId: string
}

export default function Viewport({ config, selectedId }: ViewportProps) {
  const [progress, setProgress] = useState(35)

  useEffect(() => {
    setProgress(15)
    const id = setInterval(() => {
      setProgress((p) => (p >= 100 ? 15 : p + Math.random() * 18))
    }, 700)
    return () => clearInterval(id)
  }, [config])

  return (
    <section className="flex-1 relative bg-[#3c4046] overflow-hidden">
      <div className="absolute top-4 left-4 right-4 z-10 bg-panel/90 border border-gold/30 rounded-lg px-4 py-2.5 backdrop-blur-sm shadow-glow">
        <div className="flex items-center gap-2 mb-1.5">
          <Sparkles size={13} className="text-gold animate-pulse" />
          <span className="text-[11px] font-bold tracking-widest text-gold uppercase">
            Generating 3D Model From Schema...
          </span>
        </div>
        <div className="h-1.5 w-full bg-base rounded-full overflow-hidden relative">
          <div
            className="h-full bg-gradient-to-r from-gold to-amber rounded-full transition-all duration-700"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
          <div className="absolute inset-0 overflow-hidden">
            <div className="h-full w-1/3 bg-white/30 animate-shimmer" />
          </div>
        </div>
      </div>

      <Canvas shadows camera={{ position: [9, 8, 9], fov: 42 }}>
        <color attach="background" args={['#3c4046']} />
        <fog attach="fog" args={['#3c4046', 16, 34]} />
        <CafeScene config={config} selectedId={selectedId} />
        <OrbitControls
          minPolarAngle={Math.PI / 5}
          maxPolarAngle={Math.PI / 2.4}
          minDistance={5}
          maxDistance={20}
          enableDamping
          dampingFactor={0.08}
        />
      </Canvas>

      <div className="absolute bottom-4 left-4 text-[10px] text-gray-500 font-mono bg-panel/70 px-2 py-1 rounded border border-border">
        shopId: {config.shopId}
      </div>
    </section>
  )
}
