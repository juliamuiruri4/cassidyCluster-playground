import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { TileGrid } from './TileGrid'

describe('TileGrid', () => {
  const defaultTiles = ['a', 'b', 'c', 'd', 'e']

  it('renders correct number of tiles', () => {
    render(<TileGrid tiles={defaultTiles} mode="letters" />)
    const buttons = screen.getAllByRole('button')
    expect(buttons).toHaveLength(5)
  })

  it('passes highlighted range via data-highlighted="true"', () => {
    render(
      <TileGrid
        tiles={defaultTiles}
        mode="letters"
        highlightedRange={[1, 3]}
      />
    )
    const buttons = screen.getAllByRole('button')
    expect(buttons[0]).not.toHaveAttribute('data-highlighted', 'true')
    expect(buttons[1]).toHaveAttribute('data-highlighted', 'true')
    expect(buttons[2]).toHaveAttribute('data-highlighted', 'true')
    expect(buttons[3]).toHaveAttribute('data-highlighted', 'true')
    expect(buttons[4]).not.toHaveAttribute('data-highlighted', 'true')
  })

  it('selection callback receives correct index', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(
      <TileGrid tiles={defaultTiles} mode="letters" onTileClick={onSelect} />
    )
    const buttons = screen.getAllByRole('button')
    await user.click(buttons[2])
    expect(onSelect).toHaveBeenCalledWith(2)
  })

  it('renders reversal arc element when reverseRange is valid', () => {
    const { container } = render(
      <TileGrid
        tiles={defaultTiles}
        mode="letters"
        reverseRange={[1, 4]}
      />
    )
    const arc = container.querySelector('[data-testid="reversal-arc"]')
    expect(arc).toBeInTheDocument()
  })

  it('does not render reversal arc when reverseRange is not provided', () => {
    const { container } = render(
      <TileGrid tiles={defaultTiles} mode="letters" />
    )
    const arc = container.querySelector('[data-testid="reversal-arc"]')
    expect(arc).not.toBeInTheDocument()
  })

  it('marks selected tile index', () => {
    render(
      <TileGrid tiles={defaultTiles} mode="letters" selectedIndex={2} />
    )
    const buttons = screen.getAllByRole('button')
    expect(buttons[2]).toHaveAttribute('data-selected', 'true')
    expect(buttons[0]).not.toHaveAttribute('data-selected', 'true')
  })

  it('disables tile buttons when disabled is true', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(
      <TileGrid
        tiles={defaultTiles}
        mode="letters"
        disabled
        onTileClick={onSelect}
      />
    )

    const buttons = screen.getAllByRole('button')
    expect(buttons[0]).toBeDisabled()
    await user.click(buttons[0])
    expect(onSelect).not.toHaveBeenCalled()
  })
})
