import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { TileItem } from './TileItem'

describe('TileItem', () => {
  it('numbers mode renders value as text', () => {
    render(<TileItem value="7" mode="numbers" index={0} />)
    expect(screen.getByText('7')).toBeInTheDocument()
  })

  it('letters mode renders value as text', () => {
    render(<TileItem value="a" mode="letters" index={0} />)
    expect(screen.getByText('a')).toBeInTheDocument()
  })

  it('colors mode renders accessible color tile with aria-label', () => {
    render(<TileItem value="red" mode="colors" index={0} />)
    const tile = screen.getByRole('button')
    expect(tile).toHaveAttribute('aria-label', expect.stringContaining('red'))
  })

  it('color tiles include a non-color symbol for colorblind users', () => {
    render(<TileItem value="red" mode="colors" index={0} />)
    // Red → circle ●
    expect(screen.getByText('●')).toBeInTheDocument()
  })

  it('renders correct symbols for each color', () => {
    const { rerender } = render(<TileItem value="blue" mode="colors" index={0} />)
    expect(screen.getByText('■')).toBeInTheDocument()

    rerender(<TileItem value="green" mode="colors" index={0} />)
    expect(screen.getByText('▲')).toBeInTheDocument()

    rerender(<TileItem value="yellow" mode="colors" index={0} />)
    expect(screen.getByText('◆')).toBeInTheDocument()

    rerender(<TileItem value="orange" mode="colors" index={0} />)
    expect(screen.getByText('★')).toBeInTheDocument()

    rerender(<TileItem value="purple" mode="colors" index={0} />)
    expect(screen.getByText('⬡')).toBeInTheDocument()
  })

  it('selected state is represented with data-selected attribute', () => {
    render(<TileItem value="a" mode="letters" index={0} selected />)
    const tile = screen.getByRole('button')
    expect(tile).toHaveAttribute('data-selected', 'true')
  })

  it('highlighted state is represented with data-highlighted attribute', () => {
    render(<TileItem value="a" mode="letters" index={0} highlighted />)
    const tile = screen.getByRole('button')
    expect(tile).toHaveAttribute('data-highlighted', 'true')
  })

  it('sandbox state is represented with data-sandbox attribute', () => {
    render(<TileItem value="a" mode="letters" index={0} sandbox />)
    const tile = screen.getByRole('button')
    expect(tile).toHaveAttribute('data-sandbox', 'true')
  })

  it('renders as a button with proper keyboard accessibility', () => {
    const onClick = vi.fn()
    render(<TileItem value="a" mode="letters" index={0} onClick={onClick} />)
    const tile = screen.getByRole('button')
    expect(tile).toBeInTheDocument()
  })

  it('calls onClick with index when clicked', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(<TileItem value="a" mode="letters" index={3} onClick={onClick} />)
    await user.click(screen.getByRole('button'))
    expect(onClick).toHaveBeenCalledWith(3)
  })
})
