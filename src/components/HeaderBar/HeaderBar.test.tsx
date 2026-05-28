import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { HeaderBar } from './HeaderBar'

describe('HeaderBar', () => {
  const defaultProps = {
    mode: 'colors' as const,
    isDark: false,
    onModeChange: vi.fn(),
    onToggleTheme: vi.fn(),
  }

  it('renders brand name and the three mode tabs', () => {
    render(<HeaderBar {...defaultProps} />)
    expect(screen.getByText('cassidyCluster Playground')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /colors/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /letters/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /numbers/i })).toBeInTheDocument()
  })

  it('marks the active mode with aria-pressed="true"', () => {
    render(<HeaderBar {...defaultProps} mode="letters" />)
    expect(screen.getByRole('button', { name: /letters/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(screen.getByRole('button', { name: /colors/i })).toHaveAttribute(
      'aria-pressed',
      'false',
    )
  })

  it('clicking a tab calls onModeChange', async () => {
    const user = userEvent.setup()
    const onModeChange = vi.fn()
    render(<HeaderBar {...defaultProps} onModeChange={onModeChange} />)
    await user.click(screen.getByRole('button', { name: /numbers/i }))
    expect(onModeChange).toHaveBeenCalledWith('numbers')
  })

  it('theme toggle calls onToggleTheme and label reflects current theme', async () => {
    const user = userEvent.setup()
    const onToggleTheme = vi.fn()
    const { rerender } = render(
      <HeaderBar {...defaultProps} onToggleTheme={onToggleTheme} isDark={false} />,
    )
    await user.click(screen.getByRole('button', { name: /switch to dark mode/i }))
    expect(onToggleTheme).toHaveBeenCalledTimes(1)

    rerender(<HeaderBar {...defaultProps} onToggleTheme={onToggleTheme} isDark />)
    expect(
      screen.getByRole('button', { name: /switch to light mode/i }),
    ).toBeInTheDocument()
  })

  it('renders the cassidoo.co source link', () => {
    render(<HeaderBar {...defaultProps} />)
    const link = screen.getByRole('link', { name: /from cassidoo\.co/i })
    expect(link).toHaveAttribute('href', 'https://cassidoo.co/post/clustering-tiles/')
  })
})
