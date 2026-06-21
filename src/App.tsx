import { useState } from 'react'
import TopNav from './components/TopNav.tsx'
import LeftPanel from './components/LeftPanel.tsx'
import CodePanel from './components/CodePanel.tsx'
import Viewport from './components/Viewport.tsx'
import { initialConfig, type SceneConfig } from './sceneConfig.ts'

export default function App() {
  const [config, setConfig] = useState<SceneConfig>(initialConfig)
  const [selectedId, setSelectedId] = useState<string>('counter')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [schemaOpen, setSchemaOpen] = useState(true)

  return (
    <div className="h-screen w-screen flex flex-col bg-base text-gray-200 overflow-hidden">
      <TopNav />
      <div className="flex-1 flex overflow-hidden">
        <LeftPanel
          config={config}
          setConfig={setConfig}
          selectedId={selectedId}
          setSelectedId={setSelectedId}
          isOpen={sidebarOpen}
          onToggle={() => setSidebarOpen((o) => !o)}
        />
        <CodePanel
          config={config}
          selectedId={selectedId}
          isOpen={schemaOpen}
          onToggle={() => setSchemaOpen((o) => !o)}
        />
        <Viewport config={config} selectedId={selectedId} />
      </div>
    </div>
  )
}
