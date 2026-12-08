const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const { randomUUID } = require('node:crypto');
const PORT = Number(process.env.PORT) || 3000;
const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, 'data');
const DATA_FILE = path.join(DATA_DIR, 'items.json');
const PUBLIC_DIR = path.join(ROOT, 'public');
const categories = new Set(['Electronics', 'Books and notes', 'ID cards', 'Keys', 'Clothing', 'Bags', 'Other']);

async function readItems() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try { return JSON.parse(await fs.readFile(DATA_FILE, 'utf8')); }
  catch (error) {
    if (error.code !== 'ENOENT') throw error;
    await fs.writeFile(DATA_FILE, '[]\n');
    return [];
  }
}
async function saveItems(items) { await fs.writeFile(DATA_FILE, JSON.stringify(items, null, 2) + '\n'); }
function json(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
  res.end(JSON.stringify(data));
}
function body(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', chunk => { raw += chunk; if (raw.length > 20000) reject(new Error('Request is too large.')); });
    req.on('end', () => { try { resolve(JSON.parse(raw || '{}')); } catch { reject(new Error('Invalid JSON.')); } });
    req.on('error', reject);
  });
}
function clean(value, max) { return typeof value === 'string' ? value.trim().slice(0, max) : ''; }
function validate(input) {
  const item = {
    name: clean(input.name, 70), category: clean(input.category, 40),
    location: clean(input.location, 100), foundDate: clean(input.foundDate, 10),
    description: clean(input.description, 300), collectionPoint: clean(input.collectionPoint, 100)
  };
  const errors = [];
  if (!item.name) errors.push('Enter an item name.');
  if (!categories.has(item.category)) errors.push('Choose a valid category.');
  if (!item.location) errors.push('Enter where it was found.');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(item.foundDate) || Number.isNaN(Date.parse(item.foundDate))) errors.push('Enter a valid found date.');
  if (!item.description) errors.push('Enter a short description.');
  if (!item.collectionPoint) errors.push('Enter a collection point.');
  return { item, errors };
}
async function staticFile(pathname, res) {
  const files = { '/': ['index.html', 'text/html; charset=utf-8'], '/index.html': ['index.html', 'text/html; charset=utf-8'], '/styles.css': ['styles.css', 'text/css; charset=utf-8'], '/app.js': ['app.js', 'text/javascript; charset=utf-8'] };
  if (!files[pathname]) return false;
  const [file, type] = files[pathname];
  try {
    const content = await fs.readFile(path.join(PUBLIC_DIR, file));
    res.writeHead(200, { 'Content-Type': type, 'X-Content-Type-Options': 'nosniff' }); res.end(content);
  } catch { json(res, 500, { error: 'Unable to load page.' }); }
  return true;
}
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  try {
    if (req.method === 'GET' && url.pathname === '/api/items') return json(res, 200, await readItems());
    if (req.method === 'POST' && url.pathname === '/api/items') {
      const { item, errors } = validate(await body(req));
      if (errors.length) return json(res, 400, { errors });
      const items = await readItems();
      const created = { id: randomUUID(), ...item, status: 'Available', createdAt: new Date().toISOString() };
      items.unshift(created); await saveItems(items); return json(res, 201, created);
    }
    const match = url.pathname.match(/^\/api\/items\/([\w-]+)\/returned$/);
    if (req.method === 'PATCH' && match) {
      const items = await readItems(); const item = items.find(entry => entry.id === match[1]);
      if (!item) return json(res, 404, { error: 'Listing not found.' });
      item.status = 'Returned'; item.returnedAt = new Date().toISOString(); await saveItems(items); return json(res, 200, item);
    }
    if (req.method === 'GET' && await staticFile(url.pathname, res)) return;
    return json(res, 404, { error: 'Route not found.' });
  } catch (error) { return json(res, 400, { error: error.message || 'Request failed.' }); }
});
readItems().then(() => server.listen(PORT, () => console.log(`Team CodeX app running at http://127.0.0.1:${PORT}`)));
