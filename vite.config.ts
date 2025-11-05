import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Build to a single index.html (all JS/CSS inlined) so viewers do NOT need Node.js.
// After build, share only the dist/index.html (or dist folder).

export default defineConfig({
  plugins: [react(), viteSingleFile()],
  build: {
    target: 'es2018',
    cssCodeSplit: false,
    assetsInlineLimit: 100000000, // inline all assets
    rollupOptions: {
      output: {
        manualChunks: () => 'everything.js' // force single chunk
      }
    }
  }
})
