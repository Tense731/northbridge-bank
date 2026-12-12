/* Northbridge International Bank — public content, sign-in, account opening, support */
'use strict';
const ARTICLES = [
  { id: 'budget-50-30-20', title: 'The 50/30/20 budget, explained', cat: 'Budgeting', mins: 5, icon: 'chart-pie', summary: 'A simple way to divide your take-home pay between needs, wants and savings.', body: ['The 50/30/20 rule splits your after-tax income into three parts: 50% for needs, 30% for wants and 20% for savings and debt repayment.', 'Needs include rent or mortgage payments, groceries, utilities, transit and minimum debt payments. Wants are everything you could live without, like dining out and streaming services.', 'In high-cost cities like Toronto or Vancouver, housing alone can take more than half of your income. Treat the percentages as a starting point and adjust them.', 'Try the budgets tool in online banking to set limits for each category and watch your progress through the month.'] },
  { id: 'tfsa-vs-rrsp', title: 'TFSA or RRSP: which should you use first?', cat: 'Investing', mins: 7, icon: 'scale', summary: 'Compare tax treatment, flexibility and how your income today affects the choice.', body: ['Both accounts help your investments grow without yearly tax, but they work differently.', 'RRSP contributions reduce your taxable income now, and withdrawals are taxed later. They often make the most sense when your income today is higher than you expect it to be in retirement.', 'TFSA contributions are made with after-tax money, but withdrawals are tax-free and you get the room back the next calendar year. That flexibility makes TFSAs useful for medium-term goals as well as retirement.', 'Many people use both. Speak with a qualified adviser about your situation.'] },
  { id: 'fhsa-guide', title: 'How the First Home Savings Account works', cat: 'Home buying', mins: 6, icon: 'house', summary: 'Contribute up to $8,000 a year, deduct it from your income and withdraw tax-free for your first home.', body: ['The FHSA combines features of the RRSP and TFSA. Contributions are tax-deductible, and qualifying withdrawals to buy a first home are tax-free.', 'You can contribute up to $8,000 a year, to a lifetime maximum of $40,000. Up to $8,000 of unused room can carry forward to the next year.', 'If you do not buy a home, you can generally transfer the savings to your RRSP without affecting your RRSP room.', 'Check the Canada Revenue Agency for current eligibility rules.'] },
  { id: 'credit-score', title: 'Five habits that build your credit score', cat: 'Credit', mins: 4, icon: 'gauge', summary: 'Payment history and how much of your limit you use matter most.', body: ['In Canada, credit scores from the two major credit bureaus range from 300 to 900.', 'Pay every bill on time. Payment history is the biggest factor in most scores.', 'Keep your balance below about 30% of your credit limit.', 'Avoid applying for lots of new credit at once, keep older accounts open, and check your credit report for errors once a year. Reports are free from both bureaus.'] },
  { id: 'sending-money-abroad', title: 'Sending money abroad without surprises', cat: 'International', mins: 5, icon: 'globe', summary: 'Understand exchange rate margins, transfer fees and delivery times.', body: ['The total cost of an international transfer has two parts: the transfer fee and the exchange rate margin, which is the gap between the mid-market rate and the rate you get.', 'Always compare the amount your recipient will receive, not just the fee.', 'Double-check the recipient\'s name, account number and bank code. Transfers sent to the wrong account can be hard to recover.', 'Never send money to someone you have only met online, and be wary of anyone who pressures you to pay quickly.'] },
  { id: 'emergency-fund', title: 'How big should your emergency fund be?', cat: 'Saving', mins: 4, icon: 'life-buoy', summary: 'Aim for three to six months of essential expenses, and keep it easy to reach.', body: ['An emergency fund covers unexpected costs like a job loss, a car repair or a dental bill, without relying on credit.', 'A common target is three to six months of essential expenses. If your income is irregular, aim higher.', 'Keep the fund in a high-interest savings account so it earns interest but stays easy to withdraw.', 'Start small: an automatic transfer of $50 per payday adds up to $1,300 a year.'] },
  { id: 'retirement-start', title: 'Retirement planning in your 30s and 40s', cat: 'Retirement', mins: 8, icon: 'sunset', summary: 'Use time and compounding: small, steady contributions make the biggest difference.', body: ['Government benefits like the Canada Pension Plan (or Quebec Pension Plan) and Old Age Security cover part of retirement income, but most people need personal savings too.', 'Start by estimating what you will spend in retirement, then work backwards to a monthly savings target.', 'Use workplace pension matching first, since it is effectively free money.', 'Review your plan every year and when your life changes, such as a new job, a new child or a move.'] },
  { id: 'spot-phishing', title: 'How to spot a phishing message', cat: 'Security', mins: 3, icon: 'shield-alert', summary: 'Urgency, unexpected links and requests for codes are the biggest warning signs.', body: ['Phishing messages pretend to come from a trusted organisation to trick you into sharing personal information.', 'Warning signs include urgent threats ("your account will be closed"), links that don\'t match the real website, spelling mistakes and requests for passwords or one-time codes.', 'Real banks will never ask you to share a one-time passcode with anyone, including bank staff.', 'If in doubt, don\'t click. Go to the bank\'s website by typing the address yourself, or call the number on the back of your card.'] },
];
const FAQS = [
  { cat: 'Accounts', q: 'How do I open a chequing account?', a: 'Choose Open an Account, pick a product and complete the short application. It takes about two minutes.' },
  { cat: 'Online banking', q: 'How do I sign in?', a: 'Choose Sign in at the top of any page and enter your username and password. If you have forgotten them, use the links under the sign-in form.' },
  { cat: 'Online banking', q: 'How do I send an Interac e-Transfer?', a: 'Sign in, open Move money and choose e-Transfer. Enter the recipient\'s name and email, pick an account and amount, then review and send.' },
  { cat: 'Online banking', q: 'Can I schedule recurring payments?', a: 'Yes. Under Move money → Scheduled, you can create weekly, every-two-weeks or monthly transfers and bill payments, and edit or cancel them at any time.' },
  { cat: 'Cards', q: 'What should I do if my card is lost or stolen?', a: 'Lock the card right away in online banking under Credit card → Card controls, then report it. See the Lost or stolen card page for full steps.' },
  { cat: 'Cards', q: 'When is my credit card payment due?', a: 'Your payment due date appears on your statement and in the credit card dashboard. Paying the full statement balance by the due date avoids interest on purchases.' },
  { cat: 'Savings', q: 'How is savings interest calculated?', a: 'Interest is calculated daily on your closing balance and paid monthly. Rates are subject to change.' },
  { cat: 'Mortgages', q: 'What is the minimum down payment in Canada?', a: '5% of the first $500,000 and 10% of the portion between $500,000 and $1.5 million. Homes priced at $1.5 million or more need at least 20% down.' },
  { cat: 'Security', q: 'Will Northbridge ever ask for my password?', a: 'No. We will never ask for your password, PIN or one-time code by phone, email or text. Treat any such request as a scam.' },
  { cat: 'Security', q: 'What is saved in my browser?', a: 'Only display preferences such as theme and text size, and your username if you ask us to remember it. Passwords are never saved.' },
  { cat: 'Accessibility', q: 'Can I make the text larger?', a: 'Yes. Sign in and go to Profile & settings → Accessibility to turn on larger text, reduced motion or underlined links.' },
];
const LOCATIONS = [
  { id: 'l1', name: 'Toronto Financial District', type: 'Branch + ATM', city: 'Toronto', prov: 'ON', addr: '200 Harbour Square', hours: 'Mon–Fri 9:30–5:00 · Sat 9:00–2:00', services: ['Advice', 'Safe deposit boxes', 'Foreign currency'], x: 66, y: 72 },
  { id: 'l2', name: 'Toronto Yorkville', type: 'Branch + ATM', city: 'Toronto', prov: 'ON', addr: '45 Hazelwood Avenue', hours: 'Mon–Fri 9:30–5:00', services: ['Advice', 'Wealth'], x: 64, y: 69 },
  { id: 'l3', name: 'Ottawa Centretown', type: 'Branch + ATM', city: 'Ottawa', prov: 'ON', addr: '310 Rideau Lane', hours: 'Mon–Fri 9:30–5:00 · Sat 9:00–1:00', services: ['Advice', 'Business'], x: 70, y: 64 },
  { id: 'l4', name: 'Montréal Vieux-Port', type: 'Branch + ATM', city: 'Montréal', prov: 'QC', addr: '88 rue des Quais (exemple)', hours: 'Mon–Fri 9:30–5:00', services: ['Advice', 'French and English service'], x: 74, y: 62 },
  { id: 'l5', name: 'Halifax Waterfront', type: 'Branch', city: 'Halifax', prov: 'NS', addr: '17 Lower Pier Road', hours: 'Mon–Fri 10:00–4:30', services: ['Advice'], x: 86, y: 62 },
  { id: 'l6', name: 'Winnipeg Exchange', type: 'ATM', city: 'Winnipeg', prov: 'MB', addr: '9 Market Lane', hours: 'ATM open 24 hours', services: ['Deposits', 'Withdrawals'], x: 46, y: 62 },
  { id: 'l7', name: 'Calgary Beltline', type: 'Branch + ATM', city: 'Calgary', prov: 'AB', addr: '1220 Stampede Way', hours: 'Mon–Fri 9:30–5:00 · Sat 9:00–2:00', services: ['Advice', 'Business'], x: 26, y: 62 },
  { id: 'l8', name: 'Edmonton Oliver', type: 'ATM', city: 'Edmonton', prov: 'AB', addr: '50 Ravine Drive', hours: 'ATM open 24 hours', services: ['Deposits', 'Withdrawals'], x: 27, y: 55 },
  { id: 'l9', name: 'Vancouver Coal Harbour', type: 'Branch + ATM', city: 'Vancouver', prov: 'BC', addr: '600 Seawall Place', hours: 'Mon–Fri 9:30–5:00 · Sat 9:00–2:00', services: ['Advice', 'Foreign currency', 'Wealth'], x: 12, y: 64 },
  { id: 'l10', name: 'Victoria Inner Harbour', type: 'ATM', city: 'Victoria', prov: 'BC', addr: '3 Wharf Steps', hours: 'ATM open 24 hours', services: ['Withdrawals'], x: 11, y: 69 },
];
const JOBS = [
  { id: 'j1', title: 'Senior Front-End Engineer, Digital Banking', team: 'Technology', where: 'Toronto, ON · Hybrid' },
  { id: 'j2', title: 'Accessibility Specialist', team: 'Technology', where: 'Remote (Canada)' },
  { id: 'j3', title: 'Financial Advisor', team: 'Branches', where: 'Vancouver, BC' },
  { id: 'j4', title: 'Branch Manager', team: 'Branches', where: 'Halifax, NS' },
  { id: 'j5', title: 'Fraud Analyst', team: 'Risk', where: 'Montréal, QC · Bilingual' },
  { id: 'j6', title: 'Mortgage Specialist', team: 'Lending', where: 'Calgary, AB' },
];

/* ---------- Business & wealth ---------- */
function pBusiness() {
  return `${pageHero('Business Banking', 'Business banking', 'Accounts, cards, payments and lending for Canadian small businesses and growing companies.')}
  <section class="band"><div class="wrap grid g3">${[['briefcase', 'Business chequing', 'Plans from $6/month with bundled transactions, e-Transfers and multi-user access.'], ['store', 'Merchant services', 'Accept debit, credit and contactless payments in store and online, with next-day deposits.'], ['credit-card', 'Business credit cards', 'Separate business spending, set employee limits and earn cash back on fuel and office supplies.'], ['landmark', 'Business loans', 'Term loans and lines of credit for equipment, inventory and expansion, from $10,000.'], ['globe', 'Trade and foreign exchange', 'Pay international suppliers and hold USD, EUR and GBP balances.'], ['users', 'Payroll and payments', 'Pay employees and suppliers by direct deposit or bulk e-Transfer.']].map(([ic, t, d]) => `<div class="card"><span class="feature-ic">${icon(ic)}</span><h3>${t}</h3><p class="small muted">${d}</p></div>`).join('')}</div></section>
  <section class="band band-alt"><div class="wrap grid g2" style="align-items:start"><div class="prose"><h2>Talk to a business advisor</h2><p>Tell us about your business and an advisor will call you back within one business day.</p>${photo('business-tablet-payment.jpg', 'A shop owner taking a tablet payment from a customer at the counter')}</div><div class="card card-raised">${leadForm('biz')}</div></div></section>`;
}
function pWealth() {
  const port = [['Conservative', 20, 80], ['Balanced', 55, 45], ['Growth', 80, 20]];
  return `${pageHero('Wealth Management', 'Wealth management', 'Personal advice, managed portfolios and estate planning for families in Canada and abroad.')}
  <section class="band"><div class="wrap grid g3">${[['user-round', 'Dedicated advisor', 'One advisor who knows your goals, family and cross-border situation.'], ['chart-line', 'Managed portfolios', 'Diversified portfolios rebalanced automatically to match your risk profile.'], ['scroll-text', 'Estate and tax planning', 'Work with specialists on wills, trusts and tax-efficient withdrawals.']].map(([ic, t, d]) => `<div class="card"><span class="feature-ic">${icon(ic)}</span><h3>${t}</h3><p class="small muted">${d}</p></div>`).join('')}</div></section>
  <section class="band band-alt"><div class="wrap">${secHead('Portfolios', 'Managed portfolio mixes', 'Example asset allocations. Not a recommendation.')}<div class="grid g3">${port.map(([n, eq, fi]) => `<div class="card"><h3>${n}</h3><div class="bar" style="height:14px"><span style="width:${eq}%;background:var(--c1)"></span></div><div class="legend"><span><i style="background:var(--c1)"></i>Equities ${eq}%</span><span><i style="background:var(--surface-2)"></i>Fixed income ${fi}%</span></div></div>`).join('')}</div></div></section>
  <section class="band"><div class="wrap grid g2" style="align-items:start"><div class="prose"><h2>Book a meeting</h2><p>Tell us a little about your goals and an advisor will contact you to book a time.</p><p class="disclaimer">Investments are not guaranteed and may lose value.</p>${photo('wealth-advisor.jpg', 'An advisor and a client reviewing documents together at a table')}</div><div class="card card-raised">${leadForm('wealth')}</div></div></section>`;
}
function leadForm(kind) {
  const f = state.flow['lead-' + kind] || { d: {}, err: {} };
  if (f.done) return `<div class="notice notice-good">${icon('circle-check')}<span><strong>Request received.</strong> Reference ${f.done}. An advisor will contact you within one business day.</span></div><button class="btn btn-secondary" data-act="lead-reset" data-kind="${kind}">Send another request</button>`;
  return `<form class="form" data-form="lead" data-kind="${kind}" novalidate>  ${field({ id: kind + '-name', name: 'name', label: 'Your name', value: f.d.name || '', err: f.err.name, attrs: 'autocomplete="off"' })}${field({ id: kind + '-email', name: 'email', type: 'email', label: 'Email', value: f.d.email || '', err: f.err.email })}
  ${kind === 'wealth' ? selectF({ id: 'wealth-time', name: 'time', label: 'Preferred time', value: f.d.time || 'morning', options: [['morning', 'Weekday morning'], ['afternoon', 'Weekday afternoon'], ['evening', 'Weekday evening']] }) : selectF({ id: 'biz-size', name: 'time', label: 'Business size', value: f.d.time || '1-10', options: [['1-10', '1–10 employees'], ['11-50', '11–50 employees'], ['51+', '51 or more']] })}
  <button class="btn btn-primary">${kind === 'wealth' ? 'Request meeting' : 'Request a call'}</button></form>`;
}
FORMS.lead = (f, fd) => {
  const kind = f.dataset.kind, d = Object.fromEntries(fd), err = {};
  if (!d.name.trim()) err.name = 'Enter your name.';
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/i.test(d.email.trim())) err.email = 'Enter a valid email address.';
  state.flow['lead-' + kind] = { d, err, done: Object.keys(err).length ? null : newRef() };
  render(); if (!Object.keys(err).length) toast('Request received'); else focusErr();
};
ACT['lead-reset'] = el => { delete state.flow['lead-' + el.dataset.kind]; render(); };
function focusErr() { const e = $('[aria-invalid="true"]'); e && e.focus(); }

/* ---------- About, careers, contact ---------- */
function pAbout() {
  return `${pageHero('About Us', 'About Northbridge International Bank', 'A Canadian bank with an international outlook, built for modern digital banking.')}
  <section class="band"><div class="wrap grid g2"><div class="prose"><p class="eyebrow">Our story</p><h2>Built for people whose lives span more than one place</h2><p>Northbridge began in 1987 as a small cooperative in Toronto serving newcomers who needed to send money home. Today it serves customers across Canada with representative offices in London, Singapore and Lagos.</p><p>The name refers to the bridges between where our customers live and where their families, businesses and plans are. The north star in our logo stands for steady guidance.</p></div>
  <div class="stack">${photo('about-team.jpg', 'Four colleagues smiling around a laptop in a bright office')}<div class="grid g2">${[['1987', 'Founded'], ['1.2M', 'Customers'], ['140', 'Branches'], ['40+', 'Transfer countries']].map(([v, l]) => `<div class="card card-flat stat"><span class="v">${v}</span><span class="l">${l}</span></div>`).join('')}</div></div></div></section>
  <section class="band band-alt"><div class="wrap">${secHead('Values', 'What we stand for')}<div class="grid g4">${[['heart-handshake', 'Plain language', 'Fees, rates and terms explained in words people use.'], ['accessibility', 'Accessible by default', 'Designed to WCAG 2.1 AA as a baseline.'], ['shield-check', 'Security first', 'Clear warnings and tools that help customers protect themselves.'], ['globe', 'Global outlook', 'Banking that works across borders and currencies.']].map(([ic, t, d]) => `<div class="stack-sm"><span class="feature-ic">${icon(ic)}</span><h3>${t}</h3><p class="small muted">${d}</p></div>`).join('')}</div></div></section>
  <section class="band"><div class="wrap">${secHead('Leadership', 'Our leadership team')}<div class="grid g4">${[['Dana Okafor', 'President and CEO'], ['Mathieu Gagnon', 'Chief Financial Officer'], ['Sunita Rao', 'Chief Technology Officer'], ['Liam Fraser', 'Chief Risk Officer']].map(([n, r]) => `<div class="card card-flat"><span class="avatar" style="width:52px;height:52px">${n.split(' ').map(x => x[0]).join('')}</span><h3>${n}</h3><p class="small muted">${r}</p></div>`).join('')}</div></div></section>`;
}
function pCareers() {
  const teams = ['All', ...new Set(JOBS.map(j => j.team))], t = state.ui.jobTeam, list = JOBS.filter(j => t === 'All' || j.team === t);
  return `${pageHero('Careers', 'Careers at Northbridge', 'Build a career helping people bank across borders.')}
  <section class="band"><div class="wrap stack"><div class="chips" role="group" aria-label="Filter by team">${teams.map(x => `<button class="chip-btn" aria-pressed="${x === t}" data-act="job-team" data-team="${x}">${x}</button>`).join('')}</div>
  <div class="grid g2">${list.map(j => `<div class="card"><span class="chip">${j.team}</span><h3>${j.title}</h3><p class="small muted">${icon('map-pin')} ${j.where}</p><div><button class="btn btn-secondary btn-sm" data-act="job-apply" data-id="${j.id}">View and apply</button></div></div>`).join('')}</div></div></section>`;
}
ACT['job-team'] = el => { state.ui.jobTeam = el.dataset.team; render(); };
ACT['job-apply'] = el => {
  const j = JOBS.find(x => x.id === el.dataset.id);
  openModal(esc(j.title), `<p class="muted">${j.team} · ${j.where}</p><p>You would help build and run banking services for customers across Canada.</p><form class="form" data-form="job" novalidate>${field({ id: 'job-name', name: 'name', label: 'Your name' })}${field({ id: 'job-email', name: 'email', type: 'email', label: 'Email' })}<div id="job-err"></div><div class="form-actions"><button class="btn btn-primary">Submit application</button><button type="button" class="btn btn-secondary" data-act="modal-close">Cancel</button></div></form>`);
};
FORMS.job = (f) => {
  if (!f.elements.name.value.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/i.test(f.elements.email.value.trim())) { $('#job-err').innerHTML = `<p class="err">${icon('circle-alert')}Enter your name and a valid email address.</p>`; icons(); return; }
  $('#modal-root .m-body').innerHTML = `<div class="notice notice-good">${icon('circle-check')}<span><strong>Application received.</strong> Thanks for your interest. Our recruiting team will be in touch.</span></div><button class="btn btn-primary" data-act="modal-close">Close</button>`; icons();
};
function pContact() {
  return `${pageHero('Contact Us', 'Contact us', 'We are here to help, 24 hours a day.')}
  <section class="band"><div class="wrap"><div class="grid g4">${contactCards()}</div></div></section>
  <section class="band band-alt"><div class="wrap grid g2" style="align-items:start"><div class="prose"><h2>Hours and mailing address</h2><dl class="dl"><dt>Phone</dt><dd class="tnum">${PHONE}</dd><dt>Lost cards</dt><dd class="tnum">${PHONE_CARD}</dd><dt>From outside Canada</dt><dd class="tnum">+1-416-555-0177</dd><dt>Hours</dt><dd>24 hours a day, 7 days a week</dd><dt>Address</dt><dd>${BANK}<br>${ADDRESS.join('<br>')}</dd></dl></div><div class="card card-raised"><h3>Send us a request</h3>${supportForm()}</div></div></section>`;
}

/* ---------- Help centre & support ---------- */
function helpBody(inApp = false) {
  return `<div class="stack" style="gap:28px"><div class="card ${inApp ? '' : 'card-raised'}"><div class="field"><label for="faq-q">Search help articles and FAQs</label><input id="faq-q" type="search" data-in="faq" value="${esc(state.ui.faqQ)}" placeholder="Try “e-Transfer”, “interest” or “lost card”" autocomplete="off"></div>
  <div class="chips" role="group" aria-label="Filter by topic">${['All', ...new Set(FAQS.map(f => f.cat))].map(c => `<button class="chip-btn" aria-pressed="${c === state.ui.faqCat}" data-act="faq-cat" data-cat="${c}">${c}</button>`).join('')}</div></div>
  <div id="faq-list">${faqList()}</div>
  <div class="grid g3">${[['lost-card', 'credit-card', 'Lost or stolen card'], ['fraud', 'shield-alert', 'Fraud awareness'], ['access-support', 'accessibility', 'Accessibility support'], ['security', 'shield-check', 'Security centre'], ['locator', 'map-pin', 'Branches and ATMs'], ['learn', 'graduation-cap', 'Financial education']].map(([p, ic, t]) => `<a class="card" href="#${p}" data-go="${p}" style="flex-direction:row;align-items:center;color:var(--text)"><span class="feature-ic">${icon(ic)}</span><strong>${t}</strong></a>`).join('')}</div>
  <div class="grid g2" style="align-items:start"><div class="stack"><h2>Contact options</h2><div class="grid g2">${contactCards()}</div></div><div class="card card-raised"><h2 style="font-size:1.2rem">Submit a support request</h2>${supportForm()}</div></div></div>`;
}
function faqList() {
  const q = state.ui.faqQ.trim().toLowerCase(), c = state.ui.faqCat;
  const list = FAQS.filter(f => (c === 'All' || f.cat === c) && (!q || (f.q + ' ' + f.a).toLowerCase().includes(q)));
  return list.length ? `<p class="small muted" style="margin-bottom:8px">${list.length} result${list.length > 1 ? 's' : ''}</p>${list.map(f => `<details class="faq" ${q ? 'open' : ''}><summary>${esc(f.q)}</summary><p class="faq-a">${esc(f.a)}</p></details>`).join('')}` : empty(`No answers for “${esc(state.ui.faqQ)}”`, 'Try different words, or send us a support request below.', 'search-x');
}
INPUT.faq = el => { state.ui.faqQ = el.value; $('#faq-list').innerHTML = faqList(); icons(); };
ACT['faq-cat'] = el => { state.ui.faqCat = el.dataset.cat; $$('[data-act="faq-cat"]').forEach(b => b.setAttribute('aria-pressed', String(b === el))); $('#faq-list').innerHTML = faqList(); icons(); };
function supportForm() {
  const f = state.flow.support || { d: {}, err: {} };
  if (f.done) return `<div class="notice notice-good">${icon('circle-check')}<span><strong>Request ${f.done} received.</strong> We will reply within 2 business days.</span></div><button class="btn btn-secondary" data-act="support-reset">Submit another request</button>`;
  return `<form class="form" data-form="support" novalidate>${selectF({ id: 'sr-topic', name: 'topic', label: 'Topic', value: f.d.topic || 'account', options: [['account', 'My account'], ['card', 'Credit or debit card'], ['payments', 'Payments and transfers'], ['online', 'Online banking'], ['other', 'Something else']] })}
  ${field({ id: 'sr-subject', name: 'subject', label: 'Subject', value: f.d.subject || '', err: f.err.subject })}${textareaF({ id: 'sr-msg', name: 'msg', label: 'How can we help?', hint: 'Do not include passwords, PINs or full card numbers.', value: f.d.msg || '', err: f.err.msg, attrs: 'maxlength="1000"' })}
  ${selectF({ id: 'sr-contact', name: 'contact', label: 'How should we reply?', value: f.d.contact || 'secure', options: [['secure', 'Secure message in online banking'], ['email', 'Email (address on file)'], ['phone', 'Phone call']] })}<button class="btn btn-primary">Submit request</button></form>`;
}
FORMS.support = (f, fd) => {
  const d = Object.fromEntries(fd), err = {};
  if (!d.subject.trim()) err.subject = 'Add a short subject.';
  if (d.msg.trim().length < 10) err.msg = 'Describe the issue in at least 10 characters.';
  if (/\b\d{4}[ -]?\d{4}[ -]?\d{4}[ -]?\d{4}\b/.test(d.msg)) err.msg = 'Remove the card number. Never share full card numbers in a message.';
  state.flow.support = { d, err, done: Object.keys(err).length ? null : 'SR-' + Math.floor(100000 + Math.random() * 899999) };
  render(); if (state.flow.support.done) toast('Support request received'); else focusErr();
};
ACT['support-reset'] = () => { delete state.flow.support; render(); };
const pHelp = () => `${pageHero('Help centre', 'How can we help?', 'Search answers, find contact options or send a support request.')}<section class="band"><div class="wrap">${helpBody()}</div></section>`;
function pLost() {
  return `${pageHero('Lost or stolen card', 'Lost or stolen card', 'Act quickly to protect your account.')}
  <section class="band"><div class="wrap grid g2" style="align-items:start"><div class="prose"><h2>What to do now</h2><ol><li><strong>Lock your card</strong> in online banking under Credit card → Card controls. You can unlock it if you find it.</li><li><strong>Call us</strong> at our lost-card line, <span class="tnum">${PHONE_CARD}</span>, to cancel the card and order a replacement.</li><li><strong>Review recent transactions</strong> and report any you don't recognise.</li><li><strong>Update saved card details</strong> with merchants once your new card arrives.</li></ol><p>Under our zero-liability policy, you are generally not responsible for unauthorized purchases if you report them promptly.</p></div>
  <div class="card card-raised"><h3>${icon('lock')}Lock your card now</h3>${state.session ? `<p class="small muted">Your Horizon Cashback Card is currently <strong>${state.card.locked ? 'locked' : 'unlocked'}</strong>.</p><button class="btn btn-primary" data-act="card-lock">${state.card.locked ? 'Unlock card' : 'Lock card'}</button>` : `<p class="small muted">Sign in to lock your card.</p><button class="btn btn-primary" data-act="lost-signin">Sign in to lock card</button>`}</div></div></section>`;
}
ACT['lost-signin'] = () => { state.afterLogin = 'card'; go('signin'); };
function pFraud() {
  return `${pageHero('Fraud awareness', 'Fraud awareness', 'Learn how scams work and what Northbridge will never ask you to do.')}
  <section class="band"><div class="wrap grid g3">${[['phone-off', 'Bank impersonation', 'Someone calls claiming to be from your bank and asks you to "verify" a code or move money to a "safe account".'], ['mail-warning', 'Phishing emails and texts', 'Messages with urgent warnings and links to fake sign-in pages.'], ['heart-crack', 'Romance scams', 'An online contact builds trust, then asks for money for an emergency or travel.'], ['briefcase', 'Job and investment scams', 'Offers of easy money, crypto returns or "mystery shopper" jobs that require you to send funds.'], ['receipt', 'Overpayment scams', 'A buyer sends too much and asks you to refund the difference before their payment bounces.'], ['badge-alert', 'Government agency scams', 'Callers posing as the CRA or police demand immediate payment by gift card or crypto.']].map(([ic, t, d]) => `<div class="card"><span class="feature-ic">${icon(ic)}</span><h3>${t}</h3><p class="small muted">${d}</p></div>`).join('')}</div></section>
  <section class="band band-alt"><div class="wrap grid g2"><div class="card"><h3>${icon('ban')}We will never ask you to</h3>${ticks(['Share your password, PIN or one-time passcode', 'Move money to a "safe" account', 'Buy gift cards or cryptocurrency', 'Install remote-access software on your device'])}</div><div class="card"><h3>${icon('flag')}Report a concern</h3>${supportForm()}</div></div></section>`;
}
function pAccessSupport() {
  return `${pageHero('Accessibility support', 'Accessibility support', 'Services and settings that make banking easier to use.')}
  <section class="band"><div class="wrap grid g3">${[['ear', 'Hearing', 'Relay service support and text-based chat.'], ['eye', 'Vision', 'Screen reader support, large-print and braille statements on request.'], ['hand', 'Mobility', 'Full keyboard navigation and step-free branches.'], ['brain', 'Cognitive', 'Plain-language content, clear steps and no time pressure on forms.'], ['type', 'Text size', 'Turn on larger text in Profile & settings → Accessibility.'], ['languages', 'Language', 'Service in English and French, with interpreters available at branches.']].map(([ic, t, d]) => `<div class="card"><span class="feature-ic">${icon(ic)}</span><h3>${t}</h3><p class="small muted">${d}</p></div>`).join('')}</div></section>`;
}

/* ---------- Learn ---------- */
function pLearn() {
  return `${pageHero('Financial education', 'Financial education', 'Short, practical guides to budgeting, saving, credit and investing in Canada.')}
  <section class="band"><div class="wrap stack" style="gap:24px"><div class="fields-2">${field({ id: 'art-q', name: 'q', type: 'search', label: 'Search articles', value: state.ui.artQ, attrs: 'data-in="art" autocomplete="off"' })}${selectF({ id: 'art-cat', name: 'cat', label: 'Topic', value: state.ui.artCat, options: ['All', ...new Set(ARTICLES.map(a => a.cat))].map(c => [c, c]), attrs: 'data-in="art"' })}</div><div id="art-list">${artList()}</div></div></section>`;
}
function artList() {
  const q = state.ui.artQ.trim().toLowerCase(), c = state.ui.artCat;
  const l = ARTICLES.filter(a => (c === 'All' || a.cat === c) && (!q || (a.title + a.summary + a.body.join(' ')).toLowerCase().includes(q)));
  return l.length ? `<div class="grid g3">${l.map(articleCard).join('')}</div>` : empty('No articles found', 'Try another search term or topic.', 'book-open');
}
INPUT.art = () => { state.ui.artQ = $('#art-q').value; state.ui.artCat = $('#art-cat').value; $('#art-list').innerHTML = artList(); icons(); };
function pArticle(id) {
  const a = ARTICLES.find(x => x.id === id); if (!a) return pNotFound();
  return `${pageHero(`${L('learn', 'Financial education')}`, a.title, a.summary)}<section class="band"><div class="wrap"><article class="prose"><p class="chip">${a.cat} · ${a.mins} min read</p>${a.body.map(p => `<p>${esc(p)}</p>`).join('')}<p class="disclaimer">General information only, not financial advice.</p><p><button class="btn btn-secondary" data-go="learn">${icon('arrow-left')}All articles</button></p></article></div></section>`;
}

/* ---------- Locator ---------- */
function pLocator() {
  return `${pageHero('Branches and ATMs', 'Branch and ATM locator', 'Find a branch or ATM near you.')}
  <section class="band"><div class="wrap stack" style="gap:20px"><div class="fields-2">${field({ id: 'loc-q', name: 'q', type: 'search', label: 'City, province or name', value: state.ui.loc.q, attrs: 'data-in="loc" autocomplete="off"' })}${selectF({ id: 'loc-type', name: 'type', label: 'Show', value: state.ui.loc.type, options: [['all', 'Branches and ATMs'], ['Branch', 'Branches only'], ['ATM', 'ATMs only']], attrs: 'data-in="loc"' })}</div><div id="loc-region">${locRegion()}</div></div></section>`;
}
function locRegion() {
  const { q, type, sel } = state.ui.loc, ql = q.trim().toLowerCase();
  const list = LOCATIONS.filter(l => (type === 'all' || l.type.includes(type)) && (!ql || `${l.name} ${l.city} ${l.prov}`.toLowerCase().includes(ql)));
  const cur = list.find(l => l.id === sel) || list[0];
  return `<div class="grid g-side" style="align-items:start"><div class="stack"><div class="map" role="group" aria-label="Map, not to scale"><svg viewBox="0 0 100 62.5" preserveAspectRatio="none" aria-hidden="true">${[10, 20, 30, 40, 50].map(y => `<line x1="0" x2="100" y1="${y}" y2="${y}" style="stroke:var(--border);stroke-width:.2"/>`).join('')}${[10, 20, 30, 40, 50, 60, 70, 80, 90].map(x => `<line y1="0" y2="62.5" x1="${x}" x2="${x}" style="stroke:var(--border);stroke-width:.2"/>`).join('')}<path d="M4 34 Q20 20 40 28 T70 26 Q85 22 96 34 L96 42 Q80 46 60 44 T20 46 Q8 46 4 42Z" style="fill:var(--card);stroke:var(--border-strong);stroke-width:.3"/></svg>
  ${list.map(l => `<button class="pin" style="left:${l.x}%;top:${l.y}%" aria-pressed="${cur && cur.id === l.id}" data-act="loc-sel" data-id="${l.id}" aria-label="${esc(l.name)}">${icon('map-pin')}${cur && cur.id === l.id ? `<span>${esc(l.city)}</span>` : ''}</button>`).join('')}
  <span class="xs muted" style="position:absolute;left:10px;bottom:8px">Map · not to scale</span></div>
  ${cur ? `<div class="card card-raised"><span class="chip chip-blue">${cur.type}</span><h3>${esc(cur.name)}</h3><p>${esc(cur.addr)}, ${cur.city}, ${cur.prov}</p><p class="small muted">${icon('clock')} ${cur.hours}</p><div class="chips">${cur.services.map(s => `<span class="chip">${s}</span>`).join('')}</div></div>` : ''}</div>
  <div class="stack-sm" aria-live="polite"><p class="small muted">${list.length} location${list.length === 1 ? '' : 's'}</p>${list.length ? list.map(l => `<button class="loc-item" aria-pressed="${cur && cur.id === l.id}" data-act="loc-sel" data-id="${l.id}"><strong>${esc(l.name)}</strong><span class="small muted">${l.type} · ${l.city}, ${l.prov}</span></button>`).join('') : empty('No locations found', 'Try another city, such as Toronto or Calgary.', 'map-pin-off')}</div></div>`;
}
INPUT.loc = () => { state.ui.loc.q = $('#loc-q').value; state.ui.loc.type = $('#loc-type').value; $('#loc-region').innerHTML = locRegion(); icons(); };
ACT['loc-sel'] = el => { state.ui.loc.sel = el.dataset.id; $('#loc-region').innerHTML = locRegion(); icons(); };

/* ---------- Compare & rates ---------- */
function pCompare() {
  const t = state.ui.cmpType, src = { chequing: CHQ, savings: SAV, cards: CARDS }[t], sel = state.ui.cmpSel[t];
  const items = src.filter(p => sel.includes(p.id));
  const rows = { chequing: [['Monthly fee', c => money(c.fee)], ['Fee waived with', c => c.waive ? money0(c.waive) : 'No fee'], ['Transactions', c => c.tx], ['Highlights', c => c.perks.join('; ')]], savings: [['Rate', s => pct(s.rate)], ['Monthly fee', s => money(s.fee)], ['Highlights', s => s.perks.join('; ')]], cards: [['Annual fee', c => money0(c.fee)], ['Purchase rate', c => pct(c.purchase)], ['Cash advance rate', c => pct(c.cash)], ['Rewards', c => c.rewards]] }[t];
  return `${pageHero('Compare products', 'Compare products', 'Pick up to three products to see them side by side.')}
  <section class="band"><div class="wrap stack" style="gap:20px"><div class="tabs" role="tablist">${[['chequing', 'Chequing'], ['savings', 'Savings'], ['cards', 'Credit cards']].map(([k, l]) => `<button role="tab" aria-selected="${k === t}" data-act="cmp-type" data-type="${k}">${l}</button>`).join('')}</div>
  <fieldset style="border:0;padding:0;margin:0"><legend class="label" style="margin-bottom:8px">Products to compare</legend><div class="chips">${src.map(p => `<label class="chip-btn" style="display:inline-flex;gap:8px;align-items:center"><input type="checkbox" data-in="cmp" value="${p.id}" ${sel.includes(p.id) ? 'checked' : ''}>${esc(p.name)}</label>`).join('')}</div></fieldset>
  ${items.length ? cmpTable(items, rows) : empty('Choose at least one product', 'Tick the products you want to compare.', 'columns-3')}</div></section>`;
}
ACT['cmp-type'] = el => { state.ui.cmpType = el.dataset.type; render(); };
INPUT.cmp = el => { const t = state.ui.cmpType; let s = state.ui.cmpSel[t].filter(x => x !== el.value); if (el.checked) { if (s.length >= 3) { el.checked = false; toast('You can compare up to three products at a time', 'info'); return; } s.push(el.value); } state.ui.cmpSel[t] = s; render(); };
function pRates() {
  return `${pageHero('Rates and fees', 'Rates and fees', `Rates and fees updated ${fdate(iso(NOW))}. They are subject to change.`)}
  <section class="band"><div class="wrap stack" style="gap:36px"><div class="stack"><h2>Savings</h2>${cmpTable(SAV, [['Annual rate', s => pct(s.rate)]])}</div>
  <div class="stack"><h2>GICs</h2><div class="tbl-wrap"><table><thead><tr><th>Term</th><th class="num">Rate</th></tr></thead><tbody>${GICS.map(g => `<tr><td>${g.term}</td><td class="num">${pct(g.rate)}</td></tr>`).join('')}</tbody></table></div></div>
  <div class="stack"><h2>Mortgages</h2><div class="tbl-wrap"><table><thead><tr><th>Term</th><th class="num">Rate</th></tr></thead><tbody>${MORT.map(m => `<tr><td>${m.term}</td><td class="num">${pct(m.rate)}</td></tr>`).join('')}</tbody></table></div></div>
  <div class="stack"><h2>Borrowing</h2><div class="tbl-wrap"><table><thead><tr><th>Product</th><th class="num">Rate from</th></tr></thead><tbody><tr><td>Personal loan</td><td class="num">${pct(LOANS.personal)}</td></tr><tr><td>Unsecured line of credit</td><td class="num">${pct(LOANS.loc)}</td></tr><tr><td>Home equity line of credit</td><td class="num">${pct(LOANS.secured)}</td></tr></tbody></table></div></div>
  <div class="stack"><h2>Chequing fees</h2>${cmpTable(CHQ, [['Monthly fee', c => money(c.fee)], ['Extra transactions', c => c.extra]])}</div>
  <div class="stack"><h2>Credit cards</h2>${cmpTable(CARDS, [['Annual fee', c => money0(c.fee)], ['Purchases', c => pct(c.purchase)], ['Cash advances', c => pct(c.cash)]])}</div>
  <div class="stack"><h2>Other service fees</h2><div class="tbl-wrap"><table><tbody>${[['International transfer', '$9.99'], ['Stop payment', '$12.50'], ['Non-sufficient funds (NSF)', '$45.00'], ['Paper statement', '$2.00 / month'], ['Foreign currency purchase on cards', '2.5% of the converted amount'], ['Other bank ATM withdrawal in Canada', '$2.00']].map(([a, b]) => `<tr><td>${a}</td><td class="num">${b}</td></tr>`).join('')}</tbody></table></div></div></div></section>`;
}

/* ---------- Legal pages ---------- */
const legal = (crumb, title, intro, sections) => `${pageHero(crumb, title, intro)}<section class="band"><div class="wrap"><div class="prose">${sections.map(([h, ps]) => `<h2>${h}</h2>${ps.map(p => `<p>${p}</p>`).join('')}`).join('')}<p class="disclaimer">Last updated ${fdate(iso(NOW))}.</p></div></div></section>`;
const pPrivacy = () => legal('Privacy policy', 'Privacy policy', 'How we handle your information.', [['What we collect', ['This website does not transmit or store personal information on our servers. What you type stays in your browser tab and is cleared when you reload.']], ['What is saved in your browser', ['Display preferences (theme, text size, motion, link underlines) and, if you choose, your username. Passwords are never saved.']], ['Your rights', ['We follow the Personal Information Protection and Electronic Documents Act (PIPEDA). You can ask to access or correct your information at any time.']]]);
const pTerms = () => legal('Terms and conditions', 'Terms and conditions', 'Terms of use for this website.', [['Using this site', ['Using this site does not by itself create a banking relationship, and nothing here is an offer of financial products.']], ['Rates and calculators', ['Rates and fees are subject to change. Calculator results are estimates and may not reflect your final terms.']], ['No advice', ['Content is general information and is not financial, tax, legal or investment advice.']]]);
const pAccessibility = () => legal('Accessibility statement', 'Accessibility statement', 'Our commitment to an accessible banking experience.', [['Our goal', ['We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA.']], ['What we have done', ['Keyboard support for menus, dialogs and forms; visible focus; labelled form fields with clear error messages; colour contrast checked in light and dark themes; respect for reduced-motion settings; and options for larger text and underlined links.']], ['Known limitations', ['Charts include text summaries and tooltips, but some detailed chart values may be easier to read in the tables. The map in the locator is simplified; use the list for full details.']], ['Feedback', [`Tell us about barriers using the support form in the Help centre. You can also call our accessibility line at ${PHONE}.`]]]);
function pSecurity() {
  return `${pageHero('Security centre', 'Security centre', 'How online banking is protected, and what you can do to stay safe.')}
  <section class="band"><div class="wrap grid g3">${[['lock', 'Encryption', 'Online banking uses TLS encryption between your device and the bank.'], ['smartphone', '2-step verification', 'A one-time code or app approval confirms new sign-ins. Turn it on in Profile & settings.'], ['timer', 'Automatic sign-out', 'We sign you out after 15 minutes without activity.'], ['bell', 'Alerts', 'Turn on alerts for large purchases, low balances and new payees.'], ['credit-card', 'Card controls', 'Lock a card instantly and turn on travel notices.'], ['shield-check', 'Fraud monitoring', 'We watch for unusual activity and contact you if something looks wrong.']].map(([ic, t, d]) => `<div class="card"><span class="feature-ic">${icon(ic)}</span><h3>${t}</h3><p class="small muted">${d}</p></div>`).join('')}</div></section>`;
}
function pNotFound() { return `<section class="band"><div class="wrap narrow">${empty('Page not found', 'The page you were looking for does not exist or has moved.', 'map-pin-off', `<div class="row" style="margin-top:12px;justify-content:center"><button class="btn btn-primary" data-go="${state.session ? 'dashboard' : 'home'}">Go to ${state.session ? 'my accounts' : 'the homepage'}</button><button class="btn btn-secondary" data-go="help">Help centre</button></div>`)}</div></section>`; }
function pError() { return `<section class="band"><div class="wrap narrow">${empty('Something went wrong', 'This page could not be displayed. Your accounts are unchanged.', 'triangle-alert', `<div class="row" style="margin-top:12px;justify-content:center"><button class="btn btn-primary" data-act="retry">Try again</button><button class="btn btn-secondary" data-go="home">Homepage</button></div>`)}</div></section>`; }
ACT.retry = () => render();

/* ---------- Sign-in ---------- */
function pSignin() {
  let remembered = ''; try { remembered = localStorage.getItem('nib.rememberUser') || ''; } catch (e) { }
  const f = state.flow.signin || {};
  return `<section class="band band-alt"><div class="wrap grid g2" style="align-items:start;max-width:1040px">
  <div class="card card-raised" style="padding:32px"><div class="stack-sm"><p class="eyebrow">Online banking</p><h1 style="font-size:1.9rem">Sign in</h1><p class="muted small">Sign in with your username and password.</p></div>
  <form class="form" data-form="signin" novalidate style="margin-top:20px"><div id="si-alert" role="alert">${f.error ? `<p class="notice notice-bad">${icon('circle-alert')}<span>${esc(f.error)}</span></p>` : ''}</div>
  ${field({ id: 'si-user', name: 'username', label: 'Username', value: f.user ?? remembered, err: f.eu, attrs: 'autocomplete="off" autocapitalize="off" spellcheck="false"' })}
  ${field({ id: 'si-pass', name: 'password', type: 'password', label: 'Password', err: f.ep, attrs: 'autocomplete="off" style="padding-right:52px"', after: `<button type="button" class="icon-btn suffix-btn" data-act="pw-toggle" aria-label="Show password" aria-pressed="false">${icon('eye')}</button>` })}
  <label class="check"><input type="checkbox" name="remember" ${remembered ? 'checked' : ''}>Remember my username on this device</label>
  <button class="btn btn-primary btn-lg" id="si-btn" ${f.loading ? 'disabled' : ''}>${f.loading ? '<span class="spinner" aria-hidden="true"></span>Signing in…' : 'Sign in'}</button>
  <div class="row small"><button type="button" class="linkish" data-act="forgot" data-what="user">Forgot username?</button><span aria-hidden="true">·</span><button type="button" class="linkish" data-act="forgot" data-what="pass">Forgot password?</button><span aria-hidden="true">·</span>${L('help', 'Help and support')}</div></form></div>
  <div class="stack"><div class="notice notice-warn">${icon('shield-alert')}<span>Northbridge International Bank is a Registerd bank created as a Financial Purpose.</span></div>
  <div class="card card-flat"><h3>New to Northbridge?</h3><p class="small muted">Explore products or start an application.</p><div class="row"><button class="btn btn-primary btn-sm" data-go="open-account">Open an account</button><button class="btn btn-ghost btn-sm" data-go="compare">Compare products</button></div></div></div></div></section>`;
}
ACT['pw-toggle'] = el => { const i = $('#si-pass'), show = i.type === 'password'; i.type = show ? 'text' : 'password'; el.setAttribute('aria-pressed', String(show)); el.setAttribute('aria-label', show ? 'Hide password' : 'Show password'); el.innerHTML = icon(show ? 'eye-off' : 'eye'); icons(); };
ACT.forgot = el => openModal(el.dataset.what === 'user' ? 'Forgot username' : 'Forgot password', `<p>To recover your ${el.dataset.what === 'user' ? 'username' : 'password'}, call us at <strong class="tnum">${PHONE}</strong> or visit any branch. We'll verify your identity first.</p><p class="small muted">Northbridge will never ask for your password by email, text or phone.</p><button class="btn btn-primary" data-act="modal-close">Got it</button>`);
FORMS.signin = f => {
  const user = f.username.value.trim(), pass = f.password.value, remember = f.remember.checked;
  const s = { user, eu: user ? '' : 'Enter your username.', ep: pass ? '' : 'Enter your password.' };
  if (s.eu || s.ep) { state.flow.signin = s; render(); focusErr(); return; }
  state.flow.signin = { user, loading: true }; render();
  setTimeout(() => {
    if (user === CREDS.user && pass === CREDS.pass) {
      try { remember ? localStorage.setItem('nib.rememberUser', user) : localStorage.removeItem('nib.rememberUser'); } catch (e) { }
      state.session = { user, start: Date.now(), last: Date.now() }; state.flow.signin = {}; state.ui.dashLoaded = false;
      const next = state.afterLogin || 'dashboard'; state.afterLogin = null; go(next); toast(`Welcome back, ${state.profile.preferred}.`);
    } else { state.flow.signin = { user, error: "That username and password don't match our records. Check them and try again." }; render(); $('#si-pass').focus(); }
  }, 900);
};

/* ---------- Open an account ---------- */
const openDefaults = () => ({ product: 'everyday', first: '', last: '', email: '', province: 'ON', status: 'employed', adult: false, consent: false });
const ALL_PRODUCTS = () => [...CHQ.map(c => [c.id, c.name, 'Chequing']), ...SAV.map(s => [s.id, s.name, 'Savings']), ...CARDS.map(c => [c.id, c.name, 'Credit card'])];
function pOpen() {
  const f = state.flow.open || (state.flow.open = { step: 1, d: openDefaults(), err: {} }), d = f.d, e = f.err;
  const steps = ['Choose product', 'Your details', 'Review', 'Done'];
  const prod = ALL_PRODUCTS().find(p => p[0] === d.product) || ALL_PRODUCTS()[1];
  let body = '';
  if (f.step === 1) body = `<form class="form" data-form="open1"><fieldset style="border:0;padding:0;margin:0"><legend class="label" style="margin-bottom:10px">Which product would you like to open?</legend><div class="grid g2">${ALL_PRODUCTS().map(([id, n, cat]) => `<label class="loc-item" style="flex-direction:row;gap:12px;align-items:center"><input type="radio" name="product" value="${id}" ${id === d.product ? 'checked' : ''} style="accent-color:var(--blue);width:18px;height:18px"><span><strong>${n}</strong><br><span class="xs muted">${cat}</span></span></label>`).join('')}</div></fieldset><div class="form-actions"><button class="btn btn-primary">Continue</button></div></form>`;
  if (f.step === 2) body = `<form class="form" data-form="open2" novalidate>  <div class="fields-2">${field({ id: 'oa-first', name: 'first', label: 'First name', value: d.first, err: e.first })}${field({ id: 'oa-last', name: 'last', label: 'Last name', value: d.last, err: e.last })}</div>
  ${field({ id: 'oa-email', name: 'email', type: 'email', label: 'Email', value: d.email, err: e.email })}
  <div class="fields-2">${selectF({ id: 'oa-prov', name: 'province', label: 'Province or territory', value: d.province, options: PROVINCES })}${selectF({ id: 'oa-status', name: 'status', label: 'Employment status', value: d.status, options: [['employed', 'Employed'], ['self', 'Self-employed'], ['student', 'Student'], ['retired', 'Retired'], ['other', 'Other']] })}</div>
  <label class="check"><input type="checkbox" name="adult" ${d.adult ? 'checked' : ''} ${e.adult ? 'aria-invalid="true" aria-describedby="oa-adult-e"' : ''}>I confirm I have reached the age of majority in my province or territory</label>${e.adult ? `<p class="err" id="oa-adult-e">${icon('circle-alert')}${e.adult}</p>` : ''}
  <div class="form-actions"><button class="btn btn-primary">Review application</button><button type="button" class="btn btn-secondary" data-act="open-back">Back</button></div></form>`;
  if (f.step === 3) body = `<form class="form" data-form="open3" novalidate><dl class="dl"><dt>Product</dt><dd>${prod[1]}</dd><dt>Name</dt><dd>${esc(d.first)} ${esc(d.last)}</dd><dt>Email</dt><dd>${esc(d.email)}</dd><dt>Province</dt><dd>${PROVINCES.find(p => p[0] === d.province)[1]}</dd><dt>Employment</dt><dd>${esc(d.status)}</dd></dl>
  <label class="check"><input type="checkbox" name="consent" ${e.consent ? 'aria-invalid="true" aria-describedby="oa-consent-e"' : ''}>I confirm the information I have provided is accurate and agree to the terms and conditions.</label>${e.consent ? `<p class="err" id="oa-consent-e">${icon('circle-alert')}${e.consent}</p>` : ''}
  <div class="form-actions"><button class="btn btn-primary" ${f.loading ? 'disabled' : ''}>${f.loading ? '<span class="spinner" aria-hidden="true"></span>Submitting…' : 'Submit application'}</button><button type="button" class="btn btn-secondary" data-act="open-back">Edit details</button></div></form>`;
  if (f.step === 4) body = `<div class="stack"><div class="notice notice-good">${icon('circle-check')}<span><strong>Application submitted.</strong> Reference <span class="mono">${f.ref}</span>. We will email you within one business day with next steps.</span></div><p>Want to see what banking with ${prod[1]} feels like? Sign in to online banking.</p><div class="form-actions"><button class="btn btn-primary" data-go="signin">Sign in</button><button class="btn btn-secondary" data-act="open-restart">Start a new application</button></div></div>`;
  return `${pageHero('Open an account', 'Open an account', 'A short application. It takes about two minutes.')}<section class="band"><div class="wrap narrow stack" style="gap:24px"><ol class="stepper" aria-label="Application progress">${steps.map((s, i) => `<li class="${i + 1 === f.step ? 'on' : i + 1 < f.step ? 'done' : ''}" ${i + 1 === f.step ? 'aria-current="step"' : ''}><b>${i + 1 < f.step ? '✓' : i + 1}</b>${s}</li>`).join('')}</ol><div class="card card-raised">${body}</div></div></section>`;
}
FORMS.open1 = (f, fd) => { state.flow.open.d.product = fd.get('product') || 'everyday'; state.flow.open.step = 2; render(); };
FORMS.open2 = (f, fd) => {
  const o = state.flow.open, d = Object.assign(o.d, Object.fromEntries(fd), { adult: !!fd.get('adult') }), e = {};
  if (!d.first.trim()) e.first = 'Enter a first name.'; if (!d.last.trim()) e.last = 'Enter a last name.';
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/i.test(d.email.trim())) e.email = 'Enter a valid email address.';
  if (!d.adult) e.adult = 'Confirm that you have reached the age of majority.';
  o.err = e; if (!Object.keys(e).length) o.step = 3; render(); focusErr();
};
FORMS.open3 = (f, fd) => {
  const o = state.flow.open;
  if (!fd.get('consent')) { o.err = { consent: 'Tick the box to confirm.' }; render(); focusErr(); return; }
  o.err = {}; o.loading = true; render();
  setTimeout(() => { o.loading = false; o.step = 4; o.ref = 'APP-' + Math.floor(1e6 + Math.random() * 9e6); render(); toast('Application submitted'); }, 900);
};
ACT['open-back'] = () => { state.flow.open.step--; state.flow.open.err = {}; render(); };
ACT['open-restart'] = () => { state.flow.open = { step: 1, d: openDefaults(), err: {} }; render(); };
