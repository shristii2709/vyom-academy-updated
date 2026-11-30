
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/vyom-academy-updated/',

  plugins: [
    react(),
    tailwindcss(),
  ],

  server: {
    // Forward API requests to Express backend during development.
    proxy: {
      '/api': {
        target: 'http://localhost:4000',
        changeOrigin: true,
      },
    },
  },
})
