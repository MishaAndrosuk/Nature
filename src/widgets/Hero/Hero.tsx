import { Box, Typography, Button, Container, useTheme } from '@mui/material'
import { KeyboardArrowDown, Explore } from '@mui/icons-material'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useSmoothScroll } from '@/shared/hooks'

export const Hero = () => {
  const { scrollToElement } = useSmoothScroll({ offset: 80 })
  const { scrollYProgress } = useScroll()
  const theme = useTheme()
  
  const y = useTransform(scrollYProgress, [0, 1], [0, -200])
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0])

  return (
    <Box
      id="hero"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        background: theme.palette.mode === 'dark'
          ? 'linear-gradient(135deg, #0d1b0f 0%, #1a2e1d 50%, #263529 100%)'
          : 'linear-gradient(135deg, #e8f5e8 0%, #c8e6c9 50%, #a5d6a7 100%)',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: theme.palette.mode === 'dark'
            ? 'radial-gradient(circle at 20% 80%, rgba(76, 175, 80, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(129, 199, 132, 0.1) 0%, transparent 50%)'
            : 'radial-gradient(circle at 20% 80%, rgba(46, 125, 50, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(139, 195, 74, 0.1) 0%, transparent 50%)',
          zIndex: 1,
        },
      }}
    >
      <Container 
        maxWidth="lg"
        sx={{ position: 'relative', zIndex: 2 }}
      >
        <motion.div
          style={{ y, opacity }}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <Box
            sx={{
              textAlign: { xs: 'center', md: 'left' },
              maxWidth: { md: '50%' },
              mb: 4,
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Typography
                variant="h1"
                component="h1"
                sx={{
                  fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4.5rem' },
                  fontWeight: 700,
                  background: theme.palette.mode === 'dark'
                    ? 'linear-gradient(45deg, #a5d6a7, #81c784, #66bb6a)'
                    : 'linear-gradient(45deg, #1b5e20, #2e7d32, #4caf50)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  mb: 3,
                  lineHeight: 1.2,
                }}
              >
                Природа —{' '}
                <motion.span
                  animate={{ 
                    color: theme.palette.mode === 'dark'
                      ? ['#a5d6a7', '#81c784', '#66bb6a', '#81c784', '#a5d6a7']
                      : ['#1b5e20', '#2e7d32', '#4caf50', '#2e7d32', '#1b5e20']
                  }}
                  transition={{ 
                    duration: 4, 
                    repeat: Infinity, 
                    repeatType: 'reverse' 
                  }}
                >
                  наш дім
                </motion.span>
              </Typography>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Typography
                variant="h5"
                component="p"
                sx={{
                  color: 'text.secondary',
                  mb: 4,
                  fontSize: { xs: '1.1rem', md: '1.3rem' },
                  fontWeight: 400,
                  lineHeight: 1.6,
                }}
              >
                Відкрийте для себе красу та гармонію природи. 
                Приєднуйтесь до нашої спільноти, яка цінує екологічність, 
                сталість та освітній підхід до збереження навколишнього середовища.
              </Typography>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <Button
                variant="contained"
                size="large"
                startIcon={<Explore />}
                onClick={() => scrollToElement('about')}
                sx={{
                  py: 1.5,
                  px: 4,
                  fontSize: '1.1rem',
                  borderRadius: 3,
                  textTransform: 'none',
                  background: 'linear-gradient(45deg, #2e7d32, #4caf50)',
                  boxShadow: '0 4px 20px rgba(46, 125, 50, 0.3)',
                  '&:hover': {
                    background: 'linear-gradient(45deg, #1b5e20, #2e7d32)',
                    boxShadow: '0 6px 25px rgba(46, 125, 50, 0.4)',
                    transform: 'translateY(-2px)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                Дізнатись більше
              </Button>
            </motion.div>
          </Box>
        </motion.div>
      </Container>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        style={{
          position: 'absolute',
          bottom: 30,
          left: '50%',
          transform: 'translateX(-50%)',
          cursor: 'pointer',
          zIndex: 3,
        }}
        onClick={() => scrollToElement('about')}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <KeyboardArrowDown
            sx={{
              fontSize: 48,
              color: 'primary.main',
              opacity: 0.7,
              '&:hover': {
                opacity: 1,
              },
              transition: 'opacity 0.3s ease',
            }}
          />
        </motion.div>
      </motion.div>

      {/* Floating elements */}
      {[...Array(6)].map((_, index) => (
        <motion.div
          key={index}
          style={{
            position: 'absolute',
            width: Math.random() * 100 + 50,
            height: Math.random() * 100 + 50,
            borderRadius: '50%',
            background: `radial-gradient(circle, rgba(76, 175, 80, ${Math.random() * 0.3 + 0.1}) 0%, transparent 70%)`,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            zIndex: 1,
          }}
          animate={{
            x: [0, Math.random() * 100 - 50],
            y: [0, Math.random() * 100 - 50],
            scale: [1, Math.random() + 0.5, 1],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'linear',
          }}
        />
      ))}
    </Box>
  )
}