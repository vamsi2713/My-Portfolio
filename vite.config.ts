import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { portfolioDocuments } from './build/portfolioDocuments.ts'
import { productionOrigin } from './src/data/siteMetadata.ts'

export default defineConfig(({ mode, command }) => {
  const siteUrl = loadEnv(mode, process.cwd(), 'SITE_URL').SITE_URL
  const origin = command === 'build'
    ? productionOrigin(siteUrl, process.env.VERCEL_ENV, process.env.VERCEL_PROJECT_PRODUCTION_URL)
    : null

  return {
    plugins: [react(), tailwindcss(), portfolioDocuments(origin)],
    server: { port: 5173 },
  }
})
