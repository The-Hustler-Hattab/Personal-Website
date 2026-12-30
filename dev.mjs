// Dependency-free local preview of the same static files served by GitHub Pages.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';
import { parseArgs } from 'node:util';

const { values } = parseArgs({ options: {
  host: { type: 'string', default: '127.0.0.1' },
  port: { type: 'string', default: '4173' },
  strictPort: { type: 'boolean' }
} });
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css',
  '.woff': 'font/woff', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.pdf': 'application/pdf',
  '.svg': 'image/svg+xml', '.txt': 'text/plain'
};

createServer(async (req, res) => {
  try {
    const { pathname } = new URL(req.url, 'http://localhost');
    const file = pathname === '/' ? '/index.html' : pathname;
    const mime = types[extname(file)];
    if (!mime || !/^\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]+\.[a-z]+$/.test(file)) {
      return res.writeHead(404).end();
    }
    const data = await readFile('.' + file);
    res.writeHead(200, { 'Content-Type': mime }).end(data);
  } catch {
    res.writeHead(404).end();
  }
}).listen(Number(values.port), values.host);
