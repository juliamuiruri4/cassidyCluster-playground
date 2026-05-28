import type { ColorName, TileMode, TileValue } from './types'

const NUMBER_VALUES = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']
const LETTER_VALUES = 'abcdefghijklmnopqrstuvwxyz'.split('')
const COLOR_VALUES: ColorName[] = ['red', 'blue', 'green', 'yellow', 'orange', 'purple']

function mulberry32(seed: number) {
  return function random() {
    let t = (seed += 0x6d2b79f5)
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function shuffle<T>(values: T[], random: () => number) {
  const result = [...values]
  for (let index = result.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(random() * (index + 1))
    ;[result[index], result[swapIndex]] = [result[swapIndex], result[index]]
  }
  return result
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

function valuesForMode(mode: TileMode) {
  if (mode === 'numbers') return NUMBER_VALUES
  if (mode === 'letters') return LETTER_VALUES
  return COLOR_VALUES
}

export function generateSequence(mode: TileMode, length: number, seed = Date.now()): TileValue[] {
  if (length <= 0) return []

  const random = mulberry32(seed)
  const pool = shuffle(valuesForMode(mode), random)
  const distinctCount = length >= 4 ? 4 : length
  const selected = pool.slice(0, distinctCount)
  const canAvoidGroupedOrder = length > distinctCount
  const sequence: TileValue[] = []

  for (let index = 0; index < length; index++) {
    sequence.push(selected[index % distinctCount])
  }

  let shuffled = shuffle(sequence, random)
  let attempts = 0
  while (canAvoidGroupedOrder && isAlreadyGrouped(shuffled) && attempts < 20) {
    shuffled = shuffle(sequence, random)
    attempts++
  }

  if (canAvoidGroupedOrder && isAlreadyGrouped(shuffled)) {
    shuffled = [...sequence]
  }

  return shuffled
}
