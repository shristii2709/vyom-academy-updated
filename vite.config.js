
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/vyom-academy/',
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    // Forward /api/* to the Express backend during `npm run dev`.
    proxy: {
      '/api': {
        target: 'http://localhost:4000',
        changeOrigin: true,
      },
    },
  },
})
