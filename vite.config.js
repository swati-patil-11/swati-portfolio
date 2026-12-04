import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: globalThis.process?.env?.VERCEL ? '/' : '/swati-portfolio/',
  plugins: [react()],
})
