import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const project = path.resolve(here, '..');
const identity = JSON.parse(await readFile(path.join(project, 'config/identity.json'), 'utf8'));
const rules = JSON.parse(await readFile(path.join(project, 'config/rules.json'), 'utf8'));
const port = Number(process.env.PORT || 3000);

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  res.setHeader('X-Content-Type-Options', 'nosniff');

  if (req.method === 'GET' && url.pathname === '/health') {
    res.writeHead(200, {'Content-Type':'application/json'});
    return res.end(JSON.stringify({ok:true, name:'NLOUD', status:'engine prototype'}));
  }
  if (req.method === 'GET' && url.pathname === '/identity') {
    res.writeHead(200, {'Content-Type':'application/json'});
    return res.end(JSON.stringify(identity));
  }
  if (req.method === 'GET' && url.pathname === '/rules') {
    res.writeHead(200, {'Content-Type':'application/json'});
    return res.end(JSON.stringify(rules));
  }
  if (req.method === 'POST' && url.pathname === '/chat') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      let input = {};
      try { input = JSON.parse(body || '{}'); } catch {}
      res.writeHead(200, {'Content-Type':'application/json'});
      res.end(JSON.stringify({
        ok: true,
        message: "NLOUD Engine is running, but no AI model is connected yet.",
        received: typeof input.message === 'string' ? input.message : ''
      }));
    });
    return;
  }
  if (req.method === 'GET' && (url.pathname === '/' || url.pathname === '/index.html')) {
    res.writeHead(200, {'Content-Type':'text/html; charset=utf-8'});
    return res.end(await readFile(path.join(project, 'public/index.html')));
  }
  res.writeHead(404, {'Content-Type':'application/json'});
  res.end(JSON.stringify({error:'Not found'}));
});

server.listen(port, '0.0.0.0', () => {
  console.log(`NLOUD Engine listening on http://localhost:${port}`);
});
