import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import markdownDocs from './build/vite-plugin-markdown'
import searchIndex from './build/search-index'

export default defineConfig({
  plugins: [
    vue(),
    markdownDocs(),
    searchIndex(fileURLToPath(new URL('./src/content', import.meta.url)))
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    host: '127.0.0.1',
    port: 5173
  },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    chunkSizeWarningLimit: 900
  }
})
