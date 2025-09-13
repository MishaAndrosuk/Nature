import { Box, Typography, Container, Grid, IconButton, Divider, Link } from '@mui/material'
import { 
  Telegram, 
  Instagram, 
  Email, 
  Phone, 
  Park, 
  Favorite
} from '@mui/icons-material'
import { motion } from 'framer-motion'
import { ThemeToggle } from '@/features/theme/toggle'
import { useSmoothScroll } from '@/shared/hooks'
import { SocialLink } from '@/shared/types'

const socialLinks: SocialLink[] = [
  {
    id: 'telegram',
    label: 'Telegram',
    href: 'https://t.me/@qwichsj',
    icon: <Telegram />,
  },
  {
    id: 'instagram',
    label: 'Instagram', 
    href: 'https://instagram.com/_m_i_sh_a__',
    icon: <Instagram />,
  },
  {
    id: 'email',
    label: 'Email',
    href: 'mailto:androsukmisa3@gmail.com',
    icon: <Email />,
  },
  {
    id: 'phone',
    label: 'Телефон',
    href: 'tel:+380991112233',
    icon: <Phone />,
  },
]

export const Footer = () => {
  const { scrollToElement } = useSmoothScroll({ offset: 80 })

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: (theme) => 
          theme.palette.mode === 'dark' 
            ? '#1a2e1d' 
            : '#f8f9fa',
        borderTop: '1px solid',
        borderColor: 'divider',
        pt: 6,
        pb: 3,
        mt: 8,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={6}>
          {/* Brand Section */}
          <Grid item xs={12} md={4}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <Box display="flex" alignItems="center" mb={2}>
                <Park sx={{ fontSize: 32, color: 'primary.main', mr: 1 }} />
                <Typography
                  variant="h6"
                  component="div"
                  sx={{
                    fontWeight: 700,
                    background: 'linear-gradient(45deg, #2e7d32, #8bc34a)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Nature SPA
                </Typography>
              </Box>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ lineHeight: 1.7, mb: 3 }}
              >
                Ми створюємо кращий світ через турботу про природу, 
                освіту та спільні дії заради збереження нашої планети 
                для майбутніх поколінь.
              </Typography>
              <Box display="flex" alignItems="center" gap={1}>
                <Typography variant="body2" color="text.secondary">
                  Змінити тему:
                </Typography>
                <ThemeToggle />
              </Box>
            </motion.div>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} md={4}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Typography
                variant="h6"
                component="h3"
                gutterBottom
                sx={{ fontWeight: 600, color: 'primary.dark' }}
              >
                Швидкі посилання
              </Typography>
              <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
                {[
                  { label: 'Головна', section: 'hero' },
                  { label: 'Про нас', section: 'about' },
                  { label: 'Галерея', section: 'gallery' },
                  { label: 'Особливості', section: 'features' },
                  { label: 'Контакти', section: 'contact' },
                ].map((link, index) => (
                  <Box component="li" key={index} sx={{ mb: 1 }}>
                    <Link
                      component="button"
                      onClick={() => scrollToElement(link.section)}
                      underline="hover"
                      color="text.secondary"
                      sx={{
                        display: 'block',
                        textAlign: 'left',
                        py: 0.5,
                        '&:hover': {
                          color: 'primary.main',
                        },
                      }}
                    >
                      {link.label}
                    </Link>
                  </Box>
                ))}
              </Box>
            </motion.div>
          </Grid>

          {/* Contact & Social */}
          <Grid item xs={12} md={4}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Typography
                variant="h6"
                component="h3"
                gutterBottom
                sx={{ fontWeight: 600, color: 'primary.dark' }}
              >
                Зв'язок з нами
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mb: 3, lineHeight: 1.6 }}
              >
                Слідкуйте за нашими новинами та приєднуйтесь до спільноти 
                в соціальних мережах
              </Typography>
              <Box>
                {socialLinks.map((social) => (
                  <motion.div
                    key={social.id}
                    style={{ display: 'inline-block' }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <IconButton
                      component="a"
                      href={social.href}
                      target={social.href.startsWith('http') ? '_blank' : '_self'}
                      rel={social.href.startsWith('http') ? 'noopener noreferrer' : ''}
                      aria-label={social.label}
                      sx={{
                        color: 'text.secondary',
                        mr: 1,
                        '&:hover': {
                          color: 'primary.main',
                          backgroundColor: (theme) => 
                            theme.palette.mode === 'dark'
                              ? 'rgba(76, 175, 80, 0.1)'
                              : 'rgba(46, 125, 50, 0.1)',
                        },
                      }}
                    >
                      {social.icon}
                    </IconButton>
                  </motion.div>
                ))}
              </Box>
            </motion.div>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4 }} />

        {/* Bottom Section */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            textAlign: { xs: 'center', sm: 'left' },
          }}
        >
          <Typography variant="body2" color="text.secondary" sx={{ mb: { xs: 2, sm: 0 } }}>
            © {new Date().getFullYear()} Nature SPA. Усі права захищені.
          </Typography>
          <Box display="flex" alignItems="center">
            <Typography variant="body2" color="text.secondary" sx={{ mr: 1 }}>
              Створено з
            </Typography>
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                color: ['#f44336', '#e91e63', '#f44336']
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            >
              <Favorite sx={{ fontSize: 16, color: 'error.main', mx: 0.5 }} />
            </motion.div>
            <Typography variant="body2" color="text.secondary">
              для природи
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}