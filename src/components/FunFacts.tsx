import { useState } from 'react'
import type { FunFacts as FunFactsData } from '../utils/calorie'

interface Props {
  facts: FunFactsData
  shareText: string
  visible: boolean
}

export function FunFacts({ facts, shareText, visible }: Props) {
  const [copied, setCopied] = useState(false)

  if (!visible) return null

  async function handleShare() {
    try {
      await navigator.clipboard.writeText(shareText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // フォールバック: テキストエリアを使ったコピー
      const ta = document.createElement('textarea')
      ta.value = shareText
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const items = [
    { emoji: '🍟', label: `ポテチ約${facts.chips.toFixed(1)}枚分` },
    { emoji: '🚶', label: `歩き約${facts.walkMinutes.toFixed(0)}分と同等` },
    { emoji: '🥤', label: `コーラ${facts.colaPercent.toFixed(0)}%分` },
  ]

  return (
    <div className="space-y-3">
      <div className="bg-yellow-50 rounded-xl p-4">
        <div className="text-xs text-gray-500 font-medium mb-2 uppercase tracking-wide">
          Fun Facts
        </div>
        <div className="flex flex-wrap gap-2">
          {items.map(({ emoji, label }) => (
            <span
              key={label}
              className="bg-white border border-yellow-200 rounded-full
                         px-3 py-1 text-sm text-gray-700"
            >
              {emoji} {label}
            </span>
          ))}
        </div>
      </div>

      <button
        onClick={handleShare}
        className="w-full py-3 rounded-xl font-semibold text-sm transition-all
                   bg-indigo-500 text-white hover:bg-indigo-600 active:scale-95"
      >
        {copied ? '✅ コピーしました！' : '📋 結果をコピーしてシェア'}
      </button>
    </div>
  )
}
