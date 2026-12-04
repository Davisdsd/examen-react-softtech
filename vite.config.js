//tabulacionxd
import react from '@vitejs/plugin-react'
import { defineConfig, transformWithOxc } from 'vite'

//esto lo copie de internet para que funcione el jsx en archivos .js
//no se que es oxc pero si lo borro se rompe todo xd
function jsxEnJs() {
  return {
    name: 'softtech:jsx-in-js',
    enforce: 'pre',
    async transform(code, id) {
      var archivo = id.split('?')[0]

      if (!archivo.includes('/src/') || !archivo.endsWith('.js')) {
        return null
      }

      var resultado = await transformWithOxc(code, archivo, {
        lang: 'jsx',
        jsx: {
          runtime: 'automatic',
          importSource: 'react'
        },
        sourcemap: true
      })

      return { code: resultado.code, map: resultado.map }
    }
  }
}

//no tocar esto
export default defineConfig({
  plugins: [jsxEnJs(), react({ include: /\.(js|jsx)$/ })],
  optimizeDeps: {
    noDiscovery: true,
    include: ['react', 'react-dom', 'react-dom/client', 'react-router-dom']
  }
})
