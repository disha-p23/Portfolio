import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // './' makes every asset path relative, so the built site works on GitHub Pages
  // whether the repo is disha-p23.github.io (served at /) or any other name
  // (served at /repo-name/).
  base: './',
})
