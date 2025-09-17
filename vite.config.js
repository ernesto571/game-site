import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    // Ensure local dev doesn't crash on deep routes like /favorites
    historyApiFallback: true
  },
  build: {
    outDir: 'dist'
  }
})
