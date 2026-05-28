import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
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
  disabled?: boolean
  onTileClick?: (index: number) => void
  targetLabel?: string
}

interface ArcGeometry {
  left: number
  width: number
  top: number
  height: number
}

const ANIM_DURATION_MS = 450

function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function animateSlide(el: HTMLElement, dx: number) {
  el.style.transition = 'none'
  el.style.transform = `translateX(${dx}px)`
  // Force reflow so the browser registers the start position.
  void el.offsetWidth
  el.style.transition = `transform ${ANIM_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`
  el.style.transform = 'translateX(0)'
  window.setTimeout(() => {
    if (el.isConnected) {
      el.style.transition = ''
      el.style.transform = ''
    }
  }, ANIM_DURATION_MS + 50)
}

function getUntransformedRect(el: HTMLElement) {
  if (!el.style.transform) return el.getBoundingClientRect()

  const transform = el.style.transform
  const transition = el.style.transition
  el.style.transition = 'none'
  el.style.transform = ''
  const rect = el.getBoundingClientRect()
  el.style.transform = transform
  el.style.transition = transition
  return rect
}

function animateGenericSwap(
  prev: string[],
  next: string[],
  refs: (HTMLButtonElement | null)[],
) {
  const diffIndices: number[] = []
  for (let i = 0; i < next.length; i++) {
    if (next[i] !== prev[i]) {
      diffIndices.push(i)
      if (diffIndices.length > 2) return
    }
  }
  if (diffIndices.length !== 2) return
  const [a, b] = diffIndices
  if (next[a] !== prev[b] || next[b] !== prev[a]) return

  const elA = refs[a]
  const elB = refs[b]
  if (!elA || !elB) return
  const rectA = elA.getBoundingClientRect()
  const rectB = elB.getBoundingClientRect()
  animateSlide(elA, rectB.left - rectA.left)
  animateSlide(elB, rectA.left - rectB.left)
}

export function TileGrid({
  tiles,
  mode,
  highlightedRange,
  reverseRange,
  selectedIndex,
  sandboxIndices = [],
  disabled = false,
  onTileClick,
  targetLabel,
}: TileGridProps) {
  const gridRef = useRef<HTMLDivElement>(null)
  const tileRefs = useRef<(HTMLButtonElement | null)[]>([])
  const tileRefCallbacks = useRef<Array<(el: HTMLButtonElement | null) => void>>([])
  const prevTilesRef = useRef<string[]>(tiles)
  const [arcGeometry, setArcGeometry] = useState<ArcGeometry | null>(null)

  const setTileRef = useCallback((index: number) => {
    if (!tileRefCallbacks.current[index]) {
      tileRefCallbacks.current[index] = (el: HTMLButtonElement | null) => {
        tileRefs.current[index] = el
      }
    }
    return tileRefCallbacks.current[index]
  }, [])

  const measureArcGeometry = useCallback(() => {
    if (!reverseRange || !gridRef.current) {
      setArcGeometry(null)
      return
    }

    const [leftIndex, rightIndex] = reverseRange
    const leftEl = tileRefs.current[leftIndex]
    const rightEl = tileRefs.current[rightIndex]

    if (!leftEl || !rightEl) {
      setArcGeometry(null)
      return
    }

    const gridRect = gridRef.current.getBoundingClientRect()
    const leftRect = getUntransformedRect(leftEl)
    const rightRect = getUntransformedRect(rightEl)
    const leftCenter = leftRect.left + leftRect.width / 2 - gridRect.left
    const rightCenter = rightRect.left + rightRect.width / 2 - gridRect.left

    setArcGeometry({
      left: Math.min(leftCenter, rightCenter),
      width: Math.abs(rightCenter - leftCenter),
      top: 0,
      height: 56,
    })
  }, [reverseRange])

  useLayoutEffect(() => {
    measureArcGeometry()
  }, [measureArcGeometry, tiles])

  // FLIP-style reversal animation: when tiles update due to a reversal step,
  // slide each tile from its previous position to its new position.
  useLayoutEffect(() => {
    const prev = prevTilesRef.current
    prevTilesRef.current = tiles

    if (!reverseRange || prev.length !== tiles.length) {
      // No reversal range: detect a generic swap (e.g. manual swap of two tiles).
      if (prev.length === tiles.length && !prefersReducedMotion()) {
        animateGenericSwap(prev, tiles, tileRefs.current)
      }
      return
    }
    if (prefersReducedMotion()) return

    const [L, R] = reverseRange
    if (L < 0 || R < 0 || L >= R) return

    // Verify the new state in [L..R] is the reversal of the prev state in [L..R]
    let isReversal = true
    for (let i = L; i <= R; i++) {
      if (tiles[i] !== prev[R - (i - L)]) {
        isReversal = false
        break
      }
    }
    if (!isReversal) return

    const timeouts: number[] = []
    for (let i = L; i <= R; i++) {
      const originIndex = R - (i - L)
      if (originIndex === i) continue
      const newEl = tileRefs.current[i]
      const originEl = tileRefs.current[originIndex]
      if (!newEl || !originEl) continue

      const newRect = newEl.getBoundingClientRect()
      const originRect = originEl.getBoundingClientRect()
      const dx = originRect.left - newRect.left

      // Place the tile at its old position, then animate to 0.
      newEl.style.transition = 'none'
      newEl.style.transform = `translateX(${dx}px)`
      // Force reflow so the browser registers the start position.
      void newEl.offsetWidth
      newEl.style.transition = `transform ${ANIM_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`
      newEl.style.transform = 'translateX(0)'

      const handle = window.setTimeout(() => {
        if (newEl.isConnected) {
          newEl.style.transition = ''
          newEl.style.transform = ''
        }
      }, ANIM_DURATION_MS + 50)
      timeouts.push(handle)
    }
    return () => {
      timeouts.forEach((h) => window.clearTimeout(h))
    }
  }, [tiles, reverseRange])

  useEffect(() => {
    if (!reverseRange) return
    window.addEventListener('resize', measureArcGeometry)
    return () => window.removeEventListener('resize', measureArcGeometry)
  }, [measureArcGeometry, reverseRange])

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
        {/*
          We cache a stable ref callback per tile index so React doesn't
          remount the ref on every render. Reading the cache during render
          is intentional and safe here — eslint can't see through the helper.
        */}
        {/* eslint-disable-next-line react-hooks/refs */}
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
              disabled={disabled}
              onClick={onTileClick}
              tileRef={setTileRef(index)}
            />
          )
        })}
      </div>
    </div>
  )
}
