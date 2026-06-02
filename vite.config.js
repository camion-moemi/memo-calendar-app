import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // 「あなたのユーザー名」は自分のGitHubユーザー名に変更
  base: '/memo-calendar-app/',
})
