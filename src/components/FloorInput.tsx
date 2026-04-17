interface Props {
  label: string
  value: number
  min: number
  max: number
  onChange: (value: number) => void
}

export function FloorInput({ label, value, min, max, onChange }: Props) {
  const clamp = (v: number) => Math.min(max, Math.max(min, v))

  return (
    <div className="bg-blue-50 rounded-xl p-4">
      <div className="text-sm text-gray-500 mb-2 font-medium">{label}</div>
      <div className="flex items-center gap-3">
        <button
          className="w-9 h-9 rounded-full border border-gray-300 bg-white text-lg font-bold
                     hover:bg-gray-100 active:scale-95 transition-transform"
          onClick={() => onChange(clamp(value - 1))}
          aria-label={`${label}を減らす`}
        >
          −
        </button>
        <span className="text-3xl font-bold flex-1 text-center tabular-nums">
          {value}
        </span>
        <button
          className="w-9 h-9 rounded-full border border-gray-300 bg-white text-lg font-bold
                     hover:bg-gray-100 active:scale-95 transition-transform"
          onClick={() => onChange(clamp(value + 1))}
          aria-label={`${label}を増やす`}
        >
          +
        </button>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full mt-3 accent-blue-500"
        aria-label={`${label}スライダー`}
      />
    </div>
  )
}
