// Kleiner Server nur für die Entwicklung. Zum Benutzen genügt ein Doppelklick auf index.html.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const typ = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.txt': 'text/plain; charset=utf-8' };
const wurzel = process.cwd(); const port = Number(process.env.PORT) || 5178;
http.createServer((q, a) => {
  const p = path.normalize(path.join(wurzel, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')));
  const erlaubt = p === path.join(wurzel, 'index.html') || p.startsWith(path.join(wurzel, 'dist') + path.sep);
  if (!erlaubt || !fs.existsSync(p)) { a.writeHead(404); return a.end('Nicht gefunden'); }
  a.writeHead(200, { 'content-type': typ[path.extname(p)] ?? 'application/octet-stream', 'cache-control': 'no-store' }); fs.createReadStream(p).pipe(a);
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}`));
