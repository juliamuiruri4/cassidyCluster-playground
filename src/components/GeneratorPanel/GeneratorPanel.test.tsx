import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { GeneratorPanel } from './GeneratorPanel'

describe('GeneratorPanel', () => {
  const defaultProps = {
    length: 12,
    onGenerate: vi.fn(),
    onLoadExample: vi.fn(),
    onLengthChange: vi.fn(),
  }

  it('generate calls onGenerate', async () => {
    const user = userEvent.setup()
    const onGenerate = vi.fn()
    render(<GeneratorPanel {...defaultProps} onGenerate={onGenerate} />)
    await user.click(screen.getByRole('button', { name: /generate/i }))
    expect(onGenerate).toHaveBeenCalled()
  })

  it('load example calls onLoadExample', async () => {
    const user = userEvent.setup()
    const onLoadExample = vi.fn()
    render(<GeneratorPanel {...defaultProps} onLoadExample={onLoadExample} />)
    await user.click(screen.getByRole('button', { name: /load example/i }))
    expect(onLoadExample).toHaveBeenCalled()
  })

  it('renders length value and label', () => {
    render(<GeneratorPanel {...defaultProps} length={12} />)
    const input = screen.getByRole('spinbutton')
    expect(input).toHaveValue(12)
    expect(screen.getByText(/tiles/i)).toBeInTheDocument()
  })

  it('decrease button calls onLengthChange with previous value', async () => {
    const user = userEvent.setup()
    const onLengthChange = vi.fn()
    render(
      <GeneratorPanel {...defaultProps} length={12} onLengthChange={onLengthChange} />,
    )
    await user.click(screen.getByRole('button', { name: /decrease length/i }))
    expect(onLengthChange).toHaveBeenCalledWith(11)
  })

  it('increase button calls onLengthChange with next value', async () => {
    const user = userEvent.setup()
    const onLengthChange = vi.fn()
    render(
      <GeneratorPanel {...defaultProps} length={12} onLengthChange={onLengthChange} />,
    )
    await user.click(screen.getByRole('button', { name: /increase length/i }))
    expect(onLengthChange).toHaveBeenCalledWith(13)
  })

  it('decrease button is disabled at the minimum length', () => {
    render(<GeneratorPanel {...defaultProps} length={4} />)
    expect(screen.getByRole('button', { name: /decrease length/i })).toBeDisabled()
  })
})
