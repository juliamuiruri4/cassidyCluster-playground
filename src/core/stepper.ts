import type { AlgorithmStep, TileValue } from './types'

export const CASSIDY_CLUSTER_SOURCE_LINES = [
  'function cassidyCluster(input) {',
  '  const list = typeof input === "string" ? input.split("") : [...input];',
  '  const listLength = list.length;',
  '',
  '  function reverse(arr, left, right) {',
  '    while (left < right) {',
  '      [arr[left], arr[right]] = [arr[right], arr[left]];',
  '      left++;',
  '      right--;',
  '    }',
  '  }',
  '',
  '  while (true) {',
  '    let right = listLength - 1;',
  '    let clusterStartingIndex;',
  '    let frontOfReversingSection;',
  '',
  '    while (right > 0) {',
  '      const target = list[right];',
  '      clusterStartingIndex = right;',
  '',
  '      while (clusterStartingIndex > 0 && list[clusterStartingIndex - 1] === target) {',
  '        clusterStartingIndex--;',
  '      }',
  '      frontOfReversingSection = clusterStartingIndex - 1;',
  '      while (frontOfReversingSection >= 0 && list[frontOfReversingSection] !== target) {',
  '        frontOfReversingSection--;',
  '      }',
  '',
  '      if (frontOfReversingSection >= 0) break;',
  '',
  '      right = clusterStartingIndex - 1;',
  '    }',
  '',
  '    if (right <= 0) break;',
  '',
  '    if (right < listLength - 1) {',
  '      reverse(list, clusterStartingIndex, listLength - 1);',
  '    } else {',
  '      reverse(list, frontOfReversingSection + 1, listLength - 1);',
  '    }',
  '  }',
  '  return list;',
  '}',
]

export function getSteps(input: string | TileValue[]): AlgorithmStep[] {
  const list = typeof input === 'string' ? input.split('') : [...input]
  const listLength = list.length
  const steps: AlgorithmStep[] = []

  function reverse(left: number, right: number) {
    while (left < right) {
      ;[list[left], list[right]] = [list[right], list[left]]
      left++
      right--
    }
  }

  while (true) {
    let right = listLength - 1
    let clusterStartingIndex = 0
    let frontOfReversingSection = -1
    let target = ''

    while (right > 0) {
      target = list[right]
      clusterStartingIndex = right

      while (clusterStartingIndex > 0 && list[clusterStartingIndex - 1] === target) {
        clusterStartingIndex--
      }
      frontOfReversingSection = clusterStartingIndex - 1
      while (frontOfReversingSection >= 0 && list[frontOfReversingSection] !== target) {
        frontOfReversingSection--
      }

      if (frontOfReversingSection >= 0) break

      right = clusterStartingIndex - 1
    }

    if (right <= 0) {
      steps.push({
        state: [...list],
        action: 'done',
        target: '',
        right: Math.max(0, right),
        clusterStartingIndex,
        frontOfReversingSection: -1,
        reverseLeft: -1,
        reverseRight: -1,
        highlightedLines: [35],
        codeBranch: null,
        description: 'Algorithm terminated',
      })
      break
    }

    if (right < listLength - 1) {
      const reverseLeft = clusterStartingIndex
      reverse(reverseLeft, listLength - 1)
      steps.push({
        state: [...list],
        action: 'reverse-tail-cluster',
        target,
        right,
        clusterStartingIndex,
        frontOfReversingSection,
        reverseLeft,
        reverseRight: listLength - 1,
        highlightedLines: [37, 38],
        codeBranch: 'tail-cluster',
        description: `Reversed [${reverseLeft}..${listLength - 1}] to rotate completed '${target}' cluster`,
      })
    } else {
      const reverseLeft = frontOfReversingSection + 1
      reverse(reverseLeft, listLength - 1)
      steps.push({
        state: [...list],
        action: 'reverse-bridging-span',
        target,
        right,
        clusterStartingIndex,
        frontOfReversingSection,
        reverseLeft,
        reverseRight: listLength - 1,
        highlightedLines: [39, 40],
        codeBranch: 'bridging-span',
        description: `Reversed [${reverseLeft}..${listLength - 1}] to cluster '${target}'`,
      })
    }
  }

  return steps
}
