import type { TileMode } from '../../core/types'
import styles from './HeaderBar.module.css'

export interface HeaderBarProps {
  mode: TileMode
  isDark: boolean
  onModeChange: (mode: TileMode) => void
  onToggleTheme: () => void
}

const MODES: { value: TileMode; label: string }[] = [
  { value: 'colors', label: 'Colors' },
  { value: 'letters', label: 'Letters' },
  { value: 'numbers', label: 'Numbers' },
]

export function HeaderBar({ mode, isDark, onModeChange, onToggleTheme }: HeaderBarProps) {
  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        <span className={styles.brandMark} aria-hidden="true" />
        <span className={styles.brandName}>cassidyCluster Playground</span>
      </div>

      <nav className={styles.tabs} role="group" aria-label="Tile mode">
        {MODES.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            className={`${styles.tab} ${mode === value ? styles.tabActive : ''}`}
            aria-pressed={mode === value}
            onClick={() => onModeChange(value)}
          >
            {label}
          </button>
        ))}
      </nav>

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.iconButton}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          onClick={onToggleTheme}
        >
          {isDark ? '☀' : '☾'}
        </button>
        <a
          className={styles.sourceLink}
          href="https://cassidoo.co/post/clustering-tiles/"
          target="_blank"
          rel="noreferrer"
        >
          From cassidoo.co
        </a>
      </div>
    </header>
  )
}
