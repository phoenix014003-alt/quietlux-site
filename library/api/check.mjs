// Is each listed site up, how fast did it answer, and may it be shown in a frame?
const RAW = 'https://raw.githubusercontent.com/phoenix014003-alt/quietlux-site/main/library/sites.json';
const load = () => fetch(RAW).then(r => r.json());
export default async function handler(req, res) {
  const sites = await load();
  const out = {};
  await Promise.all(sites.filter(s => s.url).map(async s => {
    const t = Date.now();
    try {
      const r = await fetch(s.url, { signal: AbortSignal.timeout(12000), headers: { 'user-agent': 'Mozilla/5.0 (compatible; AksharLibrary)' } });
      const ms = Date.now() - t;
      const xf = r.headers.get('x-frame-options'), csp = r.headers.get('content-security-policy') || '';
      out[s.id] = { ok: r.ok && !/\/password$/.test(r.url), code: r.status, ms, frame: !xf && !/frame-ancestors/.test(csp), locked: /\/password$/.test(r.url) || undefined };
    } catch (e) { out[s.id] = { ok: false, code: 0 }; }
  }));
  res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
  res.json({ at: Date.now(), sites: out });
}
