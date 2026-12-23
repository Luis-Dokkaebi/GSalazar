// Serves the static export with extensionless URLs, as Vercel does.
import { readFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { extname, join, normalize } from 'node:path'

const ROOT = join(import.meta.dirname, '..', 'out')
const PORT = Number(process.env.PORT ?? 4173)
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain',
}

const fileFor = (path) => {
  if (path === '/') return 'index.html'
  return extname(path) ? path : `${path}.html`
}

createServer(async (request, response) => {
  const path = normalize(new URL(request.url, 'http://localhost').pathname)
  const file = fileFor(path)
  try {
    const body = await readFile(join(ROOT, file))
    response.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' })
    response.end(body)
  } catch {
    response.writeHead(404, { 'content-type': TYPES['.html'] })
    response.end(await readFile(join(ROOT, '404.html')))
  }
}).listen(PORT)
