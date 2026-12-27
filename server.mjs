// Локальный запуск: node server.mjs  →  http://localhost:4321
// Нужен для проверки формы и переходов между страницами. Читает настройки бота из .env.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { POST } from './api/send.mjs';

try { process.loadEnvFile('.env'); } catch { console.log('Файла .env нет: форма будет открывать письмо.'); }
const types = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', svg: 'image/svg+xml', webp: 'image/webp', woff2: 'font/woff2' };
const port = process.env.PORT || 4321;

createServer(async (req, res) => {
  const path = new URL(req.url, 'http://localhost').pathname;
  if (path === '/api/send') {
    if (req.method !== 'POST') return res.writeHead(405).end();
    let body = '';
    for await (const chunk of req) if ((body += chunk).length > 10000) return res.writeHead(413).end();
    const r = await POST(new Request('http://localhost/api/send', { method: 'POST', body }));
    return res.writeHead(r.status, { 'Content-Type': 'application/json' }).end(await r.text());
  }
  // Отдаём только страницы и assets, чтобы .env никогда не попал наружу
  const file = path === '/' ? '/index.html' : path;
  if (!/^\/([\w-]+\.html|assets\/([\w-]+\/)*[\w.-]+)$/.test(file)) return res.writeHead(404).end('Not found');
  try {
    const data = await readFile(new URL(`.${file}`, import.meta.url));
    res.writeHead(200, { 'Content-Type': types[file.split('.').pop()] ?? 'application/octet-stream' }).end(data);
  } catch { res.writeHead(404).end('Not found'); }
}).on('error', (e) => {
  console.error(e.code === 'EADDRINUSE' ? `Порт ${port} занят. Закройте другую программу или задайте PORT в .env.` : e.message);
  process.exit(1);
}).listen(port, 'localhost', () => console.log(`Сайт: http://localhost:${port}`));
