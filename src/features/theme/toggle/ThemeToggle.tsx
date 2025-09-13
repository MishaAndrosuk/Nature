import { IconButton, Tooltip, useTheme as useMuiTheme } from '@mui/material'
import { Brightness4, Brightness7 } from '@mui/icons-material'
import { motion } from 'framer-motion'
import { useTheme } from './ThemeProvider'

export const ThemeToggle = () => {
  const { mode, toggleTheme } = useTheme()
  const muiTheme = useMuiTheme()

  return (
    <Tooltip title={mode === 'light' ? 'Темна тема' : 'Світла тема'}>
      <IconButton
        onClick={toggleTheme}
        aria-label="Перемкнути тему"
        sx={{
          ml: 1,
          transition: 'all 0.3s ease',
          color: muiTheme.palette.mode === 'dark' ? 'grey.200' : 'text.primary',
          '&:hover': {
            backgroundColor: muiTheme.palette.mode === 'dark' 
              ? 'rgba(255, 255, 255, 0.08)' 
              : 'rgba(0, 0, 0, 0.04)',
          },
        }}
      >
        <motion.div
          initial={false}
          animate={{ rotate: mode === 'dark' ? 360 : 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          {mode === 'light' ? <Brightness4 /> : <Brightness7 />}
        </motion.div>
      </IconButton>
    </Tooltip>
  )
}