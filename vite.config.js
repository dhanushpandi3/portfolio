import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true,
    port: 5173,
    strictPort: true,
  },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'react-vendor',
              test: /node_modules[\\/](react|react-dom|react-router|react-router-dom)/,
            },
            {
              name: 'motion-vendor',
              test: /node_modules[\\/]framer-motion/,
            },
            {
              name: 'ui-vendor',
              test: /node_modules[\\/](lucide-react|react-toastify|@emailjs)/,
            },
          ],
        },
      },
    },
  },
})
