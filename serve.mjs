// Aperçu local : node serve.mjs
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const root = path.dirname(fileURLToPath(import.meta.url));
const type = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.ttf': 'font/ttf' };
http.createServer((q, r) => {
  const n = q.url.split('?')[0].slice(1) || 'index.html';
  const f = path.join(root, path.normalize('/' + n));
  if (!type[path.extname(f)]) { r.writeHead(404); return r.end(); }
  fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': type[path.extname(f)] }); r.end(e ? '' : d); });
}).listen(4180, '127.0.0.1');
