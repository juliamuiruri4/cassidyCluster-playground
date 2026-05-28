import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { GeneratorPanel } from './GeneratorPanel'

describe('GeneratorPanel', () => {
  const defaultProps = {
    mode: 'colors' as const,
    length: 12,
    onModeChange: vi.fn(),
    onGenerate: vi.fn(),
    onLoadExample: vi.fn(),
    onLengthChange: vi.fn(),
  }

  it('renders Colors/Letters/Numbers mode selector', () => {
    render(<GeneratorPanel {...defaultProps} />)
    expect(screen.getByRole('button', { name: /colors/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /letters/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /numbers/i })).toBeInTheDocument()
  })

  it('active mode button has aria-pressed="true"', () => {
    render(<GeneratorPanel {...defaultProps} mode="letters" />)
    expect(screen.getByRole('button', { name: /letters/i })).toHaveAttribute(
      'aria-pressed',
      'true'
    )
    expect(screen.getByRole('button', { name: /colors/i })).toHaveAttribute(
      'aria-pressed',
      'false'
    )
  })

  it('changing mode calls onModeChange', async () => {
    const user = userEvent.setup()
    const onModeChange = vi.fn()
    render(<GeneratorPanel {...defaultProps} onModeChange={onModeChange} />)
    await user.click(screen.getByRole('button', { name: /letters/i }))
    expect(onModeChange).toHaveBeenCalledWith('letters')
  })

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

  it('renders length control', () => {
    render(<GeneratorPanel {...defaultProps} length={12} />)
    const input = screen.getByRole('spinbutton')
    expect(input).toHaveValue(12)
  })
})
