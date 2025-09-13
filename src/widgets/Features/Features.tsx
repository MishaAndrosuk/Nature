import { useRef } from 'react'
import { Box, Typography, Container, Grid, Card, CardContent, Chip } from '@mui/material'
import { 
  CheckCircle, 
  Park, 
  School, 
  Diversity3,
  Campaign,
  Forest,
  WaterDrop
} from '@mui/icons-material'
import { motion, useInView } from 'framer-motion'
import { Section } from '@/shared/components'
import { FeatureItem } from '@/shared/types'

const features: FeatureItem[] = [
  {
    id: '1',
    title: 'Екологічна свідомість',
    description: 'Пропагуємо використання відновлюваних джерел енергії та зменшення викидів CO2.',
    icon: <Park sx={{ fontSize: 40 }} />,
  },
  {
    id: '2',
    title: 'Освітні програми',
    description: 'Проводимо семінари, вебінари та майстер-класи з екологічної грамотності.',
    icon: <School sx={{ fontSize: 40 }} />,
  },
  {
    id: '3',
    title: 'Збереження біорізноманіття',
    description: 'Підтримуємо проекти захисту рідкісних видів рослин і тварин.',
    icon: <Diversity3 sx={{ fontSize: 40 }} />,
  },
  {
    id: '4',
    title: 'Екологічна активність',
    description: 'Організовуємо волонтерські заходи з очищення природних територій.',
    icon: <Campaign sx={{ fontSize: 40 }} />,
  },
  {
    id: '5',
    title: 'Лісовідновлення',
    description: 'Участь у програмах посадки дерев та відновлення лісових масивів.',
    icon: <Forest sx={{ fontSize: 40 }} />,
  },
  {
    id: '6',
    title: 'Охорона водних ресурсів',
    description: 'Моніторинг якості води та захист водойм від забруднення.',
    icon: <WaterDrop sx={{ fontSize: 40 }} />,
  },
]

export const Features = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  return (
    <Section id="features" ref={ref}>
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
                Наші особливості
              </Typography>
              <Typography
                variant="h6"
                color="text.secondary"
                sx={{
                  maxWidth: 700,
                  mx: 'auto',
                  fontSize: { xs: '1rem', md: '1.1rem' },
                  lineHeight: 1.6,
                  mb: 3,
                }}
              >
                Ми працюємо над створенням кращого майбутнього через конкретні дії 
                та ініціативи, спрямовані на збереження природи
              </Typography>
              <Chip
                icon={<CheckCircle />}
                label="Усі наші ініціативи перевірені та ефективні"
                color="primary"
                variant="outlined"
              />
            </Box>
          </motion.div>

          <Grid container spacing={4}>
            {features.map((feature) => (
              <Grid item xs={12} md={6} lg={4} key={feature.id}>
                <motion.div
                  variants={itemVariants}
                  whileHover={{ 
                    scale: 1.03,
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
                      position: 'relative',
                      overflow: 'hidden',
                      '&:hover': {
                        borderColor: 'primary.main',
                        boxShadow: (theme) => `0 12px 40px ${theme.palette.primary.main}15`,
                        '& .feature-icon': {
                          transform: 'scale(1.1) rotate(5deg)',
                        },
                        '& .feature-check': {
                          opacity: 1,
                          transform: 'translate(-50%, -50%) scale(1)',
                        },
                      },
                    }}
                  >
                    <CardContent sx={{ p: 4, position: 'relative' }}>
                      <Box display="flex" alignItems="center" mb={3}>
                        <Box
                          className="feature-icon"
                          sx={{
                            color: 'primary.main',
                            transition: 'transform 0.3s ease',
                            mr: 2,
                          }}
                        >
                          {feature.icon}
                        </Box>
                        <Typography
                          variant="h6"
                          component="h3"
                          sx={{ 
                            fontWeight: 600,
                            color: 'primary.dark',
                            flex: 1,
                          }}
                        >
                          {feature.title}
                        </Typography>
                      </Box>
                      
                      <Typography
                        variant="body1"
                        color="text.secondary"
                        sx={{ 
                          lineHeight: 1.7,
                          fontSize: '0.95rem',
                        }}
                      >
                        {feature.description}
                      </Typography>

                      {/* Animated check mark on hover */}
                      <CheckCircle
                        className="feature-check"
                        sx={{
                          position: 'absolute',
                          top: '50%',
                          left: '50%',
                          transform: 'translate(-50%, -50%) scale(0)',
                          opacity: 0,
                          fontSize: 80,
                          color: 'success.light',
                          transition: 'all 0.3s ease',
                          pointerEvents: 'none',
                          zIndex: 0,
                        }}
                      />
                    </CardContent>

                    {/* Decorative corner */}
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 0,
                        right: 0,
                        width: 60,
                        height: 60,
                        background: 'linear-gradient(135deg, transparent 50%, rgba(46, 125, 50, 0.1) 50%)',
                        '&::after': {
                          content: '""',
                          position: 'absolute',
                          top: 8,
                          right: 8,
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          backgroundColor: 'primary.light',
                        },
                      }}
                    />
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>

          <motion.div
            variants={itemVariants}
            style={{ marginTop: 64 }}
          >
            <Box
              sx={{
                textAlign: 'center',
                p: 4,
                borderRadius: 3,
                background: 'linear-gradient(135deg, rgba(76, 175, 80, 0.1), rgba(129, 199, 132, 0.1))',
                border: '2px solid',
                borderColor: 'success.light',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <CheckCircle 
                sx={{ 
                  fontSize: 48, 
                  color: 'success.main', 
                  mb: 2 
                }} 
              />
              <Typography
                variant="h5"
                component="h3"
                gutterBottom
                sx={{
                  fontWeight: 600,
                  color: 'primary.dark',
                }}
              >
                Приєднуйтесь до нас!
              </Typography>
              <Typography
                variant="body1"
                color="text.secondary"
                sx={{
                  maxWidth: 600,
                  mx: 'auto',
                  lineHeight: 1.7,
                }}
              >
                Разом ми можемо зробити більше для збереження нашої планети. 
                Кожна людина може внести свій вклад у створення екологічно чистого майбутнього.
              </Typography>

              {/* Animated background elements */}
              {[...Array(5)].map((_, index) => (
                <motion.div
                  key={index}
                  style={{
                    position: 'absolute',
                    width: 20,
                    height: 20,
                    borderRadius: '50%',
                    backgroundColor: '#4caf5020',
                    top: `${20 + index * 15}%`,
                    left: `${10 + index * 20}%`,
                  }}
                  animate={{
                    y: [0, -10, 0],
                    opacity: [0.3, 0.7, 0.3],
                  }}
                  transition={{
                    duration: 3 + index,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </Box>
          </motion.div>
        </motion.div>
      </Container>
    </Section>
  )
}