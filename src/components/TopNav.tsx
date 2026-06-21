import { Coffee, LayoutGrid, Wand2, BarChart3, Settings, User } from 'lucide-react'

const NAV_ITEMS = [
  { label: 'Dashboard', icon: LayoutGrid },
  { label: 'Designer', icon: Wand2, active: true },
  { label: 'Analytics', icon: BarChart3 },
  { label: 'Settings', icon: Settings },
]

export default function TopNav() {
  return (
    <header className="h-16 shrink-0 border-b border-border bg-panel flex items-center justify-between px-6">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-gold to-amber flex items-center justify-center shadow-glow">
          <Coffee size={18} className="text-base" />
        </div>
        <div>
          <div className="text-sm font-bold tracking-widest text-white">COZY CUP DESIGNER</div>
          <div className="text-[10px] tracking-wider text-gold/70 uppercase">3D Space Studio</div>
        </div>
      </div>

      <nav className="flex items-center gap-1">
        {NAV_ITEMS.map(({ label, icon: Icon, active }) => (
          <button
            key={label}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              active
                ? 'bg-gold/10 text-gold border border-gold/30'
                : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            <Icon size={15} />
            {label}
          </button>
        ))}
      </nav>

      <div className="flex items-center gap-3">
        <div className="text-right hidden sm:block">
          <div className="text-xs font-semibold text-white">Thasanee</div>
          <div className="text-[10px] text-gray-500">Studio Admin</div>
        </div>
        <div className="w-9 h-9 rounded-full bg-panel2 border border-border flex items-center justify-center">
          <User size={16} className="text-gold" />
        </div>
      </div>
    </header>
  )
}
