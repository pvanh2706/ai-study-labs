import { fileURLToPath, URL } from 'node:url'

import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      // Cho phép import kiểu "@/components/Foo.vue" thay vì "../../components/Foo.vue"
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
