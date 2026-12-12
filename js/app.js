/* Northbridge International Bank — dashboard, accounts, activity, money movement */
'use strict';
const greeting = () => { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'; };
const ownerOf = a => a.type === 'credit';
function acctCard(a) {
  const isCC = ownerOf(a);
  return `<article class="acct-card"><div class="ac-top"><span class="feature-ic">${icon(a.icon)}</span><div><h3>${L(isCC ? 'card' : 'accounts/' + a.id, esc(a.name))}</h3><p class="mono muted xs">${mask(a)}</p></div></div>
  <p class="ac-bal">${money(a.balance)}</p><p class="muted small">${isCC ? `Balance owing · ${money(a.limit - a.balance)} available` : 'Available balance'}</p>
  ${isCC ? `<div class="bar ${a.balance / a.limit > .7 ? 'warn' : ''}" title="Credit used"><span style="width:${Math.min(100, a.balance / a.limit * 100)}%"></span></div>` : a.rate ? `<p class="xs muted">Earning ${pct(a.rate)} ${ILL}</p>` : ''}
  <div class="ac-actions">${isCC ? `<button class="btn btn-sm btn-primary" data-act="card-pay-go">Pay card</button><button class="btn btn-sm btn-secondary" data-go="card">Manage</button>` : `<button class="btn btn-sm btn-secondary" data-act="xfer-from" data-acct="${a.id}">Transfer</button><button class="btn btn-sm btn-secondary" data-go="accounts/${a.id}">Details</button>`}</div></article>`;
}
ACT['xfer-from'] = el => { state.flow.tr = { step: 'form', d: { from: el.dataset.acct, to: el.dataset.acct === 'chq' ? 'sav' : 'chq', amount: '', memo: '' }, err: {} }; go('transfer'); };
ACT['card-pay-go'] = () => { state.flow.tr = { step: 'form', d: { from: 'chq', to: 'cc', amount: '', memo: 'Card payment' }, err: {} }; go('transfer'); };

/* ---------- Dashboard ---------- */
function aDash() {
  if (!state.ui.dashLoaded) { setTimeout(() => { state.ui.dashLoaded = true; if (route.name === 'dashboard') render(); }, 650); return `<div class="page-head"><div class="stack-sm"><div class="skel" style="width:220px;height:16px"></div><div class="skel" style="width:320px;height:36px"></div></div></div><div class="skel" style="height:96px"></div><div class="grid g4">${'<div class="skel" style="height:190px"></div>'.repeat(4)}</div><p class="sr-only" role="status">Loading your accounts…</p>`; }
  const dep = depositAccts().reduce((s, a) => s + a.balance, 0), cc = A('cc');
  const upcoming = state.schedules.flatMap(s => nextDates(s, 2).map(d => ({ s, d }))).sort((a, b) => a.d.localeCompare(b.d)).slice(0, 4);
  const m = thisMonth(), spent = spendByCat(m).reduce((s, c) => s + c.value, 0), inc = state.txs.filter(t => isIncome(t) && t.date.startsWith(m)).reduce((s, t) => s + t.amount, 0);
  return `<div class="page-head"><div class="stack-sm"><p class="eyebrow">${fdateLong(NOW)}</p><h1>${greeting()}, ${esc(state.profile.preferred)}</h1><p class="muted">Here is where your accounts stand today.</p></div>
  <div class="row"><button class="btn btn-primary" data-go="transfer">${icon('arrow-left-right')}Transfer</button><button class="btn btn-secondary" data-go="bills">${icon('receipt')}Pay a bill</button><button class="btn btn-secondary" data-go="etransfer">${icon('send')}e-Transfer</button></div></div>
  <div class="summary-strip"><div class="stat"><span class="l">Total deposits</span><span class="v">${money(dep)}</span></div><div class="stat"><span class="l">Credit card balance</span><span class="v">${money(cc.balance)}</span></div><div class="stat"><span class="l">Available credit</span><span class="v">${money(cc.limit - cc.balance)}</span></div><div class="stat"><span class="l">Net position</span><span class="v">${money(dep - cc.balance)}</span></div></div>
  <section aria-labelledby="h-accts" class="stack"><h2 id="h-accts" class="sr-only">Accounts</h2><div class="grid g4">${state.accounts.map(acctCard).join('')}</div></section>
  <div class="grid g-side" style="align-items:start"><section class="panel"><div class="panel-head"><h2>Recent transactions</h2><button class="btn btn-ghost btn-sm" data-go="activity">View all ${icon('arrow-right')}</button></div>${txTable(state.txs.slice(0, 8), { bal: false })}</section>
  <div class="stack"><section class="panel"><div class="panel-head"><h2>This month</h2><button class="btn btn-ghost btn-sm" data-go="insights">Insights</button></div><dl class="kv"><dt>Money in</dt><dd class="pos">${money(inc)}</dd><dt>Spending</dt><dd>${money(spent)}</dd><dt>Net cash flow</dt><dd>${money(inc - spent)}</dd></dl>${catBreakdown(m, 4)}</section>
  <section class="panel"><div class="panel-head"><h2>Upcoming payments</h2><button class="btn btn-ghost btn-sm" data-go="scheduled">Manage</button></div>${upcoming.length ? `<ul class="stack-sm" style="list-style:none;padding:0">${upcoming.map(({ s, d }) => `<li class="row between"><span>${icon('calendar-clock')} ${esc(schedLabel(s))}<br><span class="xs muted">${fdate(d)} · ${FREQ[s.freq]}</span></span><strong class="tnum">${money(s.amount)}</strong></li>`).join('')}</ul>` : empty('No upcoming payments', 'Scheduled transfers and bills appear here.', 'calendar')}</section></div></div>
  <section class="panel"><div class="panel-head"><h2>Budgets and goals</h2><button class="btn btn-ghost btn-sm" data-go="insights">Edit</button></div><div class="grid g3">${state.budgets.slice(0, 3).map(budgetRow).join('')}${state.goals.slice(0, 3).map(goalMini).join('')}</div></section>`;
}
function budgetRow(b) {
  const spent = (spendByCat(thisMonth()).find(c => c.cat === b.cat) || { value: 0 }).value, p = spent / b.limit;
  const st = p > 1 ? ['bad', 'Over budget'] : p >= .8 ? ['warn', 'Close to limit'] : ['good', 'On track'];
  return `<div class="stack-sm"><div class="row between"><strong>${esc(b.cat)}</strong><span class="chip chip-${st[0]}">${st[1]}</span></div><div class="bar ${st[0]}"><span style="width:${Math.min(100, p * 100)}%"></span></div><p class="xs muted tnum">${money(spent)} of ${money(b.limit)} · ${p > 1 ? money(spent - b.limit) + ' over' : money(b.limit - spent) + ' left'}</p></div>`;
}
const goalMini = g => `<div class="stack-sm"><div class="row between"><strong>${icon('target')} ${esc(g.name)}</strong><span class="xs muted">${Math.round(g.saved / g.target * 100)}%</span></div><div class="bar good"><span style="width:${Math.min(100, g.saved / g.target * 100)}%"></span></div><p class="xs muted tnum">${money(g.saved)} of ${money(g.target)}</p></div>`;
const schedLabel = s => s.kind === 'transfer' ? `Transfer to ${A(s.to).short}` : `Bill: ${(state.billers.find(b => b.id === s.biller) || { name: 'Removed biller' }).name}`;

/* ---------- Account details ---------- */
function aAccount(id) {
  const a = A(id); if (!a) return `${empty('Account not found', 'We couldn\'t find this account.', 'circle-alert', `<button class="btn btn-primary" data-go="dashboard">Back to overview</button>`)}`;
  if (a.type === 'credit') return aCard();
  const rows = state.txs.filter(t => t.acct === id), ytdInt = rows.filter(t => t.cat === 'Interest' && t.date.startsWith(String(NOW.getFullYear()))).reduce((s, t) => s + t.amount, 0);
  const m = thisMonth(), mIn = rows.filter(t => t.amount > 0 && t.date.startsWith(m)).reduce((s, t) => s + t.amount, 0), mOut = -rows.filter(t => t.amount < 0 && t.date.startsWith(m)).reduce((s, t) => s + t.amount, 0);
  return `<div class="page-head"><div class="stack-sm"><nav class="crumbs" style="color:var(--muted)">${L('dashboard', 'Overview')} / ${esc(a.short)}</nav><h1>${esc(a.name)}</h1><p class="mono muted">${mask(a)}</p></div><div class="row"><button class="btn btn-primary" data-act="xfer-from" data-acct="${a.id}">${icon('arrow-left-right')}Transfer</button>${a.type === 'chequing' ? `<button class="btn btn-secondary" data-go="bills">${icon('receipt')}Pay a bill</button><button class="btn btn-secondary" data-go="etransfer">${icon('send')}e-Transfer</button>` : ''}<button class="btn btn-secondary" data-act="acct-csv" data-acct="${a.id}">${icon('download')}Statement (CSV)</button></div></div>
  <div class="summary-strip"><div class="stat"><span class="l">Available balance</span><span class="v">${money(a.balance)}</span></div><div class="stat"><span class="l">Money in this month</span><span class="v pos">${money(mIn)}</span></div><div class="stat"><span class="l">Money out this month</span><span class="v">${money(mOut)}</span></div>${a.rate ? `<div class="stat"><span class="l">Interest earned this year</span><span class="v">${money(ytdInt)}</span></div>` : `<div class="stat"><span class="l">Pending</span><span class="v">${money(0)}</span></div>`}</div>
  <div class="grid g-side" style="align-items:start"><section class="panel"><div class="panel-head"><h2>Recent activity</h2><button class="btn btn-ghost btn-sm" data-act="acct-activity" data-acct="${a.id}">Search all ${icon('arrow-right')}</button></div>${txTable(rows.slice(0, 15), { acct: false })}</section>
  <div class="stack"><section class="panel"><h2 style="font-size:1.1rem">Account details</h2><dl class="dl"><dt>Account type</dt><dd>${a.type === 'chequing' ? 'Chequing' : 'Savings'}</dd><dt>Account number</dt><dd class="mono">${mask(a)}</dd><dt>Transit number</dt><dd class="mono">00412</dd><dt>Institution number</dt><dd class="mono">990</dd>${a.rate ? `<dt>Interest rate</dt><dd>${pct(a.rate)} ${ILL}</dd><dt>Interest paid</dt><dd>Monthly, calculated daily</dd>` : `<dt>Monthly fee</dt><dd>${money(11.95)} (waived above ${money0(4000)})</dd><dt>Overdraft</dt><dd>Not set up</dd>`}<dt>Opened</dt><dd>March 2019</dd></dl><button class="btn btn-secondary btn-sm" data-act="direct-dep" data-acct="${a.id}">${icon('file-text')}Direct deposit details</button></section>
  <section class="panel"><h2 style="font-size:1.1rem">Statements</h2>${statementList(a.id)}</section></div></div>`;
}
ACT['acct-csv'] = el => { const a = A(el.dataset.acct); statementModal(`${a.short} — transaction history`, state.txs.filter(t => t.acct === a.id)); };
ACT['acct-activity'] = el => { state.ui.act = { ...state.ui.act, acct: el.dataset.acct, shown: 20 }; go('activity'); };
ACT['direct-dep'] = el => { const a = A(el.dataset.acct); openModal('Direct deposit details', `<p class="small muted">Give these details to your employer or payer to set up direct deposit.</p><dl class="dl"><dt>Account holder</dt><dd>${esc(state.profile.first)} ${esc(state.profile.last)}</dd><dt>Institution</dt><dd class="mono">990</dd><dt>Transit</dt><dd class="mono">00412</dd><dt>Account</dt><dd class="mono">${mask(a)}</dd></dl><button class="btn btn-primary" data-act="modal-close">Close</button>`); };

/* ---------- Transactions ---------- */
function filteredTx() {
  const f = state.ui.act, q = f.q.trim().toLowerCase();
  let rows = state.txs.filter(t => (f.acct === 'all' || t.acct === f.acct) && (f.type === 'all' || (f.type === 'credit' ? t.amount > 0 : t.amount < 0)) && (f.cat === 'all' || t.cat === f.cat) && (!f.from || t.date >= f.from) && (!f.to || t.date <= f.to) && (!q || (t.desc + ' ' + t.cat + ' ' + t.ref).toLowerCase().includes(q)));
  const s = f.sort;
  if (s === 'date-asc') rows = rows.slice().reverse();
  if (s === 'amt-desc') rows = rows.slice().sort((a, b) => Math.abs(b.amount) - Math.abs(a.amount));
  if (s === 'amt-asc') rows = rows.slice().sort((a, b) => Math.abs(a.amount) - Math.abs(b.amount));
  return rows;
}
function aActivity() {
  const f = state.ui.act, cats = [...new Set(state.txs.map(t => t.cat))].sort();
  return `<div class="page-head"><div class="stack-sm"><h1>Transactions</h1><p class="muted">Search and filter ${state.txs.length} transactions across all accounts.</p></div><button class="btn btn-secondary" data-act="act-csv">${icon('download')}Statement (CSV)</button></div>
  <section class="panel"><div class="grid g4" style="gap:14px">${field({ id: 'af-q', name: 'q', type: 'search', label: 'Search description', value: f.q, attrs: 'data-in="act" autocomplete="off" placeholder="e.g. Fresh Harvest"' })}
  ${selectF({ id: 'af-acct', name: 'acct', label: 'Account', value: f.acct, options: [['all', 'All accounts'], ...state.accounts.map(a => [a.id, `${a.short} ${mask(a)}`])], attrs: 'data-in="act"' })}
  ${selectF({ id: 'af-type', name: 'type', label: 'Type', value: f.type, options: [['all', 'Debits and credits'], ['debit', 'Debits (money out)'], ['credit', 'Credits (money in)']], attrs: 'data-in="act"' })}
  ${selectF({ id: 'af-cat', name: 'cat', label: 'Category', value: f.cat, options: [['all', 'All categories'], ...cats.map(c => [c, c])], attrs: 'data-in="act"' })}
  ${field({ id: 'af-from', name: 'from', type: 'date', label: 'From', value: f.from, attrs: `data-in="act" max="${iso(NOW)}"` })}${field({ id: 'af-to', name: 'to', type: 'date', label: 'To', value: f.to, attrs: `data-in="act" max="${iso(NOW)}"` })}
  ${selectF({ id: 'af-sort', name: 'sort', label: 'Sort by', value: f.sort, options: [['date-desc', 'Newest first'], ['date-asc', 'Oldest first'], ['amt-desc', 'Largest amount'], ['amt-asc', 'Smallest amount']], attrs: 'data-in="act"' })}
  <div class="field" style="justify-content:flex-end"><button class="btn btn-secondary" data-act="act-clear">${icon('rotate-ccw')}Clear filters</button></div></div></section>
  <div id="act-region">${actRegion()}</div>`;
}
function actRegion() {
  const rows = filteredTx(), f = state.ui.act, shown = rows.slice(0, f.shown);
  const dateErr = f.from && f.to && f.from > f.to;
  if (dateErr) return `<p class="notice notice-bad">${icon('circle-alert')}<span>The start date is after the end date. Choose a start date on or before ${fdate(f.to)}.</span></p>`;
  const tin = rows.filter(t => t.amount > 0).reduce((s, t) => s + t.amount, 0), tout = -rows.filter(t => t.amount < 0).reduce((s, t) => s + t.amount, 0);
  return `<div class="stack"><div class="row between"><p class="small muted" role="status">Showing ${shown.length} of ${rows.length} transactions · In ${money(tin)} · Out ${money(tout)}</p></div>${txTable(shown)}${rows.length > f.shown ? `<div class="row" style="justify-content:center"><button class="btn btn-secondary" data-act="act-more">Load 20 more</button></div>` : ''}</div>`;
}
INPUT.act = el => { state.ui.act[el.name] = el.value; state.ui.act.shown = 20; $('#act-region').innerHTML = actRegion(); icons(); };
ACT['act-more'] = () => { state.ui.act.shown += 20; $('#act-region').innerHTML = actRegion(); icons(); };
ACT['act-clear'] = () => { state.ui.act = { q: '', from: '', to: '', acct: 'all', type: 'all', cat: 'all', sort: 'date-desc', shown: 20 }; render(); toast('Filters cleared', 'info'); };
ACT['act-csv'] = () => { const rows = filteredTx(); if (!rows.length) { toast('No transactions match your filters', 'bad'); return; } statementModal('Transaction statement', rows, `<p class="small muted">${rows.length} transactions matching your current filters.</p>`); };

/* ---------- Move money: shared ---------- */
const moveTabs = cur => `<div class="tabs" role="navigation" aria-label="Move money">${[['transfer', 'Transfer', 'arrow-left-right'], ['bills', 'Pay bills', 'receipt'], ['etransfer', 'e-Transfer', 'send'], ['scheduled', 'Scheduled', 'calendar-clock']].map(([p, t, ic]) => `<a href="#${p}" data-go="${p}" ${p === cur ? 'aria-current="page"' : ''}>${icon(ic)}${t}</a>`).join('')}</div>`;
const movePage = (cur, title, sub, body) => `<div class="page-head"><div class="stack-sm"><h1>${title}</h1><p class="muted">${sub}</p></div></div>${moveTabs(cur)}${body}`;
function amountErr(v, max, label) {
  if (!String(v).trim()) return 'Enter an amount.';
  const n = parseAmt(v);
  if (isNaN(n)) return 'Enter an amount in dollars and cents, like 250.00.';
  if (n <= 0) return 'The amount must be more than $0.00.';
  if (n > 25000) return 'Online transfers are limited to $25,000.00.';
  if (max != null && n > max) return `That is more than the ${money(max)} available in ${label}.`;
  return '';
}
const reviewDL = pairs => `<dl class="dl">${pairs.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>`;
const processing = msg => `<div class="empty" role="status"><span class="spinner" style="color:var(--blue);width:34px;height:34px"></span><p><strong>${msg}</strong></p><p class="small muted">Please wait while we process your request.</p></div>`;
const doneBox = (title, r, again) => `<div class="stack"><div class="notice notice-good">${icon('circle-check')}<span><strong>${title}</strong> Reference <span class="mono">${r.ref}</span>.</span></div>${receiptHTML(r).replace('data-act="modal-close">Done', `data-act="${again}">Make another`)}</div>`;

/* ---------- Transfers ---------- */
function aTransfer() {
  const f = state.flow.tr || (state.flow.tr = { step: 'form', d: { from: 'chq', to: 'sav', amount: '', memo: '' }, err: {} }), d = f.d, e = f.err;
  let body;
  if (f.step === 'form') body = `<form class="form" data-form="tr" novalidate>${e.general ? `<p class="notice notice-bad" role="alert">${icon('circle-alert')}<span>${e.general}</span></p>` : ''}
  <div class="fields-2">${selectF({ id: 'tr-from', name: 'from', label: 'From', value: d.from, err: e.from, options: acctOptions(depositAccts()) })}${selectF({ id: 'tr-to', name: 'to', label: 'To', value: d.to, err: e.to, options: acctOptions(state.accounts) })}</div>
  ${field({ id: 'tr-amt', name: 'amount', label: 'Amount', value: d.amount, err: e.amount, prefix: '$', attrs: 'inputmode="decimal" autocomplete="off" placeholder="0.00"' })}
  ${field({ id: 'tr-memo', name: 'memo', label: 'Description (optional)', value: d.memo, attrs: 'maxlength="60"' })}<div class="form-actions"><button class="btn btn-primary">Review transfer</button></div></form>`;
  if (f.step === 'review') body = `<div class="stack"><p class="notice">${icon('info')}<span>Check the details. The transfer happens immediately when you confirm.</span></p>${reviewDL([['From', esc(acctLabel(A(d.from)))], ['To', esc(acctLabel(A(d.to)))], ['Amount', `<span class="tnum" style="font-size:1.2rem">${money(parseAmt(d.amount))}</span>`], ['Description', esc(d.memo || '—')], ['Date', fdate(iso(NOW)) + ' (today)']])}<div class="form-actions"><button class="btn btn-primary" data-act="tr-confirm">Confirm transfer</button><button class="btn btn-secondary" data-act="tr-edit">Edit</button><button class="btn btn-ghost" data-act="tr-cancel">Cancel</button></div></div>`;
  if (f.step === 'processing') body = processing('Processing transfer…');
  if (f.step === 'done') body = doneBox('Transfer complete.', f.receipt, 'tr-new');
  return movePage('transfer', 'Transfer between accounts', 'Move money between your accounts or pay your credit card.', `<div class="grid g-side" style="align-items:start"><section class="panel">${body}</section><aside class="panel"><h2 style="font-size:1.05rem">Your balances</h2><ul class="stack-sm" style="list-style:none;padding:0">${state.accounts.map(a => `<li class="row between"><span>${esc(a.short)} <span class="xs muted mono">${mask(a)}</span></span><strong class="tnum">${money(a.balance)}${a.type === 'credit' ? ' owing' : ''}</strong></li>`).join('')}</ul></aside></div>`);
}
FORMS.tr = (f, fd) => {
  const d = Object.fromEntries(fd), e = {}, from = A(d.from), to = A(d.to);
  if (d.from === d.to) e.to = 'Choose a different account to transfer to.';
  e.amount = amountErr(d.amount, from.balance, from.short);
  if (!e.amount && to.type === 'credit' && parseAmt(d.amount) > to.balance) e.amount = `You can pay up to the card balance of ${money(to.balance)}.`;
  Object.keys(e).forEach(k => !e[k] && delete e[k]);
  state.flow.tr = { step: Object.keys(e).length ? 'form' : 'review', d, err: e }; render(); focusErr();
};
ACT['tr-edit'] = () => { state.flow.tr.step = 'form'; render(); };
ACT['tr-cancel'] = () => { state.flow.tr = null; render(); toast('Transfer cancelled', 'info'); };
ACT['tr-new'] = () => { state.flow.tr = null; render(); };
ACT['tr-confirm'] = () => {
  const f = state.flow.tr, amt = parseAmt(f.d.amount);
  if (amt > A(f.d.from).balance) { f.step = 'form'; f.err = { general: 'Your balance changed and there are no longer enough funds. Enter a smaller amount.' }; render(); return; }
  f.step = 'processing'; render();
  setTimeout(() => { f.receipt = doTransfer(f.d.from, f.d.to, amt, f.d.memo); f.step = 'done'; if (route.name === 'transfer') render(); toast('Transfer complete'); }, 900);
};

/* ---------- Bill payments ---------- */
function aBills() {
  const f = state.flow.bill || (state.flow.bill = { step: 'form', d: { biller: state.billers[0]?.id || '', from: 'chq', amount: '', date: iso(NOW) }, err: {} }), d = f.d, e = f.err;
  let body;
  if (!state.billers.length) body = empty('No saved billers', 'Add a biller to make a payment.', 'receipt', `<button class="btn btn-primary" data-act="biller-add">${icon('plus')}Add biller</button>`);
  else if (f.step === 'form') body = `<form class="form" data-form="bill" novalidate>${selectF({ id: 'bp-biller', name: 'biller', label: 'Pay to', value: d.biller, options: state.billers.map(b => [b.id, `${b.name} (${b.acctNo})`]) })}
  <div class="fields-2">${selectF({ id: 'bp-from', name: 'from', label: 'From account', value: d.from, err: e.from, options: acctOptions(depositAccts()) })}${field({ id: 'bp-amt', name: 'amount', label: 'Amount', value: d.amount, err: e.amount, prefix: '$', attrs: 'inputmode="decimal" autocomplete="off" placeholder="0.00"' })}</div>
  ${field({ id: 'bp-date', name: 'date', type: 'date', label: 'Payment date', value: d.date, err: e.date, hint: 'Choose today, or a future date to schedule it.', attrs: `min="${iso(NOW)}" max="${iso(addDays(NOW, 365))}"` })}<div class="form-actions"><button class="btn btn-primary">Review payment</button></div></form>`;
  else if (f.step === 'review') { const b = state.billers.find(x => x.id === d.biller); body = `<div class="stack">${reviewDL([['Pay to', `${esc(b.name)} <span class="mono xs">${b.acctNo}</span>`], ['From', esc(acctLabel(A(d.from)))], ['Amount', `<span class="tnum" style="font-size:1.2rem">${money(parseAmt(d.amount))}</span>`], ['Date', fdate(d.date) + (d.date === iso(NOW) ? ' (today)' : ' (scheduled)')]])}<div class="form-actions"><button class="btn btn-primary" data-act="bill-confirm">Confirm payment</button><button class="btn btn-secondary" data-act="bill-edit">Edit</button><button class="btn btn-ghost" data-act="bill-cancel">Cancel</button></div></div>`; }
  else if (f.step === 'processing') body = processing('Sending payment…');
  else body = doneBox(f.receipt.status.startsWith('Scheduled') ? 'Payment scheduled.' : 'Bill paid.', f.receipt, 'bill-new');
  return movePage('bills', 'Pay bills', 'Pay your billers now or schedule a payment for later.', `<div class="grid g-side" style="align-items:start"><section class="panel">${body}</section>
  <aside class="panel"><div class="panel-head"><h2 style="font-size:1.05rem">Saved billers</h2><button class="btn btn-sm btn-secondary" data-act="biller-add">${icon('plus')}Add</button></div><ul class="stack-sm" style="list-style:none;padding:0">${state.billers.map(b => `<li class="row between"><span><strong class="small">${esc(b.name)}</strong><br><span class="xs muted">${esc(b.cat)} · ${b.acctNo}</span></span><button class="btn btn-ghost btn-sm" data-act="biller-del" data-id="${b.id}" aria-label="Remove ${esc(b.name)}">${icon('trash-2')}</button></li>`).join('') || '<li class="small muted">No billers yet.</li>'}</ul></aside></div>
  <section class="panel"><h2 style="font-size:1.1rem">Payment history</h2>${state.billPays.length ? `<div class="tbl-wrap"><table><thead><tr><th>Date</th><th>Biller</th><th>From</th><th>Status</th><th class="num">Amount</th><th><span class="sr-only">Receipt</span></th></tr></thead><tbody>${state.billPays.map(p => `<tr><td class="nowrap">${fdate(p.date)}</td><td>${esc(p.biller)}</td><td>${esc(A(p.from).short)}</td><td><span class="chip ${p.status.startsWith('Sched') ? 'chip-warn' : 'chip-good'}">${p.status}</span></td><td class="num">${money(p.amount)}</td><td>${state.receipts[p.ref] ? `<button class="btn btn-ghost btn-sm" data-act="receipt" data-ref="${p.ref}">Receipt</button>` : ''}</td></tr>`).join('')}</tbody></table></div>` : empty('No payments yet', 'Payments you make will appear here.', 'receipt')}</section>`);
}
FORMS.bill = (f, fd) => {
  const d = Object.fromEntries(fd), e = {}, from = A(d.from), future = d.date > iso(NOW);
  const ae = amountErr(d.amount, future ? null : from.balance, from.short); if (ae) e.amount = ae;
  if (!d.date) e.date = 'Choose a payment date.'; else if (d.date < iso(NOW)) e.date = 'The payment date can\'t be in the past.';
  state.flow.bill = { step: Object.keys(e).length ? 'form' : 'review', d, err: e }; render(); focusErr();
};
ACT['bill-edit'] = () => { state.flow.bill.step = 'form'; render(); };
ACT['bill-cancel'] = () => { state.flow.bill = null; render(); toast('Payment cancelled', 'info'); };
ACT['bill-new'] = () => { state.flow.bill = null; render(); };
ACT['bill-confirm'] = () => { const f = state.flow.bill; f.step = 'processing'; render(); setTimeout(() => { f.receipt = doBill(f.d.biller, f.d.from, parseAmt(f.d.amount), f.d.date); f.step = 'done'; if (route.name === 'bills') render(); toast(f.receipt.status); }, 900); };
ACT['biller-add'] = () => openModal('Add a biller', `<form class="form" data-form="biller" novalidate><p class="small muted">Enter the payee and the account number from your bill.</p>
  ${field({ id: 'bl-name', name: 'name', label: 'Biller name', hint: 'For example, “Riverbend Water Utility”', attrs: 'autocomplete="off" list="biller-dir"' })}<datalist id="biller-dir">${['Riverbend Water Utility', 'Aurora Gas Co.', 'Summit Auto Insurance', 'Lakeview Condo Corporation', 'Northern Lights Cable'].map(n => `<option value="${n}">`).join('')}</datalist>
  ${selectF({ id: 'bl-cat', name: 'cat', label: 'Category', value: 'Utilities', options: ['Utilities', 'Housing', 'Insurance', 'Entertainment', 'Health', 'Shopping'].map(c => [c, c]) })}${field({ id: 'bl-no', name: 'acctNo', label: 'Account number', hint: '6 to 16 digits', attrs: 'inputmode="numeric" autocomplete="off"' })}<div id="bl-err"></div><div class="form-actions"><button class="btn btn-primary">Add biller</button><button type="button" class="btn btn-secondary" data-act="modal-close">Cancel</button></div></form>`);
FORMS.biller = (f) => {
  const name = f.elements.name.value.trim(), no = f.elements.acctNo.value.replace(/\s/g, '');
  const err = !name ? 'Enter the biller name.' : !/^\d{6,16}$/.test(no) ? 'Enter an account number with 6 to 16 digits.' : state.billers.some(b => b.name.toLowerCase() === name.toLowerCase()) ? 'You already have a biller with that name.' : '';
  if (err) { $('#bl-err').innerHTML = `<p class="err" role="alert">${icon('circle-alert')}${err}</p>`; icons(); return; }
  const b = { id: 'b' + Date.now(), name, cat: f.elements.cat.value, acctNo: '••••' + no.slice(-4) }; state.billers.push(b);
  if (state.flow.bill) state.flow.bill.d.biller = b.id; closeModal(); render(); toast(`${name} added to your billers`);
};
ACT['biller-del'] = el => { const b = state.billers.find(x => x.id === el.dataset.id); openModal('Remove biller?', `<p>Remove <strong>${esc(b.name)}</strong> from your saved billers? Payment history stays.</p><div class="form-actions"><button class="btn btn-danger" data-act="biller-del-ok" data-id="${b.id}">Remove biller</button><button class="btn btn-secondary" data-act="modal-close">Keep it</button></div>`); };
ACT['biller-del-ok'] = el => { state.billers = state.billers.filter(b => b.id !== el.dataset.id); state.schedules = state.schedules.filter(s => s.biller !== el.dataset.id); if (state.flow.bill) state.flow.bill.d.biller = state.billers[0]?.id || ''; closeModal(); render(); toast('Biller removed'); };

/* ---------- e-Transfer ---------- */
function aETransfer() {
  const f = state.flow.et || (state.flow.et = { step: 'form', d: { name: '', email: '', from: 'chq', amount: '', msg: '' }, err: {} }), d = f.d, e = f.err;
  let body;
  if (f.step === 'form') body = `<form class="form" data-form="et" novalidate>  <div><p class="label" style="margin-bottom:8px">Saved contacts</p><div class="chips">${state.contacts.map(c => `<button type="button" class="chip-btn" data-act="et-contact" data-name="${esc(c.name)}" data-email="${esc(c.email)}">${esc(c.name)}</button>`).join('')}</div></div>
  <div class="fields-2">${field({ id: 'et-name', name: 'name', label: 'Recipient name', value: d.name, err: e.name, attrs: 'autocomplete="off"' })}${field({ id: 'et-email', name: 'email', type: 'email', label: 'Recipient email', value: d.email, err: e.email, attrs: 'autocomplete="off"' })}</div>
  <div class="fields-2">${selectF({ id: 'et-from', name: 'from', label: 'From account', value: d.from, options: acctOptions(depositAccts()) })}${field({ id: 'et-amt', name: 'amount', label: 'Amount', value: d.amount, err: e.amount, prefix: '$', hint: 'Limit: $3,000.00 per transfer', attrs: 'inputmode="decimal" autocomplete="off" placeholder="0.00"' })}</div>
  ${field({ id: 'et-msg', name: 'msg', label: 'Message (optional)', value: d.msg, attrs: 'maxlength="140"' })}<div class="form-actions"><button class="btn btn-primary">Review e-Transfer</button></div></form>`;
  if (f.step === 'review') body = `<div class="stack">${reviewDL([['Send to', esc(d.name)], ['Test email', `<span class="mono">${esc(d.email)}</span>`], ['From', esc(acctLabel(A(d.from)))], ['Amount', `<span class="tnum" style="font-size:1.2rem">${money(parseAmt(d.amount))}</span>`], ['Fee', 'None'], ['Message', esc(d.msg || '—')]])}<p class="small muted">The recipient is assumed to use Autodeposit, so no security question is needed.</p><div class="form-actions"><button class="btn btn-primary" data-act="et-confirm">${icon('send')}Send</button><button class="btn btn-secondary" data-act="et-edit">Edit</button><button class="btn btn-ghost" data-act="et-cancel">Cancel</button></div></div>`;
  if (f.step === 'processing') body = processing('Sending e-Transfer…');
  if (f.step === 'done') body = doneBox('e-Transfer sent.', f.receipt, 'et-new');
  return movePage('etransfer', 'Interac e-Transfer', 'Send money to anyone with a Canadian bank account using their email address.', `<section class="panel">${body}</section>
  <section class="panel"><h2 style="font-size:1.1rem">e-Transfer history</h2>${state.etransfers.length ? `<div class="tbl-wrap"><table><thead><tr><th>Date</th><th>Recipient</th><th>Status</th><th class="num">Amount</th><th><span class="sr-only">Receipt</span></th></tr></thead><tbody>${state.etransfers.map(t => `<tr><td class="nowrap">${fdate(t.date)}</td><td>${esc(t.name)}<br><span class="xs muted mono">${esc(t.email)}</span></td><td><span class="chip chip-good">${t.status}</span></td><td class="num">${money(t.amount)}</td><td>${state.receipts[t.ref] ? `<button class="btn btn-ghost btn-sm" data-act="receipt" data-ref="${t.ref}">Receipt</button>` : ''}</td></tr>`).join('')}</tbody></table></div>` : empty('No e-Transfers yet', 'Transfers you send appear here.', 'send')}</section>`);
}
ACT['et-contact'] = el => { $('#et-name').value = el.dataset.name; $('#et-email').value = el.dataset.email; $('#et-amt').focus(); };
FORMS.et = (f, fd) => {
  const d = Object.fromEntries(fd), e = {}, from = A(d.from);
  if (!d.name.trim()) e.name = 'Enter the recipient\'s name.';
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/i.test(d.email.trim())) e.email = 'Enter a valid email address.';
  const ae = amountErr(d.amount, from.balance, from.short); if (ae) e.amount = ae; else if (parseAmt(d.amount) > 3000) e.amount = 'e-Transfers are limited to $3,000.00 each.';
  d.name = d.name.trim(); d.email = d.email.trim();
  state.flow.et = { step: Object.keys(e).length ? 'form' : 'review', d, err: e }; render(); focusErr();
};
ACT['et-edit'] = () => { state.flow.et.step = 'form'; render(); };
ACT['et-cancel'] = () => { state.flow.et = null; render(); toast('e-Transfer cancelled', 'info'); };
ACT['et-new'] = () => { state.flow.et = null; render(); };
ACT['et-confirm'] = () => { const f = state.flow.et; f.step = 'processing'; render(); setTimeout(() => { f.receipt = doETransfer({ ...f.d, amount: parseAmt(f.d.amount) }); f.step = 'done'; if (route.name === 'etransfer') render(); toast('e-Transfer sent'); }, 1000); };

/* ---------- Scheduled payments ---------- */
function schedForm(s = {}, err = {}, id = 'sc') {
  const kind = s.kind || 'transfer';
  return `${selectF({ id: id + '-kind', name: 'kind', label: 'Payment type', value: kind, options: [['transfer', 'Transfer between my accounts'], ['bill', 'Bill payment']], attrs: `data-in="sched-kind" data-prefix="${id}"` })}
  <div class="fields-2">${selectF({ id: id + '-from', name: 'from', label: 'From', value: s.from || 'chq', options: acctOptions(depositAccts(), false) })}
  <div id="${id}-to-wrap" ${kind === 'bill' ? 'hidden' : ''}>${selectF({ id: id + '-to', name: 'to', label: 'To account', value: s.to || 'sav', err: err.to, options: acctOptions(state.accounts, false) })}</div>
  <div id="${id}-biller-wrap" ${kind === 'transfer' ? 'hidden' : ''}>${selectF({ id: id + '-biller', name: 'biller', label: 'Biller', value: s.biller || '', err: err.biller, options: state.billers.length ? state.billers.map(b => [b.id, b.name]) : [['', 'Add a biller first']] })}</div></div>
  <div class="fields-2">${field({ id: id + '-amt', name: 'amount', label: 'Amount', value: s.amount ?? '', err: err.amount, prefix: '$', attrs: 'inputmode="decimal" autocomplete="off"' })}${selectF({ id: id + '-freq', name: 'freq', label: 'Frequency', value: s.freq || 'monthly', options: Object.entries(FREQ) })}</div>
  <div class="fields-2">${field({ id: id + '-start', name: 'start', type: 'date', label: 'Start date', value: s.start || iso(addDays(NOW, 1)), err: err.start, attrs: `min="${iso(addDays(NOW, 1))}"` })}${field({ id: id + '-memo', name: 'memo', label: 'Description (optional)', value: s.memo || '', attrs: 'maxlength="40"' })}</div>`;
}
INPUT['sched-kind'] = el => { const p = el.dataset.prefix; $('#' + p + '-to-wrap').hidden = el.value === 'bill'; $('#' + p + '-biller-wrap').hidden = el.value !== 'bill'; };
function validateSched(d) {
  const e = {};
  if (d.kind === 'transfer' && d.from === d.to) e.to = 'Choose a different account.';
  if (d.kind === 'bill' && !d.biller) e.biller = 'Add a biller before scheduling a bill payment.';
  const ae = amountErr(d.amount, null); if (ae) e.amount = ae;
  if (!d.start || d.start <= iso(NOW)) e.start = 'Choose a start date after today.';
  return e;
}
function aScheduled() {
  const f = state.flow.sc || { d: {}, err: {} };
  const up = state.schedules.flatMap(s => nextDates(s, 3).map(d => ({ s, d }))).filter(x => x.d <= iso(addDays(NOW, 60))).sort((a, b) => a.d.localeCompare(b.d));
  return movePage('scheduled', 'Scheduled payments', 'Set up recurring transfers and bill payments. Payments run automatically on the dates you choose.', `<div class="grid g-side" style="align-items:start">
  <section class="panel"><div class="panel-head"><h2>Your schedules</h2></div>${state.schedules.length ? `<div class="tbl-wrap"><table><thead><tr><th>Payment</th><th>Frequency</th><th>Next date</th><th class="num">Amount</th><th><span class="sr-only">Actions</span></th></tr></thead><tbody>${state.schedules.map(s => `<tr><td><strong>${esc(schedLabel(s))}</strong><br><span class="xs muted">From ${esc(A(s.from).short)}${s.memo ? ' · ' + esc(s.memo) : ''}</span></td><td>${FREQ[s.freq]}</td><td class="nowrap">${nextDates(s, 1)[0] ? fdate(nextDates(s, 1)[0]) : '—'}</td><td class="num">${money(s.amount)}</td><td class="nowrap"><button class="btn btn-ghost btn-sm" data-act="sched-edit" data-id="${s.id}">${icon('pencil')}Edit</button><button class="btn btn-ghost btn-sm" data-act="sched-del" data-id="${s.id}">${icon('x')}Cancel</button></td></tr>`).join('')}</tbody></table></div>` : empty('No scheduled payments', 'Create one with the form on this page.', 'calendar')}
  <h2 style="font-size:1.05rem">Upcoming in the next 60 days</h2>${up.length ? `<ul class="stack-sm" style="list-style:none;padding:0">${up.map(({ s, d }) => `<li class="row between" style="border-bottom:1px solid var(--border);padding-block:8px"><span>${icon('calendar-clock')} ${fdate(d)} · ${esc(schedLabel(s))}</span><strong class="tnum">${money(s.amount)}</strong></li>`).join('')}</ul>` : '<p class="small muted">Nothing scheduled in the next 60 days.</p>'}</section>
  <section class="panel"><h2 style="font-size:1.1rem">New scheduled payment</h2><form class="form" data-form="sched" novalidate>${schedForm(f.d, f.err)}<button class="btn btn-primary">${icon('plus')}Create schedule</button></form></section></div>`);
}
FORMS.sched = (f, fd) => {
  const d = Object.fromEntries(fd), e = validateSched(d);
  if (Object.keys(e).length) { state.flow.sc = { d, err: e }; render(); focusErr(); return; }
  state.schedules.push({ id: 's' + Date.now(), kind: d.kind, from: d.from, to: d.kind === 'transfer' ? d.to : undefined, biller: d.kind === 'bill' ? d.biller : undefined, amount: parseAmt(d.amount), freq: d.freq, start: d.start, memo: d.memo });
  state.flow.sc = null; notify('Payment scheduled', `${money(parseAmt(d.amount))} ${FREQ[d.freq].toLowerCase()} starting ${fdate(d.start)}.`); render(); toast('Scheduled payment created');
};
ACT['sched-edit'] = el => { const s = state.schedules.find(x => x.id === el.dataset.id); openModal('Edit scheduled payment', `<form class="form" data-form="sched-edit" data-id="${s.id}" novalidate>${schedForm({ ...s, amount: s.amount.toFixed(2) }, {}, 'se')}<div id="se-err"></div><div class="form-actions"><button class="btn btn-primary">Save changes</button><button type="button" class="btn btn-secondary" data-act="modal-close">Cancel</button></div></form>`); };
FORMS['sched-edit'] = (f, fd) => {
  const d = Object.fromEntries(fd), e = validateSched(d);
  if (Object.keys(e).length) { $('#se-err').innerHTML = `<p class="err" role="alert">${icon('circle-alert')}${Object.values(e).join(' ')}</p>`; icons(); return; }
  const s = state.schedules.find(x => x.id === f.dataset.id);
  Object.assign(s, { kind: d.kind, from: d.from, to: d.kind === 'transfer' ? d.to : undefined, biller: d.kind === 'bill' ? d.biller : undefined, amount: parseAmt(d.amount), freq: d.freq, start: d.start, memo: d.memo });
  closeModal(); render(); toast('Schedule updated');
};
ACT['sched-del'] = el => { const s = state.schedules.find(x => x.id === el.dataset.id); openModal('Cancel this schedule?', `<p>Cancel <strong>${esc(schedLabel(s))}</strong> for ${money(s.amount)} (${FREQ[s.freq].toLowerCase()})? Future payments in this schedule won't be made.</p><div class="form-actions"><button class="btn btn-danger" data-act="sched-del-ok" data-id="${s.id}">Cancel schedule</button><button class="btn btn-secondary" data-act="modal-close">Keep schedule</button></div>`); };
ACT['sched-del-ok'] = el => { state.schedules = state.schedules.filter(s => s.id !== el.dataset.id); closeModal(); render(); toast('Schedule cancelled'); };
