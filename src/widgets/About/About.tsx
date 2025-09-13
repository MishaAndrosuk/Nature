import { Box, Typography, Container, Grid, Card, CardContent } from '@mui/material'
import { Park, School, Groups, FavoriteOutlined } from '@mui/icons-material'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Section } from '@/shared/components'
import { OrbitCards } from '@/shared/components'
import { OrbitCard } from '@/shared/types'

const values = [
  {
    icon: <Park sx={{ fontSize: 48, color: 'primary.main' }} />,
    title: 'Екологічність',
    description: 'Ми піклуємося про навколишнє середовище та пропагуємо екологічно чисті рішення для кращого майбутнього.',
  },
  {
    icon: <School sx={{ fontSize: 48, color: 'primary.main' }} />,
    title: 'Освіта',
    description: 'Навчаємо людей важливості збереження природи через освітні програми та практичні заходи.',
  },
  {
    icon: <Groups sx={{ fontSize: 48, color: 'primary.main' }} />,
    title: 'Спільнота',
    description: 'Створюємо активну спільноту однодумців, які разом працюють над збереженням природи.',
  },
  {
    icon: <FavoriteOutlined sx={{ fontSize: 48, color: 'primary.main' }} />,
    title: 'Турбота',
    description: 'З любов\'ю та турботою ставимося до кожної живої істоти та природних ресурсів нашої планети.',
  },
]

const orbitCards: OrbitCard[] = [
  { id: '1', title: 'Ліси', image: '' },
  { id: '2', title: 'Річки', image: '' },
  { id: '3', title: 'Гори', image: '' },
  { id: '4', title: 'Океани', image: '' },
  { id: '5', title: 'Тварини', image: '' },
  { id: '6', title: 'Рослини', image: '' },
]

export const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  return (
    <Section id="about" ref={ref}>
      <Container maxWidth="lg">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.div variants={itemVariants}>
            <Box textAlign="center" mb={6}>
              <Typography
                variant="h2"
                component="h2"
                gutterBottom
                sx={{
                  fontSize: { xs: '2rem', md: '2.75rem' },
                  fontWeight: 600,
                  color: 'primary.dark',
                  mb: 2,
                }}
              >
                Про нас
              </Typography>
              <Typography
                variant="h5"
                color="text.secondary"
                sx={{
                  maxWidth: 800,
                  mx: 'auto',
                  fontSize: { xs: '1.1rem', md: '1.3rem' },
                  lineHeight: 1.6,
                }}
              >
                Nature SPA — це більше ніж просто проект. Це рух людей, які об'єднались 
                навколо спільної мети: зберегти красу та гармонію нашої планети для майбутніх поколінь.
              </Typography>
            </Box>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Box mb={8}>
              <OrbitCards
                items={orbitCards}
                radius={150}
                speed={0.3}
                autoRotate={true}
                pauseOnHover={true}
              />
            </Box>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Grid container spacing={4}>
              {values.map((value, index) => (
                <Grid item xs={12} md={6} key={index}>
                  <motion.div
                    whileHover={{ 
                      scale: 1.05,
                      transition: { duration: 0.2 }
                    }}
                  >
                    <Card
                      sx={{
                        height: '100%',
                        borderRadius: 3,
                        transition: 'all 0.3s ease',
                        border: '1px solid',
                        borderColor: 'divider',
                        '&:hover': {
                          borderColor: 'primary.main',
                          boxShadow: (theme) => `0 8px 32px ${theme.palette.primary.main}20`,
                        },
                      }}
                    >
                      <CardContent sx={{ p: 4, textAlign: 'center' }}>
                        <motion.div
                          whileHover={{ 
                            rotate: 360,
                            transition: { duration: 0.6 }
                          }}
                          style={{ display: 'inline-block', marginBottom: 16 }}
                        >
                          {value.icon}
                        </motion.div>
                        <Typography
                          variant="h5"
                          component="h3"
                          gutterBottom
                          sx={{ fontWeight: 600, color: 'primary.dark' }}
                        >
                          {value.title}
                        </Typography>
                        <Typography
                          variant="body1"
                          color="text.secondary"
                          sx={{ lineHeight: 1.7 }}
                        >
                          {value.description}
                        </Typography>
                      </CardContent>
                    </Card>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </motion.div>

          <motion.div
            variants={itemVariants}
            style={{ marginTop: 64 }}
          >
            <Box
              sx={{
                textAlign: 'center',
                p: 4,
                borderRadius: 3,
                background: 'linear-gradient(135deg, rgba(46, 125, 50, 0.1), rgba(139, 195, 74, 0.1))',
                border: '1px solid',
                borderColor: 'primary.light',
              }}
            >
              <Typography
                variant="h6"
                sx={{
                  fontStyle: 'italic',
                  color: 'primary.dark',
                  maxWidth: 600,
                  mx: 'auto',
                  lineHeight: 1.8,
                }}
              >
                \"Природа не поспішає, але все досягає своєї мети. 
                Ми теж віримо, що поступові, але свідомі дії можуть 
                змінити світ на краще.\"
              </Typography>
            </Box>
          </motion.div>
        </motion.div>
      </Container>
    </Section>
  )
}