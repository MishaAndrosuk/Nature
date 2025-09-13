import { useState, useEffect } from 'react'
import { Fab, Zoom } from '@mui/material'
import { KeyboardArrowUp } from '@mui/icons-material'
import { motion, AnimatePresence } from 'framer-motion'

interface BackToTopProps {
  threshold?: number
}

export const BackToTop = ({ threshold = 300 }: BackToTopProps) => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.pageYOffset > threshold)
    }

    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [threshold])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.3 }}
          style={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            zIndex: 1000,
          }}
        >
          <Zoom in={isVisible}>
            <Fab
              color="primary"
              size="medium"
              onClick={scrollToTop}
              aria-label="Повернутися наверх"
              sx={{
                boxShadow: 3,
                '&:hover': {
                  boxShadow: 6,
                  transform: 'scale(1.1)',
                },
              }}
            >
              <KeyboardArrowUp />
            </Fab>
          </Zoom>
        </motion.div>
      )}
    </AnimatePresence>
  )
}