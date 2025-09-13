import { useEffect, useState } from 'react'

interface UseScrollSpyOptions {
  offset?: number
}

export const useScrollSpy = (
  sectionIds: string[],
  options: UseScrollSpyOptions = {}
) => {
  const { offset = 100 } = options
  const [activeSection, setActiveSection] = useState<string>('')

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + offset

      const sections = sectionIds
        .map((id) => {
          const element = document.getElementById(id)
          if (!element) return null

          return {
            id,
            offsetTop: element.offsetTop,
            offsetBottom: element.offsetTop + element.offsetHeight,
          }
        })
        .filter(Boolean)
        .sort((a, b) => a!.offsetTop - b!.offsetTop)

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i]!
        if (scrollY >= section.offsetTop) {
          setActiveSection(section.id)
          break
        }
      }
    }

    handleScroll() // Initial call
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [sectionIds, offset])

  return activeSection
}