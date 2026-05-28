import type { TileMode } from '../../core/types'
import styles from './TileItem.module.css'

export type ColorName = 'red' | 'blue' | 'green' | 'yellow' | 'orange' | 'purple'

const COLOR_SYMBOLS: Record<ColorName, string> = {
  red: '●',
  blue: '■',
  green: '▲',
  yellow: '◆',
  orange: '★',
  purple: '⬡',
}

const COLOR_LETTERS: Record<ColorName, string> = {
  red: 'A',
  blue: 'B',
  green: 'C',
  yellow: 'D',
  orange: 'E',
  purple: 'F',
}

export interface TileItemProps {
  value: string
  mode: TileMode
  index: number
  selected?: boolean
  highlighted?: boolean
  sandbox?: boolean
  disabled?: boolean
  onClick?: (index: number) => void
  tileRef?: (el: HTMLButtonElement | null) => void
}

export function TileItem({
  value,
  mode,
  index,
  selected = false,
  highlighted = false,
  sandbox = false,
  disabled = false,
  onClick,
  tileRef,
}: TileItemProps) {
  const isColor = mode === 'colors'
  const colorName = isColor ? (value as ColorName) : undefined
  const symbol = colorName ? COLOR_SYMBOLS[colorName] : undefined

  const classNames = [
    styles.tile,
    isColor ? styles[`tile--${value}`] : undefined,
    mode === 'letters' ? styles['tile--letter'] : undefined,
    mode === 'numbers' ? styles['tile--number'] : undefined,
    selected ? styles['tile--selected'] : undefined,
    highlighted ? styles['tile--highlighted'] : undefined,
    sandbox ? styles['tile--sandbox'] : undefined,
  ]
    .filter(Boolean)
    .join(' ')

  const ariaLabel = isColor
    ? `${value} tile at position ${index + 1}`
    : undefined

  return (
    <button
      ref={tileRef}
      type="button"
      className={classNames}
      aria-label={ariaLabel}
      data-selected={selected ? 'true' : undefined}
      data-highlighted={highlighted ? 'true' : undefined}
      data-sandbox={sandbox ? 'true' : undefined}
      disabled={disabled}
      onClick={disabled ? undefined : () => onClick?.(index)}
    >
      {isColor && colorName ? (
        <>
          <span className={styles.colorLetter} aria-hidden="true">
            {COLOR_LETTERS[colorName]}
          </span>
          <span className={styles.symbol} aria-hidden="true">
            {symbol}
          </span>
        </>
      ) : (
        <span className={styles.label}>{value}</span>
      )}
    </button>
  )
}
