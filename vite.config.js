import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // 将打包路径改为相对路径，以便在 Electron file:// 协议中能正确加载静态资源
  base: './',
})
