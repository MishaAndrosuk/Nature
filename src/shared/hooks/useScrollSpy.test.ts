import { renderHook } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useScrollSpy } from './useScrollSpy'

// Mock DOM methods
const mockGetElementById = vi.fn()
Object.defineProperty(document, 'getElementById', {
  value: mockGetElementById,
  writable: true,
})

// Mock window properties
Object.defineProperty(window, 'scrollY', {
  value: 0,
  writable: true,
})

describe('useScrollSpy', () => {
  beforeEach(() => {
    mockGetElementById.mockClear()
    Object.defineProperty(window, 'scrollY', {
      value: 0,
      writable: true,
    })
  })

  it('should return empty string initially', () => {
    const sectionIds = ['section1', 'section2', 'section3']
    mockGetElementById.mockReturnValue(null)

    const { result } = renderHook(() => useScrollSpy(sectionIds))
    
    expect(result.current).toBe('')
  })

  it('should detect active section based on scroll position', () => {
    const sectionIds = ['section1', 'section2', 'section3']
    
    const mockSections = {
      section1: { offsetTop: 0, offsetHeight: 500 },
      section2: { offsetTop: 500, offsetHeight: 500 },
      section3: { offsetTop: 1000, offsetHeight: 500 },
    }
    
    mockGetElementById.mockImplementation((id) => mockSections[id as keyof typeof mockSections] || null)
    
    // Scroll to section2 area
    Object.defineProperty(window, 'scrollY', {
      value: 600,
      writable: true,
    })

    const { result } = renderHook(() => useScrollSpy(sectionIds))
    
    // Trigger scroll event
    window.dispatchEvent(new Event('scroll'))
    
    expect(result.current).toBe('section2')
  })

  it('should use custom offset', () => {
    const sectionIds = ['section1', 'section2']
    
    const mockSections = {
      section1: { offsetTop: 0, offsetHeight: 500 },
      section2: { offsetTop: 500, offsetHeight: 500 },
    }
    
    mockGetElementById.mockImplementation((id) => mockSections[id as keyof typeof mockSections] || null)
    
    // With custom offset of 200, section2 should be active at scroll position 300
    Object.defineProperty(window, 'scrollY', {
      value: 300,
      writable: true,
    })

    const { result } = renderHook(() => useScrollSpy(sectionIds, { offset: 200 }))
    
    window.dispatchEvent(new Event('scroll'))
    
    expect(result.current).toBe('section2')
  })

  it('should handle non-existent elements', () => {
    const sectionIds = ['section1', 'non-existent', 'section2']
    
    const mockSections = {
      section1: { offsetTop: 0, offsetHeight: 500 },
      section2: { offsetTop: 500, offsetHeight: 500 },
    }
    
    mockGetElementById.mockImplementation((id) => {
      if (id === 'non-existent') return null
      return mockSections[id as keyof typeof mockSections] || null
    })
    
    Object.defineProperty(window, 'scrollY', {
      value: 600,
      writable: true,
    })

    const { result } = renderHook(() => useScrollSpy(sectionIds))
    
    window.dispatchEvent(new Event('scroll'))
    
    expect(result.current).toBe('section2')
  })
})