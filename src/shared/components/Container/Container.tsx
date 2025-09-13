import { Container as MuiContainer, ContainerProps } from '@mui/material'
import { forwardRef, ReactNode } from 'react'

interface CustomContainerProps extends ContainerProps {
  children: ReactNode
}

export const Container = forwardRef<HTMLDivElement, CustomContainerProps>(
  ({ children, ...props }, ref) => {
    return (
      <MuiContainer ref={ref} maxWidth="lg" {...props}>
        {children}
      </MuiContainer>
    )
  }
)

Container.displayName = 'Container'