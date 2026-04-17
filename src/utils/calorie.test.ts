import { describe, it, expect } from 'vitest'
import {
  calculateCalories,
  generateFunFacts,
  generateShareText,
} from './calorie'

describe('calculateCalories', () => {
  it('上り5階・体重60kgで15kcalになる', () => {
    const result = calculateCalories(5, 0, 60)
    expect(result.upCal).toBeCloseTo(15)
    expect(result.downCal).toBe(0)
    expect(result.total).toBeCloseTo(15)
  })

  it('下り3階・体重60kgで約3.06kcalになる', () => {
    const result = calculateCalories(0, 3, 60)
    expect(result.downCal).toBeCloseTo(3.06)
    expect(result.upCal).toBe(0)
  })

  it('上り5階・下り3階の合計が正しい', () => {
    const result = calculateCalories(5, 3, 60)
    expect(result.total).toBeCloseTo(18.06)
  })

  it('体重に比例してカロリーが変わる', () => {
    const r60 = calculateCalories(10, 0, 60)
    const r80 = calculateCalories(10, 0, 80)
    expect(r80.total / r60.total).toBeCloseTo(80 / 60)
  })

  it('0階では0kcalを返す', () => {
    const result = calculateCalories(0, 0, 60)
    expect(result.total).toBe(0)
  })
})

describe('generateFunFacts', () => {
  it('14kcalはポテチ約2枚', () => {
    const facts = generateFunFacts(14, 60)
    expect(facts.chips).toBeCloseTo(2)
  })

  it('15kcalは60kgで歩き5分と同等', () => {
    const facts = generateFunFacts(15, 60)
    expect(facts.walkMinutes).toBeCloseTo(5)
  })

  it('70kcalはコーラ350ml缶の50%', () => {
    const facts = generateFunFacts(70, 60)
    expect(facts.colaPercent).toBeCloseTo(50)
  })
})

describe('generateShareText', () => {
  it('下り0の場合「5階分」と表示', () => {
    const text = generateShareText(5, 0, 15.0, 2.1)
    expect(text).toContain('5階分')
    expect(text).toContain('15.0kcal')
  })

  it('上り下り両方ある場合「5階上り・3階下り」と表示', () => {
    const text = generateShareText(5, 3, 18.1, 2.6)
    expect(text).toContain('5階上り・3階下り')
  })
})
