import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Backup route for the Discord card if the browser cannot reach Lanyard directly.
const proxy = { '/lanyard': { target: 'https://api.lanyard.rest', changeOrigin: true, rewrite: (p: string) => p.replace(/^\/lanyard/, '') } }

export default defineConfig({ plugins: [react(), tailwindcss()], server: { proxy }, preview: { proxy } })
