import type { Dispatch, SetStateAction } from 'react'
import { Sliders, Grid3x3, FolderTree, ChevronRight, ChevronLeft, PanelLeft } from 'lucide-react'
import AccordionSection from './AccordionSection.tsx'
import Slider from './Slider.tsx'
import { elementLibrary, sceneTree, type SceneConfig, type SceneTreeNode } from '../sceneConfig.ts'

interface TreeNodeProps {
  node: SceneTreeNode
  depth?: number
  selectedId: string
  onSelect: (id: string) => void
}

function TreeNode({ node, depth = 0, selectedId, onSelect }: TreeNodeProps) {
  const isSelected = selectedId === node.id
  return (
    <div>
      <button
        onClick={() => onSelect(node.id)}
        style={{ paddingLeft: `${depth * 16 + 8}px` }}
        className={`w-full flex items-center gap-1.5 py-1.5 rounded text-left text-xs transition-colors ${
          isSelected ? 'bg-gold/15 text-gold' : 'text-gray-400 hover:text-white hover:bg-white/5'
        }`}
      >
        {node.children && <ChevronRight size={11} className="opacity-50" />}
        {!node.children && <span className="w-[11px]" />}
        <span className="truncate">{node.label}</span>
      </button>
      {node.children?.map((child) => (
        <TreeNode key={child.id} node={child} depth={depth + 1} selectedId={selectedId} onSelect={onSelect} />
      ))}
    </div>
  )
}

interface LeftPanelProps {
  config: SceneConfig
  setConfig: Dispatch<SetStateAction<SceneConfig>>
  selectedId: string
  setSelectedId: Dispatch<SetStateAction<string>>
  isOpen: boolean
  onToggle: () => void
}

export default function LeftPanel({
  config,
  setConfig,
  selectedId,
  setSelectedId,
  isOpen,
  onToggle,
}: LeftPanelProps) {
  const updateLayout =
    (key: keyof SceneConfig['layout']) =>
    (val: number) =>
      setConfig((c) => ({ ...c, layout: { ...c.layout, [key]: val } }))

  if (!isOpen) {
    return (
      <div className="w-10 shrink-0 bg-panel border-r border-border flex flex-col items-center pt-3">
        <button
          onClick={onToggle}
          title="Expand sidebar"
          className="text-gray-400 hover:text-gold transition-colors p-1.5 rounded hover:bg-white/5"
        >
          <PanelLeft size={16} />
        </button>
      </div>
    )
  }

  return (
    <aside className="w-72 shrink-0 bg-panel border-r border-border overflow-y-auto custom-scroll">
      <div className="flex items-center justify-end px-2 py-1.5 border-b border-border">
        <button
          onClick={onToggle}
          title="Collapse sidebar"
          className="text-gray-400 hover:text-gold transition-colors p-1 rounded hover:bg-white/5"
        >
          <ChevronLeft size={14} />
        </button>
      </div>
      <AccordionSection title="Layout Settings" icon={Sliders} defaultOpen>
        <Slider
          label="Space Width"
          value={config.layout.spaceWidth}
          min={8}
          max={20}
          step={0.5}
          suffix=" ft"
          onChange={updateLayout('spaceWidth')}
        />
        <Slider
          label="Brick Wall Intensity"
          value={config.layout.brickIntensity}
          min={0}
          max={1}
          step={0.05}
          onChange={updateLayout('brickIntensity')}
        />
        <Slider
          label="Floor Warmth"
          value={config.layout.floorWarmth}
          min={0}
          max={1}
          step={0.05}
          onChange={updateLayout('floorWarmth')}
        />
      </AccordionSection>

      <AccordionSection title="Element Library" icon={Grid3x3} defaultOpen>
        <div className="grid grid-cols-2 gap-2">
          {elementLibrary.map((el) => (
            <button
              key={el.id}
              onClick={() => setSelectedId(el.id)}
              className={`flex flex-col items-center gap-1.5 rounded-lg border p-3 transition-all ${
                selectedId === el.id
                  ? 'border-gold bg-gold/10 shadow-glow'
                  : 'border-border bg-panel2 hover:border-gold/40'
              }`}
            >
              <div className="w-10 h-10 rounded-md bg-base flex items-center justify-center text-lg border border-border">
                {el.glyph}
              </div>
              <span className="text-[10px] text-gray-300 text-center leading-tight">{el.name}</span>
            </button>
          ))}
        </div>
      </AccordionSection>

      <AccordionSection title="Scene Tree" icon={FolderTree} defaultOpen>
        <div className="space-y-0.5">
          {sceneTree.map((node) => (
            <TreeNode key={node.id} node={node} selectedId={selectedId} onSelect={setSelectedId} />
          ))}
        </div>
      </AccordionSection>
    </aside>
  )
}
