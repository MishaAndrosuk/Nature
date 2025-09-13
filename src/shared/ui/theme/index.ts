import { createTheme, ThemeOptions } from '@mui/material/styles'
import { lightPalette, darkPalette } from './palette'
import { typography } from './typography'
import { breakpoints } from './breakpoints'
import { components } from './components'

const baseTheme: ThemeOptions = {
  typography,
  breakpoints,
  components,
  shape: {
    borderRadius: 12,
  },
  spacing: 8,
}

export const lightTheme = createTheme({
  ...baseTheme,
  palette: lightPalette,
})

export const darkTheme = createTheme({
  ...baseTheme,
  palette: darkPalette,
  components: {
    ...components,
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
          borderBottom: '1px solid',
          borderBottomColor: 'rgba(255, 255, 255, 0.08)',
          backgroundColor: 'rgba(26, 46, 29, 0.95)',
          backdropFilter: 'blur(8px)',
        },
      },
    },
  },
})

export * from './palette'
export * from './typography'
export * from './breakpoints'
export * from './components'