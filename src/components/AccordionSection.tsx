import { useState, type ReactNode } from 'react'
import { ChevronDown, type LucideIcon } from 'lucide-react'

interface AccordionSectionProps {
  title: string
  icon?: LucideIcon
  defaultOpen?: boolean
  children: ReactNode
}

export default function AccordionSection({
  title,
  icon: Icon,
  defaultOpen = true,
  children,
}: AccordionSectionProps) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className="border-b border-border">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-4 py-3 hover:bg-white/5 transition-colors"
      >
        <div className="flex items-center gap-2">
          {Icon && <Icon size={14} className="text-gold" />}
          <span className="text-xs font-bold tracking-widest text-gray-300 uppercase">{title}</span>
        </div>
        <ChevronDown
          size={14}
          className={`text-gray-500 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        className="accordion-content"
        style={{ maxHeight: open ? '1000px' : '0px', opacity: open ? 1 : 0 }}
      >
        <div className="px-4 pb-4 pt-1">{children}</div>
      </div>
    </div>
  )
}
