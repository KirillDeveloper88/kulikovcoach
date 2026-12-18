import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Для GitHub Pages проект живёт в подпапке /<repo>/.
  // Локально base не нужен, поэтому берём значение из переменной окружения.
  base: process.env.BASE_PATH || '/',
  server: { port: 5173, open: true }
})
