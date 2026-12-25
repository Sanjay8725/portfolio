import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' keeps the build working from any folder or sub-path (GitHub Pages, Netlify, etc.)
export default defineConfig({
  plugins: [react()],
  base: './',
})
