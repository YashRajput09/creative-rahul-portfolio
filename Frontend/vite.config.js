import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { readdirSync } from 'node:fs'
import { extname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const clientLogoExtensions = new Set(['.png', '.jpg', '.jpeg', '.svg', '.webp', '.avif'])
const projectDirectory = fileURLToPath(new URL('.', import.meta.url))

export function readClientLogoManifest(clientDirectory = resolve(projectDirectory, 'public/clients')) {
  let files = []
  try {
    files = readdirSync(clientDirectory, { withFileTypes: true })
      .filter(file => file.isFile() && clientLogoExtensions.has(extname(file.name).toLowerCase()))
      .map(file => file.name)
      .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' }))
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }

  return files.map(fileName => ({
    fileName,
    src: `/clients/${encodeURIComponent(fileName)}`,
  }))
}

function clientLogoManifest() {
  const virtualModuleId = 'virtual:client-logos'
  const resolvedVirtualModuleId = `\0${virtualModuleId}`

  return {
    name: 'client-logo-manifest',
    resolveId(id) {
      return id === virtualModuleId ? resolvedVirtualModuleId : null
    },
    load(id) {
      if (id !== resolvedVirtualModuleId) return null
      return `export default ${JSON.stringify(readClientLogoManifest())}`
    },
  }
}

export default defineConfig({ plugins: [react(), tailwindcss(), clientLogoManifest()] })
