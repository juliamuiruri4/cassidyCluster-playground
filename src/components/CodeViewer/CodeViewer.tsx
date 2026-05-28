import { useEffect, useRef } from 'react'
import { CASSIDY_CLUSTER_SOURCE_LINES } from '../../core/stepper'
import styles from './CodeViewer.module.css'

export interface CodeViewerProps {
  isOpen?: boolean
  onClose?: () => void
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
  const isModal = typeof isOpen === 'boolean'
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isModal || !isOpen || !onClose) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isModal, isOpen, onClose])

  useEffect(() => {
    if (isModal && isOpen && dialogRef.current) {
      dialogRef.current.focus()
    }
  }, [isModal, isOpen])

  if (isModal && !isOpen) return null

  const containerClass = isModal ? styles.drawer : styles.panel
  const containerProps = isModal
    ? {
        role: 'dialog' as const,
        'aria-modal': 'true' as const,
        tabIndex: -1,
        onKeyDown: (e: React.KeyboardEvent) => {
          if (e.key === 'Escape') onClose?.()
        },
      }
    : {}

  return (
    <aside
      ref={dialogRef}
      className={containerClass}
      aria-label="cassidyCluster algorithm source code"
      {...containerProps}
    >
      <div className={styles.header}>
        <h2 className={styles.title}>Algorithm Steps</h2>
        {isModal && onClose && (
          <button
            type="button"
            className={styles.closeButton}
            aria-label="Close"
            onClick={onClose}
          >
            ✕
          </button>
        )}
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
    </aside>
  )
}
