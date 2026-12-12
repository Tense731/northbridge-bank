/* Northbridge International Bank — routes, preferences, events, start-up */
'use strict';
ROUTES = {
  home: { t: 'Personal banking', r: pHome, after: calcFx, search: 'Homepage: chequing, savings, cards, mortgages and international transfers' },
  chequing: { t: 'Chequing accounts', r: pChequing, search: 'Chequing accounts, monthly fees, Interac e-Transfer, debit card' },
  savings: { t: 'Savings accounts', r: pSavings, after: calcSavings, search: 'High-interest savings, TFSA savings, interest calculation, savings goals' },
  'credit-cards': { t: 'Credit cards', r: pCards, search: 'Cashback, travel rewards and low-rate credit cards, annual fees, interest' },
  mortgages: { t: 'Mortgages', r: pMortgages, after: () => { calcMortgage(); calcDown(); }, search: 'Fixed and variable mortgages, payment calculator, down payment, amortization' },
  loans: { t: 'Loans and lines of credit', r: pLoans, after: calcLoan, search: 'Personal loans, lines of credit, HELOC, repayment calculator' },
  investing: { t: 'Investing and retirement', r: pInvesting, search: 'TFSA, RRSP, FHSA, GICs, mutual funds, risk, retirement planning' },
  business: { t: 'Business banking', r: pBusiness, search: 'Business chequing, merchant services, business loans' },
  wealth: { t: 'Wealth management', r: pWealth, search: 'Financial advisor, managed portfolios, estate planning' },
  about: { t: 'About us', r: pAbout, search: 'About Northbridge International Bank, values, leadership' },
  careers: { t: 'Careers', r: pCareers, search: 'Jobs and careers' },
  contact: { t: 'Contact us', r: pContact, search: 'Phone, chat, secure message, mailing address' },
  help: { t: 'Help centre', r: pHelp, search: 'FAQ, support request, contact options' },
  'lost-card': { t: 'Lost or stolen card', r: pLost, search: 'Lost or stolen card, lock card' },
  fraud: { t: 'Fraud awareness', r: pFraud, search: 'Scams, phishing, fraud prevention' },
  'access-support': { t: 'Accessibility support', r: pAccessSupport, search: 'Accessibility services and support' },
  learn: { t: 'Financial education', r: pLearn, search: 'Articles about budgeting, saving, credit and investing' },
  article: { t: 'Article', r: pArticle },
  locator: { t: 'Branches and ATMs', r: pLocator, search: 'Branch and ATM locator, hours, locations' },
  compare: { t: 'Compare products', r: pCompare, search: 'Compare chequing, savings and credit cards' },
  rates: { t: 'Rates and fees', r: pRates, search: 'Interest rates, GIC rates, mortgage rates, service fees' },
  privacy: { t: 'Privacy policy', r: pPrivacy, search: 'Privacy policy' },
  terms: { t: 'Terms and conditions', r: pTerms, search: 'Terms and conditions' },
  accessibility: { t: 'Accessibility statement', r: pAccessibility, search: 'Accessibility statement, WCAG' },
  security: { t: 'Security centre', r: pSecurity, search: 'Online banking security, 2-step verification' },
  signin: { t: 'Sign in', r: pSignin, search: 'Sign in to online banking' },
  'open-account': { t: 'Open an account', r: pOpen, search: 'Open a new account application' },
  notfound: { t: 'Page not found', r: pNotFound },
  error: { t: 'Something went wrong', r: pError },
  dashboard: { t: 'Overview', r: aDash, auth: true, search: 'Account overview and balances' },
  accounts: { t: 'Account details', r: aAccount, auth: true },
  activity: { t: 'Transactions', r: aActivity, auth: true, search: 'Transaction history, search, filters, statements' },
  transfer: { t: 'Transfer', r: aTransfer, auth: true, search: 'Transfer between accounts' },
  bills: { t: 'Pay bills', r: aBills, auth: true, search: 'Bill payments and billers' },
  etransfer: { t: 'e-Transfer', r: aETransfer, auth: true, search: 'Send an Interac e-Transfer' },
  scheduled: { t: 'Scheduled payments', r: aScheduled, auth: true, search: 'Recurring and scheduled payments' },
  card: { t: 'Credit card', r: aCard, auth: true, search: 'Credit card balance, rewards, card lock' },
  insights: { t: 'Insights & budgets', r: aInsights, auth: true, search: 'Spending charts, budgets, savings goals' },
  tools: { t: 'Calculators', r: aTools, auth: true, after: toolsAfter, search: 'Mortgage, loan and savings calculators' },
  messages: { t: 'Secure messages', r: aMessages, auth: true, search: 'Secure message inbox' },
  support: { t: 'Help & support', r: aSupport, auth: true },
  settings: { t: 'Profile & settings', r: aSettings, auth: true, search: 'Profile, contact details, notifications, security, theme, accessibility' },
};

/* ---------- preferences (non-sensitive, browser only) ---------- */
const HOST_THEME = document.documentElement.getAttribute('data-theme');
function loadPrefs() { try { Object.assign(state.prefs, JSON.parse(localStorage.getItem('nib.prefs') || '{}')); } catch (e) { /* storage unavailable */ } }
function savePrefs() { try { localStorage.setItem('nib.prefs', JSON.stringify(state.prefs)); } catch (e) { /* storage unavailable */ } }
function applyPrefs() {
  const r = document.documentElement, p = state.prefs;
  if (p.theme === 'system') { HOST_THEME ? r.setAttribute('data-theme', HOST_THEME) : r.removeAttribute('data-theme'); } else r.setAttribute('data-theme', p.theme);
  r.classList.toggle('pref-lg', !!p.largeText); r.classList.toggle('pref-rm', !!p.reduceMotion); r.classList.toggle('pref-ul', !!p.underline);
}

/* ---------- session ---------- */
function signOut(msg) {
  state.session = null; state.flow = {}; closeModal(); go('signin');
  toast(msg || 'You have signed out.', 'info');
}
ACT.signout = () => signOut();
setInterval(() => {
  const s = state.session; if (!s) return;
  const el = $('#sess-elapsed');
  if (el) { const sec = Math.floor((Date.now() - s.start) / 1000); el.textContent = `${Math.floor(sec / 60)} min ${pad(sec % 60)} s`; }
  if (Date.now() - s.last > 15 * 60 * 1000) signOut('For your security, you were signed out after 15 minutes without activity.');
}, 1000);
['click', 'keydown'].forEach(ev => document.addEventListener(ev, () => { if (state.session) state.session.last = Date.now(); }, true));

/* ---------- event delegation ---------- */
document.addEventListener('click', e => {
  const g = e.target.closest('[data-go]');
  if (g) { e.preventDefault(); if ($('#modal-root').innerHTML) { $('#modal-root').innerHTML = ''; document.body.classList.remove('noscroll'); } go(g.dataset.go); return; }
  const a = e.target.closest('[data-act]');
  if (a && ACT[a.dataset.act]) { if (a.tagName === 'A') e.preventDefault(); ACT[a.dataset.act](a, e); return; }
  if (!e.target.closest('.pop, .nav-item')) closePops();
});
document.addEventListener('submit', e => {
  const f = e.target, fn = FORMS[f.dataset.form];
  e.preventDefault();
  if (fn) fn(f, new FormData(f));
});
['input', 'change'].forEach(ev => document.addEventListener(ev, e => {
  const el = e.target.closest('[data-in]'); if (!el) return;
  const fn = INPUT[el.dataset.in]; if (!fn) return;
  if (ev === 'change' && el.tagName === 'INPUT' && el.type !== 'checkbox' && el.type !== 'date') return;
  if (ev === 'input' && (el.type === 'checkbox' || el.tagName === 'SELECT')) return;
  fn(el, e);
}));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if ($('#modal-root').innerHTML) { closeModal(); return; }
    const open = $('.nav-item.open .nav-btn'); closePops(); if (open) open.focus();
    if (state.chat.open) { state.chat.open = false; renderChat(); $('.chat-fab').focus(); }
    const side = $('#side.open'); if (side) ACT['side-close']();
    return;
  }
  const btn = e.target.closest('.nav-btn[data-act="dd"]');
  if (btn && (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ')) {
    e.preventDefault(); const li = btn.closest('.nav-item'); closePops(); li.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); li.querySelector('.dd a').focus(); return;
  }
  const dd = e.target.closest('.dd');
  if (dd && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
    e.preventDefault(); const links = $$('a', dd), i = links.indexOf(document.activeElement);
    links[(i + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length].focus();
  }
  if (e.key === 'Tab') {
    const m = $('#modal-root .modal'); if (!m) return;
    const f = $$('button,a[href],input,select,textarea,[tabindex]:not([tabindex="-1"])', m).filter(x => !x.disabled && x.offsetParent !== null);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  }
});
document.addEventListener('focusout', e => {
  const li = e.target.closest('.nav-item.open');
  if (li && !li.contains(e.relatedTarget)) { li.classList.remove('open'); li.querySelector('.nav-btn').setAttribute('aria-expanded', 'false'); }
});
window.addEventListener('resize', () => { const m = $('#mast'); if (m) document.documentElement.style.setProperty('--mast-h', m.offsetHeight + 'px'); });

/* ---------- start ---------- */
(function start() {
  loadPrefs(); applyPrefs(); initData();
  const h = decodeURIComponent(location.hash.slice(1));
  if (h && ROUTES[h] && !ROUTES[h].auth) route = { name: h, param: null };
  else if (h.startsWith('article-') && ARTICLES.some(a => a.id === h.slice(8))) route = { name: 'article', param: h.slice(8) };
  render(); renderChat();
})();
