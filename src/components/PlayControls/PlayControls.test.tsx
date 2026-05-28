import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { PlayControls } from './PlayControls'

describe('PlayControls', () => {
  const defaultProps = {
    currentStep: 0,
    totalSteps: 14,
    isPlaying: false,
    speed: 1 as 0.5 | 1 | 2,
    onPrev: vi.fn(),
    onNext: vi.fn(),
    onPlayPause: vi.fn(),
    onSpeedChange: vi.fn(),
  }

  it('prev button is disabled at the beginning', () => {
    render(<PlayControls {...defaultProps} currentStep={0} />)
    expect(screen.getByRole('button', { name: /prev/i })).toBeDisabled()
  })

  it('next button is disabled at the end', () => {
    render(<PlayControls {...defaultProps} currentStep={14} totalSteps={14} />)
    expect(screen.getByRole('button', { name: /next/i })).toBeDisabled()
  })

  it('prev button is enabled when not at beginning', () => {
    render(<PlayControls {...defaultProps} currentStep={3} />)
    expect(screen.getByRole('button', { name: /prev/i })).not.toBeDisabled()
  })

  it('next button is enabled when not at end', () => {
    render(<PlayControls {...defaultProps} currentStep={5} totalSteps={14} />)
    expect(screen.getByRole('button', { name: /next/i })).not.toBeDisabled()
  })

  it('play button toggles label/state', () => {
    const { rerender } = render(
      <PlayControls {...defaultProps} isPlaying={false} />
    )
    expect(screen.getByRole('button', { name: /play/i })).toBeInTheDocument()

    rerender(<PlayControls {...defaultProps} isPlaying={true} />)
    expect(screen.getByRole('button', { name: /pause/i })).toBeInTheDocument()
  })

  it('renders step counter', () => {
    render(<PlayControls {...defaultProps} currentStep={3} totalSteps={14} />)
    expect(screen.getByText('3 / 14')).toBeInTheDocument()
  })

  it('renders progress bar', () => {
    const { container } = render(
      <PlayControls {...defaultProps} currentStep={3} totalSteps={14} />
    )
    const progressBar = container.querySelector('[role="progressbar"]')
    expect(progressBar).toBeInTheDocument()
    expect(progressBar).toHaveAttribute('aria-valuenow', '3')
    expect(progressBar).toHaveAttribute('aria-valuemin', '0')
    expect(progressBar).toHaveAttribute('aria-valuemax', '14')
  })

  it('speed control calls callback', async () => {
    const user = userEvent.setup()
    const onSpeedChange = vi.fn()
    render(<PlayControls {...defaultProps} onSpeedChange={onSpeedChange} />)
    await user.click(screen.getByRole('button', { name: /2×/i }))
    expect(onSpeedChange).toHaveBeenCalledWith(2)
  })

  it('play/pause button calls onPlayPause', async () => {
    const user = userEvent.setup()
    const onPlayPause = vi.fn()
    render(<PlayControls {...defaultProps} onPlayPause={onPlayPause} />)
    await user.click(screen.getByRole('button', { name: /play/i }))
    expect(onPlayPause).toHaveBeenCalled()
  })
})
