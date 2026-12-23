// Real screenshot of a site in sites.json. Only listed sites, so this is not an open proxy.
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';
const RAW = 'https://raw.githubusercontent.com/phoenix014003-alt/quietlux-site/main/library/sites.json';
const load = () => fetch(RAW).then(r => r.json());
export default async function handler(req, res) {
  const sites = await load();
  const q = new URL(req.url, 'http://x').searchParams;
  const s = sites.find(x => x.id === q.get('id') && x.url);
  if (!s) return res.status(404).json({ error: 'Unknown site' });
  const phone = q.get('m') === '1';
  let b;
  try {
    b = await puppeteer.launch({ args: [...chromium.args, '--hide-scrollbars'], executablePath: await chromium.executablePath(), headless: 'shell' });
    const p = await b.newPage();
    const W = phone ? 390 : 1360, H = phone ? 844 : 850, max = phone ? 2200 : 3000;
    await p.setViewport({ width: W, height: H, deviceScaleFactor: phone ? 1.4 : 0.75, isMobile: phone, hasTouch: phone });
    const r = await p.goto(s.url, { waitUntil: 'load', timeout: 40000 }).catch(() => null);
    await p.waitForNetworkIdle({ idleTime: 700, timeout: 8000 }).catch(() => {});
    const h = await p.evaluate(async () => {
      const el = document.scrollingElement; const end = Math.min(el.scrollHeight, 3600);
      for (let y = 0; y < end; y += 500) { scrollTo(0, y); await new Promise(r => setTimeout(r, 180)); }
      scrollTo(0, 0); await new Promise(r => setTimeout(r, 1200)); return el.scrollHeight;
    });
    const buf = await p.screenshot({ type: 'webp', quality: 74, captureBeyondViewport: true, clip: { x: 0, y: 0, width: W, height: q.get('top') ? H : Math.max(H, Math.min(h, max)) } });
    if (q.get('b64')) return res.json({ id: s.id, status: r && r.status(), title: await p.title(), height: h, end: p.url(), data: Buffer.from(buf).toString('base64') });
    res.setHeader('Content-Type', 'image/webp');
    res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=604800, stale-while-revalidate=2592000');
    res.end(Buffer.from(buf));
  } catch (e) { res.status(502).json({ error: String(e && e.message).slice(0, 300) }); }
  finally { if (b) await b.close().catch(() => {}); }
}
