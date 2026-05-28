import styles from './GeneratorPanel.module.css'

export interface GeneratorPanelProps {
  length: number
  onGenerate: () => void
  onLoadExample: () => void
  onLengthChange: (length: number) => void
}

export function GeneratorPanel({
  length,
  onGenerate,
  onLoadExample,
  onLengthChange,
}: GeneratorPanelProps) {
  return (
    <div className={styles.panel}>
      <div className={styles.lengthControl}>
        <label className={styles.lengthLabel} htmlFor="tile-length">
          Tiles
        </label>
        <div className={styles.stepper}>
          <button
            type="button"
            className={styles.stepperButton}
            aria-label="Decrease length"
            onClick={() => onLengthChange(Math.max(4, length - 1))}
            disabled={length <= 4}
          >
            −
          </button>
          <input
            id="tile-length"
            type="number"
            className={styles.lengthInput}
            value={length}
            min={4}
            max={24}
            onChange={(e) => onLengthChange(Number(e.target.value))}
          />
          <button
            type="button"
            className={styles.stepperButton}
            aria-label="Increase length"
            onClick={() => onLengthChange(Math.min(24, length + 1))}
            disabled={length >= 24}
          >
            +
          </button>
        </div>
      </div>

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.generateButton}
          onClick={onGenerate}
        >
          Generate <span aria-hidden="true">✨</span>
        </button>
        <button
          type="button"
          className={styles.exampleButton}
          onClick={onLoadExample}
        >
          Load Example
        </button>
      </div>
    </div>
  )
}
