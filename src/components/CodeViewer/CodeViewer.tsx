import { useEffect, useRef } from 'react'
import { CASSIDY_CLUSTER_SOURCE_LINES } from '../../core/stepper'
import styles from './CodeViewer.module.css'

export interface CodeViewerProps {
  isOpen: boolean
  onClose: () => void
  highlightedLines?: number[]
  codeBranch?: 'bridging-span' | 'tail-cluster' | null
  stepDescription?: string
}

export function CodeViewer({
  isOpen,
  onClose,
  highlightedLines = [],
  codeBranch = null,
  stepDescription,
}: CodeViewerProps) {
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  useEffect(() => {
    if (isOpen && dialogRef.current) {
      dialogRef.current.focus()
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div
      ref={dialogRef}
      className={styles.drawer}
      role="dialog"
      aria-modal="true"
      aria-label="cassidyCluster algorithm source code"
      tabIndex={-1}
      onKeyDown={(e) => {
        if (e.key === 'Escape') onClose()
      }}
    >
      <div className={styles.header}>
        <h2 className={styles.title}>Algorithm Steps</h2>
        <button
          type="button"
          className={styles.closeButton}
          aria-label="Close"
          onClick={onClose}
        >
          ✕
        </button>
      </div>

      <div className={styles.codeContainer}>
        <pre className={styles.code}>
          {CASSIDY_CLUSTER_SOURCE_LINES.map((line, index) => {
            const lineNumber = index + 1
            const isHighlighted = highlightedLines.includes(lineNumber)

            return (
              <div
                key={lineNumber}
                className={`${styles.codeLine} ${isHighlighted ? styles.highlighted : ''}`}
                data-line-number={lineNumber}
                data-highlighted={isHighlighted ? 'true' : undefined}
                data-code-branch={isHighlighted && codeBranch ? codeBranch : undefined}
              >
                <span className={styles.lineNumber}>{lineNumber}</span>
                <span className={styles.lineContent}>{line || ' '}</span>
              </div>
            )
          })}
        </pre>
      </div>

      {stepDescription && (
        <div className={styles.stepDescription}>
          <p>{stepDescription}</p>
        </div>
      )}
    </div>
  )
}
