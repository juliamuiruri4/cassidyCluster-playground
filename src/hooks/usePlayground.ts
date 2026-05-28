import { useCallback, useMemo, useState } from 'react'

import { generateSequence } from '../core/generator'
import { getSteps } from '../core/stepper'
import type { AlgorithmStep, TileMode, TileValue } from '../core/types'

export const BLOG_EXAMPLE_STRING = 'bgogbrbroorrgbgorrbggo'
export const BLOG_EXAMPLE_SEQUENCE = BLOG_EXAMPLE_STRING.split('')

export interface GenerateOptions {
  mode?: TileMode
  length?: number
  seed?: number
}

export interface PlaygroundState {
  sequence: TileValue[]
  state: TileValue[]
  initialSequence: TileValue[]
  steps: AlgorithmStep[]
  currentStepIndex: number
  currentStep: AlgorithmStep | null
  mode: TileMode
  isPlaying: boolean
  isSandbox: boolean
  selectedTileIndex: number | null
  canGoPrev: boolean
  canGoNext: boolean
  isComplete: boolean
  generate: (options?: GenerateOptions) => void
  loadExample: () => void
  nextStep: () => void
  prevStep: () => void
  reset: () => void
  setMode: (mode: TileMode) => void
  manualSwap: (firstIndex: number, secondIndex: number) => void
  selectTile: (index: number) => void
  runFromCurrentState: () => void
  play: () => void
  pause: () => void
  togglePlay: () => void
}

const DEFAULT_GENERATED_LENGTH = 22

function clampStepIndex(index: number, steps: AlgorithmStep[]) {
  return Math.max(0, Math.min(index, steps.length))
}

function swapValues(values: TileValue[], firstIndex: number, secondIndex: number) {
  const swapped = [...values]
  ;[swapped[firstIndex], swapped[secondIndex]] = [swapped[secondIndex], swapped[firstIndex]]
  return swapped
}

function isValidIndex(index: number, values: TileValue[]) {
  return Number.isInteger(index) && index >= 0 && index < values.length
}

export function usePlayground(): PlaygroundState {
  const [mode, setModeState] = useState<TileMode>('letters')
  const [initialSequence, setInitialSequence] = useState<TileValue[]>(() => [...BLOG_EXAMPLE_SEQUENCE])
  const [steps, setSteps] = useState<AlgorithmStep[]>(() => getSteps(BLOG_EXAMPLE_SEQUENCE))
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isSandbox, setIsSandbox] = useState(false)
  const [selectedTileIndex, setSelectedTileIndex] = useState<number | null>(null)

  const currentStep = currentStepIndex > 0 ? steps[currentStepIndex - 1] ?? null : null
  const sequence = useMemo(
    () => (currentStepIndex > 0 ? [...(steps[currentStepIndex - 1]?.state ?? initialSequence)] : [...initialSequence]),
    [currentStepIndex, initialSequence, steps],
  )

  const replaceBaseSequence = useCallback((nextMode: TileMode, nextSequence: TileValue[], sandbox: boolean) => {
    setModeState(nextMode)
    setInitialSequence([...nextSequence])
    setSteps(getSteps(nextSequence))
    setCurrentStepIndex(0)
    setSelectedTileIndex(null)
    setIsPlaying(false)
    setIsSandbox(sandbox)
  }, [])

  const generate = useCallback(
    (options: GenerateOptions = {}) => {
      const nextMode = options.mode ?? mode
      const nextLength = options.length ?? DEFAULT_GENERATED_LENGTH
      const nextSequence = generateSequence(nextMode, nextLength, options.seed)
      replaceBaseSequence(nextMode, nextSequence, false)
    },
    [mode, replaceBaseSequence],
  )

  const loadExample = useCallback(() => {
    replaceBaseSequence('letters', BLOG_EXAMPLE_SEQUENCE, false)
  }, [replaceBaseSequence])

  const nextStep = useCallback(() => {
    setCurrentStepIndex((index) => clampStepIndex(index + 1, steps))
  }, [steps])

  const prevStep = useCallback(() => {
    setCurrentStepIndex((index) => clampStepIndex(index - 1, steps))
  }, [steps])

  const reset = useCallback(() => {
    setCurrentStepIndex(0)
    setSelectedTileIndex(null)
    setIsPlaying(false)
    setIsSandbox(false)
  }, [])

  const setMode = useCallback(
    (nextMode: TileMode) => {
      if (nextMode === 'letters') {
        replaceBaseSequence('letters', BLOG_EXAMPLE_SEQUENCE, false)
        return
      }

      const nextLength = initialSequence.length || DEFAULT_GENERATED_LENGTH
      const nextSequence = generateSequence(nextMode, nextLength)
      replaceBaseSequence(nextMode, nextSequence, false)
    },
    [initialSequence.length, replaceBaseSequence],
  )

  const manualSwap = useCallback(
    (firstIndex: number, secondIndex: number) => {
      if (
        firstIndex === secondIndex ||
        !isValidIndex(firstIndex, sequence) ||
        !isValidIndex(secondIndex, sequence)
      ) {
        setSelectedTileIndex(null)
        return
      }

      const nextSequence = swapValues(sequence, firstIndex, secondIndex)
      setInitialSequence(nextSequence)
      setSteps(getSteps(nextSequence))
      setCurrentStepIndex(0)
      setSelectedTileIndex(null)
      setIsPlaying(false)
      setIsSandbox(true)
    },
    [sequence],
  )

  const selectTile = useCallback(
    (index: number) => {
      if (!isValidIndex(index, sequence)) return

      if (selectedTileIndex === null) {
        setSelectedTileIndex(index)
        return
      }

      if (selectedTileIndex === index) {
        setSelectedTileIndex(null)
        return
      }

      manualSwap(selectedTileIndex, index)
    },
    [manualSwap, selectedTileIndex, sequence],
  )

  const runFromCurrentState = useCallback(() => {
    setInitialSequence(sequence)
    setSteps(getSteps(sequence))
    setCurrentStepIndex(0)
    setSelectedTileIndex(null)
    setIsPlaying(false)
    setIsSandbox(false)
  }, [sequence])

  const play = useCallback(() => setIsPlaying(true), [])
  const pause = useCallback(() => setIsPlaying(false), [])
  const togglePlay = useCallback(() => setIsPlaying((playing) => !playing), [])

  const canGoPrev = currentStepIndex > 0
  const canGoNext = currentStepIndex < steps.length

  return {
    sequence,
    state: sequence,
    initialSequence,
    steps,
    currentStepIndex,
    currentStep,
    mode,
    isPlaying,
    isSandbox,
    selectedTileIndex,
    canGoPrev,
    canGoNext,
    isComplete: !canGoNext,
    generate,
    loadExample,
    nextStep,
    prevStep,
    reset,
    setMode,
    manualSwap,
    selectTile,
    runFromCurrentState,
    play,
    pause,
    togglePlay,
  }
}
