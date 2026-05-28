import { generateSequence } from './generator'
import type { TileValue } from './types'

const digits = new Set(['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'])
const colors = new Set(['red', 'blue', 'green', 'yellow', 'orange', 'purple'])

function distinct(values: TileValue[]) {
  return new Set(values)
}

function isAlreadyGrouped(values: TileValue[]) {
  const seen = new Set<TileValue>()
  let previous: TileValue | undefined

  for (const value of values) {
    if (value !== previous) {
      if (seen.has(value)) return false
      if (previous !== undefined) seen.add(previous)
      previous = value
    }
  }

  return true
}

describe('generateSequence', () => {
  it('generates numeric sequences of the requested length from at most four digits', () => {
    const result = generateSequence('numbers', 10, 1)
    expect(result).toHaveLength(10)
    expect(result.every((value) => digits.has(value))).toBe(true)
    expect(distinct(result).size).toBeLessThanOrEqual(4)
  })

  it('generates letter sequences from lowercase letters', () => {
    const result = generateSequence('letters', 8, 2)
    expect(result).toHaveLength(8)
    expect(result.every((value) => /^[a-z]$/.test(value))).toBe(true)
    expect(distinct(result).size).toBeLessThanOrEqual(4)
  })

  it('generates color sequences from valid color names', () => {
    const result = generateSequence('colors', 12, 3)
    expect(result).toHaveLength(12)
    expect(result.every((value) => colors.has(value))).toBe(true)
  })

  it('is deterministic for the same seed', () => {
    expect(generateSequence('numbers', 10, 42)).toEqual(generateSequence('numbers', 10, 42))
  })

  it('usually differs for different seeds', () => {
    expect(generateSequence('numbers', 10, 42)).not.toEqual(generateSequence('numbers', 10, 99))
  })

  it('has at least two distinct values for non-trivial lengths', () => {
    expect(distinct(generateSequence('numbers', 10, 4)).size).toBeGreaterThanOrEqual(2)
  })

  it('uses exactly four distinct values when length is at least four', () => {
    expect(distinct(generateSequence('letters', 20, 5)).size).toBe(4)
  })

  it('uses fewer than four distinct values for shorter lengths', () => {
    expect(distinct(generateSequence('colors', 3, 6)).size).toBe(3)
  })

  it('does not return a trivially already-grouped sequence', () => {
    expect(isAlreadyGrouped(generateSequence('numbers', 16, 7))).toBe(false)
  })

  it('avoids already-grouped sequences across deterministic seeds when duplicates exist', () => {
    for (let seed = 0; seed < 100; seed++) {
      expect(isAlreadyGrouped(generateSequence('letters', 12, seed))).toBe(false)
    }
  })
})
