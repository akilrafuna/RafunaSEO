// A small static server for dist/, so the scripts here need no second terminal. Behaves like GitHub Pages:
// folders serve their index.html, unknown addresses get 404.html with status 404.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const TYPE = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
export function serve(dir = 'dist', port = 0) {
  const root = path.resolve(dir), zipped = new Map();
  const server = http.createServer((q, r) => {
    let f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname)), code = 200;
    if (!f.startsWith(root)) { r.writeHead(403).end(); return; }
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    if (!fs.existsSync(f)) { f = path.join(root, '404.html'); code = 404; }
    const type = TYPE[path.extname(f)] ?? 'application/octet-stream', head = { 'content-type': type, 'cache-control': 'max-age=600' };
    let body = fs.readFileSync(f);
    if (/text|json|xml|svg|javascript/.test(type) && /gzip/.test(q.headers['accept-encoding'] ?? '')) { const k = f + body.length; if (!zipped.has(k)) zipped.set(k, zlib.gzipSync(body)); body = zipped.get(k); head['content-encoding'] = 'gzip'; }
    r.writeHead(code, head).end(body);
  });
  return new Promise((ok) => server.listen(port, '127.0.0.1', () => ok({ base: `http://127.0.0.1:${server.address().port}`, close: () => { server.closeAllConnections(); server.close(); } })));
}
/** Runs `work` over `list`, `n` at a time. */
export async function pool(list, n, work) { let i = 0; await Promise.all(Array.from({ length: n }, async (_, k) => { while (i < list.length) await work(list[i++], k); })); }
