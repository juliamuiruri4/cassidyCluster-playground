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
}

export function TileGrid({
  tiles,
  mode,
  highlightedRange,
  reverseRange,
  selectedIndex,
  sandboxIndices = [],
  onTileClick,
}: TileGridProps) {
  return (
    <div className={styles.gridContainer}>
      {reverseRange && (
        <div className={styles.arcContainer} data-testid="reversal-arc">
          <svg
            className={styles.arc}
            viewBox="0 0 200 50"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M 10 45 Q 100 5, 190 45"
              fill="none"
              stroke="var(--accent-primary, #2a7de1)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="10" cy="45" r="4" fill="var(--accent-primary, #2a7de1)" />
            <circle cx="190" cy="45" r="4" fill="var(--accent-primary, #2a7de1)" />
          </svg>
        </div>
      )}
      <div className={styles.grid} role="group" aria-label="Tile sequence">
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
            />
          )
        })}
      </div>
    </div>
  )
}
