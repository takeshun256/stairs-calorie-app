export interface CalorieResult {
  upCal: number
  downCal: number
  total: number
}

export interface FunFacts {
  chips: number
  walkMinutes: number
  colaPercent: number
}

const UP_FACTOR = 0.05    // kcal / 階 / kg
const DOWN_FACTOR = 0.017 // kcal / 階 / kg
const CHIPS_KCAL = 7      // kcal/枚
const WALK_KCAL_PER_MIN_60KG = 3 // kcal/分 (60kg基準)
const COLA_KCAL = 140     // kcal/350ml缶

export function calculateCalories(
  floorsUp: number,
  floorsDown: number,
  weight: number
): CalorieResult {
  const upCal = floorsUp * weight * UP_FACTOR
  const downCal = floorsDown * weight * DOWN_FACTOR
  return { upCal, downCal, total: upCal + downCal }
}

export function generateFunFacts(totalKcal: number, weight: number): FunFacts {
  const walkKcalPerMin = WALK_KCAL_PER_MIN_60KG * (weight / 60)
  return {
    chips: totalKcal / CHIPS_KCAL,
    walkMinutes: totalKcal / walkKcalPerMin,
    colaPercent: (totalKcal / COLA_KCAL) * 100,
  }
}

export function generateShareText(
  floorsUp: number,
  floorsDown: number,
  totalKcal: number,
  chips: number
): string {
  const floorText =
    floorsDown > 0
      ? `${floorsUp}階上り・${floorsDown}階下り`
      : `${floorsUp}階分`
  return [
    `🪜 今日は${floorText}階段を使った！`,
    `消費カロリー: ${totalKcal.toFixed(1)}kcal（エレベーターより+${totalKcal.toFixed(1)}kcal）`,
    `🍟 ポテチ約${chips.toFixed(0)}枚分 を消費しました！`,
  ].join('\n')
}
