import styles from './PlayControls.module.css'

export type PlaySpeed = 0.5 | 1 | 2

export interface PlayControlsProps {
  currentStep: number
  totalSteps: number
  isPlaying: boolean
  speed: PlaySpeed
  onPrev: () => void
  onNext: () => void
  onPlayPause: () => void
  onSpeedChange: (speed: PlaySpeed) => void
}

const SPEEDS: { value: PlaySpeed; label: string }[] = [
  { value: 0.5, label: '0.5×' },
  { value: 1, label: '1×' },
  { value: 2, label: '2×' },
]

export function PlayControls({
  currentStep,
  totalSteps,
  isPlaying,
  speed,
  onPrev,
  onNext,
  onPlayPause,
  onSpeedChange,
}: PlayControlsProps) {
  const atStart = currentStep === 0
  const atEnd = currentStep >= totalSteps - 1
  const displayStep = currentStep + 1

  return (
    <div className={styles.bar}>
      <div className={styles.transport}>
        <button
          type="button"
          className={styles.transportButton}
          aria-label="Previous step"
          disabled={atStart}
          onClick={onPrev}
        >
          ◀
        </button>
        <button
          type="button"
          className={styles.playButton}
          aria-label={isPlaying ? 'Pause' : 'Play'}
          onClick={onPlayPause}
        >
          {isPlaying ? '⏸' : '▶'}
        </button>
        <button
          type="button"
          className={styles.transportButton}
          aria-label="Next step"
          disabled={atEnd}
          onClick={onNext}
        >
          ▶
        </button>
      </div>

      <div className={styles.progress}>
        <div
          className={styles.progressBar}
          role="progressbar"
          aria-valuenow={displayStep}
          aria-valuemin={1}
          aria-valuemax={totalSteps}
          aria-label="Algorithm progress"
        >
          <div
            className={styles.progressFill}
            style={{ width: `${(displayStep / totalSteps) * 100}%` }}
          />
        </div>
        <span className={styles.stepCounter}>
          {displayStep} / {totalSteps}
        </span>
      </div>

      <div className={styles.speedControl} role="group" aria-label="Playback speed">
        {SPEEDS.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            className={`${styles.speedButton} ${speed === value ? styles.activeSpeed : ''}`}
            aria-label={label}
            aria-pressed={speed === value ? 'true' : 'false'}
            onClick={() => onSpeedChange(value)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}
