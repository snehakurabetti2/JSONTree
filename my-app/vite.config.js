import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  
  // 👇 Add this block below plugins
  optimizeDeps: {
    include: ['reactflow'],
  },

  // (optional) You can also set server options if you like
  server: {
    port: 5173,
    open: true,
  },
})
