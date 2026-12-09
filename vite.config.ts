import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { buildSiteContext } from './src/lib/siteContext'

/**
 * Publishes /assistant-context.json: the site's content as plain text. The Gemini proxy
 * (worker/) fetches it, so the model only ever sees what is already public on this site.
 */
const assistantContext = (): Plugin => ({
  name: 'assistant-context',
  configureServer(server) {
    server.middlewares.use('/assistant-context.json', async (_req, res) => {
      const mod = await server.ssrLoadModule('/src/lib/siteContext.ts')
      res.setHeader('content-type', 'application/json')
      res.end(JSON.stringify({ context: mod.buildSiteContext() }))
    })
  },
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: 'assistant-context.json', source: JSON.stringify({ context: buildSiteContext() }) })
  },
})

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), assistantContext()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  base: './',
})
