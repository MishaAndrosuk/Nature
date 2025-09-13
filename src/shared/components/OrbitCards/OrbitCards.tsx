import { useState, useEffect, useRef } from 'react'
import { Box, Card, CardContent, Typography, useTheme } from '@mui/material'
import { motion, useAnimationFrame, useMotionValue } from 'framer-motion'
import { OrbitCard } from '@/shared/types'

interface OrbitCardsProps {
  items: OrbitCard[]
  radius?: number
  speed?: number
  autoRotate?: boolean
  pauseOnHover?: boolean
}

export const OrbitCards = ({
  items,
  radius = 200,
  speed = 0.5,
  autoRotate = true,
  pauseOnHover = true,
}: OrbitCardsProps) => {
  const theme = useTheme()
  const [isPaused, setIsPaused] = useState(false)
  const [dimensions, setDimensions] = useState({ width: radius * 2.5, height: radius * 2.5 })
  const containerRef = useRef<HTMLDivElement>(null)
  const rotationValue = useMotionValue(0)

  useEffect(() => {
    const updateDimensions = () => {
      const containerWidth = containerRef.current?.offsetWidth || radius * 2.5
      const adjustedRadius = Math.min(radius, containerWidth / 3)
      setDimensions({
        width: adjustedRadius * 2.5,
        height: adjustedRadius * 2.5,
      })
    }

    updateDimensions()
    window.addEventListener('resize', updateDimensions)
    return () => window.removeEventListener('resize', updateDimensions)
  }, [radius])

  useAnimationFrame(() => {
    if (autoRotate && !isPaused) {
      rotationValue.set(rotationValue.get() + speed)
    }
  })

  const getCardPosition = (index: number) => {
    const angle = (360 / items.length) * index
    const adjustedRadius = Math.min(radius, dimensions.width / 3)
    const x = Math.cos((angle * Math.PI) / 180) * adjustedRadius
    const y = Math.sin((angle * Math.PI) / 180) * adjustedRadius

    return { x, y, angle }
  }

  return (
    <Box
      ref={containerRef}
      sx={{
        position: 'relative',
        width: '100%',
        height: dimensions.height,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        my: 4,
      }}
      onMouseEnter={() => pauseOnHover && setIsPaused(true)}
      onMouseLeave={() => pauseOnHover && setIsPaused(false)}
    >
      {items.map((item, index) => {
        const { x, y } = getCardPosition(index)

        return (
          <motion.div
            key={item.id}
            style={{
              position: 'absolute',
              rotateZ: rotationValue,
            }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.5,
              delay: index * 0.1,
              ease: 'easeOut',
            }}
          >
            <motion.div
              style={{
                x,
                y,
                rotateZ: rotationValue.get() * -1,
              }}
              whileHover={{
                scale: 1.1,
                zIndex: 10,
              }}
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 20,
              }}
            >
              <Card
                sx={{
                  width: 120,
                  height: 120,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: item.link ? 'pointer' : 'default',
                  background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                  color: theme.palette.primary.contrastText,
                  boxShadow: theme.shadows[4],
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    boxShadow: theme.shadows[8],
                  },
                }}
                onClick={() => item.link && window.open(item.link, '_blank')}
              >
                <CardContent
                  sx={{
                    textAlign: 'center',
                    p: 2,
                    '&:last-child': { pb: 2 },
                  }}
                >
                  <Typography
                    variant="caption"
                    component="div"
                    sx={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      textAlign: 'center',
                    }}
                  >
                    {item.title}
                  </Typography>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        )
      })}
    </Box>
  )
}