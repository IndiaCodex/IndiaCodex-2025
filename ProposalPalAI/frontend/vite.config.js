import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:5001',
        changeOrigin: true,
      },
    },
  },
  define: {
    global: 'globalThis',
  },
  resolve: {
    alias: {
      buffer: 'buffer',
      stream: 'stream-browserify',
      util: 'util',
    },
  },
  optimizeDeps: {
    include: ['buffer', 'stream-browserify', 'util'],
  },
  build: {
    target: 'esnext',
    sourcemap: false,
    rollupOptions: {
      onwarn(warning, warn) {
        // Suppress all sourcemap warnings
        if (warning.code === 'SOURCEMAP_ERROR') return
        if (warning.message && warning.message.includes('Sourcemap')) return
        warn(warning)
      }
    },
  },
  logLevel: 'warn',
})