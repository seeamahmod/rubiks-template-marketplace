import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Connect, type Plugin } from 'vite'
import contactHandler from './api/contact.ts'
import { securityHeaders } from './security-headers.js'

// The dev server needs inline/eval for HMR, so the strict CSP is applied only in `vite preview`,
// which serves the production build exactly like Vercel does.
const { 'Content-Security-Policy': _csp, ...devHeaders } = securityHeaders

// Serves the same /api/contact function locally (dev + preview) that Vercel runs in production.
function localApi(): Plugin {
  const mount = (middlewares: Connect.Server) => {
    middlewares.use('/api/contact', (req, res) => {
      void contactHandler(req, res)
    })
  }
  return {
    name: 'local-api',
    configureServer: (server) => mount(server.middlewares),
    configurePreviewServer: (server) => mount(server.middlewares),
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localApi()],
  server: { headers: devHeaders },
  preview: { headers: securityHeaders },
  build: {
    sourcemap: false,
    assetsInlineLimit: 0, // keep every asset a real file so the CSP never needs data: scripts or styles
    rolldownOptions: {
      output: {
        advancedChunks: {
          groups: [{ name: 'react', test: /node_modules[\\/](react|react-dom|react-router|scheduler)/ }],
        },
      },
    },
  },
})
