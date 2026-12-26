import react from '@vitejs/plugin-react'
import path from 'node:path'
import { defineConfig } from 'vite'
import tailwindcss from "@tailwindcss/vite"


// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(),tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        fr: path.resolve(import.meta.dirname, "index.html"),
        en: path.resolve(import.meta.dirname, "en/index.html"),
      },
    },
  },
    resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src")
    }
  }
})
