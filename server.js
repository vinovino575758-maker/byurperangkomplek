// Server LAN Offline BYUR! Perang Komplek (tanpa dependency eksternal)
// Jalankan: node server.js
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const pads = new Map(); // slot -> { slot, name, ready, dx, dy, byur, dash, emote, ts }

function getLocalIP() {
  const ifs = os.networkInterfaces();
  for (const name of Object.keys(ifs)) {
    for (const ni of ifs[name]) {
      if (ni.family === 'IPv4' && !ni.internal) return ni.address;
    }
  }
  return '127.0.0.1';
}

const IP = getLocalIP();
const PAD_URL = `http://${IP}:${PORT}/pad`;

function getPadUrl(req) {
  const host = String((req.headers && req.headers.host) || '').split(':')[0];
  const isLocal = /^localhost$|^127\.|^192\.168\.|^10\.|^172\./.test(host);
  return isLocal ? PAD_URL : null;
}

const server = http.createServer((req, res) => {
  const url = (req.url || '/').split('?')[0];

  if (url === '/api/ping') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ ok: true, padUrl: getPadUrl(req) }));
  }

  if (url === '/api/state') {
    const now = Date.now();
    for (const [k, v] of pads.entries()) if (now - v.ts > 8000) pads.delete(k);
    res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    return res.end(JSON.stringify({ padUrl: getPadUrl(req), pads: [...pads.values()] }));
  }

  if (url === '/api/input' && req.method === 'POST') {
    let body = '';
    req.on('data', c => {
      body += c;
      if (body.length > 4096) req.destroy();
    });
    req.on('end', () => {
      try {
        const d = JSON.parse(body || '{}');
        const slot = Math.max(0, Math.min(3, Number(d.slot) || 0));
        pads.set(slot, {
          slot,
          name: String(d.name || 'P' + (slot + 1)).slice(0, 14),
          ready: !!d.ready,
          dx: Math.max(-1, Math.min(1, Number(d.dx) || 0)),
          dy: Math.max(-1, Math.min(1, Number(d.dy) || 0)),
          byur: !!d.byur,
          dash: !!d.dash,
          emote: Number(d.emote) || 0,
          ts: Date.now()
        });
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end('{"ok":true}');
      } catch (e) {
        res.writeHead(400); res.end('bad json');
      }
    });
    return;
  }

  const file = url === '/pad' || url === '/pad.html' ? 'pad.html' : 'index.html';
  const fp = path.join(ROOT, file);
  fs.readFile(fp, (err, data) => {
    if (err) { res.writeHead(404); return res.end('File tidak ditemukan: ' + file); }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(data);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log('\n========================================');
  console.log('  BYUR! Perang Komplek — Server LAN');
  console.log('========================================');
  console.log('  Layar Utama (Laptop) : http://localhost:' + PORT);
  console.log('  Kontroler HP (Wi-Fi) : ' + PAD_URL);
  console.log('========================================\n');
});
