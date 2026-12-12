/* Northbridge International Bank — credit card, insights, tools, messages, settings */
'use strict';
/* ---------- Credit card ---------- */
function cardFacts() {
  const a = A('cc'), stmts = monthStatements('cc', 3), last = stmts.find(s => s.key !== thisMonth()) || stmts[0];
  const stmtBal = last ? Math.max(0, last.closing) : a.balance;
  const min = stmtBal <= 10 ? stmtBal : Math.max(10, round2(stmtBal * 0.03));
  const due = new Date(NOW.getFullYear(), NOW.getMonth() + (NOW.getDate() > 18 ? 1 : 0), 18);
  return { a, stmtBal: round2(stmtBal), min, due: iso(due), avail: round2(a.limit - a.balance) };
}
function aCard() {
  const { a, stmtBal, min, due, avail } = cardFacts(), c = CARDS[0], rows = state.txs.filter(t => t.acct === 'cc');
  const pending = rows.filter(t => t.pending), posted = rows.filter(t => !t.pending);
  return `<div class="page-head"><div class="stack-sm"><h1>Horizon Cashback Card</h1><p class="mono muted">${mask(a)}</p></div><div class="row"><button class="btn btn-primary" data-act="card-pay-go">${icon('banknote')}Make a payment</button><button class="btn btn-secondary" data-act="acct-csv" data-acct="cc">${icon('download')}Statement (CSV)</button></div></div>
  ${state.card.locked ? `<p class="notice notice-bad" role="status">${icon('lock')}<span><strong>Your card is locked.</strong> New purchases will be declined until you unlock it. Payments still work.</span></p>` : ''}
  <div class="summary-strip"><div class="stat"><span class="l">Current balance</span><span class="v">${money(a.balance)}</span></div><div class="stat"><span class="l">Available credit</span><span class="v">${money(avail)}</span></div><div class="stat"><span class="l">Credit limit</span><span class="v">${money(a.limit)}</span></div><div class="stat"><span class="l">Minimum payment</span><span class="v">${money(min)}</span><span class="xs muted">Due ${fdate(due)} ${ILL}</span></div></div>
  <div class="grid g-side" style="align-items:start"><div class="stack">
  <section class="panel"><div class="panel-head"><h2>Pending transactions</h2><span class="chip chip-warn">${pending.length} pending</span></div>${pending.length ? txTable(pending, { acct: false, bal: false }) : '<p class="small muted">No pending transactions.</p>'}</section>
  <section class="panel"><div class="panel-head"><h2>Recent transactions</h2><button class="btn btn-ghost btn-sm" data-act="acct-activity" data-acct="cc">Search all ${icon('arrow-right')}</button></div>${txTable(posted.slice(0, 12), { acct: false })}</section>
  <section class="panel"><h2 style="font-size:1.1rem">Spending by category this month</h2>${catCardBreakdown()}</section></div>
  <div class="stack"><div>${ccArt(c, a)}</div>
  <section class="panel"><h2 style="font-size:1.1rem">Card controls</h2>
  <div class="setting"><span><strong>Lock card</strong><br><span class="small muted">Temporarily block new purchases.</span></span><button class="switch" role="switch" aria-checked="${state.card.locked}" aria-label="Lock card" data-act="card-lock"></button></div>
  <div class="setting"><span><strong>Travel notice</strong><br><span class="small muted">Let us know before you travel.</span></span><button class="switch" role="switch" aria-checked="${state.card.travelNotice}" aria-label="Travel notice" data-act="card-travel"></button></div>
  <div class="setting"><span><strong>Test the lock</strong><br><span class="small muted">Check that a purchase is declined.</span></span><button class="btn btn-sm btn-secondary" data-act="card-sim">${icon('shopping-cart')}Test purchase</button></div></section>
  <section class="panel"><div class="panel-head"><h2 style="font-size:1.1rem">Rewards</h2><span class="chip chip-blue">${state.card.points.toLocaleString('en-CA')} points</span></div><p class="small muted">Worth about ${money(state.card.points / 100)} as a statement credit. Earn 1 point per $1 in purchases.</p><button class="btn btn-secondary" data-act="card-redeem">${icon('gift')}Redeem points</button></section>
  <section class="panel"><h2 style="font-size:1.1rem">Card details</h2><dl class="dl"><dt>Statement balance</dt><dd>${money(stmtBal)}</dd><dt>Purchase rate</dt><dd>${pct(c.purchase)} ${ILL}</dd><dt>Cash advance rate</dt><dd>${pct(c.cash)}</dd><dt>Annual fee</dt><dd>${money0(c.fee)}</dd></dl></section>
  <section class="panel"><h2 style="font-size:1.1rem">Statement history</h2>${statementList('cc')}</section></div></div>`;
}
function catCardBreakdown() {
  const m = {}, rows = state.txs.filter(t => t.acct === 'cc' && isSpend(t) && t.date.startsWith(thisMonth()));
  rows.forEach(t => m[t.cat] = (m[t.cat] || 0) - t.amount);
  const list = Object.entries(m).sort((a, b) => b[1] - a[1]), max = list[0]?.[1] || 1;
  return list.length ? `<ul class="cat-list">${list.map(([c, v]) => `<li style="grid-template-columns:110px 1fr auto"><span>${esc(c)}</span><span class="bar"><span style="width:${v / max * 100}%;background:${catColor(c)}"></span></span><span class="tnum small">${money(v)}</span></li>`).join('')}</ul>` : '<p class="small muted">No card purchases this month yet.</p>';
}
ACT['card-lock'] = () => { state.card.locked = !state.card.locked; notify(state.card.locked ? 'Card locked' : 'Card unlocked', `Your Horizon Cashback Card ${mask(A('cc'))} was ${state.card.locked ? 'locked' : 'unlocked'}.`); render(); toast(state.card.locked ? 'Card locked. New purchases will be declined.' : 'Card unlocked', state.card.locked ? 'info' : 'good'); };
ACT['card-travel'] = () => { state.card.travelNotice = !state.card.travelNotice; render(); toast(state.card.travelNotice ? 'Travel notice on' : 'Travel notice off', 'info'); };
ACT['card-sim'] = () => {
  const m = MERCHANTS[Math.floor(Math.random() * MERCHANTS.length)], amt = round2(m[2] + Math.random() * (m[3] - m[2]));
  if (state.card.locked) { notify('Purchase declined', `${money(amt)} at ${m[0]} was declined because your card is locked.`); toast(`Declined: ${money(amt)} at ${m[0]}. Your card is locked.`, 'bad'); return; }
  if (amt > A('cc').limit - A('cc').balance) { toast('Declined: not enough available credit', 'bad'); return; }
  postTx('cc', m[0], m[1], -amt, { pending: true, channel: 'Card purchase' }); state.card.points += Math.floor(amt);
  notify('Card purchase', `${money(amt)} at ${m[0]} (pending).`); render(); toast(`Approved: ${money(amt)} at ${m[0]}`);
};
const REDEEM = [[1000, 10], [2500, 25], [5000, 50], [10000, 100]];
ACT['card-redeem'] = () => openModal('Redeem rewards points', `<p>You have <strong>${state.card.points.toLocaleString('en-CA')} points</strong>. Choose a statement credit.</p><form class="form" data-form="redeem"><fieldset style="border:0;padding:0;margin:0" class="stack-sm"><legend class="label">Statement credit</legend>${REDEEM.map(([p, v], i) => `<label class="check"><input type="radio" name="opt" value="${i}" ${p > state.card.points ? 'disabled' : ''} ${i === 0 ? 'checked' : ''}>${money0(v)} credit for ${p.toLocaleString('en-CA')} points${p > state.card.points ? ' (not enough points)' : ''}</label>`).join('')}</fieldset><div class="form-actions"><button class="btn btn-primary">Redeem</button><button type="button" class="btn btn-secondary" data-act="modal-close">Cancel</button></div></form>`);
FORMS.redeem = (f, fd) => {
  const [p, v] = REDEEM[Number(fd.get('opt'))] || [];
  if (!p || p > state.card.points) { toast('Not enough points for that option', 'bad'); return; }
  state.card.points -= p; const t = postTx('cc', 'Rewards redemption — statement credit', 'Rewards', v, { channel: 'Rewards' });
  state.receipts[t.ref] = { ref: t.ref, date: t.date, time: nowTime(), type: 'Rewards redemption', amount: v, from: `${p.toLocaleString('en-CA')} rewards points`, to: acctLabel(A('cc')), status: 'Completed' };
  closeModal(); render(); toast(`${money(v)} statement credit applied`);
};

/* ---------- Insights & budgets ---------- */
function aInsights() {
  const months = lastMonths(6), m = thisMonth();
  const spend = months.map(mo => ({ label: mo.label, dim: mo.key !== m, values: { s: round2(state.txs.filter(t => isSpend(t) && t.date.startsWith(mo.key)).reduce((s, t) => s - t.amount, 0)) } }));
  const ie = months.map(mo => ({ label: mo.label, values: { i: state.txs.filter(t => isIncome(t) && t.date.startsWith(mo.key)).reduce((s, t) => s + t.amount, 0), e: state.txs.filter(t => isSpend(t) && t.date.startsWith(mo.key)).reduce((s, t) => s - t.amount, 0) } }));
  const cur = ie[ie.length - 1].values, prev = ie[ie.length - 2].values;
  return `<div class="page-head"><div class="stack-sm"><h1>Insights & budgets</h1><p class="muted">Charts update as you make transfers, payments and purchases.</p></div></div>
  <div class="summary-strip"><div class="stat"><span class="l">Money in this month</span><span class="v">${money(cur.i)}</span></div><div class="stat"><span class="l">Spending this month</span><span class="v">${money(cur.e)}</span><span class="xs muted">${prev.e ? `${cur.e > prev.e ? '▲' : '▼'} vs ${money0(prev.e)} last month` : ''}</span></div><div class="stat"><span class="l">Net cash flow</span><span class="v ${cur.i - cur.e >= 0 ? 'pos' : ''}">${money(cur.i - cur.e)}</span></div><div class="stat"><span class="l">Savings rate</span><span class="v">${cur.i ? Math.max(0, Math.round((cur.i - cur.e) / cur.i * 100)) : 0}%</span></div></div>
  <div class="grid g2"><section class="panel"><div class="panel-head"><h2>Monthly spending</h2><span class="xs muted">Last 6 months</span></div>${barChart([{ key: 's', name: 'Spending', color: 'var(--c1)' }], spend, { label: 'Monthly spending over the last six months' })}<p class="xs muted">Current month highlighted. Excludes transfers between your own accounts and card payments.</p></section>
  <section class="panel"><div class="panel-head"><h2>Income vs expenses</h2><div class="legend"><span><i style="background:var(--c7)"></i>Income</span><span><i style="background:var(--c6)"></i>Expenses</span></div></div>${barChart([{ key: 'i', name: 'Income', color: 'var(--c7)' }, { key: 'e', name: 'Expenses', color: 'var(--c6)' }], ie, { label: 'Income versus expenses by month' })}</section></div>
  <div class="grid g2" style="align-items:start"><section class="panel"><div class="panel-head"><h2>Spending by category</h2><span class="xs muted">${lastMonths(1)[0].long}</span></div>${catBreakdown(m, 7)}</section>
  <section class="panel"><div class="panel-head"><h2>Monthly cash flow</h2></div><div class="tbl-wrap"><table><thead><tr><th>Month</th><th class="num">In</th><th class="num">Out</th><th class="num">Net</th></tr></thead><tbody>${ie.slice().reverse().map(r => `<tr><td>${r.label}</td><td class="num pos">${money(r.values.i)}</td><td class="num">${money(r.values.e)}</td><td class="num"><strong class="${r.values.i - r.values.e >= 0 ? 'pos' : ''}">${money(r.values.i - r.values.e)}</strong></td></tr>`).join('')}</tbody></table></div></section></div>
  <section class="panel"><div class="panel-head"><h2>Budgets for ${lastMonths(1)[0].long}</h2><button class="btn btn-sm btn-primary" data-act="budget-edit">${icon('plus')}Add budget</button></div>${state.budgets.length ? `<div class="grid g3">${state.budgets.map(b => `<div class="card card-flat" style="padding:16px">${budgetRow(b)}<div class="row"><button class="btn btn-ghost btn-sm" data-act="budget-edit" data-cat="${esc(b.cat)}">${icon('pencil')}Edit</button><button class="btn btn-ghost btn-sm" data-act="budget-del" data-cat="${esc(b.cat)}">${icon('trash-2')}Remove</button></div></div>`).join('')}</div>` : empty('No budgets yet', 'Add a monthly limit for a spending category.', 'wallet')}</section>
  <section class="panel"><div class="panel-head"><h2>Savings goals</h2><button class="btn btn-sm btn-primary" data-act="goal-add">${icon('plus')}New goal</button></div>${state.goals.length ? `<div class="grid g3">${state.goals.map(goalCard).join('')}</div>` : empty('No savings goals', 'Create a goal to start tracking progress.', 'target')}</section>`;
}
function goalCard(g) {
  const p = Math.min(1, g.saved / g.target), monthsLeft = Math.max(1, Math.round((parseISO(g.due) - NOW) / (30.44 * 864e5))), need = Math.max(0, (g.target - g.saved) / monthsLeft);
  return `<div class="card card-flat" style="padding:16px"><div class="row between"><h3>${icon('target')}${esc(g.name)}</h3>${p >= 1 ? '<span class="chip chip-good">Reached</span>' : ''}</div><p class="tnum"><strong style="font-size:1.3rem">${money(g.saved)}</strong> <span class="muted small">of ${money(g.target)}</span></p><div class="bar good"><span style="width:${p * 100}%"></span></div><p class="xs muted">Target ${fdate(g.due)} · ${p >= 1 ? 'Goal reached' : `about ${money(need)}/month to stay on track`}</p><div class="row"><button class="btn btn-sm btn-secondary" data-act="goal-fund" data-id="${g.id}">Add money</button><button class="btn btn-ghost btn-sm" data-act="goal-del" data-id="${g.id}" aria-label="Delete goal ${esc(g.name)}">${icon('trash-2')}</button></div></div>`;
}
const SPEND_CATS = ['Groceries', 'Dining', 'Shopping', 'Transport', 'Entertainment', 'Health', 'Utilities', 'Housing', 'e-Transfer', 'Cash'];
ACT['budget-edit'] = el => {
  const b = el.dataset.cat ? state.budgets.find(x => x.cat === el.dataset.cat) : null, free = SPEND_CATS.filter(c => !state.budgets.some(x => x.cat === c));
  if (!b && !free.length) { toast('Every category already has a budget', 'info'); return; }
  openModal(b ? `Edit ${esc(b.cat)} budget` : 'Add a budget', `<form class="form" data-form="budget" data-cat="${b ? esc(b.cat) : ''}" novalidate>${b ? '' : selectF({ id: 'bu-cat', name: 'cat', label: 'Category', value: free[0], options: free.map(c => [c, c]) })}${field({ id: 'bu-lim', name: 'limit', label: 'Monthly limit', value: b ? b.limit.toFixed(2) : '', prefix: '$', attrs: 'inputmode="decimal" autocomplete="off"' })}<div id="bu-err"></div><div class="form-actions"><button class="btn btn-primary">${b ? 'Save budget' : 'Add budget'}</button><button type="button" class="btn btn-secondary" data-act="modal-close">Cancel</button></div></form>`);
};
FORMS.budget = (f, fd) => {
  const lim = parseAmt(fd.get('limit')); if (isNaN(lim) || lim <= 0 || lim > 100000) { $('#bu-err').innerHTML = `<p class="err" role="alert">${icon('circle-alert')}Enter a monthly limit between $1 and $100,000.</p>`; icons(); return; }
  const cat = f.dataset.cat || fd.get('cat'), b = state.budgets.find(x => x.cat === cat);
  if (b) b.limit = lim; else state.budgets.push({ cat, limit: lim });
  closeModal(); render(); toast(`${cat} budget saved: ${money(lim)} a month`);
};
ACT['budget-del'] = el => { state.budgets = state.budgets.filter(b => b.cat !== el.dataset.cat); render(); toast(`${el.dataset.cat} budget removed`); };
ACT['goal-add'] = () => openModal('New savings goal', `<form class="form" data-form="goal" novalidate>${field({ id: 'go-name', name: 'name', label: 'Goal name', attrs: 'maxlength="40" placeholder="e.g. New laptop"' })}<div class="fields-2">${field({ id: 'go-target', name: 'target', label: 'Target amount', prefix: '$', attrs: 'inputmode="decimal"' })}${field({ id: 'go-saved', name: 'saved', label: 'Already saved', value: '0', prefix: '$', attrs: 'inputmode="decimal"' })}</div>${field({ id: 'go-due', name: 'due', type: 'date', label: 'Target date', value: iso(addDays(NOW, 365)), attrs: `min="${iso(addDays(NOW, 1))}"` })}<div id="go-err"></div><div class="form-actions"><button class="btn btn-primary">Create goal</button><button type="button" class="btn btn-secondary" data-act="modal-close">Cancel</button></div></form>`);
FORMS.goal = (f, fd) => {
  const name = fd.get('name').trim(), target = parseAmt(fd.get('target')), saved = parseAmt(fd.get('saved') || '0'), due = fd.get('due');
  const err = !name ? 'Give your goal a name.' : isNaN(target) || target <= 0 ? 'Enter a target amount.' : isNaN(saved) || saved < 0 ? 'Enter how much you have saved, or 0.' : saved > target ? 'Already saved can\'t be more than the target.' : !due || due <= iso(NOW) ? 'Choose a target date after today.' : '';
  if (err) { $('#go-err').innerHTML = `<p class="err" role="alert">${icon('circle-alert')}${err}</p>`; icons(); return; }
  state.goals.push({ id: 'g' + Date.now(), name, target, saved, due }); closeModal(); render(); toast(`Goal “${name}” created`);
};
ACT['goal-fund'] = el => { const g = state.goals.find(x => x.id === el.dataset.id); openModal(`Add money to ${esc(g.name)}`, `<form class="form" data-form="goal-fund" data-id="${g.id}" novalidate>${field({ id: 'gf-amt', name: 'amount', label: 'Amount', prefix: '$', attrs: 'inputmode="decimal" autocomplete="off"' })}<label class="check"><input type="checkbox" name="move" checked>Also transfer this amount from Everyday Plus Chequing to Summit Savings (${money(A('chq').balance)} available)</label><div id="gf-err"></div><div class="form-actions"><button class="btn btn-primary">Add money</button><button type="button" class="btn btn-secondary" data-act="modal-close">Cancel</button></div></form>`); };
FORMS['goal-fund'] = (f, fd) => {
  const g = state.goals.find(x => x.id === f.dataset.id), move = !!fd.get('move'), err = amountErr(fd.get('amount'), move ? A('chq').balance : null, 'Everyday Plus');
  if (err) { $('#gf-err').innerHTML = `<p class="err" role="alert">${icon('circle-alert')}${err}</p>`; icons(); return; }
  const amt = parseAmt(fd.get('amount')); g.saved = round2(g.saved + amt);
  if (move) doTransfer('chq', 'sav', amt, `Goal: ${g.name}`);
  closeModal(); render(); toast(`${money(amt)} added to ${g.name}${move ? ' and moved to savings' : ''}`);
};
ACT['goal-del'] = el => { const g = state.goals.find(x => x.id === el.dataset.id); openModal('Delete goal?', `<p>Delete <strong>${esc(g.name)}</strong>? This only removes the tracker; no money moves.</p><div class="form-actions"><button class="btn btn-danger" data-act="goal-del-ok" data-id="${g.id}">Delete goal</button><button class="btn btn-secondary" data-act="modal-close">Keep goal</button></div>`); };
ACT['goal-del-ok'] = el => { state.goals = state.goals.filter(g => g.id !== el.dataset.id); closeModal(); render(); toast('Goal deleted'); };

/* ---------- Tools ---------- */
const TOOLS = [['mortgage', 'Mortgage', 'house'], ['down', 'Down payment', 'key-round'], ['loan', 'Loan payment', 'hand-coins'], ['savings', 'Savings growth', 'piggy-bank']];
function aTools() {
  const t = state.ui.toolTab;
  const body = { mortgage: mortgageCalcHTML, down: downCalcHTML, loan: () => `<h3>${icon('calculator')}Loan payment calculator</h3><div class="fields-2">${field({ id: 'ln-amt', name: 'amt', label: 'Loan amount', value: '15000', prefix: '$', hint: 'Between $1,000 and $50,000', attrs: 'inputmode="decimal" data-in="loan"' })}${selectF({ id: 'ln-term', name: 'term', label: 'Repayment term', value: 48, options: [12, 24, 36, 48, 60, 72, 84].map(m => [m, `${m} months`]), attrs: 'data-in="loan"' })}</div>${selectF({ id: 'ln-rate', name: 'rate', label: 'Rate', value: LOANS.personal, options: [[LOANS.personal, `Personal loan · ${pct(LOANS.personal)}`], [LOANS.loc, `Line of credit · ${pct(LOANS.loc)}`], [LOANS.secured, `Secured line of credit · ${pct(LOANS.secured)}`]], attrs: 'data-in="loan"' })}<div id="ln-out"></div>`, savings: () => `<h3>${icon('calculator')}Savings growth calculator</h3><div class="fields-2">${field({ id: 'sv-init', name: 'init', label: 'Starting balance', value: String(Math.round(A('sav').balance)), prefix: '$', attrs: 'inputmode="decimal" data-in="sav"' })}${field({ id: 'sv-mo', name: 'mo', label: 'Monthly deposit', value: '500', prefix: '$', attrs: 'inputmode="decimal" data-in="sav"' })}</div><div class="fields-2">${selectF({ id: 'sv-rate', name: 'rate', label: 'Account', value: '3.10', options: SAV.map(s => [s.rate, `${s.name} · ${pct(s.rate)}`]), attrs: 'data-in="sav"' })}${selectF({ id: 'sv-yrs', name: 'yrs', label: 'Years', value: '5', options: [1, 2, 3, 5, 10, 15, 20].map(y => [y, `${y} years`]), attrs: 'data-in="sav"' })}</div><div id="sv-out"></div>` }[t]();
  return `<div class="page-head"><div class="stack-sm"><h1>Financial calculators</h1><p class="muted">Estimates use current rates and Canadian conventions.</p></div></div><div class="tabs" role="tablist">${TOOLS.map(([k, l, ic]) => `<button role="tab" aria-selected="${k === t}" data-act="tool-tab" data-tab="${k}">${icon(ic)}${l}</button>`).join('')}</div><section class="panel" style="max-width:760px">${body}</section>`;
}
ACT['tool-tab'] = el => { state.ui.toolTab = el.dataset.tab; render(); };
function toolsAfter() { ({ mortgage: calcMortgage, down: calcDown, loan: calcLoan, savings: calcSavings })[state.ui.toolTab](); }

/* ---------- Secure messages ---------- */
function aMessages(param) {
  if (param) state.ui.thread = param;
  const th = state.threads.find(t => t.id === state.ui.thread);
  if (th) th.unread = false;
  return `<div class="page-head"><div class="stack-sm"><h1>Secure messages</h1><p class="muted">Send us a message and we will reply within one business day.</p></div><button class="btn btn-primary" data-act="msg-new">${icon('pencil')}New message</button></div>
  <div class="grid split" style="align-items:start"><section class="panel" style="padding:12px"><ul class="thread-list">${state.threads.map(t => `<li><button data-act="msg-open" data-id="${t.id}" aria-current="${th && th.id === t.id}"><strong class="small">${t.unread ? '● ' : ''}${esc(t.subject)}</strong><span class="xs muted">${esc(t.msgs[t.msgs.length - 1].time)} · ${t.msgs.length} message${t.msgs.length > 1 ? 's' : ''}</span></button></li>`).join('')}</ul></section>
  <section class="panel">${th ? `<h2 style="font-size:1.1rem">${esc(th.subject)}</h2><div class="stack" style="gap:10px">${th.msgs.map(m => `<div class="bubble ${m.from === 'me' ? 'me' : ''}">${esc(m.text)}<div class="xs" style="opacity:.75;margin-top:4px">${m.from === 'me' ? 'You' : 'Northbridge Support'} · ${esc(m.time)}</div></div>`).join('')}${th.waiting ? '<div class="bubble muted">Northbridge Support is typing…</div>' : ''}</div>
  <form class="form" data-form="msg-reply" data-id="${th.id}" novalidate>${textareaF({ id: 'mr-text', name: 'text', label: 'Reply', hint: 'Never include passwords, PINs or full card numbers.', attrs: 'maxlength="1000"' })}<div id="mr-err"></div><button class="btn btn-primary">${icon('send')}Send reply</button></form>` : empty('No conversation selected', 'Choose a message or start a new one.', 'message-square')}</section></div>`;
}
ACT['msg-open'] = el => go('messages/' + el.dataset.id);
function scriptedReply(th) {
  th.waiting = true;
  setTimeout(() => {
    th.waiting = false; th.unread = route.name !== 'messages';
    th.msgs.push({ from: 'bank', text: `Thanks for your message. A specialist will respond within one business day.\n\n${botReply(th.msgs[th.msgs.length - 1].text)}\n\n— Northbridge Support`, time: 'Just now' });
    notify('New secure message', `Reply received: ${th.subject}`); if (route.name === 'messages') render();
  }, 1800);
}
FORMS['msg-reply'] = (f, fd) => {
  const text = fd.get('text').trim(), th = state.threads.find(t => t.id === f.dataset.id);
  if (text.length < 2) { $('#mr-err').innerHTML = `<p class="err" role="alert">${icon('circle-alert')}Write a message before sending.</p>`; icons(); return; }
  th.msgs.push({ from: 'me', text, time: 'Just now' }); scriptedReply(th); render(); toast('Message sent');
};
ACT['msg-new'] = () => openModal('New secure message', `<form class="form" data-form="msg-new" novalidate>${selectF({ id: 'mn-topic', name: 'topic', label: 'Topic', value: 'General question', options: ['General question', 'Account question', 'Credit card', 'Payments and transfers', 'Report a problem'].map(x => [x, x]) })}${field({ id: 'mn-subj', name: 'subject', label: 'Subject', attrs: 'maxlength="80"' })}${textareaF({ id: 'mn-text', name: 'text', label: 'Message', hint: 'Never include passwords, PINs or full card numbers.', attrs: 'maxlength="1000"' })}<div id="mn-err"></div><div class="form-actions"><button class="btn btn-primary">${icon('send')}Send message</button><button type="button" class="btn btn-secondary" data-act="modal-close">Cancel</button></div></form>`);
FORMS['msg-new'] = (f, fd) => {
  const subject = fd.get('subject').trim() || fd.get('topic'), text = fd.get('text').trim();
  if (text.length < 5) { $('#mn-err').innerHTML = `<p class="err" role="alert">${icon('circle-alert')}Write at least a few words so we can help.</p>`; icons(); return; }
  const th = { id: 'th' + Date.now(), subject, unread: false, msgs: [{ from: 'me', text, time: 'Just now' }] };
  state.threads.unshift(th); closeModal(); scriptedReply(th); go('messages/' + th.id); toast('Message sent');
};

/* ---------- Support (in app) ---------- */
const aSupport = () => `<div class="page-head"><div class="stack-sm"><h1>Help & support</h1><p class="muted">Answers, contact options and support requests.</p></div><button class="btn btn-secondary" data-go="messages">${icon('message-square')}Secure messages</button></div>${helpBody(true)}`;

/* ---------- Settings ---------- */
const SET_TABS = [['profile', 'Personal profile', 'user'], ['contact', 'Contact details', 'mail'], ['comms', 'Communication', 'megaphone'], ['alerts', 'Notifications', 'bell'], ['security', 'Security', 'shield-check'], ['appearance', 'Theme', 'sun-moon'], ['a11y', 'Accessibility', 'accessibility'], ['session', 'Session', 'clock']];
const sw = (key, on, label) => `<button class="switch" role="switch" aria-checked="${on}" aria-label="${esc(label)}" data-act="set-toggle" data-key="${key}"></button>`;
function aSettings(param) {
  if (param && SET_TABS.some(t => t[0] === param)) state.ui.setTab = param;
  const t = state.ui.setTab, p = state.profile, s = state.settings;
  const panels = {
    profile: `<h2>Personal profile</h2><dl class="dl"><dt>Legal name</dt><dd>${esc(p.first)} ${esc(p.last)}</dd><dt>Customer since</dt><dd>${p.since}</dd><dt>Customer number</dt><dd class="mono">•••• 7731</dd><dt>Language</dt><dd>${esc(p.lang)}</dd></dl>
    <form class="form" data-form="set-profile" novalidate>${field({ id: 'sp-pref', name: 'preferred', label: 'Preferred name', hint: 'Used in greetings across online banking', value: p.preferred, attrs: 'maxlength="30"' })}${selectF({ id: 'sp-lang', name: 'lang', label: 'Preferred language', value: p.lang, options: [['English', 'English'], ['Français', 'Français']] })}<div id="sp-err"></div><button class="btn btn-primary">Save profile</button></form>`,
    contact: `<h2>Contact details</h2><form class="form" data-form="set-contact" novalidate>${field({ id: 'sc-email', name: 'email', type: 'email', label: 'Email', value: p.email })}${field({ id: 'sc-phone', name: 'phone', type: 'tel', label: 'Mobile phone', value: p.phone })}${field({ id: 'sc-addr', name: 'address', label: 'Street address', value: p.address })}<div class="fields-2">${field({ id: 'sc-city', name: 'city', label: 'City', value: p.city })}${selectF({ id: 'sc-prov', name: 'prov', label: 'Province', value: p.prov, options: PROVINCES })}</div>${field({ id: 'sc-postal', name: 'postal', label: 'Postal code', value: p.postal, attrs: 'maxlength="7" style="text-transform:uppercase"' })}<div id="sc-err"></div><button class="btn btn-primary">Save contact details</button></form>`,
    comms: `<h2>Communication preferences</h2>${[['comms.estatements', 'eStatements', 'Get statements in online banking instead of by mail.'], ['comms.paper', 'Paper statements', 'Mailed statements ($2.00/month fee).'], ['comms.offers', 'Product offers', 'Personalised offers by email.'], ['comms.research', 'Customer research', 'Invitations to give feedback.']].map(([k, l, d]) => `<div class="setting"><span><strong>${l}</strong><br><span class="small muted">${d}</span></span>${sw(k, getK(k), l)}</div>`).join('')}`,
    alerts: `<h2>Notification preferences</h2><div class="setting"><span><strong>Large transaction alert</strong><br><span class="small muted">When a purchase or withdrawal is over the amount below.</span></span>${sw('alerts.large', s.alerts.large, 'Large transaction alert')}</div>
    <form class="form" data-form="set-alerts" style="padding-block:12px" novalidate><div class="fields-2">${field({ id: 'sa-large', name: 'largeAmt', label: 'Large transaction amount', prefix: '$', value: s.alerts.largeAmt, attrs: 'inputmode="decimal"' })}${field({ id: 'sa-low', name: 'lowAmt', label: 'Low balance amount', prefix: '$', value: s.alerts.lowAmt, attrs: 'inputmode="decimal"' })}</div>${selectF({ id: 'sa-ch', name: 'channel', label: 'Send alerts by', value: s.alerts.channel, options: [['push', 'App notification'], ['email', 'Email'], ['sms', 'Text message']] })}<div id="sa-err"></div><button class="btn btn-primary">Save alert settings</button></form>
    ${[['alerts.low', 'Low balance alert', 'When chequing falls below the amount above.'], ['alerts.etr', 'e-Transfer received', 'When money arrives by e-Transfer.'], ['alerts.bills', 'Bill reminders', 'Three days before a scheduled payment.'], ['alerts.card', 'Card purchase alerts', 'Every credit card purchase.']].map(([k, l, d]) => `<div class="setting"><span><strong>${l}</strong><br><span class="small muted">${d}</span></span>${sw(k, getK(k), l)}</div>`).join('')}`,
    security: `<h2>Security settings</h2>
    <div class="setting"><span><strong>2-step verification</strong><br><span class="small muted">Ask for a code when signing in on a new device.</span></span>${sw('twoStep', s.twoStep, '2-step verification')}</div>
    <div class="setting"><span><strong>Password</strong><br><span class="small muted">Last changed 4 months ago.</span></span><button class="btn btn-sm btn-secondary" data-act="pw-info">Change password</button></div>
    <h3 style="margin-top:12px">Trusted devices</h3>${s.devices.length ? s.devices.map(d => `<div class="setting"><span><strong>${esc(d.name)}</strong><br><span class="small muted">${esc(d.where)} · ${esc(d.last)}</span></span>${d.id === 'd1' ? '<span class="chip chip-good">Current</span>' : `<button class="btn btn-sm btn-ghost" data-act="dev-remove" data-id="${d.id}">Remove</button>`}</div>`).join('') : ''}
    <h3 style="margin-top:12px">Recent sign-ins</h3><div class="tbl-wrap"><table><thead><tr><th>When</th><th>Device</th><th>Location</th></tr></thead><tbody><tr><td>${state.session ? new Date(state.session.start).toLocaleString('en-CA', { dateStyle: 'medium', timeStyle: 'short' }) : '—'}</td><td>This browser</td><td>Toronto, ON</td></tr><tr><td>${fdate(iso(addDays(NOW, -1)))}</td><td>Northbridge app</td><td>Toronto, ON</td></tr><tr><td>${fdate(iso(addDays(NOW, -12)))}</td><td>Chrome on Windows</td><td>Mississauga, ON</td></tr></tbody></table></div>`,
    appearance: `<h2>Theme</h2><p class="muted small">Saved in this browser. System follows your device setting.</p><div class="seg" role="group" aria-label="Theme">${[['system', 'System', 'monitor'], ['light', 'Light', 'sun'], ['dark', 'Dark', 'moon']].map(([v, l, ic]) => `<button aria-pressed="${state.prefs.theme === v}" data-act="set-theme" data-v="${v}">${icon(ic)}${l}</button>`).join('')}</div>`,
    a11y: `<h2>Accessibility preferences</h2><p class="muted small">Saved in this browser and applied across the site.</p>${[['largeText', 'Larger text', 'Increase text size by about 12%.'], ['reduceMotion', 'Reduce motion', 'Turn off animations and transitions.'], ['underline', 'Underline links', 'Make links easier to spot.']].map(([k, l, d]) => `<div class="setting"><span><strong>${l}</strong><br><span class="small muted">${d}</span></span><button class="switch" role="switch" aria-checked="${state.prefs[k]}" aria-label="${l}" data-act="set-pref" data-key="${k}"></button></div>`).join('')}<p class="small">${L('accessibility', 'Read our accessibility statement')}</p>`,
    session: `<h2>Session information</h2><dl class="dl"><dt>Signed in as</dt><dd class="mono">${CREDS.user}</dd><dt>Signed in at</dt><dd>${state.session ? new Date(state.session.start).toLocaleTimeString('en-CA', { hour: 'numeric', minute: '2-digit' }) : '—'}</dd><dt>Session length</dt><dd id="sess-elapsed" class="tnum">—</dd><dt>Automatic sign-out</dt><dd>After 15 minutes without activity</dd><dt>Session type</dt><dd>Standard online banking session</dd></dl><div><button class="btn btn-danger" data-act="signout">${icon('log-out')}Sign out</button></div>`,
  };
  return `<div class="page-head"><div class="stack-sm"><h1>Profile & settings</h1><p class="muted">Manage your profile, preferences and security options.</p></div></div>
  <div class="grid split" style="align-items:start"><nav class="panel" style="padding:8px" aria-label="Settings sections"><ul style="list-style:none;padding:0" class="pop-menu">${SET_TABS.map(([k, l, ic]) => `<li><button data-act="set-tab" data-tab="${k}" ${k === t ? 'aria-current="page" style="background:var(--blue-soft);font-weight:600"' : ''}>${icon(ic)}${l}</button></li>`).join('')}</ul></nav><section class="panel">${panels[t]}</section></div>`;
}
function getK(k) { const [a, b] = k.split('.'); return b ? state.settings[a][b] : state.settings[a]; }
ACT['set-tab'] = el => { state.ui.setTab = el.dataset.tab; render(); };
ACT['set-toggle'] = el => { const [a, b] = el.dataset.key.split('.'); if (b) state.settings[a][b] = !state.settings[a][b]; else state.settings[a] = !state.settings[a]; const on = getK(el.dataset.key); el.setAttribute('aria-checked', String(on)); toast(`${el.getAttribute('aria-label')} ${on ? 'on' : 'off'}`, 'info'); };
ACT['set-pref'] = el => { const k = el.dataset.key; state.prefs[k] = !state.prefs[k]; savePrefs(); applyPrefs(); el.setAttribute('aria-checked', String(state.prefs[k])); toast(`${el.getAttribute('aria-label')} ${state.prefs[k] ? 'on' : 'off'}`, 'info'); const m = $('#mast'); if (m) document.documentElement.style.setProperty('--mast-h', m.offsetHeight + 'px'); };
ACT['set-theme'] = el => { state.prefs.theme = el.dataset.v; savePrefs(); applyPrefs(); $$('[data-act="set-theme"]').forEach(b => b.setAttribute('aria-pressed', String(b === el))); toast(`Theme set to ${el.dataset.v}`, 'info'); };
ACT['pw-info'] = () => openModal('Change password', `<p>To change your password, call us at ${PHONE} or visit a branch. We'll verify your identity first.</p><p class="small muted">Northbridge will never ask for your password by email, text or phone.</p><button class="btn btn-primary" data-act="modal-close">OK</button>`);
ACT['dev-remove'] = el => { state.settings.devices = state.settings.devices.filter(d => d.id !== el.dataset.id); render(); toast('Device removed from trusted devices'); };
FORMS['set-profile'] = (f, fd) => { const v = fd.get('preferred').trim(); if (!v) { $('#sp-err').innerHTML = `<p class="err" role="alert">${icon('circle-alert')}Enter a preferred name.</p>`; icons(); return; } state.profile.preferred = v; state.profile.lang = fd.get('lang'); render(); toast('Profile saved'); };
FORMS['set-contact'] = (f, fd) => {
  const d = Object.fromEntries(fd), postal = d.postal.trim().toUpperCase().replace(/^([A-Z]\d[A-Z])\s?(\d[A-Z]\d)$/, '$1 $2');
  const err = !/^[^@\s]+@[^@\s]+\.[^@\s]+$/i.test(d.email.trim()) ? 'Enter a valid email address.' : !/^\(?\d{3}\)?[ -]?\d{3}[ -]?\d{4}$/.test(d.phone.trim()) ? 'Enter a 10-digit phone number, like (416) 555-0142.' : !d.address.trim() || !d.city.trim() ? 'Enter a street address and city.' : !/^[A-Z]\d[A-Z] \d[A-Z]\d$/.test(postal) ? 'Enter a Canadian postal code, like M5V 0Z0.' : '';
  if (err) { $('#sc-err').innerHTML = `<p class="err" role="alert">${icon('circle-alert')}${err}</p>`; icons(); return; }
  Object.assign(state.profile, { email: d.email.trim(), phone: d.phone.trim(), address: d.address.trim(), city: d.city.trim(), prov: d.prov, postal }); render(); toast('Contact details saved');
};
FORMS['set-alerts'] = (f, fd) => {
  const l = parseAmt(fd.get('largeAmt')), lo = parseAmt(fd.get('lowAmt'));
  if (isNaN(l) || isNaN(lo) || l <= 0 || lo < 0) { $('#sa-err').innerHTML = `<p class="err" role="alert">${icon('circle-alert')}Enter dollar amounts for both alerts.</p>`; icons(); return; }
  Object.assign(state.settings.alerts, { largeAmt: l, lowAmt: lo, channel: fd.get('channel') }); toast('Alert settings saved');
};
