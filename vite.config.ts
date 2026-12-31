import { existsSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const rootDir = fileURLToPath(new URL('.', import.meta.url))

function listProjectScreenshots() {
  const dir = resolve(rootDir, 'public/projects')
  if (!existsSync(dir)) return []
  return readdirSync(dir).filter((file) => /\.(webp|avif|png|jpe?g)$/i.test(file))
}

export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
  define: {
    __PROJECT_SCREENSHOTS__: JSON.stringify(listProjectScreenshots()),
  },
})
