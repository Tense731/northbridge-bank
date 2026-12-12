/* Northbridge International Bank — shared UI, router and shells */
'use strict';
const ACT = {}, FORMS = {}, INPUT = {};
let route = { name: 'home', param: null };
let ROUTES = {};

function icons() { try { window.lucide && window.lucide.createIcons({ attrs: { 'stroke-width': 1.8 } }); } catch (e) { /* icons are decorative */ } }
const go = path => { const [name, ...rest] = String(path).split('/'); route = { name, param: rest.join('/') || null }; closePops(); render(); window.scrollTo(0, 0); const m = $('#main'); if (m) m.focus({ preventScroll: true }); };
const L = (path, text, cls = '') => `<a href="#${esc(path.replace(/\//g, '-'))}" data-go="${esc(path)}" class="${cls}">${text}</a>`;

/* ---------- brand ---------- */
const LOGO_MARK = (s = 36) => `<img src="assets/northbridge-icon.svg" width="${s}" height="${s}" alt="" aria-hidden="true" style="display:block;flex:none">`;
const photo = (file, alt) => `<img class="photo" src="assets/images/${file}" alt="${alt}" width="1200" height="900" loading="lazy" decoding="async">`;
const BRAND = (go_ = 'home') => `<a class="brand" href="#home" data-go="${go_}" aria-label="${BANK} home">${LOGO_MARK()}<span class="wm"><span class="wm-1">Northbridge</span><span class="wm-2">International Bank</span></span></a>`;

/* ---------- small components ---------- */
function field({ id, name, label, type = 'text', value = '', err, hint, attrs = '', prefix, after = '' }) {
  const desc = [hint ? id + '-h' : '', err ? id + '-e' : ''].filter(Boolean).join(' ');
  return `<div class="field ${err ? 'has-err' : ''}"><label for="${id}">${label}</label>${hint ? `<p class="hint" id="${id}-h">${hint}</p>` : ''}
  <div class="ctl ${prefix ? 'has-prefix' : ''}">${prefix ? `<span class="prefix">${prefix}</span>` : ''}<input id="${id}" name="${name || id}" type="${type}" value="${esc(value)}" ${desc ? `aria-describedby="${desc}"` : ''} ${err ? 'aria-invalid="true"' : ''} ${attrs}>${after}</div>
  ${err ? `<p class="err" id="${id}-e">${icon('circle-alert')}${esc(err)}</p>` : ''}</div>`;
}
function selectF({ id, name, label, options, value, err, hint, attrs = '' }) {
  const desc = [hint ? id + '-h' : '', err ? id + '-e' : ''].filter(Boolean).join(' ');
  return `<div class="field ${err ? 'has-err' : ''}"><label for="${id}">${label}</label>${hint ? `<p class="hint" id="${id}-h">${hint}</p>` : ''}
  <select id="${id}" name="${name || id}" ${desc ? `aria-describedby="${desc}"` : ''} ${err ? 'aria-invalid="true"' : ''} ${attrs}>${options.map(([v, l]) => `<option value="${esc(v)}" ${String(v) === String(value) ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>
  ${err ? `<p class="err" id="${id}-e">${icon('circle-alert')}${esc(err)}</p>` : ''}</div>`;
}
function textareaF({ id, name, label, value = '', err, hint, attrs = '' }) {
  const desc = [hint ? id + '-h' : '', err ? id + '-e' : ''].filter(Boolean).join(' ');
  return `<div class="field ${err ? 'has-err' : ''}"><label for="${id}">${label}</label>${hint ? `<p class="hint" id="${id}-h">${hint}</p>` : ''}<textarea id="${id}" name="${name || id}" ${desc ? `aria-describedby="${desc}"` : ''} ${err ? 'aria-invalid="true"' : ''} ${attrs}>${esc(value)}</textarea>${err ? `<p class="err" id="${id}-e">${icon('circle-alert')}${esc(err)}</p>` : ''}</div>`;
}
const acctOptions = (list, withBal = true) => list.map(a => [a.id, `${a.short} ${mask(a)}${withBal ? ' · ' + (a.type === 'credit' ? 'owing ' : '') + money(a.balance) : ''}`]);
const secHead = (eyebrow, title, desc = '', link = '') => `<div class="sec-head"><div>${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}<h2>${title}</h2>${desc ? `<p class="lede">${desc}</p>` : ''}</div>${link}</div>`;
const pageHero = (crumb, title, desc, cta = '') => `<section class="page-hero"><div class="wrap"><nav class="crumbs" aria-label="Breadcrumb">${L('home', 'Home')}<span aria-hidden="true">/</span><span>${crumb}</span></nav><h1>${title}</h1>${desc ? `<p class="lede">${desc}</p>` : ''}${cta}</div></section>`;
const ticks = items => `<ul class="tick-list">${items.map(i => `<li>${icon('check')}<span>${i}</span></li>`).join('')}</ul>`;
const empty = (title, body, ic = 'inbox', action = '') => `<div class="empty">${icon(ic)}<p><strong>${title}</strong></p><p class="muted small">${body}</p>${action}</div>`;
function ccArt(c, a) { return `<div class="cc-art ${c.art} ${state.card.locked && a ? 'locked' : ''}" role="img" aria-label="${esc(c.name)} card illustration">${state.card.locked && a ? `<div class="cc-lock">${icon('lock')}<span>Locked</span></div>` : ''}<div class="row between"><span class="cc-name">${esc(c.name.replace(' Card', ''))}</span>${LOGO_MARK(28)}</div><span class="cc-chip"></span><div class="row between"><span class="cc-num">•••• •••• •••• ${a ? last4(a) : '0000'}</span><span class="xs" style="opacity:.8">VISA</span></div></div>`; }

/* ---------- charts (SVG, token colours) ---------- */
function niceMax(v) { if (v <= 0) return 1; const p = Math.pow(10, Math.floor(Math.log10(v))); const f = v / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p; }
function barChart(series, data, { h = 230, label = 'Chart', fmt = money0 } = {}) {
  // series: [{key,name,color}], data: [{label, values:{key:n}}]
  const W = 640, H = h, pl = 62, pr = 10, pt = 18, pb = 28, iw = W - pl - pr, ih = H - pt - pb;
  const max = niceMax(Math.max(1, ...data.flatMap(d => series.map(s => d.values[s.key] || 0))));
  const gw = iw / data.length, bw = Math.min(46, gw * 0.7 / series.length);
  let g = '';
  for (let k = 0; k <= 4; k++) { const v = max * k / 4, y = pt + ih - ih * k / 4; g += `<line class="grid-l" x1="${pl}" x2="${W - pr}" y1="${y}" y2="${y}"/><text x="${pl - 8}" y="${y + 4}" text-anchor="end">${fmt(v)}</text>`; }
  data.forEach((d, i) => {
    const cx = pl + gw * i + gw / 2, x0 = cx - bw * series.length / 2;
    series.forEach((s, j) => { const v = d.values[s.key] || 0, bh = ih * v / max, x = x0 + j * bw + 1.5, y = pt + ih - bh; g += `<rect x="${x}" y="${y}" width="${bw - 3}" height="${Math.max(0, bh)}" rx="4" style="fill:${s.color};opacity:${d.dim ? .55 : 1}"><title>${d.label} · ${s.name}: ${money(v)}</title></rect>`; });
    g += `<text x="${cx}" y="${H - 8}" text-anchor="middle">${esc(d.label)}</text>`;
  });
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}">${g}</svg>`;
}
function lineChart(points, { h = 200, label = 'Chart', xLabel = i => i, color = 'var(--c1)' } = {}) {
  const W = 640, H = h, pl = 70, pr = 14, pt = 16, pb = 28, iw = W - pl - pr, ih = H - pt - pb;
  const max = niceMax(Math.max(1, ...points)); const n = Math.max(1, points.length - 1);
  const xy = points.map((v, i) => [pl + iw * i / n, pt + ih - ih * v / max]);
  let g = '';
  for (let k = 0; k <= 4; k++) { const y = pt + ih - ih * k / 4; g += `<line class="grid-l" x1="${pl}" x2="${W - pr}" y1="${y}" y2="${y}"/><text x="${pl - 8}" y="${y + 4}" text-anchor="end">${money0(max * k / 4)}</text>`; }
  const step = Math.ceil(points.length / 7);
  points.forEach((v, i) => { if (i % step === 0 || i === points.length - 1) g += `<text x="${xy[i][0]}" y="${H - 8}" text-anchor="middle">${xLabel(i)}</text>`; });
  const path = xy.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  const area = `${path} L ${xy[xy.length - 1][0]} ${pt + ih} L ${xy[0][0]} ${pt + ih} Z`;
  const e = xy[xy.length - 1];
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}">${g}<path d="${area}" style="fill:${color};opacity:.12"/><path d="${path}" style="fill:none;stroke:${color};stroke-width:2.5"/><circle cx="${e[0]}" cy="${e[1]}" r="4.5" style="fill:${color}"/></svg>`;
}
function donut(items, total, caption = 'This month') {
  const R = 54, C = 2 * Math.PI * R; let off = 0;
  const segs = items.map(it => { const len = total ? it.value / total * C : 0; const s = `<circle r="${R}" cx="70" cy="70" style="fill:none;stroke:${it.color};stroke-width:22" stroke-dasharray="${len.toFixed(2)} ${(C - len).toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}" transform="rotate(-90 70 70)"><title>${esc(it.cat)}: ${money(it.value)}</title></circle>`; off += len; return s; }).join('');
  return `<svg class="donut" viewBox="0 0 140 140" role="img" aria-label="Spending by category, total ${money(total)}"><circle r="${R}" cx="70" cy="70" style="fill:none;stroke:var(--surface-2);stroke-width:22"/>${segs}<text x="70" y="65" text-anchor="middle" class="d-lbl">${esc(caption)}</text><text x="70" y="84" text-anchor="middle" class="d-val">${money0(total)}</text></svg>`;
}
function catBreakdown(monthKey, max = 6) {
  const cats = spendByCat(monthKey); const total = cats.reduce((s, c) => s + c.value, 0);
  if (!total) return empty('No spending yet this month', 'Purchases and bill payments will appear here.', 'chart-pie');
  let items = cats.slice(0, max); const rest = cats.slice(max).reduce((s, c) => s + c.value, 0);
  if (rest) items.push({ cat: 'Other', value: round2(rest) });
  items = items.map(i => ({ ...i, color: catColor(i.cat) }));
  return `<div class="donut-wrap">${donut(items, total)}<ul class="cat-list">${items.map(i => `<li><span class="sw" style="background:${i.color}"></span><span>${esc(i.cat)} <span class="muted xs">${Math.round(i.value / total * 100)}%</span></span><span class="tnum">${money(i.value)}</span></li>`).join('')}</ul></div>`;
}

/* ---------- modal & toast ---------- */
let lastFocus = null;
function openModal(title, body, { wide = false } = {}) {
  lastFocus = document.activeElement;
  $('#modal-root').innerHTML = `<div class="mb" data-act="modal-bg"><div class="modal ${wide ? 'wide' : ''}" role="dialog" aria-modal="true" aria-labelledby="m-title"><div class="m-head"><h2 id="m-title">${title}</h2><button class="icon-btn" data-act="modal-close" aria-label="Close dialog">${icon('x')}</button></div><div class="m-body">${body}</div></div></div>`;
  document.body.classList.add('noscroll'); icons();
  const f = $('#modal-root .m-body').querySelector('input,select,textarea,button:not([data-act="modal-close"])') || $('#modal-root [data-act="modal-close"]');
  f && f.focus();
}
function closeModal() { $('#modal-root').innerHTML = ''; document.body.classList.remove('noscroll'); if (lastFocus && document.contains(lastFocus)) lastFocus.focus(); }
ACT['modal-close'] = closeModal;
ACT['modal-bg'] = (el, e) => { if (e.target === el) closeModal(); };
function toast(msg, type = 'good') {
  const el = document.createElement('div'); el.className = 'toast t-' + type;
  el.innerHTML = icon(type === 'bad' ? 'circle-alert' : type === 'info' ? 'info' : 'circle-check') + `<span>${esc(msg)}</span>`;
  $('#toasts').appendChild(el); icons();
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 320); }, 4200);
}
ACT.toast = el => toast(el.dataset.msg, el.dataset.type || 'info');
ACT.copy = async el => {
  const t = document.getElementById(el.dataset.target); const text = t ? (t.value ?? t.textContent) : el.dataset.text;
  try { await navigator.clipboard.writeText(text); toast('Copied to clipboard'); }
  catch (e) { if (t && t.select) { t.focus(); t.select(); toast('Press Ctrl+C (or ⌘C) to copy the selected text', 'info'); } else toast('Copy is blocked here. Select the text and copy it manually.', 'info'); }
};

/* ---------- receipts & statements ---------- */
function receiptHTML(r) {
  const id = 'rc-' + r.ref;
  const lines = [`${BANK} — TRANSACTION RECEIPT`, `Reference: ${r.ref}`, `Date: ${fdate(r.date)} ${r.time || ''}`, `Type: ${r.type}`, `Amount: ${money(r.amount)}`, `From: ${r.from}`, `To: ${r.to}`, `Status: ${r.status}`, r.memo ? `Note: ${r.memo}` : ''].filter(Boolean).join('\n');
  return `<div class="receipt"><div class="row">${LOGO_MARK(32)}<div><strong>${BANK}</strong><p class="xs muted">Transaction receipt</p></div></div>
  <dl class="dl"><dt>Reference</dt><dd class="mono">${esc(r.ref)}</dd><dt>Date</dt><dd>${fdate(r.date)} ${esc(r.time || '')}</dd><dt>Type</dt><dd>${esc(r.type)}</dd><dt>Amount</dt><dd class="tnum">${money(r.amount)}</dd><dt>From</dt><dd>${esc(r.from)}</dd><dt>To</dt><dd>${esc(r.to)}</dd><dt>Status</dt><dd><span class="chip chip-good">${esc(r.status)}</span></dd>${r.memo ? `<dt>Note</dt><dd>${esc(r.memo)}</dd>` : ''}</dl></div>
  <textarea id="${id}" class="sr-only" readonly tabindex="-1" aria-hidden="true">${esc(lines)}</textarea>
  <div class="form-actions"><button class="btn btn-secondary" data-act="copy" data-target="${id}">${icon('copy')}Copy receipt text</button><button class="btn btn-primary" data-act="modal-close">Done</button></div>`;
}
ACT.receipt = el => { const r = state.receipts[el.dataset.ref]; if (r) openModal('Transaction receipt', receiptHTML(r)); };
function txReceipt(t) {
  if (state.receipts[t.ref] && state.receipts[t.ref].date === t.date) return state.receipts[t.ref];
  const a = A(t.acct), out = t.amount < 0;
  return { ref: t.ref, date: t.date, type: t.channel, amount: Math.abs(t.amount), from: out ? acctLabel(a) : t.desc, to: out ? t.desc : acctLabel(a), status: t.pending ? 'Pending' : 'Posted' };
}
ACT['tx-open'] = el => {
  const t = state.txs.find(x => x.id === el.dataset.id); if (!t) return;
  const a = A(t.acct);
  openModal('Transaction details', `<dl class="dl"><dt>Description</dt><dd>${esc(t.desc)}</dd><dt>Date</dt><dd>${fdate(t.date)}</dd><dt>Account</dt><dd>${esc(acctLabel(a))}</dd><dt>Category</dt><dd>${esc(t.cat)}</dd><dt>Type</dt><dd>${t.amount > 0 ? 'Credit' : 'Debit'} · ${esc(t.channel)}</dd><dt>Amount</dt><dd class="tnum">${t.amount > 0 ? '+' : '−'}${money(Math.abs(t.amount))}</dd><dt>${a.type === 'credit' ? 'Balance owing after' : 'Balance after'}</dt><dd class="tnum">${money(t.bal)}</dd><dt>Status</dt><dd>${t.pending ? '<span class="chip chip-warn">Pending</span>' : '<span class="chip chip-good">Posted</span>'}</dd></dl>
  <h3>Receipt</h3>${receiptHTML(txReceipt(t))}`);
};
function csvOf(rows) {
  const q = v => `"${String(v).replace(/"/g, '""')}"`;
  return ['Date,Account,Description,Category,Type,Amount (CAD),Balance (CAD),Reference', ...rows.map(t => [t.date, `${A(t.acct).short} ${mask(A(t.acct))}`, t.desc, t.cat, t.amount < 0 ? 'Debit' : 'Credit', t.amount.toFixed(2), t.bal.toFixed(2), t.ref].map(q).join(','))].join('\n');
}
function statementModal(title, rows, summary = '') {
  openModal(title, `${summary}<p class="notice">${icon('info')}<span>Download the CSV or copy it into a spreadsheet.</span></p>
  ${txTable(rows.slice(0, 12), { bal: true })}${rows.length > 12 ? `<p class="xs muted">Showing 12 of ${rows.length} rows. The CSV includes all of them.</p>` : ''}
  <div class="field"><label for="stmt-csv">Statement CSV</label><textarea id="stmt-csv" class="code" readonly>${esc(csvOf(rows))}</textarea></div>
  <div class="form-actions"><button class="btn btn-primary" data-act="dl-csv" data-target="stmt-csv" data-name="${esc(title.replace(/[^\w]+/g, '-').toLowerCase())}">${icon('download')}Download CSV</button><button class="btn btn-secondary" data-act="copy" data-target="stmt-csv">${icon('copy')}Copy CSV</button><button class="btn btn-secondary" data-act="modal-close">Close</button></div>`, { wide: true });
}
ACT['dl-csv'] = el => {
  const text = document.getElementById(el.dataset.target).value;
  const url = URL.createObjectURL(new Blob(['﻿' + text], { type: 'text/csv;charset=utf-8' }));
  const a = document.createElement('a'); a.href = url; a.download = `northbridge-${el.dataset.name}.csv`;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast('Statement downloaded');
};
function monthStatements(acctId, n = 6) {
  const a = A(acctId);
  return lastMonths(n).reverse().map(m => {
    const rows = state.txs.filter(t => t.acct === acctId && t.date.startsWith(m.key)); if (!rows.length) return null;
    const closing = rows[0].bal, sum = rows.reduce((s, t) => s + t.amount, 0);
    const opening = a.type === 'credit' ? closing + sum : closing - sum;
    return { ...m, rows, closing, opening: round2(opening), credits: round2(rows.filter(t => t.amount > 0).reduce((s, t) => s + t.amount, 0)), debits: round2(-rows.filter(t => t.amount < 0).reduce((s, t) => s + t.amount, 0)) };
  }).filter(Boolean);
}
ACT.stmt = el => {
  const s = monthStatements(el.dataset.acct, 7).find(x => x.key === el.dataset.month); if (!s) return;
  const a = A(el.dataset.acct);
  statementModal(`${a.short} statement — ${s.long}`, s.rows, `<p class="eyebrow">${BANK} · Account statement</p><dl class="dl"><dt>Account</dt><dd>${esc(acctLabel(a))}</dd><dt>Opening balance</dt><dd class="tnum">${money(s.opening)}</dd><dt>Credits</dt><dd class="tnum">${money(s.credits)}</dd><dt>Debits</dt><dd class="tnum">${money(s.debits)}</dd><dt>Closing balance</dt><dd class="tnum">${money(s.closing)}</dd></dl>`);
};
function statementList(acctId) {
  const list = monthStatements(acctId, 7);
  if (!list.length) return empty('No statements yet', 'Statements appear after your first month of activity.', 'file-text');
  return `<ul class="stack-sm" style="list-style:none;padding:0">${list.map(s => `<li class="row between" style="padding-block:8px;border-bottom:1px solid var(--border)"><span>${icon('file-text')} ${s.long}${s.key === thisMonth() ? ' <span class="chip">In progress</span>' : ''}</span><span class="row"><span class="tnum small muted">${money(s.closing)}</span><button class="btn btn-sm btn-secondary" data-act="stmt" data-acct="${acctId}" data-month="${s.key}">View statement</button></span></li>`).join('')}</ul>`;
}

/* ---------- transaction table ---------- */
function txTable(rows, { acct = true, bal = true } = {}) {
  if (!rows.length) return empty('No transactions match', 'Try a different search term, date range or filter.', 'search-x');
  return `<div class="tbl-wrap"><table class="tx"><thead><tr><th scope="col">Date</th><th scope="col">Description</th><th scope="col">Type</th><th scope="col" class="num">Amount</th>${bal ? '<th scope="col" class="num">Balance</th>' : ''}</tr></thead><tbody>${rows.map(t => {
    const a = A(t.acct), cr = t.amount > 0;
    return `<tr><td class="nowrap">${fdate(t.date)}</td><td><button class="tx-desc" data-act="tx-open" data-id="${t.id}">${esc(t.desc)}</button><div class="tx-meta"><span class="chip">${esc(t.cat)}</span>${t.pending ? '<span class="chip chip-warn">Pending</span>' : ''}${t.fresh ? '<span class="chip chip-blue">New</span>' : ''}${acct ? `<span class="muted">${esc(a.short)} ${mask(a)}</span>` : ''}</div></td><td><span class="dir ${cr ? 'dir-cr' : 'dir-db'}">${icon(cr ? 'arrow-down-left' : 'arrow-up-right')}${cr ? 'Credit' : 'Debit'}</span></td><td class="num amt ${cr ? 'pos' : ''}">${cr ? '+' : '−'}${money(Math.abs(t.amount))}</td>${bal ? `<td class="num muted tnum">${money(t.bal)}</td>` : ''}</tr>`;
  }).join('')}</tbody></table></div>`;
}

/* ---------- public shell ---------- */
const NAV = [
  { id: 'personal', label: 'Personal Banking', items: [['chequing', 'wallet', 'Chequing accounts', 'Everyday banking and e-Transfers'], ['savings', 'piggy-bank', 'Savings accounts', 'High-interest and TFSA savings'], ['credit-cards', 'credit-card', 'Credit cards', 'Cashback, travel and low rate'], ['mortgages', 'house', 'Mortgages', 'Fixed, variable and calculators'], ['loans', 'hand-coins', 'Loans and lines of credit', 'Borrow for what matters'], ['investing', 'trending-up', 'Investing and retirement', 'TFSA, RRSP, FHSA and GICs'], ['compare', 'columns-3', 'Compare products', 'Side-by-side comparisons'], ['rates', 'percent', 'Rates and fees', 'Current rate sheet']] },
  { id: 'business', label: 'Business Banking', one: true, items: [['business', 'briefcase', 'Business banking overview', 'Accounts, cards and lending'], ['contact', 'phone', 'Talk to a business advisor', 'Book a call']] },
  { id: 'wealth', label: 'Wealth Management', one: true, items: [['wealth', 'gem', 'Wealth management', 'Advice and managed portfolios'], ['investing', 'trending-up', 'Registered plans', 'TFSA, RRSP and FHSA'], ['learn', 'graduation-cap', 'Financial education', 'Guides and articles']] },
  { id: 'about', label: 'About Us', one: true, items: [['about', 'building-2', 'About Northbridge', 'Our story'], ['careers', 'users', 'Careers', 'Open roles'], ['locator', 'map-pin', 'Branches and ATMs', 'Find a location'], ['security', 'shield-check', 'Security centre', 'Protect your accounts']] },
];
function publicHeader() {
  const cur = route.name;
  const inNav = items => items.some(i => i[0] === cur);
  return `<div class="mast" id="mast"><header class="hdr"><div class="wrap hdr-in">${BRAND()}
  <nav aria-label="Main"><ul class="nav">${NAV.map(g => `<li class="nav-item" data-dd><button class="nav-btn" aria-expanded="false" aria-controls="dd-${g.id}" data-act="dd" ${inNav(g.items) ? 'aria-current="page"' : ''}>${g.label}${icon('chevron-down')}</button><div class="dd ${g.one ? 'one' : ''}" id="dd-${g.id}">${g.items.map(([p, ic, t, d]) => `<a href="#${p}" data-go="${p}">${icon(ic)}<b>${t}</b><span>${d}</span></a>`).join('')}</div></li>`).join('')}
  <li class="nav-item"><a class="nav-btn" href="#contact" data-go="contact" ${cur === 'contact' ? 'aria-current="page"' : ''}>Contact Us</a></li></ul></nav>
  <div class="hdr-actions"><button class="icon-btn" data-act="search-open" aria-label="Search the site">${icon('search')}</button>
  ${state.session ? `<button class="btn btn-light btn-sm hide-sm" data-go="dashboard">${icon('layout-dashboard')}My accounts</button>` : `<button class="btn btn-outline-light btn-sm hide-sm" data-go="signin">${icon('lock')}Sign in</button><button class="btn btn-primary btn-sm hide-md" data-go="open-account">Open an Account</button>`}
  <button class="icon-btn burger" data-act="mnav" aria-expanded="false" aria-controls="mnav" aria-label="Open menu">${icon('menu')}</button></div></div></header>
  <div class="mnav" id="mnav" hidden><div class="wrap mnav-in">${NAV.map(g => `<details><summary>${g.label}${icon('chevron-down')}</summary>${g.items.map(([p, , t]) => `<a href="#${p}" data-go="${p}">${t}</a>`).join('')}</details>`).join('')}<a href="#contact" data-go="contact">Contact Us</a>
  ${state.session ? `<button class="btn btn-light" data-go="dashboard">My accounts</button>` : `<button class="btn btn-outline-light" data-go="signin">Sign in</button><button class="btn btn-primary" data-go="open-account">Open an Account</button>`}</div></div></div>`;
}
function publicFooter() {
  const col = (h, links) => `<div><h4>${h}</h4><ul>${links.map(([p, t]) => `<li>${L(p, t)}</li>`).join('')}</ul></div>`;
  return `<footer class="foot"><div class="wrap"><div class="foot-grid"><div class="stack">${BRAND()}<p class="small" style="color:var(--on-navy-muted);max-width:34ch">Everyday banking for people across Canada, with an international outlook.</p>
  <address class="small" style="color:var(--on-navy-muted);font-style:normal">${ADDRESS.join('<br>')}</address>
  <div class="row"><button class="btn btn-sm btn-outline-light" data-act="toast" data-msg="Our social channels are coming soon.">LinkedIn</button><button class="btn btn-sm btn-outline-light" data-act="toast" data-msg="Our social channels are coming soon.">Instagram</button><button class="btn btn-sm btn-outline-light" data-act="toast" data-msg="Our social channels are coming soon.">YouTube</button></div></div>
  ${col('Personal', [['chequing', 'Chequing'], ['savings', 'Savings'], ['credit-cards', 'Credit cards'], ['mortgages', 'Mortgages'], ['loans', 'Loans'], ['investing', 'Investing']])}
  ${col('Help', [['help', 'Help centre'], ['contact', 'Contact us'], ['lost-card', 'Lost or stolen card'], ['fraud', 'Fraud awareness'], ['access-support', 'Accessibility support'], ['locator', 'Branches and ATMs']])}
  ${col('Company', [['about', 'About us'], ['careers', 'Careers'], ['learn', 'Financial education'], ['rates', 'Rates and fees'], ['compare', 'Compare products']])}
  ${col('Legal', [['privacy', 'Privacy policy'], ['terms', 'Terms and conditions'], ['accessibility', 'Accessibility statement'], ['security', 'Security centre']])}</div>
  <div class="foot-legal"><p>Northbridge International Bank is a Registered bank created for financial Purpose.</p>
  <p>Rates and fees are subject to change. Interac and e-Transfer are trademarks of their respective owner.</p>
  <p>© ${NOW.getFullYear()} ${BANK}. All rights reserved.</p></div></div></footer>`;
}

/* ---------- app shell ---------- */
const APP_NAV = [['dashboard', 'Overview', 'house'], ['activity', 'Transactions', 'list'], ['transfer', 'Move money', 'arrow-left-right'], ['card', 'Credit card', 'credit-card'], ['insights', 'Insights & budgets', 'chart-pie'], ['tools', 'Calculators', 'calculator'], ['messages', 'Secure messages', 'message-square'], ['support', 'Help & support', 'life-buoy'], ['settings', 'Profile & settings', 'settings']];
const MOVE = ['transfer', 'bills', 'etransfer', 'scheduled'];
function navCur(id) { const n = route.name; return id === n || (id === 'transfer' && MOVE.includes(n)) || (id === 'card' && n === 'accounts' && route.param === 'cc'); }
function appShell(content) {
  const p = state.profile, unread = state.notifs.filter(n => !n.read).length;
  return `<div class="mast" id="mast"><div class="topbar"><div class="topbar-in">
  <button class="icon-btn only-mobile" data-act="side-open" aria-label="Open navigation" aria-controls="side">${icon('menu')}</button>${BRAND('dashboard')}
  <form class="tb-search" data-form="tb-search" role="search"><label class="sr-only" for="tb-q">Search transactions</label>${icon('search')}<input id="tb-q" name="q" type="search" placeholder="Search transactions" autocomplete="off"></form>
  <div class="tb-right"><button class="icon-btn hide-sm" data-go="support" aria-label="Help and support">${icon('circle-help')}</button>
  <div class="rel"><button class="icon-btn" data-act="pop" data-pop="notif-pop" aria-expanded="false" aria-controls="notif-pop" aria-label="Notifications, ${unread} unread">${icon('bell')}<span id="notif-dot">${unread ? `<span class="dot">${unread}</span>` : ''}</span></button>
  <div class="pop" id="notif-pop" hidden><div class="pop-head"><strong>Notifications</strong><button class="btn btn-ghost btn-sm" data-act="notif-readall">Mark all read</button></div><ul class="pop-list" id="notif-list"></ul></div></div>
  <div class="rel"><button class="icon-btn" style="width:auto;padding:0 6px;gap:8px;display:inline-flex" data-act="pop" data-pop="prof-pop" aria-expanded="false" aria-controls="prof-pop" aria-label="Profile menu"><span class="avatar">${p.first[0]}${p.last[0]}</span>${icon('chevron-down', 'hide-sm')}</button>
  <div class="pop pop-menu" id="prof-pop" hidden><div class="pop-head"><div><strong>${esc(p.preferred)} ${esc(p.last)}</strong><p class="xs muted">Customer since ${p.since}</p></div></div>
  <a href="#settings" data-go="settings">${icon('user')}Profile & settings</a><a href="#messages" data-go="messages">${icon('message-square')}Secure messages</a><a href="#home" data-go="home">${icon('globe')}Public website</a><button data-act="signout">${icon('log-out')}Sign out</button></div></div></div></div></div></div>
  <div class="app"><aside class="side" id="side" aria-label="Online banking navigation"><div class="row between only-mobile" style="padding:0 4px 8px"><span class="side-label" style="padding:0">Menu</span><button class="icon-btn side-close" data-act="side-close" aria-label="Close navigation">${icon('x')}</button></div>
  <nav><ul>${APP_NAV.slice(0, 1).map(navLi).join('')}<li><span class="side-label">Accounts</span></li>${state.accounts.map(a => `<li class="sub"><a href="#accounts-${a.id}" data-go="accounts/${a.id}" ${route.name === 'accounts' && route.param === a.id ? 'aria-current="page"' : ''}>${esc(a.short)}</a></li>`).join('')}
  <li><span class="side-label">Banking</span></li>${APP_NAV.slice(1, 6).map(navLi).join('')}<li><span class="side-label">Service</span></li>${APP_NAV.slice(6).map(navLi).join('')}</ul></nav>
  <div class="side-foot"><p class="xs" style="color:var(--on-navy-muted)">Signed in as <strong style="color:#FFFFFF">${CREDS.user}</strong></p><button class="btn btn-outline-light btn-sm" data-act="signout">${icon('log-out')}Sign out</button></div></aside>
  <div class="scrim" id="scrim" data-act="side-close" hidden></div>
  <main id="main" tabindex="-1" class="app-content"><div class="inner">${content}</div></main></div>
  <nav class="bottomnav" aria-label="Quick navigation">${[['dashboard', 'Home', 'house'], ['activity', 'Activity', 'list'], ['transfer', 'Move', 'arrow-left-right'], ['card', 'Card', 'credit-card']].map(([p, t, ic]) => `<a href="#${p}" data-go="${p}" ${navCur(p) ? 'aria-current="page"' : ''}>${icon(ic)}${t}</a>`).join('')}<button data-act="side-open">${icon('menu')}More</button></nav>`;
}
function navLi([p, t, ic]) { return `<li><a href="#${p}" data-go="${p}" ${navCur(p) ? 'aria-current="page"' : ''}>${icon(ic)}${t}</a></li>`; }
function renderNotifs() {
  const list = $('#notif-list'), dot = $('#notif-dot'); if (!list) return;
  const unread = state.notifs.filter(n => !n.read).length;
  dot.innerHTML = unread ? `<span class="dot">${unread}</span>` : '';
  list.innerHTML = state.notifs.length ? state.notifs.slice(0, 12).map(n => `<li class="${n.read ? '' : 'unread'}">${icon(n.read ? 'bell' : 'bell-dot')}<div><strong class="small">${esc(n.title)}</strong><p class="small muted">${esc(n.body)}</p><p class="xs muted">${esc(n.time)}</p></div></li>`).join('') : `<li>${empty('You are all caught up', 'New alerts will appear here.', 'bell-off')}</li>`;
  icons();
}
ACT['notif-readall'] = () => { state.notifs.forEach(n => n.read = true); renderNotifs(); toast('All notifications marked as read'); };
ACT.pop = el => {
  const p = document.getElementById(el.dataset.pop); const open = p.hidden;
  closePops(); p.hidden = !open; el.setAttribute('aria-expanded', String(open));
  if (open && el.dataset.pop === 'notif-pop') renderNotifs();
};
function closePops() {
  $$('.pop').forEach(p => p.hidden = true); $$('[data-act="pop"]').forEach(b => b.setAttribute('aria-expanded', 'false'));
  $$('.nav-item.open').forEach(n => { n.classList.remove('open'); n.querySelector('.nav-btn').setAttribute('aria-expanded', 'false'); });
}
ACT['side-open'] = () => { $('#side').classList.add('open'); $('#scrim').hidden = false; const f = $('#side a'); f && f.focus(); };
ACT['side-close'] = () => { $('#side').classList.remove('open'); $('#scrim').hidden = true; };
ACT.dd = el => {
  const li = el.closest('.nav-item'), open = !li.classList.contains('open');
  closePops(); li.classList.toggle('open', open); el.setAttribute('aria-expanded', String(open));
};
ACT.mnav = el => { const m = $('#mnav'); m.hidden = !m.hidden; el.setAttribute('aria-expanded', String(!m.hidden)); };
FORMS['tb-search'] = f => { state.ui.act = { ...state.ui.act, q: f.q.value.trim(), shown: 20 }; go('activity'); };

/* ---------- global search ---------- */
function searchIndex() {
  const pages = Object.entries(ROUTES).filter(([k, r]) => r.search && (!r.auth || state.session)).map(([k, r]) => ({ title: r.t, desc: r.search, go: k, kind: r.auth ? 'Online banking' : 'Page' }));
  return [...pages, ...ARTICLES.map(a => ({ title: a.title, desc: a.summary, go: 'article/' + a.id, kind: 'Article' })), ...FAQS.map(f => ({ title: f.q, desc: f.a, go: 'help', kind: 'FAQ', q: f.q }))];
}
ACT['search-open'] = () => {
  openModal('Search Northbridge', `<div class="field"><label for="gs-q">What are you looking for?</label><input id="gs-q" type="search" data-in="gsearch" placeholder="Try “TFSA”, “mortgage” or “lost card”" autocomplete="off"></div><div id="gs-res" aria-live="polite">${searchResults('')}</div>`, { wide: true });
};
function searchResults(q) {
  q = q.trim().toLowerCase();
  const res = q ? searchIndex().filter(i => (i.title + ' ' + i.desc).toLowerCase().includes(q)).slice(0, 12) : [];
  if (!q) return `<p class="muted small">Popular: ${['chequing', 'savings', 'mortgages', 'lost-card', 'locator'].map(p => L(p, ROUTES[p].t)).join(' · ')}</p>`;
  if (!res.length) return empty(`No results for “${esc(q)}”`, 'Check the spelling or try a broader term.', 'search-x');
  return `<ul class="stack-sm" style="list-style:none;padding:0">${res.map(r => `<li><button class="loc-item" data-act="gs-go" data-go-to="${esc(r.go)}" data-q="${esc(r.q || '')}"><span class="chip">${r.kind}</span><strong>${esc(r.title)}</strong><span class="small muted">${esc(r.desc.slice(0, 140))}${r.desc.length > 140 ? '…' : ''}</span></button></li>`).join('')}</ul>`;
}
INPUT.gsearch = el => { $('#gs-res').innerHTML = searchResults(el.value); icons(); };
ACT['gs-go'] = el => { if (el.dataset.q) state.ui.faqQ = el.dataset.q; closeModal(); go(el.dataset.goTo); };

/* ---------- chat widget (scripted) ---------- */
const BOT = [
  [/balance|how much/i, () => state.session ? `Your Everyday Plus Chequing balance is ${money(A('chq').balance)} and Summit Savings is ${money(A('sav').balance)}.` : 'Sign in to online banking, then ask me again and I will show your balances.'],
  [/e-?transfer|send money/i, () => 'To send an e-Transfer, go to Move money → e-Transfer, enter the recipient\'s name and email, then review and send.'],
  [/lost|stolen|lock/i, () => `If a card is lost or stolen, lock it from Credit card → Card controls. You can also call our lost-card line at ${PHONE_CARD}.`],
  [/mortgage|house|home|down payment/i, () => 'Our Mortgages page has a payment calculator and a down payment calculator. Rates are on the Rates and fees page.'],
  [/hour|open|branch|atm/i, () => 'Branches are open Monday to Friday 9:30 a.m.–5 p.m. and Saturday 9 a.m.–2 p.m. See Branches and ATMs for locations.'],
  [/fraud|scam|phish|suspicious/i, () => 'Northbridge will never ask for your password, PIN or one-time code. Visit the Fraud awareness page for warning signs.'],
  [/agent|human|person|call|phone/i, () => `To speak with an agent, call ${PHONE} or send a secure message from online banking.`],
  [/rate|interest|gic/i, () => 'Current rates are on the Rates and fees page. For example, Summit High-Interest Savings shows 3.10%.'],
  [/^(hi|hello|hey|bonjour)/i, () => 'Hello! How can I help with your banking today?'],
  [/thank/i, () => 'You are welcome. Anything else?'],
];
function botReply(text) { const hit = BOT.find(([re]) => re.test(text)); return hit ? hit[1]() : 'I can help with balances, e-Transfers, lost cards, mortgages, rates, fraud and branch hours. Try one of those topics.'; }
function renderChat() {
  const c = state.chat;
  $('#chat-root').innerHTML = `<button class="btn btn-primary chat-fab" data-act="chat-toggle" aria-expanded="${c.open}" aria-controls="chat-panel">${icon(c.open ? 'x' : 'message-circle')}${c.open ? 'Close chat' : 'Chat'}</button>
  ${c.open ? `<section class="chat-panel" id="chat-panel" aria-label="Chat assistant"><div class="chat-head">${LOGO_MARK(30)}<div><strong>Northbridge Assistant</strong><p class="xs" style="opacity:.8">Here to help</p></div></div>
  <div class="chat-log" id="chat-log" aria-live="polite">${c.msgs.map(m => `<div class="bubble ${m.from === 'me' ? 'me' : ''}">${esc(m.text)}</div>`).join('')}${c.typing ? '<div class="bubble muted">Typing…</div>' : ''}</div>
  <div class="chips" style="padding:0 12px 8px">${['Balance', 'Lost card', 'e-Transfer', 'Branch hours'].map(q => `<button class="chip-btn" data-act="chat-quick" data-q="${q}">${q}</button>`).join('')}</div>
  <form class="chat-form" data-form="chat"><label for="chat-in" class="sr-only">Message</label><input id="chat-in" name="m" type="text" placeholder="Type a question" autocomplete="off" maxlength="300"><button class="btn btn-primary" aria-label="Send message">${icon('send')}</button></form></section>` : ''}`;
  icons(); const log = $('#chat-log'); if (log) log.scrollTop = log.scrollHeight;
}
function chatSend(text) {
  if (!text.trim()) return;
  state.chat.msgs.push({ from: 'me', text }); state.chat.typing = true; renderChat();
  setTimeout(() => { state.chat.typing = false; state.chat.msgs.push({ from: 'bot', text: botReply(text) }); renderChat(); const i = $('#chat-in'); i && i.focus(); }, 700);
}
ACT['chat-toggle'] = () => { state.chat.open = !state.chat.open; renderChat(); if (state.chat.open) $('#chat-in').focus(); };
ACT['chat-quick'] = el => chatSend(el.dataset.q);
FORMS.chat = f => { const v = f.m.value; f.m.value = ''; chatSend(v); };

/* ---------- render ---------- */
function render() {
  let r = ROUTES[route.name] || ROUTES.notfound;
  if (r.auth && !state.session) { state.afterLogin = route.name + (route.param ? '/' + route.param : ''); route = { name: 'signin', param: null }; r = ROUTES.signin; setTimeout(() => toast('Sign in to continue', 'info'), 0); }
  document.title = `${r.t} | ${BANK}`;
  let html;
  try { html = r.r(route.param); }
  catch (e) { console.warn(e); r = ROUTES.error; html = r.r(); }
  $('#root').innerHTML = r.auth ? appShell(html) : `${publicHeader()}<main id="main" tabindex="-1">${html}</main>${publicFooter()}`;
  document.body.classList.toggle('has-bnav', !!r.auth);
  icons();
  const m = $('#mast'); if (m) document.documentElement.style.setProperty('--mast-h', m.offsetHeight + 'px');
  if (r.after) { try { r.after(route.param); } catch (e) { console.warn(e); } }
}
