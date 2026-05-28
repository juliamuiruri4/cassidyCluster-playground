export type TileMode = 'numbers' | 'letters' | 'colors'
export type ColorName = 'red' | 'blue' | 'green' | 'yellow' | 'orange' | 'purple'
export type TileValue = string

export type StepAction =
  | 'reverse-bridging-span'
  | 'reverse-tail-cluster'
  | 'done'

export interface AlgorithmStep {
  state: TileValue[]
  action: StepAction
  target: TileValue
  right: number
  clusterStartingIndex: number
  frontOfReversingSection: number
  reverseLeft: number
  reverseRight: number
  highlightedLines: number[]
  codeBranch: 'bridging-span' | 'tail-cluster' | null
  description: string
}
