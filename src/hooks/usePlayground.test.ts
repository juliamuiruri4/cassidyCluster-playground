import { act, renderHook } from '@testing-library/react'

import { cassidyCluster } from '../core/cassidyCluster'
import { BLOG_EXAMPLE_SEQUENCE, usePlayground } from './usePlayground'

const colors = new Set(['red', 'blue', 'green', 'yellow', 'orange', 'purple'])

describe('usePlayground', () => {
  it('preloads the blog example in letters mode with computed steps', () => {
    const { result } = renderHook(() => usePlayground())

    expect(result.current.initialSequence).toEqual(BLOG_EXAMPLE_SEQUENCE)
    expect(result.current.sequence).toEqual(BLOG_EXAMPLE_SEQUENCE)
    expect(result.current.mode).toBe('letters')
    expect(result.current.steps.length).toBeGreaterThan(0)
    expect(result.current.currentStepIndex).toBe(0)
    expect(result.current.currentStep).toBeNull()
    expect(result.current.isPlaying).toBe(false)
    expect(result.current.isSandbox).toBe(false)
    expect(result.current.selectedTileIndex).toBeNull()
    expect(result.current.canGoPrev).toBe(false)
    expect(result.current.canGoNext).toBe(true)
    expect(result.current.isComplete).toBe(false)
  })

  it('advances to the first algorithm step and exposes currentStep', () => {
    const { result } = renderHook(() => usePlayground())
    const firstStep = result.current.steps[0]

    act(() => result.current.nextStep())

    expect(result.current.currentStepIndex).toBe(1)
    expect(result.current.currentStep).toEqual(firstStep)
    expect(result.current.sequence).toEqual(firstStep.state)
    expect(result.current.canGoPrev).toBe(true)
  })

  it('returns to the initial sequence when stepping backward to index 0', () => {
    const { result } = renderHook(() => usePlayground())

    act(() => result.current.nextStep())
    act(() => result.current.prevStep())

    expect(result.current.currentStepIndex).toBe(0)
    expect(result.current.currentStep).toBeNull()
    expect(result.current.sequence).toEqual(BLOG_EXAMPLE_SEQUENCE)
    expect(result.current.canGoPrev).toBe(false)
  })

  it('does not step below 0 or beyond the final done step', () => {
    const { result } = renderHook(() => usePlayground())

    act(() => result.current.prevStep())
    expect(result.current.currentStepIndex).toBe(0)

    act(() => {
      for (let index = 0; index < result.current.steps.length + 5; index++) {
        result.current.nextStep()
      }
    })

    expect(result.current.currentStepIndex).toBe(result.current.steps.length)
    expect(result.current.currentStep?.action).toBe('done')
    expect(result.current.canGoNext).toBe(false)
    expect(result.current.isComplete).toBe(true)
  })

  it('generates deterministic color sequences and recomputes steps', () => {
    const { result } = renderHook(() => usePlayground())

    act(() => result.current.generate({ mode: 'colors', length: 12, seed: 42 }))

    expect(result.current.mode).toBe('colors')
    expect(result.current.sequence).toHaveLength(12)
    expect(result.current.sequence.every((value) => colors.has(value))).toBe(true)
    expect(result.current.initialSequence).toEqual(result.current.sequence)
    expect(result.current.steps.length).toBeGreaterThan(0)
    expect(result.current.currentStepIndex).toBe(0)
    expect(result.current.currentStep).toBeNull()
    expect(result.current.isSandbox).toBe(false)
  })

  it('restores the blog example and letters mode', () => {
    const { result } = renderHook(() => usePlayground())

    act(() => result.current.generate({ mode: 'colors', length: 12, seed: 42 }))
    act(() => result.current.loadExample())

    expect(result.current.mode).toBe('letters')
    expect(result.current.initialSequence).toEqual(BLOG_EXAMPLE_SEQUENCE)
    expect(result.current.sequence).toEqual(BLOG_EXAMPLE_SEQUENCE)
    expect(result.current.currentStepIndex).toBe(0)
    expect(result.current.isSandbox).toBe(false)
  })

  it('uses the provided length when switching generated modes', () => {
    const { result } = renderHook(() => usePlayground())

    act(() => result.current.setMode('numbers', 12))

    expect(result.current.mode).toBe('numbers')
    expect(result.current.sequence).toHaveLength(12)
  })

  it('resets to the current generated sequence and clears transient state', () => {
    const { result } = renderHook(() => usePlayground())

    act(() => result.current.generate({ mode: 'numbers', length: 10, seed: 7 }))
    const generated = result.current.initialSequence

    act(() => result.current.nextStep())
    act(() => result.current.selectTile(0))
    act(() => result.current.play())
    act(() => result.current.reset())

    expect(result.current.sequence).toEqual(generated)
    expect(result.current.initialSequence).toEqual(generated)
    expect(result.current.currentStepIndex).toBe(0)
    expect(result.current.currentStep).toBeNull()
    expect(result.current.isPlaying).toBe(false)
    expect(result.current.selectedTileIndex).toBeNull()
    expect(result.current.isSandbox).toBe(false)
  })

  it('swaps tiles after two different selections and marks sandbox mode', () => {
    const { result } = renderHook(() => usePlayground())
    const original = result.current.sequence
    const expected = [...original]
    ;[expected[0], expected[1]] = [expected[1], expected[0]]

    act(() => result.current.selectTile(0))
    expect(result.current.selectedTileIndex).toBe(0)

    act(() => result.current.selectTile(1))

    expect(result.current.sequence).toEqual(expected)
    expect(result.current.initialSequence).toEqual(expected)
    expect(result.current.selectedTileIndex).toBeNull()
    expect(result.current.currentStepIndex).toBe(0)
    expect(result.current.isSandbox).toBe(true)
  })

  it('ignores tile selections while playback is active', () => {
    const { result } = renderHook(() => usePlayground())

    act(() => result.current.play())
    act(() => result.current.selectTile(0))

    expect(result.current.selectedTileIndex).toBeNull()
    expect(result.current.sequence).toEqual(BLOG_EXAMPLE_SEQUENCE)
  })

  it('ignores tile selections after stepping until the state is reset or committed', () => {
    const { result } = renderHook(() => usePlayground())

    act(() => result.current.nextStep())
    const steppedSequence = result.current.sequence
    act(() => result.current.selectTile(0))

    expect(result.current.selectedTileIndex).toBeNull()
    expect(result.current.sequence).toEqual(steppedSequence)
  })

  it('recomputes steps after manualReverse so the final state matches cassidyCluster', () => {
    const { result } = renderHook(() => usePlayground())

    act(() => result.current.manualReverse(0, 1))

    const manuallyModified = result.current.sequence
    expect(result.current.steps.at(-1)?.state).toEqual(cassidyCluster(manuallyModified))
    expect(result.current.isSandbox).toBe(true)
    expect(result.current.currentStepIndex).toBe(0)
  })

  it('reverses the full range between the two clicked tiles, not just the endpoints', () => {
    const { result } = renderHook(() => usePlayground())
    const before = result.current.sequence

    act(() => result.current.manualReverse(2, 6))

    const after = result.current.sequence
    const expected = [...before]
    let l = 2
    let r = 6
    while (l < r) {
      ;[expected[l], expected[r]] = [expected[r], expected[l]]
      l++
      r--
    }
    expect(after).toEqual(expected)
  })

  it('can rerun the algorithm from the current visible state as a committed base', () => {
    const { result } = renderHook(() => usePlayground())

    act(() => result.current.nextStep())
    const visibleState = result.current.sequence
    act(() => result.current.runFromCurrentState())

    expect(result.current.initialSequence).toEqual(visibleState)
    expect(result.current.sequence).toEqual(visibleState)
    expect(result.current.currentStepIndex).toBe(0)
    expect(result.current.currentStep).toBeNull()
    expect(result.current.isSandbox).toBe(false)
    // Should start auto-playing so the user sees the algorithm run.
    expect(result.current.isPlaying).toBe(true)
  })

  it('supports play, pause, and togglePlay without timers', () => {
    const { result } = renderHook(() => usePlayground())

    act(() => result.current.play())
    expect(result.current.isPlaying).toBe(true)

    act(() => result.current.pause())
    expect(result.current.isPlaying).toBe(false)

    act(() => result.current.togglePlay())
    expect(result.current.isPlaying).toBe(true)

    act(() => result.current.togglePlay())
    expect(result.current.isPlaying).toBe(false)
  })
})
