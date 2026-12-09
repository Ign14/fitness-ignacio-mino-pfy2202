import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base relativa: el mismo build funciona en GitHub Pages (subcarpeta) y en local.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
