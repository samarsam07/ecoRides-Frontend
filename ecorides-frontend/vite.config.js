import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()
    ,tailwindcss()
  ],
  define: {
    // global: {}, // Option A: Define global as an empty object
    global: 'globalThis', // Option B (Often better): Use the modern standard globalThis
  },
})
