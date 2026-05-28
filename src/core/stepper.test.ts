import { cassidyCluster } from './cassidyCluster'
import { getSteps } from './stepper'
import type { AlgorithmStep } from './types'

const doneDefaults = {
  action: 'done',
  target: '',
  right: 0,
  clusterStartingIndex: 0,
  frontOfReversingSection: -1,
  reverseLeft: -1,
  reverseRight: -1,
  highlightedLines: [35],
  codeBranch: null,
} satisfies Omit<AlgorithmStep, 'state' | 'description'>

describe('getSteps', () => {
  it('emits a done step for empty input', () => {
    expect(getSteps([])).toEqual([
      { ...doneDefaults, state: [], description: 'Algorithm terminated' },
    ])
  })

  it('emits a single done step for all-same input', () => {
    const steps = getSteps(['a', 'a', 'a'])
    expect(steps).toHaveLength(1)
    expect(steps[0]).toMatchObject({
      action: 'done',
      state: ['a', 'a', 'a'],
      reverseLeft: -1,
      reverseRight: -1,
      highlightedLines: [35],
      codeBranch: null,
    })
  })

  it('matches the blog post progression and final done step', () => {
    const steps = getSteps('bgogbrbroorrgbgorrbggo')
    const states = steps.map((step) => step.state.join(''))

    expect(states).toEqual([
      'bgogbrbroorrgbgooggbrr',
      'bgogbrbroorrrrbggoogbg',
      'bgogbrbroorrrrbggooggb',
      'bgogbrbroorrrrbbggoogg',
      'bgogbrbroorrrrbbggggoo',
      'bgogbrbrooooggggbbrrrr',
      'bgogbrbrrrrrbbggggoooo',
      'bgoooooggggbbrrrrrbrbg',
      'bgooooogggggbrbrrrrrbb',
      'bgooooogggggbrbbbrrrrr',
      'bgooooogggggbrrrrrrbbb',
      'bgooooogggggbbbbrrrrrr',
      'bgooooogggggrrrrrrbbbb',
      'bbbbbrrrrrrgggggooooog',
      'bbbbbrrrrrrggggggooooo',
      'bbbbbrrrrrrggggggooooo',
    ])
    expect(steps).toHaveLength(16)
    expect(steps.at(-1)).toMatchObject({ action: 'done', reverseLeft: -1, reverseRight: -1 })
  })

  it('records the first blog reversal metadata', () => {
    expect(getSteps('bgogbrbroorrgbgorrbggo')[0]).toMatchObject({
      action: 'reverse-bridging-span',
      target: 'o',
      right: 21,
      clusterStartingIndex: 21,
      frontOfReversingSection: 15,
      reverseLeft: 16,
      reverseRight: 21,
      highlightedLines: [39, 40],
      codeBranch: 'bridging-span',
      description: "Reversed [16..21] to cluster 'o'",
    })
  })

  it('emits tail-cluster steps with distinct line highlights', () => {
    const steps = getSteps('bgogbrbroorrgbgorrbggo')
    const bridge = steps.find((step) => step.action === 'reverse-bridging-span')
    const tail = steps.find((step) => step.action === 'reverse-tail-cluster')

    expect(bridge?.highlightedLines).toEqual([39, 40])
    expect(tail).toMatchObject({
      action: 'reverse-tail-cluster',
      reverseLeft: 12,
      reverseRight: 21,
      highlightedLines: [37, 38],
      codeBranch: 'tail-cluster',
    })
    expect(tail?.highlightedLines).not.toEqual(bridge?.highlightedLines)
  })

  it('non-done steps always have highlighted source lines', () => {
    const steps = getSteps(['a', 'b', 'a', 'c', 'b'])
    expect(steps.filter((step) => step.action !== 'done').every((step) => step.highlightedLines.length > 0)).toBe(true)
  })

  it('final step state equals cassidyCluster output', () => {
    const inputs = [
      [] as string[],
      ['a'],
      ['red', 'blue', 'red'],
      'bgogbrbroorrgbgorrbggo',
      ['a', 'b', 'a', 'c', 'b', 'c'],
    ]

    for (const input of inputs) {
      expect(getSteps(input).at(-1)?.state).toEqual(cassidyCluster(input))
    }
  })
})
