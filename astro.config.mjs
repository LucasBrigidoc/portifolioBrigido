import { defineConfig } from 'astro/config'
import tailwind from '@astrojs/tailwind'
import keystatic from '@keystatic/astro'
import node from '@astrojs/node'
import react from '@astrojs/react'

export default defineConfig({
  output: 'static',
  adapter: node({ mode: 'middleware' }),
  integrations: [react(), tailwind(), keystatic()],
  server: {
    host: '0.0.0.0',
    port: 5000,
    allowedHosts: true,
  },
  vite: {
    server: {
      allowedHosts: true,
    },
  },
})
