import { Box } from '@mui/material'
import { Navbar } from '@/widgets/Navbar'
import { Hero } from '@/widgets/Hero'
import { About } from '@/widgets/About'
import { Gallery } from '@/widgets/Gallery'
import { Features } from '@/widgets/Features'
import { Contact } from '@/widgets/Contact'
import { Footer } from '@/widgets/Footer'
import { BackToTop } from '@/shared/components'

export const HomePage = () => {
  return (
    <Box sx={{ minHeight: '100vh' }}>
      <Navbar />
      <Box component="main">
        <Hero />
        <About />
        <Gallery />
        <Features />
        <Contact />
      </Box>
      <Footer />
      <BackToTop threshold={300} />
    </Box>
  )
}