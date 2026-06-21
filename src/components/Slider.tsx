interface SliderProps {
  label: string
  value: number
  min: number
  max: number
  step?: number
  onChange: (value: number) => void
  suffix?: string
}

export default function Slider({ label, value, min, max, step = 1, onChange, suffix = '' }: SliderProps) {
  return (
    <div className="mb-4">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-[11px] text-gray-400 font-medium">{label}</span>
        <span className="text-[11px] text-gold font-mono">
          {value}
          {suffix}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-1.5 rounded-full bg-panel2 accent-gold cursor-pointer"
        style={{
          background: `linear-gradient(to right, #D4AF37 ${
            ((value - min) / (max - min)) * 100
          }%, #2a2a2a ${((value - min) / (max - min)) * 100}%)`,
        }}
      />
    </div>
  )
}
