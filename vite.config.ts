import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Worker acakan (src/lib/scramble.worker.ts) memecah kode cubing.js jadi beberapa file.
  worker: { format: 'es' },
  // Mesin 3D cubing.js (~500 kB) dan pembuat acakan (~670 kB) memang besar,
  // tapi baru dimuat saat dibutuhkan.
  build: { chunkSizeWarningLimit: 700 },
})
