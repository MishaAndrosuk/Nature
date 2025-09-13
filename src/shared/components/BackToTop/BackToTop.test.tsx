import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { BackToTop } from './BackToTop'

// Mock window.scrollTo
const mockScrollTo = vi.fn()
Object.defineProperty(window, 'scrollTo', {
  value: mockScrollTo,
  writable: true,
})

// Mock window.pageYOffset
Object.defineProperty(window, 'pageYOffset', {
  value: 0,
  writable: true,
})

describe('BackToTop', () => {
  beforeEach(() => {
    mockScrollTo.mockClear()
  })

  afterEach(() => {
    // Reset pageYOffset
    Object.defineProperty(window, 'pageYOffset', {
      value: 0,
      writable: true,
    })
  })

  it('should not be visible when page is at top', () => {
    render(<BackToTop threshold={300} />)
    
    const button = screen.queryByRole('button')
    expect(button).not.toBeInTheDocument()
  })

  it('should be visible when scrolled past threshold', () => {
    render(<BackToTop threshold={300} />)
    
    // Mock scroll position
    Object.defineProperty(window, 'pageYOffset', {
      value: 400,
      writable: true,
    })
    
    // Trigger scroll event
    fireEvent.scroll(window)
    
    const button = screen.getByRole('button', { name: /повернутися наверх/i })
    expect(button).toBeInTheDocument()
  })

  it('should scroll to top when clicked', () => {
    render(<BackToTop threshold={300} />)
    
    // Mock scroll position to show button
    Object.defineProperty(window, 'pageYOffset', {
      value: 400,
      writable: true,
    })
    
    fireEvent.scroll(window)
    
    const button = screen.getByRole('button', { name: /повернутися наверх/i })
    fireEvent.click(button)
    
    expect(mockScrollTo).toHaveBeenCalledWith({
      top: 0,
      behavior: 'smooth',
    })
  })

  it('should use custom threshold', () => {
    render(<BackToTop threshold={100} />)
    
    // Scroll just past the custom threshold
    Object.defineProperty(window, 'pageYOffset', {
      value: 150,
      writable: true,
    })
    
    fireEvent.scroll(window)
    
    const button = screen.getByRole('button', { name: /повернутися наверх/i })
    expect(button).toBeInTheDocument()
  })
})