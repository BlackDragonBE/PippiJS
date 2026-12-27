import { defineConfig } from 'vite'

// Dev serves site/ and replaces the built bundle.js with the sources. Build writes the classic script site/bundle.js.
const devEntry = {
  name: 'pippi-dev-entry',
  apply: 'serve',
  transformIndexHtml: {
    order: 'pre',
    handler: (html) => html.replace('<script src="bundle.js"></script>', '<script type="module" src="/@fs/' + encodeURI(new URL('src/index.js', import.meta.url).pathname.slice(1)) + '"></script>')
  }
}

export default defineConfig(({ command, mode }) => ({
  root: command === 'serve' && mode !== 'test' ? 'site' : '.',
  publicDir: false,
  plugins: [devEntry],
  server: { port: 8081, fs: { allow: ['..'] }, watch: { ignored: ['**/assets/**'] } },
  build: {
    outDir: 'site',
    emptyOutDir: false,
    lib: { entry: 'src/index.js', name: 'PippiBundle', formats: ['iife'], fileName: () => 'bundle.js' }
  }
}))
