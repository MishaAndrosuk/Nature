import { useState, useRef } from 'react'
import { 
  Box, 
  Typography, 
  Container, 
  Grid, 
  Card, 
  CardMedia, 
  CardContent,
  Dialog,
  DialogContent,
  IconButton,
  Chip,
} from '@mui/material'
import { Close, ZoomIn } from '@mui/icons-material'
import { motion, useInView } from 'framer-motion'
import { Section } from '@/shared/components'
import { GalleryItem } from '@/shared/types'

// Mock gallery data - в реальному проекті це б було з API або статичних файлів
const galleryItems: GalleryItem[] = [
  {
    id: '1',
    title: 'Гірський ранок',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&crop=center',
    alt: 'Красивий гірський пейзаж на світанку',
  },
  {
    id: '2',
    title: 'Лісова стежка',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop&crop=center',
    alt: 'Таємнича стежка через зелений ліс',
  },
  {
    id: '3',
    title: 'Океанський бриз',
    image: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=800&h=600&fit=crop&crop=center',
    alt: 'Спокійний океан під блакитним небом',
  },
  {
    id: '4',
    title: 'Весняні квіти',
    image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&h=600&fit=crop&crop=center',
    alt: 'Яскраві весняні квіти на лузі',
  },
  {
    id: '5',
    title: 'Заходи сонця',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=600&fit=crop&crop=center',
    alt: 'Вражаючий захід сонця над полем',
  },
  {
    id: '6',
    title: 'Водоспад',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&crop=center',
    alt: 'Потужний водоспад у тропічному лісі',
  },
]

export const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  }

  return (
    <Section 
      id="gallery" 
      ref={ref}
      sx={{ 
        background: 'linear-gradient(180deg, rgba(232, 245, 232, 0.3) 0%, rgba(200, 230, 201, 0.1) 100%)'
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
                Галерея природи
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
                Зануртеся у красу природи через нашу колекцію вражаючих зображень
              </Typography>
              <Chip 
                label="Натисніть на зображення для збільшення"
                icon={<ZoomIn />}
                variant="outlined"
                sx={{ mt: 2 }}
              />
            </Box>
          </motion.div>

          <Grid container spacing={3}>
            {galleryItems.map((item) => (
              <Grid item xs={12} sm={6} md={4} key={item.id}>
                <motion.div
                  variants={itemVariants}
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card
                    sx={{
                      height: '100%',
                      cursor: 'pointer',
                      borderRadius: 3,
                      overflow: 'hidden',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        boxShadow: (theme) => theme.shadows[12],
                        '& .gallery-image': {
                          transform: 'scale(1.05)',
                        },
                        '& .gallery-overlay': {
                          opacity: 1,
                        },
                      },
                    }}
                    onClick={() => setSelectedImage(item)}
                  >
                    <Box sx={{ position: 'relative', overflow: 'hidden' }}>
                      <CardMedia
                        className="gallery-image"
                        component="img"
                        height="250"
                        image={item.image}
                        alt={item.alt}
                        loading="lazy"
                        sx={{
                          transition: 'transform 0.3s ease',
                          objectFit: 'cover',
                        }}
                      />
                      <Box
                        className="gallery-overlay"
                        sx={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          background: 'linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.7) 100%)',
                          opacity: 0,
                          transition: 'opacity 0.3s ease',
                          display: 'flex',
                          alignItems: 'flex-end',
                          p: 2,
                        }}
                      >
                        <ZoomIn sx={{ color: 'white', fontSize: 32 }} />
                      </Box>
                    </Box>
                    <CardContent>
                      <Typography
                        variant="h6"
                        component="h3"
                        sx={{
                          fontWeight: 600,
                          color: 'primary.dark',
                          textAlign: 'center',
                        }}
                      >
                        {item.title}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>
      </Container>

      {/* Image Modal */}
      <Dialog
        open={!!selectedImage}
        onClose={() => setSelectedImage(null)}
        maxWidth="lg"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            overflow: 'hidden',
          },
        }}
      >
        {selectedImage && (
          <DialogContent sx={{ p: 0, position: 'relative' }}>
            <IconButton
              onClick={() => setSelectedImage(null)}
              sx={{
                position: 'absolute',
                top: 16,
                right: 16,
                zIndex: 1,
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                color: 'white',
                '&:hover': {
                  backgroundColor: 'rgba(0, 0, 0, 0.7)',
                },
              }}
            >
              <Close />
            </IconButton>
            <Box
              component="img"
              src={selectedImage.image}
              alt={selectedImage.alt}
              sx={{
                width: '100%',
                height: 'auto',
                maxHeight: '80vh',
                objectFit: 'contain',
              }}
            />
            <Box sx={{ p: 3, textAlign: 'center' }}>
              <Typography variant="h5" component="h3" gutterBottom>
                {selectedImage.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {selectedImage.alt}
              </Typography>
            </Box>
          </DialogContent>
        )}
      </Dialog>
    </Section>
  )
}