/* Northbridge International Bank — core helpers, data and state */
'use strict';
const BANK = 'Northbridge International Bank';
const CREDS = { user: 'james.aleksander01', pass: 'Nexa2y29a' };
const PHONE = '1-800-555-0199';
const PHONE_CARD = '1-800-555-0123';
const ADDRESS = ['350 Bay Street', 'Toronto, ON M5H 2S6', 'Canada'];
const NOW = new Date(); NOW.setHours(0, 0, 0, 0);

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const pad = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseISO = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const fdate = s => parseISO(s).toLocaleDateString('en-CA', { month: 'short', day: 'numeric', year: 'numeric' });
const fdateLong = d => d.toLocaleDateString('en-CA', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
const nowTime = () => new Date().toLocaleTimeString('en-CA', { hour: 'numeric', minute: '2-digit' });
const round2 = n => Math.round(n * 100) / 100;
const CAD = new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' });
const CAD0 = new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD', maximumFractionDigits: 0 });
const money = n => CAD.format(n);
const money0 = n => CAD0.format(n);
const pct = (n, d = 2) => `${Number(n).toFixed(d)}%`;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const icon = (n, cls = '') => `<i data-lucide="${n}" class="ic ${cls}" aria-hidden="true"></i>`;
const newRef = () => 'NB-' + Math.random().toString(36).slice(2, 8).toUpperCase();
const ILL = '';

function parseAmt(s) {
  s = String(s ?? '').replace(/[$,\s]/g, '');
  if (!/^\d+(\.\d{1,2})?$/.test(s)) return NaN;
  return Number(s);
}
function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/* ---------- Product catalogue ---------- */
const CHQ = [
  { id: 'essentials', name: 'Essentials Chequing', fee: 4.95, waive: 2000, tx: '15 debit transactions a month', extra: '$1.25 per extra transaction', perks: ['Unlimited Interac e-Transfers', 'Contactless debit card', 'Mobile cheque deposit'], who: 'Lighter everyday banking' },
  { id: 'everyday', name: 'Everyday Plus Chequing', fee: 11.95, waive: 4000, tx: 'Unlimited debit transactions', extra: 'None', perks: ['Unlimited Interac e-Transfers', 'One free international transfer a month', 'Overdraft protection available'], who: 'Most popular for households', popular: true },
  { id: 'premier', name: 'Premier Global Chequing', fee: 29.95, waive: 6000, tx: 'Unlimited debit transactions', extra: 'None', perks: ['Four free international transfers a month', 'Annual fee rebate on the Meridian Travel card', 'No Northbridge fee at partner ATMs abroad'], who: 'Frequent travel and money sent abroad' },
  { id: 'student', name: 'Student Chequing', fee: 0, waive: null, tx: 'Unlimited debit transactions', extra: 'None', perks: ['No monthly fee while enrolled', 'Unlimited Interac e-Transfers', 'Free first cheque book'], who: 'Full-time post-secondary students' },
];
const SAV = [
  { id: 'standard', name: 'Standard Savings', rate: 0.50, fee: 0, min: 0, perks: ['No minimum balance', 'Two free withdrawals a month', 'Link to any chequing account'] },
  { id: 'summit', name: 'Summit High-Interest Savings', rate: 3.10, fee: 0, min: 0, perks: ['Interest calculated daily, paid monthly', 'One free withdrawal a month', 'Savings goals in the app'], popular: true },
  { id: 'tfsa', name: 'TFSA Savings', rate: 2.85, fee: 0, min: 0, perks: ['Interest grows tax-free', 'Withdraw any time', 'Room returns the next calendar year'] },
  { id: 'usd', name: 'US Dollar Savings', rate: 1.25, fee: 0, min: 0, perks: ['Hold US dollars without converting', 'Move USD to and from chequing', 'Interest paid monthly in USD'] },
];
const CARDS = [
  { id: 'horizon', name: 'Horizon Cashback Card', art: 'cc-horizon', fee: 0, purchase: 20.99, cash: 22.99, rewards: '2% cash back on groceries and transit, 1% on everything else', welcome: '5% cash back on all purchases for the first 3 months, up to $2,000 spent', best: 'No annual fee', income: 'No minimum' },
  { id: 'meridian', name: 'Meridian Travel Rewards Card', art: 'cc-meridian', fee: 139, purchase: 20.99, cash: 22.99, rewards: '3 points per $1 on travel and dining, 1.5 points per $1 on everything else', welcome: '40,000 bonus points after $3,000 in purchases in 3 months', best: 'Travel and insurance', income: '$60,000 personal or $100,000 household' },
  { id: 'clearview', name: 'Clearview Low Rate Card', art: 'cc-clearview', fee: 29, purchase: 12.99, cash: 12.99, rewards: 'No rewards: a lower rate on balances you carry', welcome: '0% on balance transfers for 10 months (3% fee)', best: 'Carrying a balance', income: 'No minimum' },
];
const MORT = [
  { id: 'f5', term: '5-year fixed', rate: 4.69, type: 'Fixed' },
  { id: 'f3', term: '3-year fixed', rate: 4.89, type: 'Fixed' },
  { id: 'f1', term: '1-year fixed', rate: 5.79, type: 'Fixed' },
  { id: 'v5', term: '5-year variable', rate: 4.95, type: 'Variable' },
];
const GICS = [
  { term: '1-year non-redeemable', rate: 3.60, min: 500 }, { term: '2-year non-redeemable', rate: 3.45, min: 500 },
  { term: '3-year non-redeemable', rate: 3.40, min: 500 }, { term: '5-year non-redeemable', rate: 3.50, min: 500 },
  { term: '1-year cashable (after 30 days)', rate: 2.90, min: 1000 },
];
const LOANS = { personal: 8.99, loc: 9.45, secured: 7.20 };
const FX = { USD: [0.7180, 'US dollar'], EUR: [0.6610, 'Euro'], GBP: [0.5520, 'British pound'], INR: [60.12, 'Indian rupee'], PHP: [41.25, 'Philippine peso'], CNY: [5.18, 'Chinese yuan'], MXN: [13.42, 'Mexican peso'], NGN: [1110.5, 'Nigerian naira'] };
const PROVINCES = [['AB','Alberta'],['BC','British Columbia'],['MB','Manitoba'],['NB','New Brunswick'],['NL','Newfoundland and Labrador'],['NS','Nova Scotia'],['NT','Northwest Territories'],['NU','Nunavut'],['ON','Ontario'],['PE','Prince Edward Island'],['QC','Quebec'],['SK','Saskatchewan'],['YT','Yukon']];

/* ---------- Calculators ---------- */
function mortgageCalc(P, ratePct, years, freq) {
  const r = ratePct / 100;
  const perYear = { monthly: 12, biweekly: 26, weekly: 52, accbi: 26, accwk: 52 }[freq];
  const i = Math.pow(1 + r / 2, 2 / perYear) - 1; // Canadian: compounded semi-annually
  let pmt, n;
  if (freq === 'accbi' || freq === 'accwk') {
    const im = Math.pow(1 + r / 2, 2 / 12) - 1, nm = years * 12;
    const m = im === 0 ? P / nm : P * im / (1 - Math.pow(1 + im, -nm));
    pmt = freq === 'accbi' ? m / 2 : m / 4;
    n = i === 0 ? Math.ceil(P / pmt) : Math.ceil(-Math.log(1 - P * i / pmt) / Math.log(1 + i));
  } else {
    n = years * perYear;
    pmt = i === 0 ? P / n : P * i / (1 - Math.pow(1 + i, -n));
  }
  const balAfter = k => i === 0 ? Math.max(0, P - pmt * k) : Math.max(0, P * Math.pow(1 + i, k) - pmt * (Math.pow(1 + i, k) - 1) / i);
  const yearly = []; for (let y = 0; y <= Math.ceil(n / perYear); y++) yearly.push(balAfter(y * perYear));
  return { pmt, n, perYear, totalInterest: pmt * n - P, yearsActual: n / perYear, yearly, termInterest: pmt * Math.min(n, 5 * perYear) - (P - balAfter(Math.min(n, 5 * perYear))) };
}
function minDown(price) { if (price >= 1500000) return price * 0.2; return 0.05 * Math.min(price, 500000) + 0.10 * Math.max(0, price - 500000); }
function insuranceRate(ltv) { if (ltv <= 0.80) return 0; if (ltv <= 0.85) return 0.028; if (ltv <= 0.90) return 0.031; return 0.04; }
function loanCalc(P, ratePct, months) {
  const i = ratePct / 100 / 12;
  const pmt = i === 0 ? P / months : P * i / (1 - Math.pow(1 + i, -months));
  return { pmt, total: pmt * months, interest: pmt * months - P };
}
function savingsCalc(initial, monthly, ratePct, years) {
  const i = ratePct / 100 / 12; let b = initial; const pts = [b];
  for (let m = 1; m <= years * 12; m++) { b = b * (1 + i) + monthly; if (m % 12 === 0) pts.push(b); }
  const contributed = initial + monthly * years * 12;
  return { fv: b, contributed, interest: b - contributed, pts };
}

/* ---------- Customer data ---------- */
let SEQ = 0;
const MERCHANTS = [
  ['Fresh Harvest Market', 'Groceries', 24, 142], ['Greenleaf Grocers', 'Groceries', 18, 96], ['Café Laurier', 'Dining', 5, 18],
  ['Spice Route Kitchen', 'Dining', 28, 82], ['Harbour Noodle Bar', 'Dining', 16, 48], ['CityLink Transit', 'Transport', 3.35, 3.35],
  ['Northway Fuel', 'Transport', 42, 78], ['Birchwood Outfitters', 'Shopping', 35, 168], ['Pixel & Co. Electronics', 'Shopping', 22, 210],
  ['Starlight Cinemas', 'Entertainment', 14, 38], ['StreamBox Media', 'Entertainment', 16.99, 16.99], ['Wellspring Pharmacy', 'Health', 9, 58],
  ['Maplegate Books', 'Shopping', 12, 46], ['Skyway Rides', 'Transport', 11, 34],
];
const DEBIT_MERCHANTS = [['Fresh Harvest Market', 'Groceries', 20, 88], ['Northbridge ATM withdrawal', 'Cash', 40, 100], ['Lakeside Bakery', 'Dining', 6, 24], ['Corner Hardware Co.', 'Shopping', 14, 62]];

function genTxs() {
  const r = rng(20261024);
  const pick = a => a[Math.floor(r() * a.length)];
  const amt = (a, b) => a === b ? a : Math.round((a + r() * (b - a)) * 100) / 100;
  const rref = () => 'NB-' + Math.floor(r() * 1e8).toString(36).toUpperCase().padStart(6, '0');
  const out = [];
  const add = (d, acct, desc, cat, amount, o = {}) => out.push({ id: 't' + (++SEQ), seq: SEQ, date: iso(d), acct, desc, cat, amount: round2(amount), pending: !!o.pending, ref: o.ref || rref(), channel: o.channel || 'Card purchase' });
  for (let k = 150; k >= 0; k--) {
    const d = addDays(NOW, -k), dom = d.getDate();
    if (dom === 1) add(d, 'chq', 'Rent — Harbourfront Residences', 'Housing', -1850, { channel: 'Pre-authorized debit' });
    if (dom === 1 || dom === 15) add(d, 'chq', 'Payroll deposit — Lakeview Analytics Inc.', 'Income', 2450, { channel: 'Direct deposit' });
    if (dom === 5) add(d, 'chq', 'Polaris Mobile', 'Utilities', -65.54, { channel: 'Bill payment' });
    if (dom === 8) add(d, 'chq', 'Lakeshore Hydro', 'Utilities', -amt(78, 118), { channel: 'Bill payment' });
    if (dom === 12) add(d, 'chq', 'Brightwave Internet', 'Utilities', -79.10, { channel: 'Bill payment' });
    if (dom === 16) { const ref = rref(); add(d, 'chq', 'Transfer to Summit Savings •••• 0193', 'Transfer', -500, { channel: 'Internal transfer', ref }); add(d, 'sav', 'Transfer from Everyday Plus •••• 8821', 'Transfer', 500, { channel: 'Internal transfer', ref }); }
    if (dom === 20) { const p = amt(1500, 1900), ref = rref(); add(d, 'chq', 'Payment — Horizon Cashback Card', 'Payments', -p, { channel: 'Card payment', ref }); add(d, 'cc', 'Payment received — thank you', 'Payments', p, { channel: 'Card payment', ref }); }
    if (dom === 28) { add(d, 'sav', 'Interest paid', 'Interest', amt(44, 52), { channel: 'Interest' }); add(d, 'tfsa', 'Interest paid', 'Interest', amt(27, 31), { channel: 'Interest' }); }
    const n = r() < 0.3 ? 0 : (r() < 0.72 ? 1 : 2);
    for (let j = 0; j < n; j++) { const m = pick(MERCHANTS); add(d, 'cc', m[0], m[1], -amt(m[2], m[3]), { pending: k < 2 }); }
    if (r() < 0.3) { const m = pick(DEBIT_MERCHANTS); add(d, 'chq', m[0], m[1], -amt(m[2], m[3]), { channel: m[1] === 'Cash' ? 'ATM' : 'Debit purchase' }); }
  }
  return out;
}

const state = {
  session: null,
  accounts: [
    { id: 'chq', type: 'chequing', name: 'Everyday Plus Chequing', short: 'Everyday Plus', number: '00412-7731-0048821', balance: 206842.19, icon: 'wallet' },
    { id: 'sav', type: 'savings', name: 'Summit High-Interest Savings', short: 'Summit Savings', number: '00412-7731-5520193', balance: 108940.12, rate: 3.10, icon: 'piggy-bank' },
    { id: 'tfsa', type: 'savings', name: 'TFSA Savings', short: 'TFSA Savings', number: '00412-7731-8810457', balance: 45500.00, rate: 2.85, icon: 'landmark' },
    { id: 'cc', type: 'credit', name: 'Horizon Cashback Card', short: 'Horizon Card', number: '4520-0000-0000-3916', balance: 3684.67, limit: 8000, icon: 'credit-card' },
  ],
  txs: [],
  receipts: {},
  billers: [
    { id: 'b1', name: 'Lakeshore Hydro', cat: 'Utilities', acctNo: '••••8812' },
    { id: 'b2', name: 'Polaris Mobile', cat: 'Utilities', acctNo: '••••4410' },
    { id: 'b3', name: 'Brightwave Internet', cat: 'Utilities', acctNo: '••••0937' },
    { id: 'b4', name: 'City of Harbourview — Property Tax', cat: 'Housing', acctNo: '••••2205' },
  ],
  billPays: [],
  etransfers: [
    { ref: 'NB-K2P8QX', date: iso(addDays(NOW, -9)), name: 'Priya Shah', email: 'priya.shah@example.com', amount: 60, from: 'chq', status: 'Deposited' },
  ],
  contacts: [{ name: 'Priya Shah', email: 'priya.shah@example.com' }, { name: 'Marcus Chen', email: 'marcus.chen@example.com' }, { name: 'Élodie Tremblay', email: 'elodie.tremblay@example.com' }],
  schedules: [
    { id: 's1', kind: 'transfer', from: 'chq', to: 'sav', amount: 500, freq: 'monthly', start: iso(new Date(NOW.getFullYear(), NOW.getMonth() + (NOW.getDate() >= 16 ? 1 : 0), 16)), memo: 'Savings top-up' },
    { id: 's2', kind: 'bill', from: 'chq', biller: 'b2', amount: 65.54, freq: 'monthly', start: iso(new Date(NOW.getFullYear(), NOW.getMonth() + (NOW.getDate() >= 5 ? 1 : 0), 5)), memo: '' },
  ],
  budgets: [{ cat: 'Groceries', limit: 650 }, { cat: 'Dining', limit: 320 }, { cat: 'Shopping', limit: 300 }, { cat: 'Transport', limit: 220 }, { cat: 'Entertainment', limit: 90 }],
  goals: [
    { id: 'g1', name: 'Emergency fund', target: 15000, saved: 9200, due: '2027-06-30' },
    { id: 'g2', name: 'Lisbon trip', target: 4000, saved: 1350, due: '2027-05-01' },
    { id: 'g3', name: 'Home down payment', target: 60000, saved: 18500, due: '2029-09-01' },
  ],
  card: { locked: false, points: 12480, travelNotice: false },
  notifs: [
    { id: 'n1', title: 'Statement ready', body: 'Your Horizon Cashback Card statement is ready to view.', time: '2 days ago', read: false },
    { id: 'n2', title: 'Payroll deposit received', body: '$2,450.00 was deposited to Everyday Plus Chequing.', time: '9 days ago', read: false },
    { id: 'n3', title: 'Security reminder', body: 'Northbridge will never ask for your password by text or email.', time: '2 weeks ago', read: true },
  ],
  threads: [
    { id: 'th1', subject: 'Question about my e-Transfer limit', unread: true, msgs: [
      { from: 'me', text: 'Hi, can I raise my daily e-Transfer limit for a rent payment next month?', time: 'Oct 2' },
      { from: 'bank', text: 'Hello James, thanks for writing. The limit is $3,000 per e-Transfer. We can raise it once we have verified your identity. Reply here or call us to get started.\n\n— Northbridge Support', time: 'Oct 3' }] },
    { id: 'th2', subject: 'Travel notice for Portugal', unread: false, msgs: [
      { from: 'me', text: 'I will be in Lisbon in May. Do I need to tell you before I travel?', time: 'Sep 14' },
      { from: 'bank', text: 'You can turn on a travel notice from Credit card → Card controls. We will keep your card working while you are away.\n\n— Northbridge Support', time: 'Sep 15' }] },
  ],
  profile: { first: 'James', last: 'Aleksander', preferred: 'James', email: ' lucasbenito949@gmail.com', phone: '(416) 555-0142', address: '88 Harbourview Crescent, Unit 1204', city: 'Toronto', prov: 'ON', postal: 'M5V 0Z0', since: '2019', lang: 'English' },
  settings: {
    comms: { estatements: true, paper: false, offers: false, research: true },
    alerts: { large: true, largeAmt: 500, low: true, lowAmt: 250, etr: true, bills: true, card: true, channel: 'push' },
    twoStep: true,
    devices: [{ id: 'd1', name: 'This browser', where: 'Toronto, ON (approximate)', last: 'Now' }, { id: 'd2', name: 'Pixel phone · Northbridge app', where: 'Toronto, ON', last: 'Yesterday' }, { id: 'd3', name: 'Work laptop · Chrome', where: 'Mississauga, ON', last: '12 days ago' }],
  },
  prefs: { theme: 'system', largeText: false, reduceMotion: false, underline: false },
  ui: { act: { q: '', from: '', to: '', acct: 'all', type: 'all', cat: 'all', sort: 'date-desc', shown: 20 }, faqQ: '', faqCat: 'All', artQ: '', artCat: 'All', loc: { q: '', type: 'all', sel: 'l1' }, cmpType: 'chequing', cmpSel: { chequing: ['essentials', 'everyday', 'premier'], savings: ['standard', 'summit', 'tfsa'], cards: ['horizon', 'meridian', 'clearview'] }, jobTeam: 'All', toolTab: 'mortgage', setTab: 'profile', dashLoaded: false, thread: 'th1' },
  flow: {},
  chat: { open: false, msgs: [{ from: 'bot', text: 'Hi, I am the Northbridge assistant. Ask me about balances, e-Transfers, lost cards, mortgages or branch hours.' }] },
};

const A = id => state.accounts.find(a => a.id === id);
const last4 = a => a.number.replace(/\D/g, '').slice(-4);
const mask = a => '•••• ' + last4(a);
const acctLabel = a => `${a.name} (${mask(a)})`;
const depositAccts = () => state.accounts.filter(a => a.type !== 'credit');
const sortTxs = () => state.txs.sort((a, b) => b.date.localeCompare(a.date) || b.seq - a.seq);
function computeRunning() {
  const bal = {}; state.accounts.forEach(a => bal[a.id] = a.balance);
  for (const t of state.txs) { t.bal = round2(bal[t.acct]); bal[t.acct] += A(t.acct).type === 'credit' ? t.amount : -t.amount; }
}
function postTx(acct, desc, cat, amount, o = {}) {
  const a = A(acct);
  const t = { id: 't' + (++SEQ), seq: SEQ, date: o.date || iso(NOW), acct, desc, cat, amount: round2(amount), pending: !!o.pending, ref: o.ref || newRef(), channel: o.channel || 'Online banking', fresh: true };
  a.balance = round2(a.type === 'credit' ? a.balance - amount : a.balance + amount);
  state.txs.push(t); sortTxs(); computeRunning(); return t;
}
function notify(title, body) { state.notifs.unshift({ id: 'n' + Date.now() + Math.random(), title, body, time: 'Just now', read: false }); if (typeof renderNotifs === 'function') renderNotifs(); }

/* money movement */
function doTransfer(from, to, amount, memo) {
  const ref = newRef(), f = A(from), t = A(to), toCard = t.type === 'credit';
  postTx(from, toCard ? `Payment — ${t.name}` : `Transfer to ${t.short} ${mask(t)}`, toCard ? 'Payments' : 'Transfer', -amount, { ref, channel: toCard ? 'Card payment' : 'Internal transfer' });
  postTx(to, toCard ? 'Payment received — thank you' : `Transfer from ${f.short} ${mask(f)}`, toCard ? 'Payments' : 'Transfer', amount, { ref, channel: toCard ? 'Card payment' : 'Internal transfer' });
  const rc = { ref, date: iso(NOW), time: nowTime(), type: toCard ? 'Credit card payment' : 'Internal transfer', amount, from: acctLabel(f), to: acctLabel(t), status: 'Completed', memo };
  state.receipts[ref] = rc;
  notify(toCard ? 'Card payment made' : 'Transfer complete', `${money(amount)} moved from ${f.short} to ${t.short}.`);
  return rc;
}
function doBill(billerId, from, amount, date) {
  const b = state.billers.find(x => x.id === billerId), f = A(from), ref = newRef(), future = date > iso(NOW);
  if (future) state.schedules.push({ id: 's' + Date.now(), kind: 'bill', from, biller: billerId, amount, freq: 'once', start: date, memo: 'One-time bill payment' });
  else postTx(from, b.name, b.cat, -amount, { ref, channel: 'Bill payment' });
  const status = future ? 'Scheduled' : 'Paid';
  state.billPays.unshift({ ref, date, biller: b.name, from, amount, status });
  const rc = { ref, date, time: nowTime(), type: 'Bill payment', amount, from: acctLabel(f), to: `${b.name} (${b.acctNo})`, status };
  state.receipts[ref] = rc;
  notify(future ? 'Bill payment scheduled' : 'Bill paid', `${money(amount)} to ${b.name}${future ? ' on ' + fdate(date) : ''}.`);
  return rc;
}
function doETransfer(d) {
  const ref = newRef(), f = A(d.from);
  postTx(d.from, `Interac e-Transfer to ${d.name}`, 'e-Transfer', -d.amount, { ref, channel: 'Interac e-Transfer' });
  state.etransfers.unshift({ ref, date: iso(NOW), name: d.name, email: d.email, amount: d.amount, from: d.from, status: 'Sent' });
  if (!state.contacts.some(c => c.email.toLowerCase() === d.email.toLowerCase())) state.contacts.push({ name: d.name, email: d.email });
  const rc = { ref, date: iso(NOW), time: nowTime(), type: 'Interac e-Transfer', amount: d.amount, from: acctLabel(f), to: `${d.name} <${d.email}>`, status: 'Sent', memo: d.msg };
  state.receipts[ref] = rc;
  notify('e-Transfer sent', `${money(d.amount)} to ${d.name}.`);
  return rc;
}
function nextDates(s, n = 3) {
  let d = parseISO(s.start); const out = [];
  if (s.freq === 'once') return d >= NOW ? [iso(d)] : [];
  let guard = 0;
  while (out.length < n && guard++ < 500) {
    if (d >= NOW) out.push(iso(d));
    if (s.freq === 'weekly') d = addDays(d, 7); else if (s.freq === 'biweekly') d = addDays(d, 14); else d = new Date(d.getFullYear(), d.getMonth() + 1, d.getDate());
  }
  return out;
}
const FREQ = { once: 'One time', weekly: 'Weekly', biweekly: 'Every 2 weeks', monthly: 'Monthly' };

/* analytics */
const NON_SPEND = ['Transfer', 'Payments', 'Rewards'];
const isSpend = t => t.amount < 0 && !NON_SPEND.includes(t.cat);
const isIncome = t => t.amount > 0 && ['Income', 'Interest', 'e-Transfer received'].includes(t.cat);
function lastMonths(n) {
  const out = [];
  for (let k = n - 1; k >= 0; k--) { const m = new Date(NOW.getFullYear(), NOW.getMonth() - k, 1); out.push({ key: `${m.getFullYear()}-${pad(m.getMonth() + 1)}`, label: m.toLocaleDateString('en-CA', { month: 'short' }), long: m.toLocaleDateString('en-CA', { month: 'long', year: 'numeric' }) }); }
  return out;
}
const thisMonth = () => iso(NOW).slice(0, 7);
function spendByCat(monthKey) {
  const m = {}; state.txs.filter(t => isSpend(t) && t.date.startsWith(monthKey)).forEach(t => m[t.cat] = (m[t.cat] || 0) - t.amount);
  return Object.entries(m).map(([cat, v]) => ({ cat, value: round2(v) })).sort((a, b) => b.value - a.value);
}
const CAT_COLOR = { Housing: 'var(--c2)', Groceries: 'var(--c1)', Dining: 'var(--c4)', Transport: 'var(--c3)', Shopping: 'var(--c5)', Utilities: 'var(--c8)', Entertainment: 'var(--c6)', Health: 'var(--c7)', 'e-Transfer': 'var(--c3)', Cash: 'var(--c8)', Other: 'var(--c8)' };
const catColor = c => CAT_COLOR[c] || 'var(--c8)';

function initData() {
  state.txs = genTxs(); sortTxs(); computeRunning();
  state.billPays = state.txs.filter(t => t.channel === 'Bill payment').slice(0, 8).map(t => ({ ref: t.ref, date: t.date, biller: t.desc, from: t.acct, amount: -t.amount, status: 'Paid' }));
}
