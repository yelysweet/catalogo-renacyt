import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' permite publicar la carpeta dist en cualquier hosting
// (Netlify, Vercel, GitHub Pages o el servidor de la universidad).
export default defineConfig({
  plugins: [react()],
  base: './',
})
