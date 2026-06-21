import { FileJson2, ChevronLeft } from 'lucide-react'
import type { SceneConfig } from '../sceneConfig.ts'

function syntaxHighlight(json: string): string {
  const escaped = json
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
  return escaped.replace(
    /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g,
    (match) => {
      let cls = 'text-amber-300'
      if (/^"/.test(match)) {
        cls = /:$/.test(match) ? 'text-gold' : 'text-emerald-400'
      } else if (/true|false/.test(match)) {
        cls = 'text-sky-400'
      } else if (/null/.test(match)) {
        cls = 'text-gray-500'
      }
      return `<span class="${cls}">${match}</span>`
    },
  )
}

interface CodePanelProps {
  config: SceneConfig
  selectedId: string
  isOpen: boolean
  onToggle: () => void
}

export default function CodePanel({ config, selectedId, isOpen, onToggle }: CodePanelProps) {
  const schema = {
    shopId: config.shopId,
    environment: config.environment,
    layout: config.layout,
    selectedNode: selectedId,
    zones: config.zones.map((z) => ({
      id: z.id,
      name: z.name,
      type: z.type,
      position: z.position,
    })),
  }
  const jsonStr = JSON.stringify(schema, null, 2)

  if (!isOpen) {
    return (
      <div className="w-10 shrink-0 bg-[#0d0d0d] border-r border-border flex flex-col items-center pt-3">
        <button
          onClick={onToggle}
          title="Expand scene schema"
          className="text-gray-400 hover:text-gold transition-colors p-1.5 rounded hover:bg-white/5"
        >
          <FileJson2 size={16} />
        </button>
      </div>
    )
  }

  return (
    <section className="w-[380px] shrink-0 bg-[#0d0d0d] border-r border-border flex flex-col">
      <div className="h-11 shrink-0 flex items-center gap-2 px-4 border-b border-border bg-panel">
        <FileJson2 size={14} className="text-gold" />
        <span className="text-xs font-bold tracking-widest text-gray-300 uppercase">Scene Schema</span>
        <span className="ml-auto text-[10px] text-gray-500 font-mono">schema.json</span>
        <button
          onClick={onToggle}
          title="Collapse scene schema"
          className="text-gray-400 hover:text-gold transition-colors p-1 rounded hover:bg-white/5"
        >
          <ChevronLeft size={14} />
        </button>
      </div>
      <pre
        className="flex-1 overflow-auto custom-scroll p-4 text-[11px] leading-5 font-mono whitespace-pre"
        dangerouslySetInnerHTML={{ __html: syntaxHighlight(jsonStr) }}
      />
    </section>
  )
}
