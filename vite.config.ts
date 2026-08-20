import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

const assetsDir = new URL('./src/assets/', import.meta.url).pathname
const srcDir = new URL('./src/', import.meta.url).pathname

function figmaAssetResolver() {
  return {
    name: 'figma-asset-resolver',
    resolveId(id: string) {
      if (id.startsWith('figma:asset/')) {
        const filename = id.replace('figma:asset/', '')
        return `${assetsDir}${filename}`
      }
    },
  }
}

export default defineConfig({
  // Use relative asset paths so the build (and the CV download) works whether
  // the site is served from the domain root, a subpath, or opened directly.
  base: './',

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ['**/*.svg', '**/*.csv', '**/*.jpeg', '**/*.jpg', '**/*.png', '**/*.pdf'],

  plugins: [
    figmaAssetResolver(),
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': srcDir,
    },
  },
})