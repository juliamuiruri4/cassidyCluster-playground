import { cassidyCluster } from './cassidyCluster'
import type { TileValue } from './types'

function isContiguous(values: TileValue[]) {
  const closed = new Set<TileValue>()
  let previous: TileValue | undefined

  for (const value of values) {
    if (value !== previous) {
      if (closed.has(value)) return false
      if (previous !== undefined) closed.add(previous)
      previous = value
    }
  }

  return true
}

function counts(values: TileValue[]) {
  return values.reduce<Record<string, number>>((acc, value) => {
    acc[value] = (acc[value] ?? 0) + 1
    return acc
  }, {})
}

describe('cassidyCluster', () => {
  it('clusters the blog post example into the traced final order', () => {
    expect(cassidyCluster('bgogbrbroorrgbgorrbggo')).toEqual(
      'bbbbbrrrrrrggggggooooo'.split(''),
    )
  })

  it('produces identical results for string and array input', () => {
    const input = 'bgogbrbroorrgbgorrbggo'
    expect(cassidyCluster(input.split(''))).toEqual(cassidyCluster(input))
  })

  it('clusters numeric string arrays', () => {
    const result = cassidyCluster(['1', '2', '1', '3'])
    expect(result).toEqual(['1', '1', '3', '2'])
    expect(isContiguous(result)).toBe(true)
  })

  it('clusters color arrays', () => {
    expect(cassidyCluster(['red', 'blue', 'red'])).toEqual(['red', 'red', 'blue'])
  })

  it('does not mutate array input', () => {
    const input = ['b', 'a', 'b']
    cassidyCluster(input)
    expect(input).toEqual(['b', 'a', 'b'])
  })

  it('returns already-clustered input in the same order', () => {
    expect(cassidyCluster(['a', 'a', 'b', 'b', 'c'])).toEqual(['a', 'a', 'b', 'b', 'c'])
  })

  it('handles single-element input', () => {
    expect(cassidyCluster(['a'])).toEqual(['a'])
  })

  it('handles empty input', () => {
    expect(cassidyCluster([])).toEqual([])
  })

  it('handles all-same input', () => {
    expect(cassidyCluster(['a', 'a', 'a'])).toEqual(['a', 'a', 'a'])
  })

  it('terminates on all-unique input and preserves the multiset', () => {
    const input = ['a', 'b', 'c', 'd']
    const result = cassidyCluster(input)
    expect(counts(result)).toEqual(counts(input))
    expect(result).toHaveLength(input.length)
  })

  it('terminates on length-2 different input and preserves the multiset', () => {
    const input = ['b', 'a']
    const result = cassidyCluster(input)
    expect(counts(result)).toEqual(counts(input))
    expect(result).toHaveLength(input.length)
  })

  it.each([
    ['blog', 'bgogbrbroorrgbgorrbggo'.split('')],
    ['numbers', ['1', '2', '1', '3']],
    ['colors', ['red', 'blue', 'red']],
    ['mixed letters', ['a', 'b', 'a', 'c', 'b', 'c']],
  ])('preserves multiset and clusters identical values contiguously for %s', (_, input) => {
    const result = cassidyCluster(input)
    expect(counts(result)).toEqual(counts(input))
    expect(isContiguous(result)).toBe(true)
  })
})
