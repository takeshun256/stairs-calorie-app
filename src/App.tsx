import { useState, useMemo } from 'react'
import { FloorInput } from './components/FloorInput'
import { CalorieDisplay } from './components/CalorieDisplay'
import { FunFacts } from './components/FunFacts'
import {
  calculateCalories,
  generateFunFacts,
  generateShareText,
} from './utils/calorie'

const DEFAULT_WEIGHT = 60

export default function App() {
  const [floorsUp, setFloorsUp] = useState(1)
  const [floorsDown, setFloorsDown] = useState(0)
  const [weight, setWeight] = useState(DEFAULT_WEIGHT)
  const [showWeight, setShowWeight] = useState(false)

  const { total } = useMemo(
    () => calculateCalories(floorsUp, floorsDown, weight),
    [floorsUp, floorsDown, weight]
  )

  const facts = useMemo(
    () => generateFunFacts(total, weight),
    [total, weight]
  )

  const shareText = generateShareText(floorsUp, floorsDown, total, facts.chips)
  const hasResult = floorsUp > 0 || floorsDown > 0

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white flex items-start justify-center pt-8 px-4">
      <div className="w-full max-w-sm space-y-4">
        {/* ヘッダー */}
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800">🪜 階段カロリー計算機</h1>
          <p className="text-sm text-gray-500 mt-1">エレベーターより何kcal多く消費？</p>
        </div>

        {/* 入力 */}
        <FloorInput
          label="上り (階)"
          value={floorsUp}
          min={0}
          max={50}
          onChange={setFloorsUp}
        />
        <FloorInput
          label="下り (階)"
          value={floorsDown}
          min={0}
          max={50}
          onChange={setFloorsDown}
        />

        {/* 体重 (折りたたみ) */}
        <div>
          <button
            className="text-xs text-blue-500 underline"
            onClick={() => setShowWeight((v) => !v)}
          >
            {showWeight ? '▲ 体重を非表示' : '▼ 体重で精度UP (任意)'}
          </button>
          {showWeight && (
            <div className="mt-2">
              <FloorInput
                label="体重 (kg)"
                value={weight}
                min={30}
                max={150}
                onChange={setWeight}
              />
            </div>
          )}
        </div>

        {/* 結果 */}
        <CalorieDisplay total={total} floorsUp={floorsUp} floorsDown={floorsDown} />

        {/* Fun Facts */}
        <FunFacts facts={facts} shareText={shareText} visible={hasResult} />

        {/* フッター */}
        <p className="text-center text-xs text-gray-400 pb-6">
          計算式: 上り 0.05kcal/階/kg · 下り 0.017kcal/階/kg (MET8.0基準)
        </p>
      </div>
    </div>
  )
}
