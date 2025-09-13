import { useState, useEffect } from 'react'
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useTheme,
  useMediaQuery,
} from '@mui/material'
import { Menu as MenuIcon } from '@mui/icons-material'
import { motion } from 'framer-motion'
import { ThemeToggle } from '@/features/theme/toggle'
import { useSmoothScroll, useScrollSpy } from '@/shared/hooks'
import { NavItem } from '@/shared/types'

const navItems: NavItem[] = [
  { id: 'hero', label: 'Головна', href: '#hero' },
  { id: 'about', label: 'Про нас', href: '#about' },
  { id: 'gallery', label: 'Галерея', href: '#gallery' },
  { id: 'features', label: 'Особливості', href: '#features' },
  { id: 'contact', label: 'Контакти', href: '#contact' },
]

export const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  
  const { scrollToElement } = useSmoothScroll({ offset: 80 })
  const activeSection = useScrollSpy(navItems.map(item => item.id))

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen)
  }

  const handleNavClick = (sectionId: string) => {
    scrollToElement(sectionId)
    setMobileOpen(false)
  }

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center', p: 2 }}>
      <Typography variant="h6" sx={{ my: 2, color: 'primary.main' }}>
        Nature SPA
      </Typography>
      <List>
        {navItems.map((item) => (
          <ListItem key={item.id} disablePadding>
            <ListItemButton
              onClick={() => handleNavClick(item.id)}
              sx={{
                borderRadius: 2,
                mx: 1,
                backgroundColor: activeSection === item.id ? 'primary.light' : 'transparent',
                '&:hover': {
                  backgroundColor: 'primary.light',
                },
              }}
            >
              <ListItemText primary={item.label} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Box mt={2}>
        <ThemeToggle />
      </Box>
    </Box>
  )

  return (
    <>
      <AppBar
        position="fixed"
        component={motion.header}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        sx={{
          backgroundColor: isScrolled 
            ? theme.palette.mode === 'dark' 
              ? 'rgba(26, 46, 29, 0.95)' 
              : 'rgba(255, 255, 255, 0.95)'
            : 'transparent',
          backdropFilter: isScrolled ? 'blur(8px)' : 'none',
          boxShadow: isScrolled ? theme.shadows[1] : 'none',
          borderBottom: isScrolled ? `1px solid ${theme.palette.divider}` : 'none',
          transition: 'all 0.3s ease',
        }}
      >
        <Toolbar>
          <Typography
            variant="h6"
            component="div"
            sx={{ 
              flexGrow: { xs: 1, md: 0 },
              mr: { md: 4 },
              cursor: 'pointer',
              background: 'linear-gradient(45deg, #2e7d32, #8bc34a)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontWeight: 700,
            }}
            onClick={() => scrollToElement('hero')}
          >
            Nature SPA
          </Typography>

          {!isMobile && (
            <Box sx={{ display: 'flex', flexGrow: 1, gap: 1 }}>
              {navItems.map((item) => (
                <Button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  sx={{
                    color: activeSection === item.id 
                      ? 'primary.main' 
                      : theme.palette.mode === 'dark' 
                        ? 'grey.200' 
                        : 'text.primary',
                    fontWeight: activeSection === item.id ? 600 : 400,
                    position: 'relative',
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      bottom: 0,
                      left: '50%',
                      width: activeSection === item.id ? '100%' : '0%',
                      height: 2,
                      backgroundColor: 'primary.main',
                      transform: 'translateX(-50%)',
                      transition: 'width 0.3s ease',
                    },
                    '&:hover': {
                      color: 'primary.main',
                    },
                    '&:hover::after': {
                      width: '100%',
                    },
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Box>
          )}

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {!isMobile && <ThemeToggle />}

            {isMobile && (
              <IconButton
                aria-label="open drawer"
                edge="start"
                onClick={handleDrawerToggle}
                sx={{
                  color: theme.palette.mode === 'dark' ? 'grey.200' : 'text.primary',
                }}
              >
                <MenuIcon />
              </IconButton>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      <Box component="nav">
        <Drawer
          variant="temporary"
          anchor="right"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: 280,
            },
          }}
        >
          {drawer}
        </Drawer>
      </Box>
    </>
  )
}