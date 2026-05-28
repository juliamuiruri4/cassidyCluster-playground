import type { TileValue } from './types'

export function cassidyCluster(input: string | TileValue[]): TileValue[] {
  const list = typeof input === 'string' ? input.split('') : [...input]
  const listLength = list.length

  function reverse(arr: TileValue[], left: number, right: number) {
    while (left < right) {
      ;[arr[left], arr[right]] = [arr[right], arr[left]]
      left++
      right--
    }
  }

  while (true) {
    let right = listLength - 1
    let clusterStartingIndex = 0
    let frontOfReversingSection = -1

    while (right > 0) {
      const target = list[right]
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

    if (right <= 0) break

    if (right < listLength - 1) {
      reverse(list, clusterStartingIndex, listLength - 1)
    } else {
      reverse(list, frontOfReversingSection + 1, listLength - 1)
    }
  }

  return list
}
