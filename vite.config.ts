import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // Three.js is large but now code-split behind Suspense in the Hero/About
    // sections, so it no longer sits on the critical path. Allow the chunk.
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (id.includes('node_modules')) {
            if (id.includes('three')) return 'three'
            if (id.includes('framer-motion')) return 'framer'
            if (id.includes('react') || id.includes('scheduler')) return 'react'
          }
          return undefined
        },
      },
    },
  },
})