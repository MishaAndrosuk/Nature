import { useCallback } from 'react'

interface SmoothScrollOptions {
  offset?: number
  behavior?: ScrollBehavior
}

export const useSmoothScroll = (options: SmoothScrollOptions = {}) => {
  const { offset = 0, behavior = 'smooth' } = options

  const scrollToElement = useCallback(
    (elementId: string) => {
      const element = document.getElementById(elementId)
      if (!element) return

      const targetPosition = element.offsetTop - offset

      window.scrollTo({
        top: targetPosition,
        behavior,
      })
    },
    [offset, behavior]
  )

  const scrollToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior,
    })
  }, [behavior])

  return {
    scrollToElement,
    scrollToTop,
  }
}