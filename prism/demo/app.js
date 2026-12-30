/* PRISM live demo. Plain JavaScript, no libraries.
   To rename the product, change BRAND and logo.png. */
{
const BRAND = 'PRISM';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const gbp = (v, d = 0) => (v < 0 ? '-' : '') + '£' + Math.abs(v).toLocaleString('en-GB', { minimumFractionDigits: d, maximumFractionDigits: d });
const sgn = (v, d = 0) => (v > 0 ? '+' : '') + gbp(v, d);
const mil = v => '£' + (v / 1e6).toFixed(1) + 'M';
const pct = (v, d = 1) => (v > 0 ? '+' : '') + v.toFixed(d) + '%';
const tm = m => { const h = Math.floor(m / 60), x = String(m % 60).padStart(2, '0'); return `${((h + 11) % 12) + 1}:${x} ${h < 12 ? 'AM' : 'PM'}`; };
const cls = v => v < 0 ? 'down' : 'up';
const ORDER = ['review', 'sent', 'cleared', 'messaged', 'agreed', 'placed'];

/* ---------- state ---------- */
const fresh = () => ({
  now: 565, valAt: 565, f: 1, paused: false, conn: 'ok', slow: false, stream: 'live', moved: false,
  stage: 'review', target: 38, reason: '', times: {}, snap: null, log: [], draft: '',
  inbox: INBOX.map(x => ({ ...x, done: false })), done: {}, hm: HARRINGTON_MSGS.map(m => [...m]), extra: {}, read: {},
  thread: 'harrington', inThread: false, client: 'harrington', tab: 'Overview', level: 'all', doc: 'All', book: 'attention', bookQ: '', sort: ['level', 1], range: 'This year', voice: 'adviser',
  txQ: '', txK: 'All', ask: 0, asked: '', every: 5, big: false, calm: false, dark: false, sel: 0, guide: true, step: 0, err: '', editing: false, notes: false, seen: false
});
let S = fresh();
const KEY = 'prism-demo-prefs';
const night = matchMedia('(prefers-color-scheme: dark)');
let look = 'auto';
const isDark = () => look === 'dark' || (look === 'auto' && night.matches);
try { const p = JSON.parse(localStorage.getItem(KEY) || '{}'); for (const k of ['big', 'calm', 'every']) if (k in p) S[k] = p[k]; if (p.look === 'dark' || p.look === 'light') look = p.look; } catch (e) {}
const savePrefs = () => { try { localStorage.setItem(KEY, JSON.stringify({ big: S.big, calm: S.calm, every: S.every, look })); } catch (e) {} };
const at = s => ORDER.indexOf(S.stage) >= ORDER.indexOf(s);

/* ---------- figures: everything is worked out from one model ---------- */
const weights = () => ASSETS.map(a => ({ ...a, w: a.w + (S.moved ? (a.id === 'us' ? .1 : a.id === 'fi' ? -.1 : 0) : 0) }));
const accounts = f => ACCOUNTS.map(a => ({ no: a[0], type: a[1], who: a[2], v: Math.round(a[3] * f / 10) * 10, y: a[4] }));
const total = (f = S.f) => accounts(f).reduce((s, a) => s + a.v, 0);
const clientVal = c => c.id === 'harrington' ? total() : c.value;
const bookVal = () => CLIENTS.reduce((s, c) => s + clientVal(c), 0);
const takeSnap = () => ({ at: S.valAt, f: S.f, total: total(), w: weights().map(a => a.w), target: S.target });
const plan = (s = S.snap || takeSnap()) => {
  const now = ASSETS.map((a, i) => ({ ...a, w: s.w[i] }));
  const k = (now[0].w - s.target) / (now[0].w - 38);
  const rows = now.map(a => { const after = a.w + (a.target - a.w) * k; return { ...a, after, move: Math.round((after - a.w) * s.total / 100) }; });
  return { ...s, rows, k, out: -rows[0].move, gains: Math.round(12400 * (now[0].w - s.target) / 3.2 / 10) * 10, cost: 340 };
};
const snapNow = () => { if (!S.snap) S.snap = takeSnap(); return plan(S.snap); };
const stamp = m => `${tm(m)}, 21 August 2026`;
const note = t => S.log.unshift([S.now, t]);

/* ---------- small parts ---------- */
const IC = {
  moon: '<path d="M20 14.500A8.200 8.200 0 0 1 9.500 4a8.200 8.200 0 1 0 10.500 10.500z"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400"/>',
  today: '<path d="M4 13h7V4H4zM13 20h7v-9h-7zM13 4v4h7V4zM4 20h7v-4H4z"/>', clients: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.4 2.6-5.6 6-5.6s6 2.2 6 5.6M16 5.2a3 3 0 0 1 0 5.6M18 14.8c1.9.8 3 2.6 3 5.2"/>',
  inbox: '<path d="M4 13l2.500-8h11L20 13v6H4zM4 13h5l1 2.500h4L15 13h5"/>', review: '<path d="M12 3l7 3v5.500c0 4.500-3 7.700-7 9.500-4-1.800-7-5-7-9.500V6z"/><path d="M9 12l2.200 2.200L15.300 10"/>',
  portfolio: '<path d="M12 3v9h9a9 9 0 1 1-9-9z"/><path d="M16 3.500A9 9 0 0 1 20.500 8H16z"/>', performance: '<path d="M4 4v16h16M7.500 15l3.500-4 3 2.500L19.500 7"/>', markets: '<path d="M6 4v3M6 15v4M12 6v3M12 17v3M18 3v4M18 13v4M4 7h4v8H4zM10 9h4v8h-4zM16 7h4v6h-4z"/>',
  messages: '<path d="M4 5h16v11H10l-4.500 4v-4H4z"/>', documents: '<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>', transactions: '<path d="M4 8h14l-3.500-3.500M20 16H6l3.500 3.500"/>', tasks: '<path d="M4 6l1.500 1.500L8.500 4.500M4 13l1.500 1.500 3-3M4 20l1.500 1.500 3-3M12 6h8M12 13h8M12 20h8"/>',
  preferences: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>', home: '<path d="M4 11l8-7 8 7v9h-5.500v-6h-5v6H4z"/>', holdings: '<path d="M4 6h16M4 12h16M4 18h10"/>', ask: '<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.300-1 .8-1 1.700M12 16.800v.1"/>',
  search: '<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/>', bell: '<path d="M6 16.500V11a6 6 0 1 1 12 0v5.500l1.500 1.500h-15zM10 20.500h4"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', swap: '<path d="M7 4L3.500 7.500 7 11M3.500 7.500H17M17 13l3.500 3.500L17 20M20.500 16.500H7"/>'
};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
const LV = { now: 'Act now', soon: 'Act soon', aware: 'Be aware' };
const lvl = l => l ? `<span class="lvl ${l}">${LV[l]}</span>` : '';
const btn = (t, act, o = {}) => `<button type="button" class="btn ${o.c || ''}" data-act="${act}"${o.v != null ? ` data-v="${esc(o.v)}"` : ''}${o.id ? ` id="${o.id}"` : ''}${o.off ? ' disabled' : ''}>${t}</button>`;
const live = (k, c = '') => `<span class="n ${c}" data-live="${k}">${LIVE[k]()}</span>`;
const fig = (l, v, c = '') => `<div><dt>${l}</dt><dd class="${c}">${v}</dd></div>`;
const kv = (l, v, c = '') => `<div class="kv"><span>${l}</span><span class="n ${c}">${v}</span></div>`;
const tagC = { 'On track': 'g1', Settled: 'g1', Current: 'g1', New: 'b1', Behind: 'r1', Expired: 'r1', Pending: 'a1', 'Needs action': 'a1', 'In progress': 'a1' };
const tag = t => `<span class="tag ${tagC[t] || ''}">${t}</span>`;
const by = id => CLIENTS.find(c => c.id === id);
const initials = n => n.replace(/^(Dr\.|Sir|The) /, '').split(/[ -]/).filter(w => w !== 'and').map(w => w[0]).filter((_, i, a) => i === 0 || i === a.length - 1).join('');
const seg = (act, list, cur, lab) => `<div class="seg" role="group" aria-label="${lab}">${list.map(x => { const [v, t] = Array.isArray(x) ? x : [x, x]; return `<button type="button" data-act="${act}" data-v="${esc(v)}" aria-pressed="${v === cur}">${t}</button>`; }).join('')}</div>`;
const empty = (a, b) => `<div class="empty"><strong>${a}</strong>${b}</div>`;
const hbar = (n, v, c) => `<div class="hb"><span>${n}</span><div><i style="width:${v}%;background:${c || 'var(--blue)'}"></i></div><span class="n">${v}%</span></div>`;
const split = w => `<div class="stack100" role="img" aria-label="${w.map(a => a.name + ' ' + a.w.toFixed(1) + '%').join(', ')}">${w.map(a => `<i style="width:${a.w}%;background:${a.c}"></i>`).join('')}</div>`;
const targetBar = (w, t = 38) => { const p = v => (v / 60 * 100).toFixed(2) + '%'; return `<div class="tb" role="img" aria-label="US shares are ${w.toFixed(1)}% now, against a target of ${t}% and an agreed range of 35.5% to 40.5%"><div class="tr"></div><div class="ok" style="left:${p(35.5)};width:${p(5)}"></div><div class="nw" style="width:${p(w)}"></div><div class="tg" style="left:${p(t)}"></div><span class="t1" style="left:${p(t)}">Target ${t.toFixed(1)}%</span><span class="t2" style="left:${p(w)}">Now ${w.toFixed(1)}%</span><span class="t3">0%</span><span class="t5" style="left:${p(38)}">Agreed range 35.5% to 40.5%</span><span class="t4">60%</span></div>`; };
const head = (h, p = '', right = '') => `<div class="head"><div><h1 tabindex="-1">${h}</h1>${p ? `<p>${p}</p>` : ''}</div>${right}</div>`;
const steps = () => {
  const c = Math.min(3, { review: 0, sent: 1, cleared: 2, messaged: 2, agreed: 3, placed: 3 }[S.stage] ?? 0), t = S.times;
  const L = [['You review', t.sent ? 'Approved ' + tm(t.sent) : 'Sarah'], ['Compliance checks', t.cleared ? 'Cleared ' + tm(t.cleared) : 'Over £500K'], ['Client agrees', t.agreed ? 'Agreed ' + tm(t.agreed) : 'Margaret'], ['Trades placed', t.placed ? tm(t.placed) : 'Dealing desk']];
  return `<ol class="steps">${L.map((x, i) => { const ok = i < c || (i === 3 && t.placed); return `<li class="${ok ? 'ok' : i === c ? 'on' : ''}"${i === c && !ok ? ' aria-current="step"' : ''}><i>${ok ? '✓' : i + 1}</i><span>${x[0]}<small>${x[1]}</small></span></li>`; }).join('')}</ol>`;
};
const changes = p => `<div class="ch h" aria-hidden="true"><span>Asset</span><span class="n1" style="text-align:right">Now</span><span>0% to 50% of the portfolio</span><span style="text-align:right">After</span><span style="text-align:right">Money moved</span></div>` + p.rows.map(r => { const x = v => v / 50 * 100; return `<div class="ch"><b>${r.name}</b><span class="n n1 sub">${r.w.toFixed(1)}%</span><div class="dt" aria-hidden="true"><i style="left:${x(Math.min(r.w, r.after))}%;width:${x(Math.abs(r.w - r.after))}%"></i><u style="left:${x(r.w)}%"></u><u style="left:${x(r.after)}%"></u></div><b class="n n2">${r.after.toFixed(1)}%</b><b class="n mv">${sgn(r.move)}</b></div>`; }).join('');

/* ---------- live figures ---------- */
const mk = MARKETS.map((m, i) => ({ ...m, open: m.base, hist: Array.from({ length: 40 }, (_, j) => m.base + (m.px - m.base) * (j / 39) + Math.sin(j * 1.7 + i) * m.base * .0007) }));
mk.forEach((m, i) => { m.hist[39] = m.px; const n = 150; m.lh = Array.from({ length: n }, (_, k) => { const t = k / (n - 1); return m.base + (m.px - m.base) * t + (Math.sin(k * .21 + i * 2) + Math.sin(k * .53 + i) * .6 + Math.sin(k * 1.3) * .25) * m.base * .0009 * (1 - t * .9); }); m.lh[n - 1] = m.px; });
const fmtPx = m => (m.kind === '$' ? '$' : '') + m.px.toLocaleString('en-GB', { minimumFractionDigits: m.dp, maximumFractionDigits: m.dp }) + (m.kind === '%' ? '%' : '');
const LIVE = {
  time: () => tm(S.valAt), book: () => mil(bookVal()), bookday: () => sgn(1290000 + total() - 31245000), ht: () => gbp(total()), hday: () => sgn(96560 + total() - 31245000), hdayp: () => pct((96560 + total() - 31245000) / (31148440) * 100, 2), inboxn: () => String(openInbox().length)
};
ACCOUNTS.forEach((a, i) => LIVE['ac' + i] = () => gbp(accounts(S.f)[i].v));
HOLDINGS.forEach((h, i) => { LIVE['hp' + i] = () => gbp(h[4] * lateF(h), 2); LIVE['hv' + i] = () => gbp(h[3] * h[4] * lateF(h)); });
const lateF = h => S.conn === 'late' && h[7] ? 1 : S.f;
mk.forEach((m, i) => { LIVE['mp' + i] = () => fmtPx(m); LIVE['mh' + i] = () => fmtPx({ ...m, px: Math.max(...m.lh) }); LIVE['ml' + i] = () => fmtPx({ ...m, px: Math.min(...m.lh) }); LIVE['mc' + i] = () => m.kind === '%' ? (m.px >= m.base ? '+' : '') + (m.px - m.base).toFixed(2) + ' pts' : pct((m.px / m.base - 1) * 100, 2); });
const nums = new Map();
function paint() {
  const t0 = performance.now(); let n = 0;
  for (const el of $$('[data-live]')) {
    const k = el.dataset.live, v = LIVE[k](); if (el.textContent === v) continue;
    const a = parseFloat(el.textContent.replace(/[^\d.-]/g, '')), b = parseFloat(v.replace(/[^\d.-]/g, ''));
    el.textContent = v; n++;
    if (k !== 'time' && k !== 'inboxn') { el.classList.remove('flash-u', 'flash-d'); void el.offsetWidth; el.classList.add(b >= a ? 'flash-u' : 'flash-d'); }
  }
  if (n) perf = [performance.now() - t0, n];
  const p = $('#perf'); if (p) p.textContent = perfText();
}
let perf = null;
const perfText = () => perf ? `Last update: ${perf[1]} figure${perf[1] > 1 ? 's' : ''} redrawn in ${perf[0] < .1 ? 'under 0.1' : perf[0].toFixed(1)} ms` : 'Waiting for the next update';
function spark(i) {
  const c = $('#sp' + i); if (!c) return; const h = mk[i].hist, a = Math.min(...h), b = Math.max(...h);
  c.setAttribute('points', h.map((v, j) => `${(j / 39 * 100).toFixed(1)},${(38 - (v - a) / (b - a || 1) * 34).toFixed(1)}`).join(' '));
}
const drawMk = () => { mk.forEach((_, i) => spark(i)); liveChart(); };
function liveChart() {
  const s = $('#lc'); if (!s) return; const m = mk[S.sel], h = m.lh, W = s.clientWidth, H = 240, a = Math.min(...h, m.base), b = Math.max(...h, m.base), pad = (b - a) * .12 || 1, lo = a - pad, hi = b + pad, y = v => 8 + (hi - v) / (hi - lo) * (H - 16), R = 92, x = i => i / (h.length - 1) * (W - R), f = v => v.toLocaleString('en-GB', { minimumFractionDigits: m.dp, maximumFractionDigits: m.dp }), pts = h.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' '), up = m.px >= m.base, c = up ? 'var(--green)' : 'var(--red)', ly = y(m.px);
  let g = ''; for (let k = 1; k < 4; k++) { const v = lo + (hi - lo) * k / 4; g += `<line x1="0" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/>`; if (Math.abs(y(v) - ly) > 22) g += `<text x="${W - R + 10}" y="${y(v) + 5}">${f(v)}</text>`; }
  s.innerHTML = g + `<line x1="0" x2="${W - R}" y1="${y(m.base)}" y2="${y(m.base)}" stroke="var(--sub)" stroke-dasharray="3 5"/><polygon points="0,${H} ${pts} ${W - R},${H}" fill="${c}" opacity=".09"/><polyline points="${pts}" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round"/><circle cx="${W - R}" cy="${ly}" r="4" fill="${c}"/><rect x="${W - R + 5}" y="${ly - 13}" width="${R - 5}" height="26" rx="5" fill="${up ? '#15803d' : '#b91c1c'}"/><text x="${W - R + 10}" y="${ly + 5}" style="fill:#fff;font-weight:600">${f(m.px)}</text>`;
}
let rs = 11; const rnd = () => (rs = (rs * 16807) % 2147483647) / 2147483647;
const canTick = () => !S.paused && S.conn !== 'off' && !document.hidden;
function tickMarkets() {
  if (route() !== 'markets' || S.stream !== 'live' || !canTick()) return;
  for (let k = 0; k < 4; k++) { const m = mk[Math.floor(rnd() * mk.length)]; if (m.kind === 'close') continue; const st = Math.max(10 ** -m.dp, m.base * .00016); m.px = +(m.px + (rnd() - .49) * 2 * st).toFixed(m.dp); m.hist.push(m.px); m.hist.shift(); m.lh.push(m.px); m.lh.shift(); }
  requestAnimationFrame(() => { paint(); drawMk(); });
}
function tickMinute() {           /* one demo minute every 6 seconds */
  if (route() === 'start') return;
  S.now++;
  if (canTick() && S.now - S.valAt >= S.every) { S.valAt = S.now; S.f = +(S.f * (1 + (rnd() - .47) * .00035)).toFixed(6); if (route() === 'markets' && S.stream === 'slow') mk.forEach(m => { if (m.kind !== 'close') { m.px = +(m.px * (1 + (rnd() - .49) * .0006)).toFixed(m.dp); m.hist.push(m.px); m.hist.shift(); m.lh.push(m.px); m.lh.shift(); } }); }
  requestAnimationFrame(() => { paint(); if (route() === 'markets') drawMk(); });
}

/* ---------- inbox ---------- */
const openInbox = () => {
  const l = S.inbox.filter(x => !x.done && !(x.id === 'a3' && S.stage !== 'review'));
  if (S.stage === 'agreed') l.unshift({ id: 'z1', level: 'soon', client: 'harrington', title: 'Margaret has agreed to the plan', text: `She agreed at ${tm(S.times.agreed)}. The trades can be placed now.`, when: 'Today, ' + tm(S.times.agreed), act: 'Place the trades.', go: 'review' });
  if (S.stage === 'cleared') l.unshift({ id: 'z2', level: 'soon', client: 'harrington', title: 'Compliance cleared the Harrington plan', text: 'Mark Thompson found no issues.', when: 'Today, ' + tm(S.times.cleared), act: 'Send the proposal to Margaret.', go: 'proposal' });
  if (S.conn === 'late') l.push({ id: 'z3', level: 'aware', client: '', title: 'Two prices are late', text: 'VEUR and JEGP have not updated since 8:55 AM. Totals use their last good price.', when: 'Now', act: 'Nothing to do unless it lasts 4 hours.', go: 'markets' });
  return l;
};
const count = l => openInbox().filter(x => x.level === l).length;

/* ---------- adviser screens ---------- */
const V = {};
V.today = () => {
  const p = plan(S.stage === 'review' ? undefined : S.snap), w = weights()[0].w, st = S.stage;
  const hero = {
    review: [lvl('soon') + '<span class="sub">Ready for your decision</span>', 'The Harringtons hold more US shares than they agreed', targetBar(w), btn('Review the suggestion', 'go', { v: 'review', c: 'main' }) + btn('Open client', 'client', { v: 'harrington' }), 'Drafted by AI at 9:20 AM. You decide.'],
    sent: ['<span class="tag b1">With compliance</span>', 'The Harrington plan is being checked', '', btn('See the plan', 'go', { v: 'review', c: 'main' }), 'You can still withdraw it.'],
    cleared: ['<span class="tag g1">Cleared</span>', 'Compliance cleared the Harrington plan', '', btn('Send it to Margaret', 'go', { v: 'proposal', c: 'main' }), 'Mark Thompson found no issues.'],
    messaged: ['<span class="tag b1">With Margaret</span>', 'Waiting for Margaret to decide', '', btn('Open the conversation', 'thread', { v: 'harrington', c: 'main' }), 'Nothing is traded until she agrees.'],
    agreed: ['<span class="tag g1">Agreed</span>', 'Margaret agreed to the plan', '', btn('Place the trades', 'go', { v: 'review', c: 'main' }), `Agreed at ${S.times.agreed ? tm(S.times.agreed) : ''}.`],
    placed: ['<span class="tag g1">Done</span>', 'The Harringtons are back on target', targetBar(p.rows[0].after), btn('Open the record', 'record', { c: 'main' }) + btn('Open client', 'client', { v: 'harrington' }), 'UK trades normally settle in two working days.']
  }[st];
  const need = openInbox().filter(x => (x.level === 'now' || x.id === 'a4') && x.client !== 'harrington').slice(0, 4);
  const nowN = need.filter(x => x.level === 'now').length, all = need.length + (st === 'placed' || st === 'sent' || st === 'messaged' ? 0 : 1);
  const W = ['Nothing needs', 'One thing needs', 'Two things need', 'Three things need', 'Four things need', 'Five things need'][all];
  const feed = [...S.log.slice(0, 4).map(l => [tm(l[0]), l[1], '']), ['9:20 AM', 'Harrington suggestion is ready', 'The AI finished checking 8 sources'], ['9:14 AM', 'Ashworth went over a limit', 'Apple rose again and is now 6.2% of the trust'], ['8:40 AM', 'Moreau-Dubois asked for £250K', 'A call to confirm is suggested']].slice(0, 5);
  return head('Good morning, Sarah', `Friday 21 August 2026. ${W} you${nowN ? `, and ${nowN === 1 ? 'one' : 'two'} can’t wait` : ''}.`) +
  `<div class="g two"><div><section class="card"><div class="row">${hero[0]}</div><h2 style="font-size:24px">${hero[1]}</h2>${hero[2]}<dl class="figs" style="margin:14px 0 18px">${fig(st === 'placed' ? 'Moved out of US shares' : 'Move out of US shares', gbp(p.out))}${fig('Estimated gains to report', gbp(p.gains))}${fig('Dealing cost', gbp(p.cost))}</dl><div class="row">${hero[3]}<span class="sub sm">${hero[4]}</span></div></section>
  <section class="card"><h2>Also needs you</h2>${need.length ? `<ul class="list">${need.map(x => `<li>${lvl(x.level)}<div><h3>${esc(by(x.client).name)}</h3><p>${x.title}. ${x.act}</p></div>${btn('Open', 'client', { v: x.client, c: 's' })}</li>`).join('')}</ul>` : empty('You’re all caught up', 'New work will appear here.')}</section></div>
  <div><section class="card"><h2>Since you last looked</h2><ul class="feed">${feed.map(f => `<li><time>${f[0]}</time><div><h3>${f[1]}</h3>${f[2] ? `<p>${f[2]}</p>` : ''}</div></li>`).join('')}</ul></section>
  <section class="card"><h2>All clients</h2><dl class="fig"><dd class="xl">${live('book')}</dd></dl>${kv('Since Thursday’s close', live('bookday', 'up'))}${kv('This year, at Thursday’s close', '+4.8%', 'up')}${kv('Clients', '47')}<p style="margin-top:14px">${btn('Open clients', 'go', { v: 'clients', c: 's' })}</p></section></div></div>`;
};

const RANK = { now: 0, soon: 1, aware: 2, '': 3 };
const bookRows = () => {
  let l = CLIENTS.filter(c => (S.book === 'all' || (S.book === 'attention' ? c.level : /Aug|Sep/.test(c.next))) && (c.name + ' ' + c.house).toLowerCase().includes(S.bookQ.toLowerCase()));
  const [k, d] = S.sort, f = { level: c => RANK[c.level], name: c => c.name, value: clientVal, ytd: c => c.ytd, next: c => { const [a, m] = c.next.split(' '); return ['Aug', 'Sep', 'Oct', 'Nov', 'Dec'].indexOf(m) * 40 + +a; } }[k];
  return l.sort((a, b) => (f(a) > f(b) ? 1 : f(a) < f(b) ? -1 : b.value - a.value) * d);
};
const th = (k, t, c = '') => `<th class="${c}" ${S.sort[0] === k ? `aria-sort="${S.sort[1] > 0 ? 'ascending' : 'descending'}"` : ''}><button type="button" data-act="sort" data-v="${k}">${t}${S.sort[0] === k ? (S.sort[1] > 0 ? ' ↑' : ' ↓') : ''}</button></th>`;
const bookTable = () => { const l = bookRows(); return l.length ? `<table class="stk cl"><thead><tr>${th('name', 'Client')}${th('level', 'Needs')}${th('value', 'Value', 'rt')}${th('ytd', 'This year', 'rt')}<th>Risk</th>${th('next', 'Next review')}</tr></thead><tbody>${l.map(c => `<tr class="go" data-act="client" data-v="${c.id}"><td><button type="button" class="lk">${esc(c.name)}</button><div class="sub sm">${c.house}</div></td><td>${c.level ? lvl(c.level) + `<div class="sub sm">${c.flag}</div>` : '<span class="sub hide">Nothing</span>'}</td><td class="rt n">${gbp(clientVal(c))}</td><td class="rt n ${cls(c.ytd)}">${pct(c.ytd)}</td><td class="hide">${c.risk}</td><td class="hide">${c.next.replace(' 2026', '')}</td></tr>`).join('')}</tbody></table>` : empty('No clients match', 'Try another name or a wider view.'); };
V.clients = () => head('Clients', `${CLIENTS.length} clients, ${mil(bookVal())} looked after`) + `<section class="card flush"><div class="hd" style="padding-bottom:16px;border-bottom:1px solid var(--line)">${seg('book', [['attention', `Need you <b>${CLIENTS.filter(c => c.level).length}</b>`], ['reviews', 'Reviews due'], ['all', 'Everyone <b>47</b>']], S.book, 'Which clients to show')}<input type="search" id="bookq" style="max-width:300px" placeholder="Find a client" aria-label="Find a client" value="${esc(S.bookQ)}"></div><div class="scroll" id="booktable" style="margin:0">${bookTable()}</div></section>`;

const perfChart = () => `<div class="hd"><h2>Performance</h2>${seg('range', Object.keys(PERF), S.range, 'Period')}</div><p class="tip" id="tip"></p><svg class="chart" id="chart" tabindex="0" role="img" aria-label="Portfolio against benchmark"></svg><p class="sub sm">Solid line: the portfolio, after fees. Dashed line: the agreed benchmark, 60% shares and 40% bonds. Past performance does not guarantee future results.</p>`;
const accTable = () => { const ac = accounts(S.f); return `<div class="scroll"><table class="stk"><thead><tr><th>Account</th><th>Held by</th><th class="rt">Value</th><th class="rt">This year</th></tr></thead><tbody>${ac.map((a, i) => `<tr><td><b>${a.type}</b> <span class="sub n">··${a.no}</span></td><td class="hide">${a.who}</td><td class="rt">${live('ac' + i)}</td><td class="rt n up">${pct(a.y)}</td></tr>`).join('')}<tr><td><b>Total</b></td><td class="hide"></td><td class="rt"><b>${live('ht')}</b></td><td class="rt n up"><b>+8.4%</b></td></tr></tbody></table></div>`; };
const splitCard = w => `${split(w)}<ul class="lgd">${w.map(a => `<li><i style="background:${a.c}"></i>${a.name}<span class="n">${a.w.toFixed(1)}%</span></li>`).join('')}</ul>`;
const goals = () => GOALS.map(g => `<div style="padding:12px 0"><div class="hd" style="margin-bottom:8px"><span><b>${g[0]}</b> <span class="sub">${g[1]}</span></span>${tag(g[3])}</div><div class="hb" style="grid-template-columns:minmax(0,1fr) 54px;padding:0"><div style="grid-row:1;grid-column:1"><i style="width:${g[2]}%;background:${g[3] === 'Behind' ? 'var(--red)' : g[3] === 'On track' ? 'var(--green)' : 'var(--amber)'}"></i></div><span class="n">${g[2]}%</span></div></div>`).join('');
const docRows = l => l.length ? `<div class="scroll"><table class="stk"><thead><tr><th>Document</th><th>Client</th><th>Type</th><th>Date</th><th>Status</th></tr></thead><tbody>${l.map(d => `<tr class="go" data-act="${d[6] ? 'go' : 'opendoc'}" data-v="${d[6] || DOCS.indexOf(d)}"><td><button type="button" class="lk">${d[0]}</button></td><td class="hide">${d[1] ? esc(by(d[1]).name) : 'All clients'}</td><td class="hide">${d[2]}</td><td class="sub">${d[3]}</td><td>${tag(d[5])}</td></tr>`).join('')}</tbody></table></div>` : empty('No documents here yet', 'New ones appear as soon as they are made.');
const propDoc = () => ['Rebalancing proposal', 'harrington', 'Proposal', '21 Aug 2026', '2.8 MB', at('messaged') ? 'Current' : 'New', 'proposal'];
const afterW = () => S.stage === 'placed' ? plan(S.snap).rows.map(r => ({ ...r, w: r.after })) : weights();

V.client = () => {
  const c = by(S.client), H = c.id === 'harrington', al = openInbox().filter(x => x.client === c.id);
  const tabs = H ? ['Overview', 'Accounts', 'Goals', 'Documents', 'Family'] : ['Overview'], tab = tabs.includes(S.tab) ? S.tab : 'Overview';
  let body = '';
  if (tab === 'Overview') {
    const w = H ? afterW() : (() => { const m = { Conservative: [28, 14, 40, 10, 8], Income: [26, 16, 42, 10, 6], Moderate: [36, 18, 28, 13, 5], Balanced: [34, 19, 30, 12, 5], Growth: [46, 24, 14, 12, 4], Aggressive: [52, 26, 8, 11, 3] }[c.risk]; return ASSETS.map((a, i) => ({ ...a, w: m[i] })); })();
    body = `<div class="g two"><div><section class="card"><h2>What needs you</h2>${al.length ? `<ul class="list">${al.map(x => `<li>${lvl(x.level)}<div><h3>${x.title}</h3><p>${x.text}</p></div>${x.go ? btn('Open', 'go', { v: x.go, c: 'main s' }) : btn('Done', 'done', { v: x.id, c: 's' })}</li>`).join('')}</ul>` : empty('Nothing needs you', `The next review is on ${c.next}.`)}</section>
    <section class="card">${H ? perfChart() : `<h2>This year</h2><dl class="figs">${fig('Return', pct(c.ytd), cls(c.ytd))}${fig('Benchmark', pct(c.bench))}${fig('Difference', pct(c.ytd - c.bench), cls(c.ytd - c.bench))}</dl>`}</section></div>
    <div><section class="card"><h2>How the money is split</h2>${splitCard(w)}</section><section class="card"><h2>Good to know</h2>${kv('Risk level', c.risk + (H ? ', 5 of 10' : ''))}${kv('Last review', c.last, c.id === 'kapoor' ? 'down' : '')}${kv('Next review', c.next)}${H ? kv('Client since', '2014') + kv('Yearly fee', '0.45%') : ''}</section></div></div>`;
  }
  if (tab === 'Accounts') body = `<section class="card flush">${accTable()}</section>`;
  if (tab === 'Goals') body = `<section class="card"><h2>Family goals</h2>${goals()}<p class="sub sm">Projections, based on today’s contributions and a 6.2% yearly return. They are not a promise.</p></section>`;
  if (tab === 'Documents') body = `<section class="card flush">${docRows([...(at('sent') ? [propDoc()] : []), ...DOCS.filter(d => d[1] === c.id)])}</section>`;
  if (tab === 'Family') body = `<div class="g half"><section class="card"><h2>Family</h2>${kv('Margaret Harrington, 68', 'Decides')}${kv('Edward Harrington, 69', 'Signs with Margaret')}${kv('Caroline Harrington-Webb, 41', 'Inherits')}${kv('Thomas Harrington, 38', 'Trustee')}</section><section class="card"><h2>Rules agreed in writing</h2><ul class="why"><li>No more than 65% in shares</li><li>At least 20% in fixed income</li><li>No tobacco or weapons makers</li><li>No more than 5% in one company</li><li>At least £500,000 available within 30 days</li></ul></section></div>`;
  return `<div class="head"><div class="row" style="flex-wrap:nowrap;gap:18px"><span class="av lg" aria-hidden="true">${initials(c.name)}</span><div><h1 tabindex="-1">${esc(c.name)}</h1><p>${c.house}. ${c.ref}</p></div></div><div class="row"><dl class="fig" style="margin-right:12px"><dt>Total value</dt><dd>${H ? live('ht') : gbp(c.value)}</dd></dl>${THREADS.some(t => t.client === c.id) || H ? btn('Message', 'thread', { v: H ? 'harrington' : THREADS.find(t => t.client === c.id).id }) : ''}${btn(S.done['rv' + c.id] ? 'Review booked ✓' : 'Book a review', 'book-review', { v: c.id, off: !!S.done['rv' + c.id] })}</div></div>
  ${tabs.length > 1 ? `<div class="tabs" role="tablist">${tabs.map(t => `<button type="button" role="tab" aria-selected="${t === tab}" data-act="tab" data-v="${t}">${t}</button>`).join('')}</div>` : ''}${body}`;
};

V.inbox = () => {
  const l = openInbox().filter(x => S.level === 'all' || x.level === S.level), g = {};
  l.forEach(x => (g[x.client] = g[x.client] || []).push(x));
  const keys = Object.keys(g).sort((a, b) => Math.min(...g[a].map(x => RANK[x.level])) - Math.min(...g[b].map(x => RANK[x.level])));
  return head('Inbox', 'Alerts and notifications in one place, grouped by client.') + `<div style="margin-bottom:18px">${seg('level', [['all', `All <b>${openInbox().length}</b>`], ['now', `Act now <b>${count('now')}</b>`], ['soon', `Act soon <b>${count('soon')}</b>`], ['aware', `Be aware <b>${count('aware')}</b>`]], S.level, 'Filter by urgency')}</div>` +
  (keys.length ? keys.map(k => `<section class="card"><h2>${k ? esc(by(k).name) : 'Everyone'}</h2><ul class="list">${g[k].sort((a, b) => RANK[a.level] - RANK[b.level]).map(x => `<li>${lvl(x.level)}<div><h3>${x.title}</h3><p>${x.text}</p><p class="sm">${x.when}. <b>Next:</b> ${x.act}</p></div><div class="row">${x.go ? btn('Open', 'go', { v: x.go, c: 's main' }) : k ? btn('Open client', 'client', { v: k, c: 's' }) : ''}${/^z/.test(x.id) ? '' : btn('Done', 'done', { v: x.id, c: 's' })}</div></li>`).join('')}</ul></section>`).join('') : `<section class="card">${empty('Nothing here', 'You have dealt with everything in this list.')}</section>`);
};

V.review = () => {
  if (S.slowNow) return skel();
  const st = S.stage, p = snapNow(), off = S.conn === 'off', edited = S.target !== 38;
  const T = { review: ['Rebalance the Harrington portfolio?', 'The AI drafted this suggestion. Nothing happens until you decide.'], sent: ['Sent to compliance', `You approved this at ${tm(S.times.sent || S.now)}. Nothing has been traded, and Margaret has not been told yet.`], cleared: ['Cleared by compliance', 'Mark Thompson found no issues. The proposal is ready for Margaret.'], messaged: ['Waiting for Margaret', 'She has the proposal. Nothing is traded until she agrees.'], agreed: ['Margaret agreed', 'The dealing desk can place the trades now.'], placed: ['Trades placed', 'US shares are back to the level the family agreed. The trades settle in two working days.'], rejected: ['Suggestion rejected', 'No one outside the team was told. Your reason is on the record.'] }[st];
  const D = {
    review: S.editing ? `<h2>Change it</h2><label class="f" for="tgt">Bring US shares back to <b class="n" id="tgtv">${S.target.toFixed(1)}%</b></label><input type="range" id="tgt" min="38" max="40.5" step="0.5" value="${S.target}"><p class="sub sm">Between the 38% target and the 40.5% limit.</p><div class="row" style="margin-top:12px">${btn('Use this', 'edit-ok', { c: 'main' })}${btn('Cancel', 'edit-no')}</div>`
      : `<h2>Your decision</h2><label class="f" for="reason">Your reason${edited ? '' : ' (needed to reject)'}</label><textarea id="reason" aria-describedby="rerr">${esc(S.reason)}</textarea><p class="err" id="rerr" role="alert">${S.err}</p><div style="display:grid;gap:10px;margin-top:8px">${btn('Approve and send to compliance', 'approve', { c: 'main', off })}<div class="g half" style="gap:10px;grid-template-columns:1fr 1fr">${btn('Change it', 'edit', { off })}${btn('Reject it', 'reject', { c: 'bad', off })}</div></div><p class="sub sm" style="margin-top:12px">${off ? 'You’re offline, so approving is switched off. Nothing has been lost.' : 'You can withdraw it until compliance opens it. Your name, the time and these figures are saved.'}</p>`,
    sent: `<h2>Waiting for compliance</h2><p>Mark Thompson has not opened it yet, so you can still take it back.</p><div style="display:grid;gap:10px;margin-top:14px">${btn('Skip ahead to 10:15 AM', 'clear', { c: 'main' })}${btn('Withdraw approval', 'withdraw')}</div>`,
    cleared: `<h2>Next: Margaret</h2><p>Read the proposal, then send it to her.</p><p style="margin-top:14px">${btn('Open the proposal', 'go', { v: 'proposal', c: 'main wide' })}</p>`,
    messaged: `<h2>With Margaret</h2><p>Sent at ${tm(S.times.messaged || S.now)}.</p><p style="margin-top:14px">${btn('See what Margaret sees', 'go', { v: 'my-messages', c: 'main wide' })}</p>`,
    agreed: `<h2>Place the trades</h2><p>This sends five orders to the dealing desk.</p><p style="margin-top:14px">${btn('Place the trades', 'place', { c: 'main wide', off })}</p>`,
    placed: `<h2>All done</h2><p>Margaret has been told.</p><p style="margin-top:14px">${btn('Open the record', 'record', { c: 'main wide' })}</p>`,
    rejected: `<h2>Your reason</h2><p>${esc(S.reason)}</p><p style="margin-top:14px">${btn('Open it again', 'reopen', { c: 'wide' })}</p>`
  }[st];
  return head(T[0], T[1], `<span class="tag b1" style="padding:8px 14px">${st === 'review' ? `Frozen at ${tm(p.at)} prices` : `Based on ${tm(p.at)} prices`}</span>`) + (st === 'rejected' ? '' : steps()) +
  `<div class="g two"><div><section class="card"><div class="hd"><h2>What changes</h2><span class="row">${edited ? '<span class="tag a1">Changed by you</span>' : ''}${st === 'review' ? lvl('soon') : ''}</span></div>${changes(p)}</section>
  <section class="card"><h2>What it costs the family</h2><dl class="figs">${fig('Estimated gains to report', gbp(p.gains))}${fig('Dealing cost', gbp(p.cost))}${fig('Portfolio before costs', gbp(p.total))}</dl></section></div>
  <div><section class="card">${D}</section><section class="card"><div class="hd"><h2>Why it suggests this</h2><span class="tag b1">AI generated</span></div><ul class="why"><li>All 8 sources agree on the figures</li><li>US shares passed the 2.5 point limit on 18 Aug</li><li>Margaret asked about more fixed income on 18 Aug</li></ul><h3 style="margin-top:12px">What it doesn’t know</h3><ul class="why q"><li>Her full tax position</li><li>Money and plans she holds outside ${BRAND}</li></ul><p style="margin-top:14px">${btn('View all 8 sources', 'sources', { c: 's' })}</p></section></div></div>`;
};

V.proposal = () => {
  const p = snapNow(), m = S.voice === 'client', st = S.stage;
  const act = st === 'cleared' ? btn('Send to Margaret', 'send-prop', { c: 'main', off: S.conn === 'off' }) : at('messaged') ? `<span class="tag g1" style="padding:8px 14px">Sent ${tm(S.times.messaged)}</span>` : `<span class="tag a1" style="padding:8px 14px">${st === 'sent' ? 'Waiting for compliance' : 'Needs your approval first'}</span>`;
  return head('Proposal', `Version 1, made from ${tm(p.at)} prices`, `<div class="row">${seg('voice', [['adviser', 'Sarah’s words'], ['client', 'Margaret’s words']], S.voice, 'Who is reading')}${act}</div>`) +
  `<article class="paper"><div class="hd"><div class="row"><img src="logo.png" alt="" width="48" height="48"><b style="letter-spacing:.14em">${BRAND}</b></div><div style="text-align:right"><b>Rebalancing proposal</b><p class="sub sm">21 August 2026</p></div></div>
  <div class="figs" style="margin-top:18px"><p><span class="sub">For</span><br><b>Margaret Harrington</b><br>Harrington Family Trust</p><p><span class="sub">From</span><br><b>${PEOPLE.sarah}</b><br>${BRAND} Wealth, London</p></div>
  <h2>${m ? 'What we suggest' : 'Recommendation'}</h2><p>${m ? `Your US shares have done well, so they now make up more of your money than we agreed: ${p.rows[0].w.toFixed(1)}% instead of 38%. We suggest selling some and spreading the money across other countries and safer investments.` : `Reduce US equity from ${p.rows[0].w.toFixed(1)}% to ${p.rows[0].after.toFixed(1)}%, against a strategic target of 38.0% and a tolerance of 2.5 points. Reallocate mainly to international equity and fixed income.`}</p>
  <h2>${m ? 'What would change' : 'Change by asset class'}</h2>${changes(p)}
  <h2>${m ? 'What it would cost you' : 'Costs and tax'}</h2><dl class="figs">${fig(m ? 'Profit to report for tax' : 'Estimated realised gains', gbp(p.gains))}${fig('Dealing cost', gbp(p.cost))}${fig(m ? 'Your total, before costs' : 'Portfolio value, before costs', gbp(p.total))}</dl>
  <h2>${m ? 'What happens next' : 'Next steps'}</h2><p>${m ? 'Nothing happens until you say yes. If you agree, Sarah places the trades and tells you when they are done.' : 'No trade is placed without the client’s agreement and compliance clearance. Execution takes two to three working days.'}</p>
  <p class="sub sm" style="margin-top:28px;border-top:1px solid var(--line);padding-top:14px">Simulated proposal, not advice. All figures are made up.</p></article>`;
};

V.portfolio = () => {
  const over = [['Harrington', weights()[0].w - 38, 'soon', 'US shares', 'harrington'], ['Kapoor', 3.0, 'soon', 'US shares', 'kapoor'], ['Ashworth', 1.2, 'now', 'Apple, one company', 'ashworth-dynasty-trust'], ['Chen-Watanabe', -1.4, 'aware', 'International shares', 'chen-watanabe-holdings']].filter(x => !(x[0] === 'Harrington' && S.stage === 'placed'));
  return head('Portfolio and risk', 'Where all 47 clients’ money sits, and who has moved away from what they agreed.') + `<div class="g two"><div><section class="card"><h2>All clients’ money by type</h2>${[['US shares', 38], ['Fixed income', 27], ['International shares', 18], ['Alternatives', 10], ['Cash', 7]].map((x, i) => hbar(x[0], x[1], ['var(--us)', '#0891b2', '#2155c6', '#b45309', '#64748b'][i])).join('')}</section><section class="card"><h2>Clients by risk level</h2>${[['Conservative', 18], ['Moderately cautious', 25], ['Moderate', 34], ['Moderately bold', 16], ['Bold', 7]].map(x => hbar(x[0], x[1])).join('')}</section></div><div><section class="card"><h2>Away from target</h2><ul class="list">${over.map(x => `<li style="grid-template-columns:minmax(0,1fr) auto">
  <div><h3>${x[0]} <span class="n ${x[1] < 0 ? 'sub' : 'warn'}">${pct(x[1])}</span></h3><p>${x[3]}</p></div><div class="row">${lvl(x[2])}${btn('Open', 'client', { v: x[4], c: 's' })}</div></li>`).join('')}</ul></section><section class="card"><h2>Overall health</h2>${kv('Average risk score', '6.8 of 10')}${kv('Cash cover, 30 days', '4.2 times')}${kv('Advice within profile', '97.6%')}<p class="sub sm" style="margin-top:10px">Worked out once a day, at Thursday’s close.</p></section></div></div>`;
};
V.performance = () => { const p = PERF[S.range], e = p.a.length - 1; return head('Performance', 'Harrington Family Trust, after fees. Worked out at Thursday’s close.') + `<dl class="card figs" style="margin-bottom:20px">${fig('Return', pct(p.a[e]), 'up')}${fig('Benchmark', pct(p.b[e]))}${fig('Difference', pct(p.a[e] - p.b[e]), 'up')}${fig('Biggest fall, 12 months', '-6.8%')}</dl><section class="card">${perfChart()}</section><section class="card"><h2>What added to this year’s 8.4%</h2>${[['US shares', 4.6], ['International shares', 1.6], ['Alternatives and property', 1.2], ['Fixed income', .9], ['Cash', .1]].map(x => `<div class="hb"><span>${x[0]}</span><div><i style="width:${x[1] / 5 * 100}%"></i></div><span class="n">${pct(x[1])}</span></div>`).join('')}<p class="sub sm">Bars run from 0 to 5 points.</p></section>`; };
V.markets = () => head('Markets', 'What moved, and what it means for your clients.', seg('stream', [['live', 'Live'], ['slow', 'Every 5 minutes']], S.stream, 'How often prices update')) +
  `<section class="card" style="margin-bottom:20px"><div class="hd"><h2>What this means for your clients</h2><span class="tag b1">AI generated</span></div><p>Technology shares led again this week. That is the main reason the Harrington and Kapoor portfolios are above their US targets.</p><p class="sub sm" style="margin:6px 0 14px">This explains the past. It does not predict what comes next.</p>${btn('See clients above target', 'go', { v: 'portfolio', c: 's' })}</section>
  <section class="card" style="margin-bottom:20px"><div class="hd"><div><h2>${mk[S.sel].name}</h2><p class="sub sm">${mk[S.sel].kind === 'close' ? 'Closed. Showing Thursday’s session.' : 'Today. The dotted line is Thursday’s close.'}</p></div><dl class="figs" style="grid-template-columns:repeat(4,auto);gap:4px 26px">${fig('Now', live('mp' + S.sel))}${fig('Change', live('mc' + S.sel))}${fig('High', live('mh' + S.sel))}${fig('Low', live('ml' + S.sel))}</dl></div><svg class="lc" id="lc" role="img" aria-label="Live price of ${mk[S.sel].name}"></svg></section><div class="g four">${mk.slice(0, 4).map((m, i) => px(m, i)).join('')}</div><div class="g two"><section class="card flush"><div class="hd"><h2>Rates, currencies and commodities</h2></div><table style="margin-top:8px"><tbody>${mk.slice(4).map((m, j) => `<tr class="go" data-act="sel" data-v="${j + 4}"><td style="padding-left:20px"><button type="button" class="lk">${m.name}</button></td><td class="rt">${live('mp' + (j + 4))}</td><td class="rt" style="padding-right:20px">${live('mc' + (j + 4))}</td></tr>`).join('')}</tbody></table></section><section class="card"><h2>Global shares by sector today</h2><div class="heat">${SECTORS.map(s => `<div style="background:${s[1] >= 1 ? '#bbf7d0' : s[1] > .4 ? '#dcfce7' : s[1] > 0 ? '#f0fdf4' : s[1] > -.4 ? '#fef2f2' : '#fee2e2'};color:${s[1] > 0 ? '#14532d' : '#7f1d1d'}">${s[0]}<b>${pct(s[1])}</b></div>`).join('')}</div></section></div><p class="foot"><span id="perf">${perfText()}</span>. Prices are made up. A real product would show a licensed feed.</p>`;
const px = (m, i) => `<button type="button" class="card px" data-act="sel" data-v="${i}" aria-pressed="${S.sel === i}"><h3>${m.name}</h3>${live('mp' + i)}<svg viewBox="0 0 100 42" preserveAspectRatio="none" aria-hidden="true"><polyline id="sp${i}" fill="none" stroke="var(--blue)" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg><p>${live('mc' + i, 'up')} <span class="sub">${m.kind === 'close' ? 'at Thursday’s close' : 'today'}</span></p></button>`;

const threadList = () => [{ id: 'harrington', client: 'harrington', name: 'Margaret Harrington', subject: 'Portfolio rebalancing', when: S.times.agreed ? tm(S.times.agreed) : S.times.messaged ? tm(S.times.messaged) : '19 Aug', unread: S.hm.some(m => m[3]), msgs: S.hm }, ...THREADS.map(t => ({ ...t, unread: t.unread && !S.read[t.id], msgs: [...t.msgs, ...(S.extra[t.id] || [])] }))];
const bubble = (m, me, names) => { const mine = m[0] === me; return `<li class="msg ${mine ? 'me1' : ''}"><small>${mine ? 'You' : names}, ${m[2]}</small><div>${esc(m[1])}</div></li>`; };
V.messages = () => {
  const l = threadList(), t = l.find(x => x.id === S.thread) || l[0], H = t.id === 'harrington';
  return head('Messages', 'Secure conversations with your clients.') + `<section class="card mail ${S.inThread ? 'in' : ''}"><ul>${l.map(x => `<li><button type="button" data-act="thread" data-v="${x.id}" ${x.id === t.id ? 'aria-current="true"' : ''}><b>${x.name}</b>${x.unread ? '<span class="dot" title="Unread"></span>' : ''}<small>${x.subject}</small><small>${x.when}</small></button></li>`).join('')}</ul>
  <div class="thr"><header class="hd"><div>${btn('All messages', 'thread-back', { c: 's back' })}<h2>${t.name}</h2><p class="sub sm">${t.subject}</p></div><div class="row">${H ? btn(S.notes ? 'Hide team notes' : 'Team notes', 'notes', { c: 's' }) : ''}${btn('Open client', 'client', { v: t.client, c: 's' })}</div></header>
  ${H && S.notes ? `<div class="note a" style="margin:14px 22px 0;display:block"><b>Only your team can see this</b><p>US shares are ${weights()[0].w.toFixed(1)}% against 38.0%. Trades over £500K need compliance.${S.times.cleared ? ` Mark Thompson cleared the plan at ${tm(S.times.cleared)}.` : ''}</p></div>` : ''}
  <ol>${t.msgs.map(m => bubble(H ? m : [m[0], m[1], m[2]], H ? 'adviser' : 'me', t.name.split(' and ')[0])).join('')}</ol><form data-form="reply"><input type="text" id="reply" placeholder="Write a message" aria-label="Write a message" autocomplete="off" value="${esc(S.draft)}"><button class="btn main" ${S.conn === 'off' ? 'disabled' : ''}>Send</button></form></div></section>`;
};
V.documents = () => { const all = [...(at('sent') ? [propDoc()] : []), ...DOCS], ts = ['All', 'Proposal', 'Statement', 'Report', 'Agreement', 'Tax', 'Regulatory']; return head('Documents', 'Statements, reports and agreements for every client.') + `<div style="margin-bottom:18px">${seg('doc', ts, S.doc, 'Type of document')}</div><section class="card flush">${docRows(all.filter(d => S.doc === 'All' || d[2] === S.doc))}</section>`; };
const txRows = () => TX.filter(x => (S.txK === 'All' || x.k === S.txK) && (x.t + x.c).toLowerCase().includes(S.txQ.toLowerCase()));
let txCache = TX;
V.transactions = () => { txCache = txRows(); return head('Transactions', 'The last 30 days, across every client.') + `<dl class="card figs" style="margin-bottom:20px">${fig('Transactions', TX.length)}${fig('Waiting to settle', TX.filter(x => x.s === 'Pending').length)}${fig('Failed', '0')}</dl><section class="card flush"><div class="hd" style="padding-bottom:16px;border-bottom:1px solid var(--line)">${seg('txk', ['All', 'Buy', 'Sell', 'Deposit', 'Withdrawal', 'Dividend', 'Fee'], S.txK, 'Type of transaction')}<input type="search" id="txq" style="max-width:280px" placeholder="Find a client or fund" aria-label="Find a transaction" value="${esc(S.txQ)}"></div><div class="vh" style="margin:0"><span>Date</span><span>What</span><span>Client</span><span>Type</span><span class="rt">Amount</span><span>Status</span></div><div class="vb" id="vb" tabindex="0" aria-label="Transactions"><div id="vs"></div></div></section>`; };
function drawTx() {
  const b = $('#vb'); if (!b) return; const small = innerWidth <= 700, h = small ? 66 : 46, s = $('#vs'), a = Math.max(0, Math.floor(b.scrollTop / h) - 6), z = Math.min(txCache.length, a + Math.ceil(b.clientHeight / h) + 12);
  s.style.height = txCache.length * h + 'px';
  s.innerHTML = txCache.length ? txCache.slice(a, z).map((x, i) => `<div class="vr" style="top:${(a + i) * h}px"><span class="sub">${x.d}</span><b title="${esc(x.t)}">${x.t}</b><span>${esc(x.c)}</span><span class="sub">${x.k}</span><span class="n rt ${x.v > 0 ? 'up' : ''}">${sgn(x.v)}</span><span class="${x.s === 'Pending' ? 'warn' : 'sub'}">${x.s}</span></div>`).join('') : empty('No transactions match', 'Try another name or type.');
}
V.tasks = () => { const o = TASKS.filter(t => !S.done[t.id]), d = TASKS.filter(t => S.done[t.id]); const row = (t, x) => `<li style="grid-template-columns:auto minmax(0,1fr) auto"><input type="checkbox" id="${t.id}" data-act="task" data-v="${t.id}" ${x ? 'checked' : ''} style="width:24px;height:24px;accent-color:var(--blue)"><label for="${t.id}"><b style="${x ? 'text-decoration:line-through;font-weight:400' : ''}">${t.text}</b><p>${esc(by(t.client).name)}. Due ${t.due}. ${t.owner}</p></label><div class="row">${x ? '' : lvl(t.level)}${!x && t.go ? btn('Open', 'go', { v: t.go, c: 's' }) : ''}</div></li>`; return head('Tasks', `${o.length} to do, ${d.length} done`) + `<section class="card"><h2>To do</h2>${o.length ? `<ul class="list tk">${o.map(t => row(t)).join('')}</ul>` : empty('All done', 'Enjoy the quiet.')}</section>${d.length ? `<section class="card"><h2>Done</h2><ul class="list tk">${d.map(t => row(t, 1)).join('')}</ul></section>` : ''}`; };
const sw = (k, t, d) => `<div class="sw"><div><h3 id="l-${k}">${t}</h3><p>${d}</p></div><button type="button" class="tg1" role="switch" aria-checked="${!!S[k]}" aria-labelledby="l-${k}" data-act="flip" data-v="${k}"></button></div>`;
V.preferences = () => head('Preferences', 'These stay on this device.') + `<div class="g half"><section class="card"><h2>How it looks</h2><div class="sw"><div><h3>Light or dark</h3><p>Auto follows this device.</p></div>${seg('look', [['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']], look, 'Light or dark')}</div>${sw('big', 'Larger text', 'Makes everything 12% bigger.')}${sw('calm', 'Less movement', 'Turns off highlights when figures change.')}</section><section class="card"><h2>How often figures update</h2><div class="sw"><div><h3>Portfolio values</h3><p>Market prices have their own setting on the Markets page.</p></div>${seg('every', [['1', '1 min'], ['5', '5 min'], ['15', '15 min']], String(S.every), 'Update every')}</div>${sw('paused', 'Pause all updates', 'Figures stay as they are until you turn this off.')}</section></div>`;

/* ---------- client screens ---------- */
V['my-money'] = () => {
  const st = S.stage, w = afterW();
  const c = { messaged: `<div class="note b"><div><b>Sarah has a suggestion for you</b><p>It would bring your US shares back to the level you agreed. It takes about two minutes to read.</p></div>${btn('Read it', 'go', { v: 'my-messages', c: 'main' })}</div>`, agreed: `<div class="note g0"><div><b>You agreed to Sarah’s plan</b><p>She will tell you when the trades are done.</p></div>${btn('See it', 'go', { v: 'my-messages' })}</div>`, placed: `<div class="note g0"><div><b>Your plan is done</b><p>US shares are back to ${plan(S.snap).rows[0].after.toFixed(0)}% of your money.</p></div>${btn('See the message', 'go', { v: 'my-messages' })}</div>` }[st] || '';
  return head('Good morning, Margaret', 'Your family’s money, in one place.') + c + `<div class="g two"><div><section class="card"><dl class="fig"><dt>Your total</dt><dd class="xl">${live('ht')}</dd></dl><p style="margin-top:6px">${live('hday', 'up')} (${live('hdayp', 'up')}) <span class="sub">since Thursday’s close</span></p></section><section class="card">${perfChart()}</section></div><div><section class="card"><h2>Where your money is</h2>${splitCard(w)}<p style="margin-top:12px">${btn('See everything you own', 'go', { v: 'my-holdings', c: 's' })}</p></section><section class="card"><h2>Your next review</h2><p>Thursday 27 August with Sarah, at the London office.</p></section></div></div><section class="card"><h2>Are you on track?</h2>${goals()}<p class="sub sm">Projections, not a promise. They assume a 6.2% yearly return.</p></section>`;
};
V['my-holdings'] = () => {
  const T = total(), typ = { Shares: 57.0, 'Fixed income': 23.4 }, rest = Object.keys(typ).map(k => ({ n: `Other ${k.toLowerCase()}`, v: T * typ[k] / 100 - HOLDINGS.filter(h => h[2] === k).reduce((s, h) => s + h[3] * h[4] * S.f, 0) }));
  rest.push({ n: 'Alternatives and property', v: T * .159 }, { n: 'Cash', v: T * .037 });
  return head('What you own', `47 investments in 6 accounts, worth ${gbp(T)}${S.stage === 'placed' ? '. Today’s trades will show here once they settle.' : '.'}`) + (S.conn === 'late' ? `<div class="note a"><div><b>Two prices are late</b><p>We’re using their last good price, from 8:55 AM.</p></div></div>` : '') + `<section class="card flush"><div class="hd" style="padding-bottom:12px"><h2>Your ten largest investments</h2></div><div class="scroll" style="margin:0"><table class="stk"><thead><tr><th>Name</th><th class="rt">Price</th><th class="rt">Value</th><th class="rt">Today</th><th class="rt">Since you bought</th></tr></thead><tbody>${HOLDINGS.map((h, i) => `<tr><td><b>${h[0]}</b> <span class="sub n">${h[1]}</span>${S.conn === 'late' && h[7] ? ' <span class="tag a1">Late price</span>' : ''}</td><td class="rt hide">${live('hp' + i)}</td><td class="rt">${live('hv' + i)}</td><td class="rt n hide ${cls(h[5])}">${pct(h[5], 2)}</td><td class="rt n ${cls(h[6])}">${pct(h[6])}</td></tr>`).join('')}${rest.map(r => `<tr><td>${r.n}</td><td class="hide"></td><td class="rt n">${gbp(Math.round(r.v))}</td><td class="hide"></td><td></td></tr>`).join('')}</tbody></table></div></section><section class="card flush"><div class="hd" style="padding-bottom:12px"><h2>Your accounts</h2></div>${accTable()}</section>`;
};
V['my-questions'] = () => {
  const a = ANSWERS[S.ask], none = S.ask < 0;
  return head('Ask about your money', 'Answers come only from your own records. For advice, speak to Sarah.') + `<section class="card"><form data-form="ask" class="row" style="flex-wrap:nowrap"><input type="text" id="askq" placeholder="Type a question" aria-label="Your question" autocomplete="off" value="${esc(S.asked)}"><button class="btn main">Ask</button></form><div class="row" style="margin-top:14px">${ANSWERS.map((x, i) => btn(x.q, 'askq', { v: i, c: 's' })).join('')}</div></section>
  <section class="card" aria-live="polite">${none ? `<h2>I can’t answer that from your records</h2><p>Sarah can. Would you like to send her the question?</p><p style="margin-top:14px">${btn('Send it to Sarah', 'ask-sarah', { c: 'main' })}</p>` : `<p class="sub">${a.q}</p><h2 style="font-size:23px;max-width:62ch">${a.a}</h2>${a.rows ? `<details open style="margin-top:16px"><summary style="cursor:pointer;font-weight:600;min-height:32px">How that adds up</summary>${a.rows.map(r => kv(r[0], sgn(r[1]), r[1] > 0 ? 'up' : '')).join('')}${kv('<b style="color:var(--ink)">Total change</b>', sgn(a.total), 'up')}</details>` : ''}${a.split ? `<div style="margin-top:16px">${splitCard(afterW())}</div>` : ''}${a.goals ? `<div style="margin-top:10px">${goals()}</div>` : ''}<p class="sub sm" style="margin-top:14px">Source: ${a.src}.</p>`}</section><p class="foot">Answers in this demo are written in advance. They do not come from a live AI.</p>`;
};
V['my-messages'] = () => {
  const p = S.snap && plan(S.snap), st = S.stage; let d = '';
  if (st === 'messaged') d = `<li class="dec"><h2>What would you like to do?</h2><p>Sarah’s plan brings your US shares back to ${p.rows[0].after.toFixed(1)}%. You would have about ${gbp(p.gains)} of gains to report, and dealing would cost ${gbp(p.cost)}.</p><div class="row">${btn('Agree to the plan', 'agree', { c: 'main', off: S.conn === 'off' })}${btn('Ask a question', 'focus-reply')}${btn('Not now', 'later')}</div><p class="sub sm">Checked by compliance at ${tm(S.times.cleared)}. You can change your mind until the trades are placed.</p></li>`;
  if (st === 'agreed') d = `<li class="dec y"><h2>✓ You agreed to the plan</h2><p>Friday 21 August, ${tm(S.times.agreed)}. Sarah will tell you before and after the trades.</p><div class="row">${btn('Change my mind', 'unagree')}${btn('Back to my money', 'go', { v: 'my-money', c: 'main' })}</div></li>`;
  if (st === 'placed') d = `<li class="dec y"><h2>✓ Your plan is done</h2><p>Trades were placed at ${tm(S.times.placed)} and settle in two working days.</p></li>`;
  return head('Messages', 'You and Sarah Whitfield, your wealth manager.') + `<section class="card mail in" style="grid-template-columns:minmax(0,1fr)"><div class="thr"><ol>${S.hm.map(m => bubble(m, 'client', 'Sarah')).join('')}${at('messaged') ? `<li>${btn('Open the full proposal', 'client-prop', { c: 's' })}</li>` : ''}${d}</ol><form data-form="creply"><input type="text" id="creply" placeholder="Write to Sarah" aria-label="Write to Sarah" autocomplete="off" value="${esc(S.draft)}"><button class="btn main" ${S.conn === 'off' ? 'disabled' : ''}>Send</button></form></div></section>`;
};

/* ---------- start ---------- */
V.start = () => `<div class="start"><div><div class="brand"><img src="logo.png" alt="">${BRAND}</div><h1 tabindex="-1">Wealth advice that shows its working</h1><p class="lead">Follow Sarah, a wealth manager, as she spots a problem, checks what the AI suggests, and explains it to her client.</p><div class="row">${btn('Start the guided demo', 'begin', { c: 'main' })}${btn('Explore as Sarah', 'explore', { v: 'today' })}${btn('Explore as Margaret', 'explore', { v: 'my-money' })}</div><p class="sm">Takes about five minutes. A concept by CP Designs. All people and figures are made up.</p></div>
  <div class="scene" aria-hidden="true"><div class="card"><div class="row">${lvl('soon')}<span class="sub">Ready for your decision</span></div><h2 style="font-size:23px">The Harringtons hold more US shares than they agreed</h2>${targetBar(41.2)}<dl class="figs">${fig('Move', '£999,840')}${fig('Gains', '£12,400')}${fig('Cost', '£340')}</dl></div><div class="card c2"><h3>What would you like to do?</h3><p class="sub" style="margin:6px 0 14px">Nothing happens until Margaret says yes.</p><span class="btn main wide">Agree to the plan</span></div></div></div>`;

/* ---------- shell ---------- */
const NAV = [['', [['today', 'Command Centre'], ['clients', 'Clients'], ['inbox', 'Inbox'], ['review', 'Human Review']]], ['Insight', [['portfolio', 'Portfolio and risk'], ['performance', 'Performance'], ['markets', 'Markets']]], ['Records', [['messages', 'Messages'], ['documents', 'Documents'], ['transactions', 'Transactions'], ['tasks', 'Tasks'], ['preferences', 'Preferences']]]];
const CNAV = [['', [['my-money', 'My money', 'home'], ['my-holdings', 'What I own', 'holdings'], ['my-questions', 'Ask', 'ask'], ['my-messages', 'Messages', 'messages']]]];
const parse = () => { const h = location.hash.slice(1); if (h.startsWith('client-')) { const id = h.slice(7); if (by(id)) { S.client = id; return 'client'; } } return V[h] && h !== 'client' ? h : 'start'; };
let cur = 'start'; const route = () => cur;
const isC = r => r.startsWith('my-');
const cur1 = r => r === 'client' ? 'clients' : r === 'proposal' ? 'review' : r;
const unread = () => threadList().filter(t => t.unread).length;
const badge = id => { if (id === 'inbox') { const n = openInbox().length; return n ? `<b class="${count('now') ? 'hot' : ''}">${n}</b>` : ''; } if (id === 'messages' && unread()) return `<b>${unread()}</b>`; if (id === 'review' && ['review', 'cleared', 'agreed'].includes(S.stage)) return '<b>1</b>'; if (id === 'my-messages' && S.stage === 'messaged') return '<b class="hot">1</b>'; return ''; };
const clock = r => {
  if (['my-messages', 'my-questions', 'messages', 'documents', 'tasks', 'preferences'].includes(r) && S.conn === 'ok') return '<span class="clock" style="visibility:hidden;border:0;padding:0"></span>';
  if (S.conn === 'off') return `<div class="clock off" role="status"><i></i><p><strong>Offline<em class="lg">: values from</em> ${tm(S.valAt)}</strong><span>Your work is safe</span></p>${btn('Try now', 'reconnect', { c: 's' })}</div>`;
  if (S.conn === 'late') return `<div class="clock late" role="status"><i></i><p><strong>Values at ${live('time')}</strong><span>Two prices are late</span></p>${btn('See which', isC(r) ? 'go' : 'go', { v: isC(r) ? 'my-holdings' : 'inbox', c: 's' })}</div>`;
  const daily = ['portfolio', 'performance'].includes(r);
  if (daily) return `<div class="clock" style="padding-right:14px"><i></i><p><strong>Values at close, 20 Aug</strong><span>Worked out once a day</span></p></div>`;
  return `<div class="clock ${S.paused ? 'pause' : ''}"><i></i><p><strong>${S.paused ? 'Paused at' : r === 'markets' && S.stream === 'live' ? 'Live prices,' : 'Values at'} ${live('time')}</strong><span>${S.paused ? 'Figures are not changing' : r === 'markets' && S.stream === 'live' ? 'Made up for this demo' : `Updates every ${S.every} minute${S.every > 1 ? 's' : ''}`}</span></p>${btn(S.paused ? 'Resume' : 'Pause', 'pause', { c: 's' })}</div>`;
};
const TABS = [['today', 'Today'], ['clients', 'Clients'], ['inbox', 'Inbox'], ['review', 'Review']];
const skel = () => `<div aria-busy="true" aria-label="Loading"><div class="sk" style="width:46%;height:34px"></div><div class="sk" style="width:62%;height:20px;margin:12px 0 26px"></div><div class="g two"><div><div class="sk" style="height:300px"></div><div class="sk" style="height:180px;margin-top:20px"></div></div><div><div class="sk" style="height:220px"></div><div class="sk" style="height:200px;margin-top:20px"></div></div></div></div>`;
function shell(r) {
  const c = isC(r), nav = c ? CNAV : NAV, a = cur1(r);
  return `<div class="shell"><aside class="side" id="side"><button type="button" class="brand" data-act="go" data-v="start" aria-label="${BRAND}, back to the start"><img src="logo.png" alt="">${BRAND}</button><nav aria-label="Main">${nav.map(g => `${g[0] ? `<h2>${g[0]}</h2>` : ''}<ul>${g[1].map(x => `<li><button type="button" class="nav" data-act="go" data-v="${x[0]}" ${x[0] === a ? 'aria-current="page"' : ''}>${ic(x[2] || x[0])}${x[1]}${badge(x[0])}</button></li>`).join('')}</ul>`).join('')}</nav><div class="me"><span class="av">${c ? 'MH' : 'SW'}</span><p><strong>${c ? 'Margaret Harrington' : 'Sarah Whitfield'}</strong>${c ? 'Client' : 'Wealth manager'}</p></div><button type="button" class="nav" data-act="swap">${ic('swap')}Switch to ${c ? 'Sarah' : 'Margaret'}</button><button type="button" class="nav" data-act="look-flip">${ic(S.dark ? 'sun' : 'moon')}${S.dark ? 'Light mode' : 'Dark mode'}</button><button type="button" class="nav" data-act="${S.guide ? 'controls' : 'guide-on'}">${ic('preferences')}${S.guide ? 'Demo controls' : 'Show the guide'}</button></aside>
  <div class="work"><header class="top"><button type="button" class="icb burger" data-act="menu" aria-label="Menu">${ic('menu')}</button>${c ? r === 'my-messages' ? '' : btn('Message Sarah', 'go', { v: 'my-messages', c: 's ms' }) : `<button type="button" class="find" data-act="find" aria-label="Search">${ic('search')}<span>Search clients and screens</span><kbd>/</kbd></button>`}${clock(r)}${c ? '' : `<button type="button" class="icb" data-act="go" data-v="inbox" aria-label="Inbox, ${openInbox().length} open">${ic('bell')}${openInbox().length ? `<b>${openInbox().length}</b>` : ''}</button>`}</header>
  <main id="content"><div class="wrap">${S.conn === 'off' ? `<div class="note r"><div><b>You’re offline</b><p>These are the last good figures. Sending and approving are switched off until you’re back.</p></div></div>` : ''}<div id="view"></div><p class="foot">Concept demo by CP Designs. All people and figures are made up.</p></div></main>${guide()}</div>
  <nav class="tabbar" aria-label="Quick">${(c ? CNAV[0][1].map(x => [x[0], x[1].replace('My ', '').replace('What I own', 'Holdings'), x[2]]) : TABS).map(x => `<button type="button" data-act="go" data-v="${x[0]}" ${x[0] === a ? 'aria-current="page"' : ''}>${ic(x[2] || x[0])}${x[1][0].toUpperCase() + x[1].slice(1)}${x[0] === 'inbox' && count('now') ? `<b>${count('now')}</b>` : ''}${x[0] === 'my-messages' && S.stage === 'messaged' ? '<b>1</b>' : ''}</button>`).join('')}<button type="button" data-act="menu">${ic('menu')}More</button></nav></div>`;
}

/* ---------- guided demo ---------- */
const need = s => { const run = { sent: () => approve(true), cleared: () => clearIt(true), messaged: () => sendProp(true), agreed: () => agree(true), placed: () => place(true) }; if (S.stage === 'rejected') S.stage = 'review'; for (const x of ORDER.slice(1)) { if (!at(x)) run[x](); if (x === s) break; } };
const STEPS = [
  ['today', 'Sarah’s morning', 'One decision is ready for her. The bar shows how far US shares have drifted.'],
  ['client-harrington', 'The family', 'The problem, the value and the next step come first. The rest is in the tabs.'],
  ['review', 'She checks the AI', 'See what changes, what it costs and what it doesn’t know. Approve it, or press Next.'],
  ['review', 'Compliance checks it', 'Trades over £500K need a second person. Skip ahead, or press Next.', 'sent'],
  ['proposal', 'The proposal', 'Switch between Sarah’s words and Margaret’s words, then send it.', 'cleared'],
  ['my-money', 'Margaret’s side', 'The same facts, in calm, plain English.', 'messaged'],
  ['my-questions', 'She asks a question', 'Each answer shows how it adds up and where it came from.', 'messaged'],
  ['my-messages', 'She decides', 'Agree, ask or wait. Nothing happens until she says yes.', 'messaged'],
  ['review', 'Sarah places the trades', 'She sees Margaret’s answer straight away.', 'agreed'],
  ['today', 'Back on target', 'Every decision keeps the exact figures she saw. Open the record to see them.', 'placed']
];
const guide = () => { if (!S.guide) return ''; const s = STEPS[S.step]; return `<aside class="guide" aria-label="Guided demo"><div class="bar1"><i style="width:${(S.step + 1) / STEPS.length * 100}%"></i></div><span class="st">Step ${S.step + 1} of ${STEPS.length}</span><div><h3>${s[1]}</h3><p>${s[2]}</p></div><div class="row">${S.step ? btn('Back', 'g-back', { c: 's' }) : ''}${S.step < STEPS.length - 1 ? btn('Next', 'g-next', { c: 's main' }) : btn('Start again', 'reset', { c: 's main' })}${btn('Controls', 'controls', { c: 's' })}${btn('Hide', 'guide-off', { c: 's' })}</div></aside>`; };
const goStep = i => { S.step = i; const s = STEPS[i]; if (s[3]) need(s[3]); go(s[0]); };
const syncStep = () => { const m = { sent: 3, cleared: 4, messaged: 5, agreed: 8, placed: 9 }[S.stage]; if (m && m > S.step) S.step = m; };

/* ---------- layers ---------- */
let lastFocus = null;
function layer(html, c = '') { lastFocus = document.activeElement; $('#layer').innerHTML = `<div class="dim" data-act="dim"><div class="box ${c}" role="dialog" aria-modal="true" aria-labelledby="lh">${html}</div></div>`; const f = $('#layer input,#layer .main,#layer button'); if (f) f.focus(); }
function closeLayer() { if (!$('#layer').innerHTML) return; $('#layer').innerHTML = ''; if (lastFocus && lastFocus.isConnected) lastFocus.focus(); }
let tt; let undo = null; const toast = (t, u) => { const e = $('#toast'); undo = u || null; e.textContent = t; if (u) e.insertAdjacentHTML('beforeend', '<button type="button" data-act="undo">Undo</button>'); e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), u ? 6000 : 3200); };
const controls = () => $('#side')?.classList.remove('open') || layer(`<h2 id="lh">Demo controls</h2><p class="sub">Show how ${BRAND} behaves when things go wrong.</p><div>${[['late', 'Two prices are late', 'The clock turns amber and late prices are marked.', S.conn === 'late'], ['off', 'Lose the connection', 'The last good figures stay. Approving is switched off.', S.conn === 'off'], ['moved', 'Prices move before she approves', 'She sees old and new figures before she can continue.', S.moved], ['slow', 'Slow connection', 'Placeholders hold each screen’s shape while it loads.', S.slow]].map(x => `<div class="sw"><div><h3 id="c-${x[0]}">${x[1]}</h3><p>${x[2]}</p></div><button type="button" class="tg1" role="switch" aria-checked="${x[3]}" aria-labelledby="c-${x[0]}" data-act="ctl" data-v="${x[0]}"></button></div>`).join('')}</div><div class="row">${btn('Close', 'close', { c: 'main' })}${btn('Start the story again', 'reset')}</div>`);
const record = () => { const p = snapNow(); layer(`<h2 id="lh">Decision record</h2><p>Exactly what Sarah saw when she decided.</p><div>${kv('Prices used', stamp(p.at))}${kv('Portfolio', gbp(p.total))}${kv('US shares', `${p.rows[0].w.toFixed(1)}% to ${p.rows[0].after.toFixed(1)}%`)}${kv('Moved out of US shares', gbp(p.out))}${kv('Gains and dealing cost', `${gbp(p.gains)} and ${gbp(p.cost)}`)}${S.reason ? kv('Sarah’s reason', esc(S.reason)) : ''}</div><h3>Who did what</h3><ul class="feed">${[['sent', 'Sarah Whitfield approved it'], ['cleared', 'Mark Thompson cleared it'], ['messaged', 'Sarah sent it to Margaret'], ['agreed', 'Margaret Harrington agreed'], ['placed', 'Sarah placed the trades']].filter(x => S.times[x[0]]).map(x => `<li><time>${tm(S.times[x[0]])}</time><h3>${x[1]}</h3></li>`).join('')}</ul>${btn('Close', 'close', { c: 'main' })}`); };
const SRC = [['Portfolio values', '9:20 AM today'], ['Investment Policy Statement', '12 October 2025'], ['Drift monitor', '18 August, 6:00 AM'], ['Transactions, last 30 days', '20 August'], ['Margaret’s message', '18 August, 2:14 PM'], ['Margaret’s message', '19 August, 9:30 AM'], ['Dealing cost table', '1 July 2026'], ['Purchase history, for gains', '20 August']];
const pal = () => { layer(`<h2 id="lh" class="skip">Search</h2><input type="search" id="palq" placeholder="Search clients and screens" aria-label="Search" autocomplete="off"><ul id="pall" role="listbox"></ul>`, 'pal'); palDraw(''); };
let palI = 0;
const palList = q => { q = q.toLowerCase(); const s = NAV.flatMap(g => g[1]).map(x => ({ t: x[1], k: 'Screen', a: 'go', v: x[0] })), c = CLIENTS.map(x => ({ t: x.name, k: x.house, a: 'client', v: x.id })); return [...(q ? [] : s), ...[...c, ...(q ? s : [])].filter(x => q && (x.t + ' ' + x.k).toLowerCase().includes(q))].slice(0, 12); };
const palDraw = q => { const l = palList(q); palI = Math.max(0, Math.min(palI, l.length - 1)); $('#pall').innerHTML = l.length ? l.map((x, i) => `<li role="option" aria-selected="${i === palI}"><button type="button" tabindex="-1" data-act="${x.a}" data-v="${x.v}">${esc(x.t)}<small>${x.k}</small></button></li>`).join('') : `<li>${empty('Nothing found', 'Check the spelling, or try a surname.')}</li>`; };

/* ---------- story actions ---------- */
const jump = m => { S.now = Math.max(S.now + 1, m); if (canTick()) S.valAt = S.now; };
function approve(quiet) {
  if (S.target !== 38 && !S.reason.trim() && !quiet) { S.err = 'Please say why you changed it.'; render(1); $('#reason').focus(); return; }
  if (S.moved && !quiet && S.snap && Math.abs(S.snap.w[0] - weights()[0].w) > .05) { const o = plan(S.snap), n = plan(takeSnap()); return layer(`${lvl('soon')}<h2 id="lh">Prices have moved since ${tm(o.at)}</h2><p>US shares are now ${n.rows[0].w.toFixed(1)}% of the portfolio, up from ${o.rows[0].w.toFixed(1)}%. The move out of US shares would change slightly.</p><dl class="figs" style="background:var(--page);border-radius:10px;padding:16px 18px">${fig('You reviewed', gbp(o.out))}${fig('Now', gbp(n.out))}${fig('Difference', sgn(n.out - o.out))}</dl><div style="display:grid;gap:10px">${btn('Review the new figures', 'refreeze', { c: 'main' })}${btn('Go back', 'close')}</div>`); }
  S.snap = S.snap || takeSnap(); S.now++; S.stage = 'sent'; S.times = { sent: S.now }; S.err = ''; S.editing = false; note('You approved the Harrington plan');
}
function clearIt() { jump(615); S.stage = 'cleared'; S.times.cleared = S.now; note('Compliance cleared the Harrington plan'); }
function sendProp() { jump(624); S.stage = 'messaged'; S.times.messaged = S.now; const p = plan(S.snap); S.hm.push(['adviser', `The proposal is ready.\n\nYour US shares would go from ${p.rows[0].w.toFixed(1)}% to ${p.rows[0].after.toFixed(1)}% of your money. More would go into other countries and fixed income, as you asked.\n\nGains to report: about ${gbp(p.gains)}\nDealing cost: ${gbp(p.cost)}\n\nNothing happens until you say yes. We can also talk it through on 27 August.`, 'Today, ' + tm(S.now)]); note('Proposal sent to Margaret'); }
function agree() { jump(641); S.stage = 'agreed'; S.times.agreed = S.now; S.hm.push(['client', 'I agree to the plan.', 'Today, ' + tm(S.now), 1]); note('Margaret agreed to the plan'); }
function place() { jump(665); S.stage = 'placed'; S.times.placed = S.now; S.hm.push(['adviser', 'The trades are placed. They settle in two working days, and I’ll confirm when they do.', 'Today, ' + tm(S.now)]); note('Harrington trades placed'); }

const A = {
  go: v => { closeLayer(); go(v); }, client: v => { closeLayer(); S.tab = 'Overview'; go('client-' + v); }, tab: v => { S.tab = v; render(1); }, begin: () => { const p = [S.big, S.calm, S.every, S.dark]; S = fresh(); [S.big, S.calm, S.every, S.dark] = p; S.guide = true; goStep(0); }, explore: v => { S.guide = false; go(v); },
  swap: () => go(isC(cur) ? 'today' : 'my-money'), menu: () => { $('#side').classList.toggle('open'); }, find: () => pal(), close: closeLayer, controls, record, skip: () => $('#content h1')?.focus(),
  pause: () => { S.paused = !S.paused; render(1); toast(S.paused ? 'Updates paused' : 'Updates are back on'); },
  reconnect: () => { S.conn = 'ok'; S.valAt = S.now; render(1); toast('You’re back online'); },
  approve: () => { approve(); if (S.stage === 'sent') { syncStep(); render(); toast('Approved and sent to compliance'); } },
  refreeze: () => { S.snap = takeSnap(); closeLayer(); render(1); toast('Figures updated. Please check them again.'); },
  reject: () => { if (!S.reason.trim()) { S.err = 'Please give a reason first.'; render(1); $('#reason').focus(); return; } S.stage = 'rejected'; S.now++; note('You rejected the Harrington suggestion'); render(); toast('Rejected, and saved to the record', () => { S.stage = 'review'; S.log.shift(); }); },
  reopen: () => { S.stage = 'review'; S.snap = null; render(); }, edit: () => { S.editing = true; S.before = S.target; render(1); $('#tgt').focus(); }, 'edit-no': () => { S.target = S.before; S.snap.target = S.before; S.editing = false; render(1); }, 'edit-ok': () => { S.editing = false; render(1); toast(S.target === 38 ? 'Kept the original suggestion' : 'Suggestion changed'); },
  withdraw: () => { S.stage = 'review'; S.times = {}; S.snap = null; S.now++; note('You withdrew the Harrington plan'); if (S.step === 3) S.step = 2; render(); toast('Approval withdrawn'); },
  clear: () => { clearIt(); syncStep(); render(); toast('Compliance found no issues'); }, 'send-prop': () => { sendProp(); render(1); toast('Sent to Margaret'); },
  agree: () => { agree(); syncStep(); render(1); toast('Thank you. Sarah has been told.'); }, unagree: () => { S.stage = 'messaged'; delete S.times.agreed; S.hm.push(['client', 'I’ve changed my mind. Please wait for now.', 'Today, ' + tm(++S.now), 1]); render(1); toast('Sarah has been told to wait'); }, later: () => { toast('No problem. It will wait here for you.'); go('my-money'); },
  place: () => { place(); syncStep(); render(); toast('Trades placed'); }, sources: () => layer(`<h2 id="lh">The 8 sources</h2><p class="sub">Everything the AI used. Nothing else.</p><div>${SRC.map(s => kv(s[0], s[1])).join('')}</div>${btn('Close', 'close', { c: 'main' })}`),
  'client-prop': () => { S.voice = 'client'; const p = V.proposal(); layer(p.slice(p.indexOf('<article')).replace('<h2>', '<h2 id="lh">') + btn('Close', 'close', { c: 'main' })); $('.box').style.width = 'min(920px,100%)'; $('.box').scrollTop = 0; },
  done: v => { const x = S.inbox.find(i => i.id === v); x.done = true; render(1); toast('Marked as done', () => { x.done = false; }); }, undo: () => { if (undo) undo(); undo = null; $('#toast').classList.remove('on'); render(1); }, level: v => { S.level = v; render(1); }, book: v => { S.book = v; render(1); }, sort: v => { S.sort = S.sort[0] === v ? [v, -S.sort[1]] : [v, v === 'value' || v === 'ytd' ? -1 : 1]; render(1); }, range: v => { S.range = v; render(1); }, voice: v => { S.voice = v; render(1); }, doc: v => { S.doc = v; render(1); }, txk: v => { S.txK = v; render(1); }, sel: v => { S.sel = +v; render(1); }, stream: v => { S.stream = v; render(1); }, every: v => { S.every = +v; savePrefs(); render(1); },
  task: v => { S.done[v] = !S.done[v]; render(1); if (S.done[v]) toast('Task done', () => { S.done[v] = false; }); }, 'book-review': v => { S.done['rv' + v] = 1; if (v === 'kapoor') S.inbox.find(i => i.id === 'a2').done = true; render(1); toast('Review booked, and an invitation is ready to send'); },
  thread: v => { S.thread = v; S.inThread = true; S.draft = ''; S.read[v] = 1; if (v === 'harrington') S.hm.forEach(m => m.length = 3); if (cur === 'messages') render(1); else go('messages'); }, 'thread-back': () => { S.inThread = false; render(1); }, notes: () => { S.notes = !S.notes; render(1); }, 'focus-reply': () => $('#creply').focus(),
  opendoc: v => { const d = DOCS[v]; layer(`<h2 id="lh">${d[0]}</h2><div>${kv('Client', d[1] ? esc(by(d[1]).name) : 'All clients')}${kv('Type', d[2])}${kv('Date', d[3])}${kv('Size', d[4])}${kv('Status', d[5])}</div><p class="sub">This is a sample record. The demo has no file behind it.</p>${btn('Close', 'close', { c: 'main' })}`); },
  askq: v => { S.ask = +v; S.asked = ANSWERS[v].q; render(1); }, 'ask-sarah': () => { S.hm.push(['client', S.asked, 'Today, ' + tm(S.now), 1]); S.ask = 0; S.asked = ''; toast('Sent to Sarah'); go('my-messages'); },
  look: v => { look = v; prefs(); savePrefs(); render(1); }, 'look-flip': () => { look = S.dark ? 'light' : 'dark'; prefs(); savePrefs(); render(1); },
  flip: v => { S[v] = !S[v]; prefs(); savePrefs(); render(1); }, ctl: v => { if (v === 'late' || v === 'off') S.conn = S.conn === v ? 'ok' : v; else S[v] = !S[v]; render(1); controls(); },
  'guide-on': () => { S.guide = true; syncStep(); render(1); }, 'guide-off': () => { S.guide = false; render(1); }, 'g-next': () => goStep(Math.min(S.step + 1, STEPS.length - 1)), 'g-back': () => goStep(S.step - 1),
  reset: () => { closeLayer(); const p = [S.big, S.calm, S.every, S.dark]; S = fresh(); [S.big, S.calm, S.every, S.dark] = p; go('start'); }
};
const prefs = () => { S.dark = isDark(); document.documentElement.classList.toggle('big', S.big); document.documentElement.classList.toggle('calm', S.calm); document.documentElement.classList.toggle('dark', S.dark); };

/* ---------- remember the story if the page is refreshed ---------- */
const SK = 'prism-demo-story-1';
const store = () => { try { sessionStorage.setItem(SK, JSON.stringify(S)); } catch (e) {} };
const recall = () => { try { return JSON.parse(sessionStorage.getItem(SK) || 'null'); } catch (e) { return null; } };

/* ---------- render ---------- */
function go(r) { if ('#' + r === location.hash) { cur = parse(); render(); } else location.hash = r; }
function render(keep) {
  store();
  const r = cur, m = $('#content'), y = keep && m ? m.scrollTop : 0, f = keep && document.activeElement, fid = f && (f.id ? '#' + f.id : f.dataset?.act ? `[data-act="${f.dataset.act}"]${f.dataset.v != null ? `[data-v="${CSS.escape(f.dataset.v)}"]` : ''}` : '');
  if (r === 'start') { $('#app').innerHTML = V.start(); document.title = BRAND + ' live demo'; if (!keep && booted) $('h1')?.focus(); booted = true; return; }
  $('#app').innerHTML = shell(r);
  const fill = () => { if (cur !== r) return; $('#view').innerHTML = V[r](); after(r); $('#content').scrollTop = y; const h = $('#view h1'); document.title = (h ? h.textContent + ', ' : '') + BRAND; if (keep) { const e = fid && $(fid); if (e) e.focus({ preventScroll: true }); } else if (h && booted) h.focus({ preventScroll: true }); booted = true; };
  if (S.slow && !keep) { $('#view').innerHTML = skel(); setTimeout(fill, 1400); } else fill();
}
let booted = false;
function after(r) {
  if ($('#chart')) { ro.disconnect(); ro.observe($('#chart')); drawChart(); }
  if (r === 'markets') drawMk();
  if (r === 'transactions') { $('#vb').addEventListener('scroll', () => requestAnimationFrame(drawTx), { passive: true }); drawTx(); }
}
/* performance chart: hover, touch or arrow keys */
let chI = null;
function drawChart() {
  const s = $('#chart'); if (!s) return; const W = s.clientWidth, Hh = 270, p = PERF[S.range], n = p.a.length, mx = Math.ceil(Math.max(...p.a) / 2) * 2 + (Math.max(...p.a) > 20 ? 4 : 0), st = mx > 20 ? 10 : mx > 10 ? 4 : 2, L = 46, B = 34, x = i => L + i * (W - L - 14) / (n - 1), y = v => 12 + (1 - v / mx) * (Hh - B - 12);
  if (chI == null || chI >= n) chI = n - 1; let g = '';
  for (let v = 0; v <= mx; v += st) g += `<line x1="${L}" x2="${W}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${L - 10}" y="${y(v) + 5}" text-anchor="end">${v}%</text>`;
  const every = Math.ceil(n * 58 / (W - L)); p.x.forEach((t, i) => { if ((n - 1 - i) % every === 0) g += `<text x="${x(i)}" y="${Hh - 8}" text-anchor="${i === n - 1 ? 'end' : i ? 'middle' : 'start'}">${t}</text>`; });
  const ln = a => a.map((v, i) => `${x(i)},${y(v)}`).join(' ');
  g += `<polyline points="${ln(p.b)}" fill="none" stroke="var(--sub)" stroke-width="2" stroke-dasharray="6 6"/><polyline points="${ln(p.a)}" fill="none" stroke="var(--blue)" stroke-width="3" stroke-linejoin="round"/><line x1="${x(chI)}" x2="${x(chI)}" y1="8" y2="${Hh - B}" stroke="#94a3b8"/><circle cx="${x(chI)}" cy="${y(p.a[chI])}" r="6" fill="var(--blue)" stroke="var(--card)" stroke-width="2"/>`;
  s.innerHTML = g; $('#tip').innerHTML = `<b>${p.x[chI]}</b> &nbsp; Portfolio <b class="n up">${pct(p.a[chI])}</b> &nbsp; Benchmark <b class="n">${pct(p.b[chI])}</b>`;
}
const ro = new ResizeObserver(() => drawChart());
document.addEventListener('pointermove', e => { const s = e.target.closest?.('#chart'); if (!s) return; const b = s.getBoundingClientRect(), z = b.width / s.clientWidth || 1, n = PERF[S.range].a.length, i = Math.max(0, Math.min(n - 1, Math.round(((e.clientX - b.left) / z - 46) / (s.clientWidth - 60) * (n - 1)))); if (i !== chI) { chI = i; drawChart(); } });

/* ---------- events ---------- */
document.addEventListener('click', e => {
  if (e.target.matches?.('.dim')) return closeLayer();
  const b = e.target.closest('[data-act]'); if (!b || b.disabled || b.dataset.act === 'dim') { if ($('#side.open') && !e.target.closest('#side')) $('#side').classList.remove('open'); return; }
  if (b.tagName === 'A') e.preventDefault(); const f = A[b.dataset.act]; if (f) f(b.dataset.v);
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'reason') { S.reason = t.value; if (S.err) { S.err = ''; $('#rerr').textContent = ''; } }
  if (t.id === 'reply' || t.id === 'creply') S.draft = t.value;
  if (t.id === 'askq') S.asked = t.value;
  if (t.id === 'bookq') { S.bookQ = t.value; if (t.value && S.book !== 'all') S.book = 'all'; $('#booktable').innerHTML = bookTable(); $$('[data-act=book]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === S.book)); }
  if (t.id === 'txq') { S.txQ = t.value; txCache = txRows(); $('#vb').scrollTop = 0; drawTx(); }
  if (t.id === 'palq') { palI = 0; palDraw(t.value); }
  if (t.id === 'tgt') { S.target = +t.value; S.snap.target = S.target; render(1); }
});
document.addEventListener('submit', e => {
  e.preventDefault(); const k = e.target.dataset.form;
  if (k === 'ask') { const q = S.asked.trim(); if (!q) return; S.ask = ANSWERS.findIndex(a => a.q === q); if (S.ask < 0) S.ask = ANSWERS.findIndex(a => a.k.test(q)); render(1); return; }
  const v = S.draft.trim(); if (!v) return; const w = 'Today, ' + tm(S.now); S.draft = '';
  if (k === 'creply') S.hm.push(['client', v, w, 1]); else if (S.thread === 'harrington') S.hm.push(['adviser', v, w]); else (S.extra[S.thread] = S.extra[S.thread] || []).push(['me', v, w]);
  render(1); toast('Message sent');
});
document.addEventListener('keydown', e => {
  const typing = /INPUT|TEXTAREA|SELECT/.test(e.target.tagName);
  if (e.key === 'Escape') { closeLayer(); $('#side')?.classList.remove('open'); }
  if ((e.key === '/' && !typing) || (e.key === 'k' && (e.metaKey || e.ctrlKey))) { if (cur !== 'start' && !isC(cur)) { e.preventDefault(); pal(); } }
  if (e.target.id === 'palq') { const l = palList(e.target.value); if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); palI = (palI + (e.key === 'ArrowDown' ? 1 : -1) + l.length) % (l.length || 1); palDraw(e.target.value); } if (e.key === 'Enter' && l[palI]) A[l[palI].a](l[palI].v); }
  if (e.target.id === 'chart' && /Arrow(Left|Right)/.test(e.key)) { e.preventDefault(); chI = Math.max(0, Math.min(PERF[S.range].a.length - 1, chI + (e.key === 'ArrowRight' ? 1 : -1))); drawChart(); }
  if (e.key === 'Tab' && $('#layer').innerHTML) { const f = $$('#layer button:not([disabled]):not([tabindex="-1"]),#layer input'); if (!f.length) return; const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
});
addEventListener('hashchange', () => { cur = parse(); render(); });
addEventListener('resize', () => requestAnimationFrame(() => { drawTx(); liveChart(); }));
setInterval(tickMarkets, 250); setInterval(tickMinute, 6000);

/* keep the story if the page updates while open */
night.addEventListener('change', () => { if (look === 'auto') { prefs(); render(1); } });
const start = d => { d = d && d.stage ? d : recall(); if (d && d.stage) S = { ...fresh(), ...d }; prefs(); cur = parse(); render(); };
try { window.claude?.hot?.snapshot(() => S); } catch (e) {}
if (window.claude?.hot?.ready) window.claude.hot.ready(start); else start(window.claude?.hot?.data);
}
