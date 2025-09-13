import { Box, BoxProps } from '@mui/material'
import { forwardRef, ReactNode } from 'react'

interface SectionProps extends Omit<BoxProps, 'component'> {
  children: ReactNode
  fullHeight?: boolean
}

export const Section = forwardRef<HTMLElement, SectionProps>(
  ({ children, fullHeight = false, sx, ...props }, ref) => {
    return (
      <Box
        ref={ref}
        component="section"
        sx={{
          py: { xs: 6, md: 8 },
          minHeight: fullHeight ? '100vh' : 'auto',
          display: fullHeight ? 'flex' : 'block',
          alignItems: fullHeight ? 'center' : 'flex-start',
          ...sx,
        }}
        {...props}
      >
        {children}
      </Box>
    )
  }
)

Section.displayName = 'Section'