import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import type { TileMode } from '../../core/types'
import { TileItem } from '../TileItem'
import styles from './TileGrid.module.css'

export interface TileGridProps {
  tiles: string[]
  mode: TileMode
  highlightedRange?: [number, number]
  reverseRange?: [number, number]
  selectedIndex?: number
  sandboxIndices?: number[]
  onTileClick?: (index: number) => void
  targetLabel?: string
}

interface ArcGeometry {
  left: number
  width: number
  top: number
  height: number
}

export function TileGrid({
  tiles,
  mode,
  highlightedRange,
  reverseRange,
  selectedIndex,
  sandboxIndices = [],
  onTileClick,
  targetLabel,
}: TileGridProps) {
  const gridRef = useRef<HTMLDivElement>(null)
  const tileRefs = useRef<(HTMLButtonElement | null)[]>([])
  const [arcGeometry, setArcGeometry] = useState<ArcGeometry | null>(null)

  const setTileRef = useCallback(
    (index: number) => (el: HTMLButtonElement | null) => {
      tileRefs.current[index] = el
    },
    [],
  )

  useLayoutEffect(() => {
    if (!reverseRange || !gridRef.current) {
      setArcGeometry(null)
      return
    }
    const [leftIndex, rightIndex] = reverseRange
    const leftEl = tileRefs.current[leftIndex]
    const rightEl = tileRefs.current[rightIndex]
    const gridRect = gridRef.current.getBoundingClientRect()

    if (!leftEl || !rightEl) {
      setArcGeometry(null)
      return
    }

    const leftRect = leftEl.getBoundingClientRect()
    const rightRect = rightEl.getBoundingClientRect()
    const leftCenter = leftRect.left + leftRect.width / 2 - gridRect.left
    const rightCenter = rightRect.left + rightRect.width / 2 - gridRect.left

    setArcGeometry({
      left: Math.min(leftCenter, rightCenter),
      width: Math.abs(rightCenter - leftCenter),
      top: 0,
      height: 56,
    })
  }, [reverseRange, tiles])

  useLayoutEffect(() => {
    if (!reverseRange) return
    const handleResize = () => {
      const [leftIndex, rightIndex] = reverseRange
      const leftEl = tileRefs.current[leftIndex]
      const rightEl = tileRefs.current[rightIndex]
      if (!leftEl || !rightEl || !gridRef.current) return
      const gridRect = gridRef.current.getBoundingClientRect()
      const leftRect = leftEl.getBoundingClientRect()
      const rightRect = rightEl.getBoundingClientRect()
      const leftCenter = leftRect.left + leftRect.width / 2 - gridRect.left
      const rightCenter = rightRect.left + rightRect.width / 2 - gridRect.left
      setArcGeometry({
        left: Math.min(leftCenter, rightCenter),
        width: Math.abs(rightCenter - leftCenter),
        top: 0,
        height: 56,
      })
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [reverseRange])

  return (
    <div className={styles.gridContainer}>
      <div className={styles.arcLane}>
        {reverseRange && arcGeometry && (
          <div
            className={styles.arcContainer}
            data-testid="reversal-arc"
            style={{
              left: `${arcGeometry.left}px`,
              width: `${arcGeometry.width}px`,
              top: `${arcGeometry.top}px`,
              height: `${arcGeometry.height}px`,
            }}
            aria-hidden="true"
          >
            <span className={`${styles.endpointLabel} ${styles.endpointLeft}`}>
              <span className={styles.endpointIndex}>{reverseRange[0]}</span>
              <span className={styles.endpointArrow}>↓</span>
            </span>
            <svg
              className={styles.arc}
              viewBox="0 0 200 56"
              preserveAspectRatio="none"
            >
              <path
                d="M 4 50 Q 100 -10, 196 50"
                fill="none"
                stroke="var(--accent-primary, #2a7de1)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="6 4"
              />
            </svg>
            <span className={`${styles.endpointLabel} ${styles.endpointRight}`}>
              <span className={styles.endpointIndex}>{reverseRange[1]}</span>
              <span className={styles.endpointArrow}>↓</span>
            </span>
            {targetLabel && (
              <span className={styles.arcCaption}>
                reverse {targetLabel}
              </span>
            )}
          </div>
        )}
      </div>
      <div
        ref={gridRef}
        className={styles.grid}
        role="group"
        aria-label="Tile sequence"
      >
        {tiles.map((value, index) => {
          const isHighlighted = highlightedRange
            ? index >= highlightedRange[0] && index <= highlightedRange[1]
            : false
          const isSelected = selectedIndex === index
          const isSandbox = sandboxIndices.includes(index)

          return (
            <TileItem
              key={index}
              value={value}
              mode={mode}
              index={index}
              highlighted={isHighlighted}
              selected={isSelected}
              sandbox={isSandbox}
              onClick={onTileClick}
              tileRef={setTileRef(index)}
            />
          )
        })}
      </div>
    </div>
  )
}
