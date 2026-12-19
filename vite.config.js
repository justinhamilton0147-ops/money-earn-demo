import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/money-earn-demo/',
  plugins: [react()],
  server: {
    allowedHosts: ['7d89d60c-1a54-42cd-b378-a4eafe646cfb--5173.westus2.adcproxy.io'],
  },
})
