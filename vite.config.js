import react from '@vitejs/plugin-react'
import { defineConfig, transformWithOxc } from 'vite'

function jsxInJs() {
  return {
    name: 'softtech:jsx-in-js',
    enforce: 'pre',
    async transform(code, id) {
      const filename = id.split('?')[0]
      if (!filename.includes('/src/') || !filename.endsWith('.js')) {
        return null
      }

      const result = await transformWithOxc(code, filename, {
        lang: 'jsx',
        jsx: {
          runtime: 'automatic',
          importSource: 'react',
        },
        sourcemap: true,
      })

      return { code: result.code, map: result.map }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [jsxInJs(), react({ include: /\.(js|jsx)$/ })],
  optimizeDeps: {
    noDiscovery: true,
    include: ['react', 'react-dom', 'react-dom/client', 'react-router-dom'],
  },
})
