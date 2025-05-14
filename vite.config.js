import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  base: '/web/', // 👈 This is what you're asking for!
  productionSourceMap: false,
  drop_console: true,
  drop_debugger: true,
  plugins: [vue(),],
  resolve: {
    extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json', '.vue'],
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  server: {
    open: false,
    https: false,
    hot: true,
    port: 5665,
    proxy: {
      '/api': {
        target: 'http://192.168.33.3:8369/yunxin', //http://http://127.0.0.1:8369/yunxin/v1/_account_l0gin
        //ws: true,
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      },
      '/aa': {
         target: 'http://192.168.1.10:3198/', //http://182.255.62.173:7878/api
        //ws: true,
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/aa/, '')
      }
    }
  },
  build: {
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
    chunkSizeWarningLimit: 1600,
  },
})
