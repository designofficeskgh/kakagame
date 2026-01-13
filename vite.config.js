import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Cloudflare Pages / Vite standard config
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
