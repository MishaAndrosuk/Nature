import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/shared/lib/test-setup.ts',
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '@/app': resolve(__dirname, 'src/app'),
      '@/entities': resolve(__dirname, 'src/entities'),
      '@/features': resolve(__dirname, 'src/features'),
      '@/pages': resolve(__dirname, 'src/pages'),
      '@/shared': resolve(__dirname, 'src/shared'),
      '@/widgets': resolve(__dirname, 'src/widgets')
    }
  }
})