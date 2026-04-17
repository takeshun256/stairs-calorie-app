interface Props {
  total: number
  floorsUp: number
  floorsDown: number
}

export function CalorieDisplay({ total, floorsUp, floorsDown }: Props) {
  const isEmpty = floorsUp === 0 && floorsDown === 0

  if (isEmpty) {
    return (
      <div className="rounded-2xl bg-gray-100 p-6 text-center text-gray-400">
        <div className="text-4xl mb-2">🪜</div>
        <p className="text-sm">上り・下り階数を入力してください</p>
      </div>
    )
  }

  return (
    <div className="rounded-2xl bg-gradient-to-br from-green-400 to-emerald-600
                    text-white p-6 text-center shadow-lg">
      <div className="text-sm opacity-80 mb-1">🔥 消費カロリー</div>
      <div className="text-5xl font-bold tabular-nums mb-2">
        {total.toFixed(1)}
        <span className="text-2xl ml-1">kcal</span>
      </div>
      <div className="text-sm opacity-90 bg-white/20 rounded-full px-4 py-1 inline-block">
        エレベーターより +{total.toFixed(1)} kcal 多く消費 🎉
      </div>
    </div>
  )
}
