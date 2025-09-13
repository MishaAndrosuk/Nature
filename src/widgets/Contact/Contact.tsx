import { useState, useRef, FormEvent } from 'react'
import {
  Box,
  Typography,
  Container,
  Grid,
  TextField,
  Button,
  Card,
  CardContent,
  Alert,
  Snackbar,
} from '@mui/material'
import { Send, Person, Message } from '@mui/icons-material'
import { motion, useInView } from 'framer-motion'
import { Section } from '@/shared/components'
import { ContactForm as ContactFormType } from '@/shared/types'

export const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [formData, setFormData] = useState<ContactFormType>({
    name: '',
    message: '',
  })
  const [errors, setErrors] = useState<Partial<ContactFormType>>({})
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const validateForm = (): boolean => {
    const newErrors: Partial<ContactFormType> = {}

    if (formData.name.length < 2) {
      newErrors.name = 'Ім\'я повинно містити мінімум 2 символи'
    }
    if (formData.name.length > 50) {
      newErrors.name = 'Ім\'я не може містити більше 50 символів'
    }
    if (formData.message.length < 10) {
      newErrors.message = 'Повідомлення повинно містити мінімум 10 символів'
    }
    if (formData.message.length > 500) {
      newErrors.message = 'Повідомлення не може містити більше 500 символів'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (field: keyof ContactFormType, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }))
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: undefined,
      }))
    }
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)
    setSubmitError('')

    try {
      // Імітація відправки (просто логування)
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      console.log('Повідомлення отримано:', formData)
      
      setSubmitSuccess(true)
      setFormData({ name: '', message: '' })
    } catch {
      setSubmitError('Помилка при відправці повідомлення. Спробуйте ще раз.')
    } finally {
      setIsSubmitting(false)
    }
  }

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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  return (
    <Section 
      id="contact" 
      ref={ref}
      sx={{ 
        background: 'linear-gradient(180deg, rgba(232, 245, 232, 0.2) 0%, rgba(255, 255, 255, 0.8) 100%)'
      }}
    >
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
                Зв'яжіться з нами
              </Typography>
              <Typography
                variant="h6"
                color="text.secondary"
                sx={{
                  maxWidth: 600,
                  mx: 'auto',
                  fontSize: { xs: '1rem', md: '1.1rem' },
                  lineHeight: 1.6,
                }}
              >
                Маєте питання або пропозиції? Напишіть нам повідомлення і ми обов'язково відповімо!
              </Typography>
            </Box>
          </motion.div>

          <Grid container spacing={6} justifyContent="center">
            <Grid item xs={12} md={8}>
              <motion.div variants={itemVariants}>
                <Card
                  sx={{
                    borderRadius: 3,
                    boxShadow: (theme) => theme.shadows[8],
                    border: '1px solid',
                    borderColor: 'divider',
                  }}
                >
                  <CardContent sx={{ p: 4 }}>
                    <Box display="flex" alignItems="center" mb={3}>
                      <Send sx={{ fontSize: 32, color: 'primary.main', mr: 2 }} />
                      <Typography variant="h5" component="h3" fontWeight={600}>
                        Надішліть повідомлення
                      </Typography>
                    </Box>

                    <Box component="form" onSubmit={onSubmit} noValidate>
                      <TextField
                        fullWidth
                        label="Ім'я"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        error={!!errors.name}
                        helperText={errors.name}
                        sx={{ mb: 3 }}
                        InputProps={{
                          startAdornment: (
                            <Person sx={{ color: 'action.active', mr: 1 }} />
                          ),
                        }}
                      />

                      <TextField
                        fullWidth
                        label="Повідомлення"
                        multiline
                        rows={6}
                        value={formData.message}
                        onChange={(e) => handleInputChange('message', e.target.value)}
                        error={!!errors.message}
                        helperText={errors.message}
                        sx={{ mb: 3 }}
                        InputProps={{
                          startAdornment: (
                            <Box sx={{ alignSelf: 'flex-start', mt: 1 }}>
                              <Message sx={{ color: 'action.active', mr: 1 }} />
                            </Box>
                          ),
                        }}
                      />

                      {submitError && (
                        <Alert severity="error" sx={{ mb: 3 }}>
                          {submitError}
                        </Alert>
                      )}

                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Button
                          type="submit"
                          fullWidth
                          variant="contained"
                          size="large"
                          disabled={isSubmitting}
                          startIcon={<Send />}
                          sx={{
                            py: 1.5,
                            borderRadius: 2,
                            background: 'linear-gradient(45deg, #2e7d32, #4caf50)',
                            '&:hover': {
                              background: 'linear-gradient(45deg, #1b5e20, #2e7d32)',
                            },
                          }}
                        >
                          {isSubmitting ? 'Надсилання...' : 'Надіслати повідомлення'}
                        </Button>
                      </motion.div>
                    </Box>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          </Grid>

          <motion.div
            variants={itemVariants}
            style={{ marginTop: 64 }}
          >
            <Box textAlign="center">
              <Typography variant="h5" component="h3" gutterBottom fontWeight={600}>
                Інші способи зв'язку
              </Typography>
              
              <Grid container spacing={3} sx={{ mt: 2 }} justifyContent="center">
                {[
                  { icon: '📧', title: 'Email', value: 'info@naturespa.example' },
                  { icon: '📱', title: 'Телефон', value: '+380 99 111 22 33' },
                  { icon: '📍', title: 'Адреса', value: 'Київ, Україна' },
                ].map((contact, index) => (
                  <Grid item xs={12} sm={4} key={index}>
                    <motion.div
                      variants={itemVariants}
                    >
                      <Card
                        sx={{
                          p: 3,
                          textAlign: 'center',
                          borderRadius: 2,
                          background: 'linear-gradient(135deg, rgba(46, 125, 50, 0.05), rgba(139, 195, 74, 0.05))',
                          border: '1px solid',
                          borderColor: 'primary.light',
                        }}
                      >
                        <Typography variant="h4" sx={{ mb: 1 }}>
                          {contact.icon}
                        </Typography>
                        <Typography variant="h6" color="primary.dark" gutterBottom>
                          {contact.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {contact.value}
                        </Typography>
                      </Card>
                    </motion.div>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </motion.div>
        </motion.div>
      </Container>

      {/* Success Snackbar */}
      <Snackbar
        open={submitSuccess}
        autoHideDuration={6000}
        onClose={() => setSubmitSuccess(false)}
      >
        <Alert
          onClose={() => setSubmitSuccess(false)}
          severity="success"
          sx={{ width: '100%' }}
        >
          Дякуємо за повідомлення! Ми отримали ваше звернення.
        </Alert>
      </Snackbar>
    </Section>
  )
}