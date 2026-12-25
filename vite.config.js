import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  // Varias páginas de verdad: fútbol en /, pádel en /padel/, privacidad y la 404.
  appType: 'mpa',
  build: isSsrBuild ? {} : {
    rollupOptions: {
      input: { futbol: 'index.html', padel: 'padel/index.html', privacidad: 'privacidad/index.html', noEncontrada: '404.html' },
    },
  },
}))
