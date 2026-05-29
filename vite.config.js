import { fileURLToPath, URL } from 'node:url'
<<<<<<< HEAD
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
=======

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'
>>>>>>> 9e40a6f9b952f0de418c0196eae17bd9087c9d53

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
<<<<<<< HEAD
    vueDevTools(),
    tailwindcss(),
=======
    tailwindcss(),  
    vueDevTools(),
>>>>>>> 9e40a6f9b952f0de418c0196eae17bd9087c9d53
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
})
