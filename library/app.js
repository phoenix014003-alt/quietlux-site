(async () => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const LS = { get(k, d) { try { return JSON.parse(localStorage.getItem('al-' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('al-' + k, JSON.stringify(v)); } catch {} } };
const P = { search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', plus: '<path d="M12 5v14M5 12h14"/>', check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>', star: '<path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"/>', copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3"/>', open: '<path d="M8 16 17 7M9 7h8v8"/>', l: '<path d="m14 6-6 6 6 6"/>', r: '<path d="m10 6 6 6-6 6"/>', re: '<path d="M19 12a7 7 0 1 1-2-5l2 2M19 4v5h-5"/>', list: '<path d="M4 7h16M4 12h16M4 17h16"/>', grid: '<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>' };
const I = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
const main = $('#main');
let base;
try { base = await (await fetch('sites.json')).json(); }
catch { main.innerHTML = '<p class="load">The library could not load. Check your connection and refresh the page.</p>'; return; }
let local = LS.get('local', []), fav = LS.get('fav', []), notes = LS.get('notes', {}), pick = LS.get('pick', []);
let ALL, health = {};
const build = () => { ALL = [...local.map(s => ({ ...s, local: true })), ...base.filter(b => !local.some(l => l.url === b.url && l.url))]; };
build();
const by = id => ALL.find(s => s.id === id), tops = () => ALL.filter(s => !s.of), vers = id => ALL.filter(s => s.of === id);
const q0 = new URLSearchParams(location.search);
const client = q0.get('pick') ? q0.get('pick').split(',').map(by).filter(Boolean) : null;
const S = { q: '', niche: 'All', sort: LS.get('sort', 'new'), view: LS.get('view', 'grid'), fav: false };
let shown = [];
const nice = u => (u || '').replace(/^https?:\/\//, '').replace(/\/$/, '');
const when = d => d ? new Date(d + 'T00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
const canFrame = s => s.url && (health[s.id] ? health[s.id].frame !== false : s.frame !== false);
const shotUrl = (s, m) => s.local ? null : (m ? s.mshot : s.shot) ? `shots/${s.id}${m ? '-m' : ''}.webp` : s.url ? `api/shot?id=${s.id}${m ? '&m=1' : ''}` : null;
let tt; const toast = t => { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 2200); };
async function copy(t, msg) { try { await navigator.clipboard.writeText(t); } catch { const a = document.createElement('textarea'); a.value = t; (document.querySelector('dialog[open]') || document.body).append(a); a.select(); document.execCommand('copy'); a.remove(); } toast(msg || 'Copied'); }

/* ---------- cards ---------- */
function shot(s, label = true) {
  const u = shotUrl(s), c = s.color || ['#201b14', '#cda657'];
  const inner = u ? `<img class="long" loading="lazy" src="${esc(u)}" alt="${esc(s.name)} homepage" data-shot="${esc(s.id)}">` : `<span class="name">${esc(s.name)}</span>${s.url ? `<span class="mini" data-mini="${esc(s.id)}"></span>` : ''}`;
  return `<button class="shot" style="--c1:${esc(c[0])};--c2:${esc(c[1])}" data-view="${esc(s.id)}" ${label ? `aria-label="Preview ${esc(s.name)}"` : 'tabindex="-1" aria-hidden="true"'}>${inner}</button>`;
}
function sub(s) {
  const h = health[s.id], bits = [s.niche, s.kind];
  if (s.local) bits.push('Only on this device'); else if (!s.url) bits.push('Screenshots only');
  return bits.map(esc).join(', ') + (h && !h.ok ? ' <em>Link not opening</em>' : '');
}
const pickBtn = s => { const on = pick.includes(s.id); return `<button class="ic" data-pick="${esc(s.id)}" aria-pressed="${on}" aria-label="${on ? 'Remove from' : 'Add to'} shortlist" title="Shortlist">${I(on ? 'check' : 'plus')}</button>`; };
const favBtn = s => `<button class="ic" data-fav="${esc(s.id)}" aria-pressed="${fav.includes(s.id)}" aria-label="Favourite" title="Favourite">${I('star')}</button>`;
function card(s) {
  const v = vers(s.id).length;
  return `<article class="card">${shot(s)}<div class="meta"><div><h2>${esc(s.name)}</h2><p class="sub">${sub(s)}</p></div>${client ? '' : `<div class="acts">${favBtn(s)}${pickBtn(s)}</div>`}</div>
  <p>${esc(s.blurb)}</p><div class="row">${s.url ? `<a class="lnk" href="${esc(s.url)}" target="_blank" rel="noopener">Open site</a>${client ? '' : `<button class="lnk" data-copy="${esc(s.url)}">Copy link</button>`}` : ''}<button class="lnk" data-view="${esc(s.id)}">Preview</button>${v && !client ? `<button class="lnk" data-view="${esc(s.id)}" data-side="1">${v} earlier ${v > 1 ? 'versions' : 'version'}</button>` : ''}</div></article>`;
}
const row = s => `<div class="li">${shot(s)}<div><h2>${esc(s.name)}</h2><p class="sub g">${esc(s.niche)}</p></div><span class="g">${esc(nice(s.url) || 'Screenshots only')}</span><span class="g">${when(s.date)}</span><div class="acts">${s.url ? `<button class="ic" data-copy="${esc(s.url)}" aria-label="Copy link" title="Copy link">${I('copy')}</button>` : ''}${pickBtn(s)}</div></div>`;

function results() {
  const w = S.q.toLowerCase().split(/\s+/).filter(Boolean);
  let r = tops().filter(s => (S.niche === 'All' || s.niche === S.niche) && (!S.fav || fav.includes(s.id)));
  if (w.length) r = r.filter(s => { const t = [s.name, s.niche, s.kind, s.stack, s.blurb, s.url, ...(s.tags || []), notes[s.id]].join(' ').toLowerCase(); return w.every(x => t.includes(x)); });
  if (S.sort === 'az') r = [...r].sort((a, b) => a.name.localeCompare(b.name));
  if (S.sort === 'new') r = [...r].sort((a, b) => (a.kind === 'Our own') - (b.kind === 'Our own') || (b.date || '').localeCompare(a.date || ''));
  if (S.sort === 'niche') r = [...r].sort((a, b) => a.niche.localeCompare(b.niche) || a.name.localeCompare(b.name));
  return r;
}
function paint() {
  shown = results();
  $('#res').innerHTML = shown.length ? `<div class="${S.view}">${shown.map(S.view === 'list' ? row : card).join('')}</div>` : `<p class="empty">Nothing matches that. <button class="lnk" data-clear>Clear search and filters</button></p>`;
  $('#cnt').textContent = shown.length === tops().length ? `${shown.length} websites` : `${shown.length} of ${tops().length} websites`;
  $$('.chip[data-n]').forEach(b => b.setAttribute('aria-pressed', b.dataset.n === S.niche));
  after();
}
const io = new IntersectionObserver(es => es.forEach(e => {
  const m = e.target, s = by(m.dataset.mini);
  if (e.isIntersecting && !m.firstChild && s && canFrame(s)) { const f = document.createElement('iframe'); f.src = s.url; f.title = s.name; f.tabIndex = -1; f.style.transform = `scale(${m.clientWidth / 1360})`; m.append(f); }
  else if (!e.isIntersecting) m.replaceChildren();
}), { rootMargin: '150px' });
function after() {
  $$('.shot').forEach(b => b.style.setProperty('--sh', b.clientHeight + 'px'));
  $$('[data-mini]').forEach(m => io.observe(m));
  $$('img[data-shot]').forEach(im => im.onerror = () => { const s = by(im.dataset.shot), b = im.parentNode; im.remove(); if (b && s) { b.innerHTML = `<span class="name">${esc(s.name)}</span><span class="mini" data-mini="${esc(s.id)}"></span>`; io.observe($('.mini', b)); } });
}
function tray() {
  pick = pick.filter(by); LS.set('pick', pick); const t = $('#tray');
  t.hidden = !pick.length || !!client;
  t.innerHTML = `<span>${pick.length} shortlisted</span><button class="btn cmpb" data-compare ${pick.length === 2 ? '' : 'disabled'} title="Pick exactly two to compare">Compare</button><button class="btn pri" data-send>Send to client</button><button class="ic" data-unpick aria-label="Clear shortlist">${I('x')}</button>`;
}

/* ---------- pages ---------- */
function home() {
  const ns = {}; tops().forEach(s => ns[s.niche] = (ns[s.niche] || 0) + 1);
  const chips = Object.entries(ns).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  $('#topact').innerHTML = `<button class="btn" data-add>${I('plus')}Add site</button>`;
  main.innerHTML = `<section class="hero"><h1>Every site we’ve built</h1><p>Search it, preview it on any screen, then send the right ones to a client.</p>
  <div class="reel">${tops().filter(s => s.mshot && s.kind !== 'Our own').map(s => `<button class="ph" data-view="${s.id}" data-dev="phone" aria-label="Preview ${esc(s.name)} on phone"><img src="${shotUrl(s, 1)}" alt=""></button>`).join('')}</div></section>
  <section class="bar"><div class="search">${I('search')}<input id="q" type="search" placeholder="Search websites" aria-label="Search websites" value="${esc(S.q)}"></div>
  <div class="chips" role="group" aria-label="Filter by niche"><button class="chip" data-n="All">All</button>${chips.map(([n, c]) => `<button class="chip" data-n="${esc(n)}">${esc(n)}<i>${c}</i></button>`).join('')}</div>
  <div class="tools"><select class="sel" id="sort" aria-label="Sort"><option value="new">Newest</option><option value="az">A to Z</option><option value="niche">By niche</option></select>
  <button class="ic" id="favf" aria-pressed="${S.fav}" aria-label="Show favourites only" title="Favourites only">${I('star')}</button><button class="ic" id="vw" aria-label="Switch between grid and list" title="Grid or list">${I(S.view === 'grid' ? 'list' : 'grid')}</button></div></section>
  <div class="count"><span id="cnt"></span><button class="lnk" data-pickall>Shortlist all shown</button></div><div id="res"></div>`;
  $('#sort').value = S.sort;
  $('#q').oninput = e => { S.q = e.target.value; paint(); };
  $('#sort').onchange = e => { S.sort = e.target.value; LS.set('sort', S.sort); paint(); };
  $('#favf').onclick = e => { S.fav = !S.fav; e.currentTarget.setAttribute('aria-pressed', S.fav); paint(); };
  $('#vw').onclick = e => { S.view = S.view === 'grid' ? 'list' : 'grid'; LS.set('view', S.view); e.currentTarget.innerHTML = I(S.view === 'grid' ? 'list' : 'grid'); paint(); };
  foot(); paint(); tray();
}
function foot() {
  const h = Object.values(health), bad = h.filter(x => !x.ok).length;
  $('#foot').innerHTML = client ? `<span>Akshar, web design and digital marketing</span><a class="lnk" href="https://wa.me/919518438659" target="_blank" rel="noopener">WhatsApp us</a><a class="lnk" href="https://akshar-sma.vercel.app" target="_blank" rel="noopener">About Akshar</a>`
    : `<span>${h.length ? (bad ? `${bad} of ${h.length} links not opening` : `All ${h.length} live links working`) : 'Checking links…'}</span><button class="lnk" data-csv>Download list as CSV</button><button class="lnk" data-copyall>Copy all links</button>`;
}
function clientPage() {
  const who = (q0.get('for') || '').slice(0, 60);
  document.title = 'Selected work, Akshar'; $('.brand span').textContent = 'Akshar'; $('.brand').href = 'https://akshar-sma.vercel.app';
  $('#topact').innerHTML = `<a class="btn pri" href="https://wa.me/919518438659" target="_blank" rel="noopener">WhatsApp us</a>`;
  shown = client;
  main.innerHTML = `<section class="hero"><h1>Selected work${who ? ' for ' + esc(who) : ''}</h1><p>Tap any preview to look around on desktop, tablet or phone.</p></section><div class="grid" style="padding-top:44px">${client.map(card).join('')}</div>`;
  foot(); after();
}

/* ---------- viewer ---------- */
const V = $('#viewer'), DEV = { desktop: [1360, 850], tablet: [820, 1120], phone: [390, 844] };
let cur, dev = 'desktop', live = true;
function fit(box, s, d, lv) {
  const [w, h] = DEV[d], st = box.getBoundingClientRect(), pad = innerWidth < 760 ? 0 : 28, aw = st.width - pad * 2, ah = st.height - pad * 2;
  let W = w, H = h, k;
  if (d === 'desktop') { k = Math.min(1, aw / w); H = Math.max(500, Math.min(ah / k, 1000)); if (H * k > ah) k = ah / H; }
  else if (d === 'phone' && innerWidth < 760) { W = Math.round(aw); H = Math.round(ah); k = 1; }
  else { H = Math.min(h, Math.max(560, ah)); k = Math.min(1, aw / w, ah / H); }
  const F = document.createElement('div'); F.className = 'frame';
  F.style.cssText = `width:${W * k}px;height:${H * k}px;margin:${-H * k / 2}px 0 0 ${-W * k / 2}px`;
  if (lv && canFrame(s)) { F.innerHTML = '<span class="wait">Loading the live site…</span>'; const f = document.createElement('iframe'); f.src = s.url; f.title = s.name; f.allow = 'fullscreen'; f.style.cssText = `width:${W}px;height:${H}px;transform:scale(${k})`; F.append(f); }
  else { F.classList.add('sc'); F.tabIndex = 0; const u = shotUrl(s, d === 'phone'); F.innerHTML = u ? `<img src="${esc(u)}" alt="${esc(s.name)} screenshot">` : `<span class="wait">No screenshot yet</span>`; }
  box.replaceChildren(F);
}
function stage() { fit($('.stage', V), cur, dev, live); $$('[data-d]', V).forEach(b => b.setAttribute('aria-pressed', b.dataset.d === dev)); $$('[data-l]', V).forEach(b => b.setAttribute('aria-pressed', (b.dataset.l === '1') === (live && canFrame(cur)))); }
function qr(u) { try { const c = qrcode(0, 'M'); c.addData(u); c.make(); return c.createSvgTag({ cellSize: 4, margin: 0, scalable: true }); } catch { return ''; } }
function view(id, o = {}) {
  const s = by(id); if (!s) return; cur = s; if (o.dev) dev = o.dev; live = true;
  const p = s.of ? by(s.of) : null, vs = vers(s.id), c = s.color || [];
  V.innerHTML = `<div class="vw"><div class="vtop"><button class="ic nav" data-go="-1" aria-label="Previous site">${I('l')}</button><button class="ic nav" data-go="1" aria-label="Next site">${I('r')}</button><h2>${esc(p ? p.name + ', ' + s.name.toLowerCase() : s.name)}</h2>
  <div class="seg" role="group" aria-label="Screen size">${Object.keys(DEV).map(d => `<button data-d="${d}">${d[0].toUpperCase() + d.slice(1)}</button>`).join('')}</div>
  <button class="btn vmore" data-more>Details</button><button class="ic rl" data-reload aria-label="Reload preview">${I('re')}</button>
  ${s.url ? `<a class="btn pri" href="${esc(s.url)}" target="_blank" rel="noopener">Open${I('open')}</a>` : ''}<button class="ic" data-close aria-label="Close preview">${I('x')}</button></div>
  <div class="vbody"><div class="stage"></div><aside class="side${o.side ? ' on' : ''}"><p>${esc(s.blurb)}</p>
  ${canFrame(s) && shotUrl(s) ? `<div class="seg" style="margin-top:18px;width:max-content"><button data-l="1">Live</button><button data-l="0">Screenshot</button></div>` : `<p style="margin-top:14px;color:var(--mute)">${s.url ? 'This site doesn’t allow live previews, so you’re seeing a screenshot. Scroll it, or open the site.' : 'There is no public link for this one, so you’re seeing screenshots.'}</p>`}
  <dl><dt>Niche</dt><dd>${esc(s.niche)}</dd><dt>Type</dt><dd>${esc(s.kind)}</dd>${s.stack ? `<dt>Built on</dt><dd>${esc(s.stack)}</dd>` : ''}${s.date ? `<dt>Built</dt><dd>${when(s.date)}</dd>` : ''}${s.tags && s.tags.length ? `<dt>Features</dt><dd>${esc(s.tags.join(', '))}</dd>` : ''}${s.url ? `<dt>Link</dt><dd>${esc(nice(s.url))}</dd>` : ''}</dl>
  <div class="end">${s.url ? `<button class="btn" data-copy="${esc(s.url)}">${I('copy')}Copy link</button>` : ''}${client || s.of ? '' : `<span class="acts">${favBtn(s)}${pickBtn(s)}</span>`}</div>
  ${vs.length && !client ? `<h3>Earlier versions</h3><div class="vers">${vs.map(x => `<button data-view="${x.id}"><span class="shot">${shotUrl(x) ? `<img src="${shotUrl(x)}" alt="">` : ''}</span><span>${esc(x.name)}<small>${when(x.date)}</small></span></button>`).join('')}</div>` : ''}${p ? `<div class="end"><button class="btn" data-view="${p.id}">Back to the latest</button></div>` : ''}
  ${c.length ? `<h3>Colours</h3><div class="sw">${c.map(x => `<button data-copy="${esc(x)}" title="Copy"><i style="background:${esc(x)}"></i>${esc(x)}</button>`).join('')}</div>` : ''}
  ${s.url ? `<h3>Scan to open on a phone</h3><div class="qr">${qr(s.url)}</div>` : ''}
  ${client ? '' : `<h3>Private note</h3><textarea id="note" placeholder="Only saved on this device" aria-label="Private note">${esc(notes[s.id])}</textarea>`}
  ${s.local ? `<div class="end"><button class="btn" data-claude="${esc(s.id)}">Copy request for Claude</button><button class="btn" data-del="${esc(s.id)}">Remove</button></div>` : ''}</aside></div></div>`;
  if (!V.open) V.showModal(); document.body.style.overflow = 'hidden';
  history.replaceState(0, '', location.pathname + location.search + '#' + s.id);
  stage(); const n = $('#note'); if (n) n.oninput = () => { notes[s.id] = n.value; LS.set('notes', notes); };
}
function go(n) { if (!cur) return; const l = shown.length ? shown : tops(), i = l.findIndex(x => x.id === (cur.of || cur.id)); view(l[(i + n + l.length) % l.length].id); }
V.addEventListener('close', () => { V.innerHTML = ''; cur = null; document.body.style.overflow = ''; history.replaceState(0, '', location.pathname + location.search); });
function compare() {
  const [a, b] = pick.map(by); cur = null;
  V.innerHTML = `<div class="vw"><div class="vtop"><h2>${esc(a.name)} and ${esc(b.name)}</h2><div class="seg">${['desktop', 'phone'].map(d => `<button data-cd="${d}" aria-pressed="${d === 'desktop'}">${d[0].toUpperCase() + d.slice(1)}</button>`).join('')}</div><button class="ic" data-close aria-label="Close">${I('x')}</button></div><div class="cmp"><div></div><div></div></div></div>`;
  V.showModal(); document.body.style.overflow = 'hidden';
  const p = d => $$('.cmp>div', V).forEach((x, i) => fit(x, [a, b][i], d, true)); p('desktop');
  $$('[data-cd]', V).forEach(x => x.onclick = () => { $$('[data-cd]', V).forEach(y => y.setAttribute('aria-pressed', y === x)); p(x.dataset.cd); });
}
let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (cur && V.open) { if (document.activeElement?.id !== 'note') stage(); } $$('.shot').forEach(b => b.style.setProperty('--sh', b.clientHeight + 'px')); }, 250); });

/* ---------- sheets ---------- */
const H = $('#sheet');
const sheet = h => { H.innerHTML = `<div class="sh"><button class="ic shx" data-hclose aria-label="Close">${I('x')}</button>${h}</div>`; H.showModal(); };
function send() {
  const ss = pick.map(by), pub = ss.filter(s => !s.local);
  sheet(`<h2>Send to client</h2><p>${ss.length} ${ss.length > 1 ? 'sites' : 'site'}. Edit the message if you like.</p><label class="fld">Client or brand name <small>(optional)</small><input id="cn" autocomplete="off"></label><label class="fld">Message<textarea id="cm"></textarea></label>
  <div class="end"><a class="btn pri" id="wa" target="_blank" rel="noopener">Open WhatsApp</a><button class="btn" id="cc">Copy message</button>${pub.length ? '<button class="btn" id="cl">Copy client page link</button>' : ''}</div>${pub.length ? '<p style="margin-top:16px;color:var(--mute)">The client page shows only these sites, with your WhatsApp button on it.</p>' : ''}`);
  const n = $('#cn'), m = $('#cm');
  const link = () => `${location.origin}${location.pathname}?pick=${pub.map(s => s.id).join(',')}${n.value.trim() ? '&for=' + encodeURIComponent(n.value.trim()) : ''}`;
  const wa = () => $('#wa').href = 'https://wa.me/?text=' + encodeURIComponent(m.value);
  const fill = () => { m.value = `Hi${n.value.trim() ? ' ' + n.value.trim() : ''}, here are a few websites we've made:\n\n${ss.filter(s => s.url).map(s => `${s.name} (${s.niche.toLowerCase()})\n${s.url}`).join('\n\n')}${pub.length ? `\n\nAll of them in one place:\n${link()}` : ''}\n\nTell me which one feels closest to what you want.`; wa(); };
  fill(); n.oninput = fill; m.oninput = wa; $('#cc').onclick = () => copy(m.value, 'Message copied'); if ($('#cl')) $('#cl').onclick = () => copy(link(), 'Client page link copied');
}
const ask = s => `Add this website to the Akshar library:\nName: ${s.name}\nLink: ${s.url}\nNiche: ${s.niche}\nType: ${s.kind}\nAbout: ${s.blurb}`;
function add() {
  const ns = [...new Set(tops().map(s => s.niche))].sort();
  sheet(`<h2>Add a website</h2><p>It shows up here on this device straight away. To add it for everyone, paste the copied request to Claude.</p><form id="af"><label class="fld">Link<input name="url" type="text" inputmode="url" required placeholder="example.vercel.app"></label><div class="two"><label class="fld">Name<input name="name" required></label><label class="fld">Niche<input name="niche" list="nl" required><datalist id="nl">${ns.map(n => `<option>${esc(n)}</option>`).join('')}</datalist></label></div><label class="fld">Type<select name="kind"><option>Concept</option><option>Client demo</option><option>Live store</option><option>Our own</option></select></label><label class="fld">One line about it <small>(optional)</small><input name="blurb"></label><p id="ae" style="color:var(--bad);margin-top:12px" hidden></p><div class="end"><button class="btn pri">Add and copy request</button></div></form>`);
  $('#af').onsubmit = e => {
    e.preventDefault(); const f = Object.fromEntries(new FormData(e.target)); let u;
    try { u = new URL(/^https?:\/\//i.test(f.url) ? f.url : 'https://' + f.url.trim()); if (!u.hostname.includes('.')) throw 0; } catch { const x = $('#ae'); x.textContent = 'That link doesn’t look right. Paste the full address, like example.vercel.app.'; x.hidden = false; return; }
    if (ALL.some(s => nice(s.url) === nice(u.href))) { const x = $('#ae'); x.textContent = 'That site is already in the library.'; x.hidden = false; return; }
    const d = new Date(), s = { id: 'my-' + Date.now().toString(36), name: f.name.trim(), url: u.href.replace(/\/$/, ''), niche: f.niche.trim(), kind: f.kind, blurb: f.blurb.trim(), tags: [], date: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, 0)}-${String(d.getDate()).padStart(2, 0)}` };
    local.unshift(s); LS.set('local', local); build(); H.close(); S.q = ''; S.niche = 'All'; S.fav = false; home(); copy(ask(s), 'Added here. Request copied for Claude');
  };
}
function csv() {
  const r = [['Name', 'Link', 'Niche', 'Type', 'Built on', 'Date', 'Features', 'Version of'], ...ALL.map(s => [s.name, s.url, s.niche, s.kind, s.stack, s.date, (s.tags || []).join('; '), s.of ? by(s.of)?.name : ''])];
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + r.map(x => x.map(c => `"${String(c ?? '').replace(/"/g, '""')}"`).join(',')).join('\n')], { type: 'text/csv' })); a.download = 'akshar-websites.csv'; a.click();
}

/* ---------- events ---------- */
const flip = (arr, id) => arr.includes(id) ? arr.filter(x => x !== id) : [...arr, id];
document.addEventListener('click', e => {
  const t = e.target.closest('button,a'); if (!t) return; const d = t.dataset;
  if (d.copy) copy(d.copy, d.copy[0] === '#' ? 'Colour copied' : 'Link copied');
  else if (d.view) view(d.view, { dev: d.dev || (cur ? dev : innerWidth < 760 ? 'phone' : 'desktop'), side: d.side });
  else if (d.pick) { pick = flip(pick, d.pick); $$(`[data-pick="${CSS.escape(d.pick)}"]`).forEach(b => b.outerHTML = pickBtn(by(d.pick))); tray(); }
  else if (d.fav) { fav = flip(fav, d.fav); LS.set('fav', fav); $$(`[data-fav="${CSS.escape(d.fav)}"]`).forEach(b => b.setAttribute('aria-pressed', fav.includes(d.fav))); if (S.fav) paint(); }
  else if (d.n) { S.niche = d.n; paint(); const y = $('.bar').offsetTop; if (scrollY > y) scrollTo({ top: y }); }
  else if ('clear' in d) { S.q = ''; S.niche = 'All'; S.fav = false; home(); }
  else if ('pickall' in d) { pick = [...new Set([...pick, ...shown.map(s => s.id)])]; paint(); tray(); }
  else if ('unpick' in d) { pick = []; tray(); paint(); }
  else if ('send' in d) send(); else if ('compare' in d) compare(); else if ('add' in d) add(); else if ('csv' in d) csv();
  else if ('copyall' in d) copy(tops().filter(s => s.url).map(s => `${s.name}: ${s.url}`).join('\n'), 'All links copied');
  else if (d.d) { dev = d.d; stage(); } else if (d.l) { live = d.l === '1'; stage(); }
  else if (d.go) go(+d.go); else if ('reload' in d) stage(); else if ('more' in d) $('.side', V).classList.toggle('on');
  else if ('close' in d) V.close(); else if ('hclose' in d) H.close();
  else if (d.claude) copy(ask(by(d.claude)), 'Request copied'); else if (d.del) { local = local.filter(s => s.id !== d.del); LS.set('local', local); build(); V.close(); home(); }
});
H.addEventListener('click', e => { if (e.target === H) H.close(); });
V.addEventListener('click', e => { if (e.target.closest('.stage')) $('.side', V)?.classList.remove('on'); });
document.addEventListener('keydown', e => {
  if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  if (V.open && cur) { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }
  else if (e.key === '/' && $('#q') && !H.open) { e.preventDefault(); $('#q').focus(); }
});

client && client.length ? clientPage() : home();
const h0 = decodeURIComponent(location.hash.slice(1)); if (h0 && by(h0)) view(h0, { dev: innerWidth < 760 ? 'phone' : 'desktop' });
fetch('api/check').then(r => r.json()).then(j => { health = j.sites || {}; foot(); if (Object.values(health).some(x => !x.ok) && !client) paint(); }).catch(() => { if (!client) $('#foot span').textContent = 'Could not check the links right now'; });
})();
