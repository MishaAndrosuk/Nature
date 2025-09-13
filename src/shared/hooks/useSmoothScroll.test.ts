import { renderHook } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useSmoothScroll } from './useSmoothScroll'

// Mock DOM methods
const mockScrollTo = vi.fn()
const mockGetElementById = vi.fn()

Object.defineProperty(window, 'scrollTo', {
  value: mockScrollTo,
  writable: true,
})

Object.defineProperty(document, 'getElementById', {
  value: mockGetElementById,
  writable: true,
})

describe('useSmoothScroll', () => {
  beforeEach(() => {
    mockScrollTo.mockClear()
    mockGetElementById.mockClear()
  })

  it('should scroll to element with default offset', () => {
    const mockElement = {
      offsetTop: 500,
    }
    mockGetElementById.mockReturnValue(mockElement)

    const { result } = renderHook(() => useSmoothScroll())
    
    result.current.scrollToElement('test-element')
    
    expect(mockGetElementById).toHaveBeenCalledWith('test-element')
    expect(mockScrollTo).toHaveBeenCalledWith({
      top: 500,
      behavior: 'smooth',
    })
  })

  it('should scroll to element with custom offset', () => {
    const mockElement = {
      offsetTop: 500,
    }
    mockGetElementById.mockReturnValue(mockElement)

    const { result } = renderHook(() => useSmoothScroll({ offset: 100 }))
    
    result.current.scrollToElement('test-element')
    
    expect(mockScrollTo).toHaveBeenCalledWith({
      top: 400, // 500 - 100
      behavior: 'smooth',
    })
  })

  it('should not scroll if element not found', () => {
    mockGetElementById.mockReturnValue(null)

    const { result } = renderHook(() => useSmoothScroll())
    
    result.current.scrollToElement('non-existent-element')
    
    expect(mockGetElementById).toHaveBeenCalledWith('non-existent-element')
    expect(mockScrollTo).not.toHaveBeenCalled()
  })

  it('should scroll to top', () => {
    const { result } = renderHook(() => useSmoothScroll())
    
    result.current.scrollToTop()
    
    expect(mockScrollTo).toHaveBeenCalledWith({
      top: 0,
      behavior: 'smooth',
    })
  })

  it('should use custom behavior', () => {
    const mockElement = {
      offsetTop: 500,
    }
    mockGetElementById.mockReturnValue(mockElement)

    const { result } = renderHook(() => useSmoothScroll({ behavior: 'instant' }))
    
    result.current.scrollToElement('test-element')
    
    expect(mockScrollTo).toHaveBeenCalledWith({
      top: 500,
      behavior: 'instant',
    })
  })
})