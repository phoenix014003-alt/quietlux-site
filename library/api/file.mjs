// Serves the library straight from GitHub, so a push updates the live site without a redeploy.
const RAW = 'https://raw.githubusercontent.com/phoenix014003-alt/quietlux-site/main/library/';
const T = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', json: 'application/json; charset=utf-8', webp: 'image/webp', svg: 'image/svg+xml', png: 'image/png' };
export default async function handler(req, res) {
  const p = new URL(req.url, 'http://x').searchParams.get('p') || 'index.html';
  const ext = p.split('.').pop();
  if (!/^[\w-]+(\/[\w-]+)?\.\w+$/.test(p) || !T[ext]) return res.status(404).send('Not found');
  const r = await fetch(RAW + p);
  if (!r.ok) return res.status(r.status === 404 ? 404 : 502).send('Not found');
  res.setHeader('Content-Type', T[ext]);
  res.setHeader('Cache-Control', /webp|png/.test(ext) ? 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=2592000' : 'public, max-age=0, s-maxage=60, stale-while-revalidate=86400');
  res.end(Buffer.from(await r.arrayBuffer()));
}
