import { loadEnv } from 'vite'
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ command, mode }) => {
  // Canonical links, the sitemap and link previews all need the public origin. A build without it
  // would publish localhost URLs, so it stops here instead.
  const siteUrl = process.env.VITE_SITE_URL ?? loadEnv(mode, process.cwd(), 'VITE_').VITE_SITE_URL
  if (command === 'build' && !siteUrl) {
    throw new Error('Set VITE_SITE_URL to the public origin, e.g. VITE_SITE_URL=https://example.com npm run build (or use npm run build:local).')
  }

  return {
    plugins: [react(), tailwindcss()],
    server: {
      proxy: {
        '/api': {
          target: 'http://localhost:8000',
          changeOrigin: true,
        },
      },
    },
    // The prerenderer runs the server bundle with plain Node, so bundle every dependency: some ship
    // ESM files that Node itself cannot load.
    ssr: { noExternal: true },
    test: {
      environment: 'node',
      include: ['src/**/*.test.{ts,tsx}'],
    },
  }
})
