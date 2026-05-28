import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { CodeViewer } from './CodeViewer'

describe('CodeViewer', () => {
  const defaultProps = {
    isOpen: true,
    onClose: vi.fn(),
    highlightedLines: [37, 38] as number[],
    codeBranch: 'bridging-span' as const,
  }

  it('renders cassidyCluster source code', () => {
    render(<CodeViewer {...defaultProps} />)
    expect(screen.getByText(/cassidyCluster/)).toBeInTheDocument()
  })

  it('highlighted line numbers get a highlighted data attribute', () => {
    const { container } = render(<CodeViewer {...defaultProps} highlightedLines={[5]} />)
    const highlightedLine = container.querySelector('[data-line-number="5"][data-highlighted="true"]')
    expect(highlightedLine).toBeInTheDocument()
  })

  it('non-highlighted lines do not have data-highlighted', () => {
    const { container } = render(<CodeViewer {...defaultProps} highlightedLines={[5]} />)
    const normalLine = container.querySelector('[data-line-number="3"]')
    expect(normalLine).not.toHaveAttribute('data-highlighted', 'true')
  })

  it('distinguishes bridging-span code branch with data attribute', () => {
    const { container } = render(
      <CodeViewer {...defaultProps} codeBranch="bridging-span" highlightedLines={[5]} />
    )
    const line = container.querySelector('[data-line-number="5"]')
    expect(line).toHaveAttribute('data-code-branch', 'bridging-span')
  })

  it('distinguishes tail-cluster code branch with data attribute', () => {
    const { container } = render(
      <CodeViewer {...defaultProps} codeBranch="tail-cluster" highlightedLines={[5]} />
    )
    const line = container.querySelector('[data-line-number="5"]')
    expect(line).toHaveAttribute('data-code-branch', 'tail-cluster')
  })

  it('has role="dialog" and aria-modal="true"', () => {
    render(<CodeViewer {...defaultProps} />)
    const dialog = screen.getByRole('dialog')
    expect(dialog).toHaveAttribute('aria-modal', 'true')
  })

  it('close button calls onClose', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    render(<CodeViewer {...defaultProps} onClose={onClose} />)
    await user.click(screen.getByRole('button', { name: /close/i }))
    expect(onClose).toHaveBeenCalled()
  })

  it('Escape key calls onClose', () => {
    const onClose = vi.fn()
    render(<CodeViewer {...defaultProps} onClose={onClose} />)
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' })
    expect(onClose).toHaveBeenCalled()
  })

  it('does not render when isOpen is false', () => {
    render(<CodeViewer {...defaultProps} isOpen={false} />)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})
