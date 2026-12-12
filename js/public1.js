/* Northbridge International Bank — homepage, product pages, calculators */
'use strict';
const HERO_ARCS = `<svg class="hero-arcs" viewBox="0 0 1200 500" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${-100 + i * 40} 520 Q 600 ${80 + i * 55} ${1300 - i * 40} 520" fill="none" stroke="rgba(91,155,255,${0.22 - i * 0.03})" stroke-width="1.5"/>`).join('')}</svg>`;

function pHome() {
  const chq = A('chq');
  return `<section class="hero">${HERO_ARCS}<div class="wrap hero-in"><div class="hero-copy"><p class="eyebrow">Personal banking · Canada and around the world</p>
  <h1>Everyday banking for a life that crosses borders.</h1>
  <p class="lede">Chequing, savings, credit cards and international transfers in one place, built for people in Canada with family, work and plans around the world.</p>
  <div class="cta-row"><button class="btn btn-primary btn-lg" data-go="open-account">Open an account ${icon('arrow-right')}</button><button class="btn btn-outline-light btn-lg" data-go="compare">Explore products</button></div>
  <ul class="hero-points"><li>${icon('circle-check')}Unlimited Interac e-Transfers on most chequing accounts</li><li>${icon('circle-check')}Send money to 40+ countries from the app</li><li>${icon('circle-check')}Bank securely online, any time</li></ul></div>
  <div class="device" aria-label="Preview of the Northbridge app"><div class="device-top">${LOGO_MARK(30)}<span class="chip chip-good">Secure</span></div>
  <div class="device-bal"><span class="xs muted">Everyday Plus Chequing ${mask(chq)}</span><strong>${money(chq.balance)}</strong><span class="xs muted">Available balance</span></div>
  <ul class="device-list">${state.txs.filter(t => t.acct === 'chq').slice(0, 4).map(t => `<li><span>${esc(t.desc.split(' — ')[0])}</span><span class="tnum ${t.amount > 0 ? 'pos' : ''}">${t.amount > 0 ? '+' : '−'}${money(Math.abs(t.amount))}</span></li>`).join('')}</ul>
  <button class="btn btn-primary btn-block" data-go="signin" style="margin-top:12px">${icon('lock')}Sign in to online banking</button></div></div></section>

  <section class="band-tight band-alt"><div class="wrap"><div class="grid g4">${[['chequing', 'wallet', 'Chequing', 'From $0/month'], ['savings', 'piggy-bank', 'Savings', 'Up to 3.10% interest'], ['credit-cards', 'credit-card', 'Credit cards', 'Cashback, travel, low rate'], ['mortgages', 'house', 'Mortgages', 'Calculators and advice'], ['loans', 'hand-coins', 'Loans and credit', 'Personal loans and LOCs'], ['investing', 'trending-up', 'Investing', 'TFSA, RRSP, FHSA, GICs'], ['wealth', 'gem', 'Wealth', 'Advice and portfolios'], ['business', 'briefcase', 'Business', 'Accounts and lending']].map(([p, ic, t, d]) => `<a class="card card-raised" href="#${p}" data-go="${p}" style="color:var(--text);text-decoration:none;flex-direction:row;align-items:center;padding:18px"><span class="feature-ic">${icon(ic)}</span><span><strong>${t}</strong><br><span class="small muted">${d}</span></span></a>`).join('')}</div></div></section>

  <section class="band"><div class="wrap">${secHead('Chequing accounts', 'An account for how you bank every day', 'Monthly fees are waived when you keep the minimum balance.', `<button class="btn btn-secondary" data-go="chequing">Compare chequing ${icon('arrow-right')}</button>`)}
  <div class="grid g3">${CHQ.slice(0, 3).map(chqCard).join('')}</div></div></section>

  <section class="band band-alt"><div class="wrap grid g-side" style="align-items:center"><div class="stack">${secHead('Savings', 'Let your savings earn more', 'Interest is calculated daily on your closing balance and paid monthly.')}
  <div class="grid g2">${SAV.slice(0, 2).map(s => `<div class="card"><h3>${s.name}</h3><p><span class="rate">${pct(s.rate)}</span> ${ILL}</p><p class="small muted">Annual interest rate</p>${ticks(s.perks)}<div class="spacer"></div><button class="btn btn-secondary" data-go="savings">Learn more</button></div>`).join('')}</div></div>
  <div class="result"><p class="eyebrow" style="color:var(--sky)">Example</p><p>$10,000 in Summit High-Interest Savings for one year at ${pct(3.10)}:</p><p class="big">${money(10000 * (Math.pow(1 + 0.031 / 365, 365) - 1))}</p><p class="muted small">Estimated interest earned, compounding daily. Actual results depend on rates and balances.</p></div></div></section>

  <section class="band"><div class="wrap">${secHead('Credit cards', 'Find a card that fits how you spend', '', `<button class="btn btn-secondary" data-go="credit-cards">All credit cards ${icon('arrow-right')}</button>`)}
  <div class="grid g3">${CARDS.map(c => `<div class="card">${ccArt(c)}<h3>${c.name}</h3><p class="small muted">${c.rewards}</p><dl class="kv"><dt>Annual fee</dt><dd>${money0(c.fee)}</dd><dt>Purchase interest</dt><dd>${pct(c.purchase)}</dd></dl><p class="xs muted">${ILL} rates and fees.</p><button class="btn btn-secondary" data-go="credit-cards">View card details</button></div>`).join('')}</div></div></section>

  <section class="band band-alt"><div class="wrap grid g2">
  <div class="card card-raised"><span class="feature-ic">${icon('hand-coins')}</span><h3>Personal loans and lines of credit</h3><p class="muted">Borrow from $1,000 to $50,000 with a fixed payment, or keep a line of credit open for flexible access. Rates from ${pct(LOANS.personal)} ${ILL}.</p><div class="row"><button class="btn btn-primary" data-go="loans">Estimate a payment</button></div></div>
  <div class="card card-raised"><span class="feature-ic">${icon('house')}</span><h3>Mortgages</h3><p class="muted">Fixed and variable mortgages with amortizations up to 30 years. ${MORT[0].term} at ${pct(MORT[0].rate)} ${ILL}.</p><div class="row"><button class="btn btn-primary" data-go="mortgages">Mortgage calculator</button><button class="btn btn-ghost" data-go="mortgages">Down payment rules</button></div></div></div></section>

  <section class="band"><div class="wrap">${secHead('Investing and retirement', 'Grow your money with registered plans', 'Use tax-advantaged accounts available to Canadian residents.', `<button class="btn btn-secondary" data-go="investing">Investing basics ${icon('arrow-right')}</button>`)}
  <div class="grid g4">${[['TFSA', 'Tax-Free Savings Account', 'Growth and withdrawals are tax-free.'], ['RRSP', 'Registered Retirement Savings Plan', 'Contributions can reduce your taxable income.'], ['FHSA', 'First Home Savings Account', 'Save up to $40,000 for a first home.'], ['GIC', 'Guaranteed Investment Certificates', `Fixed terms from 1 to 5 years, up to ${pct(3.60)}.`]].map(([k, t, d]) => `<div class="card card-flat"><p class="eyebrow">${k}</p><h3>${t}</h3><p class="small muted">${d}</p></div>`).join('')}</div></div></section>

  <section class="band band-navy"><div class="wrap grid g2" style="align-items:center"><div class="stack"><p class="eyebrow">International money transfers</p><h2>Send money home in a few taps</h2><p class="lede">Transfer to bank accounts in more than 40 countries. See the exchange rate and fee before you send.</p>${ticks(['Fixed fee of $9.99, free on Premier Global Chequing', 'Rates locked for 30 minutes after you review', 'Track every transfer in the app'])}</div>
  <div class="card" style="color:var(--text)"><h3>${icon('globe')}Transfer estimate</h3><div class="fields-2">${field({ id: 'fx-amt', name: 'amt', label: 'You send (CAD)', value: '1000', prefix: '$', attrs: 'inputmode="decimal" data-in="fx"' })}${selectF({ id: 'fx-cur', name: 'cur', label: 'They receive', value: 'EUR', options: Object.entries(FX).map(([k, v]) => [k, `${k} · ${v[1]}`]), attrs: 'data-in="fx"' })}</div>
  ${selectF({ id: 'fx-plan', name: 'plan', label: 'Your chequing account', value: 'everyday', options: [['everyday', 'Everyday Plus (1 free transfer a month)'], ['premier', 'Premier Global (4 free transfers a month)'], ['essentials', 'Essentials']], attrs: 'data-in="fx"' })}<div id="fx-out"></div><p class="xs muted">Exchange rates are indicative and may change before you send.</p></div></div></section>

  <section class="band band-alt"><div class="wrap grid g2" style="align-items:center">${photo('home-couple-laptop.jpg', 'A couple smiling at a laptop while banking online at home')}<div class="stack">${secHead('Banking together', 'Plan, pay and save side by side', 'Share a joint account, set savings goals together and see every transaction as it happens.')}<div class="row"><button class="btn btn-primary" data-go="open-account">Open an account</button><button class="btn btn-secondary" data-go="savings">Explore savings</button></div></div></div></section>
  <section class="band"><div class="wrap">${secHead('Mobile and online banking', 'Your bank, wherever you are')}
  <div class="grid g4">${[['smartphone', 'Mobile cheque deposit', 'Snap a photo to deposit a cheque.'], ['send', 'Interac e-Transfer', 'Send money with an email address or phone number.'], ['calendar-clock', 'Scheduled payments', 'Set up recurring bills and transfers.'], ['chart-pie', 'Spending insights', 'See where your money goes each month.'], ['lock', 'Card lock', 'Lock a misplaced card instantly.'], ['bell', 'Custom alerts', 'Get notified about balances and purchases.'], ['target', 'Savings goals', 'Track progress toward your next goal.'], ['fingerprint', 'Biometric sign-in', 'Use your fingerprint or face on supported devices.']].map(([ic, t, d]) => `<div class="stack-sm"><span class="feature-ic">${icon(ic)}</span><h3>${t}</h3><p class="small muted">${d}</p></div>`).join('')}</div>
  <div class="row" style="margin-top:28px"><button class="btn btn-primary" data-go="signin">Sign in to online banking</button></div></div></section>

  <section class="band band-alt"><div class="wrap">${secHead('Financial education', 'Learn the basics, then go further', '', `<button class="btn btn-secondary" data-go="learn">All articles ${icon('arrow-right')}</button>`)}<div class="grid g3">${ARTICLES.slice(0, 3).map(articleCard).join('')}</div></div></section>

  <section class="band"><div class="wrap grid g2" style="align-items:start"><div class="stack">${secHead('Security and fraud prevention', 'We help protect you. Here is how you can help too.')}
  ${ticks(['We will never ask for your password, PIN or one-time code by phone, text or email.', 'Lock your card from the app if it goes missing.', 'Set alerts for purchases and large withdrawals.', 'Check that you are on the right website before you sign in.'])}<div class="row"><button class="btn btn-secondary" data-go="security">Security centre</button><button class="btn btn-ghost" data-go="fraud">Recognise a scam</button></div></div>
  <div class="card card-raised"><h3>${icon('shield-check')}Report something suspicious</h3><p class="muted small">If you receive a message that claims to be from us and asks for personal details, don't reply. Call our fraud line at <strong class="tnum">${PHONE}</strong>.</p><button class="btn btn-primary" data-go="fraud">Fraud awareness</button></div></div></section>

  <section class="band band-alt"><div class="wrap narrow">${secHead('FAQ', 'Frequently asked questions')}${FAQS.slice(0, 6).map(faqItem).join('')}<div class="row" style="margin-top:24px"><button class="btn btn-secondary" data-go="help">Visit the help centre</button></div></div></section>

  <section class="band"><div class="wrap">${secHead('Support', 'Talk to us your way')}<div class="grid g4">${contactCards()}</div></div></section>`;
}
function chqCard(c) {
  return `<div class="card ${c.popular ? 'card-raised' : ''}">${c.popular ? '<span class="ribbon">MOST POPULAR</span>' : ''}<h3>${c.name}</h3><p class="small muted">${c.who}</p><p class="price">${money(c.fee)}<small> /month</small></p><p class="xs muted">${c.waive ? `Fee waived with a ${money0(c.waive)} minimum monthly balance.` : 'No monthly fee.'} ${ILL}</p>${ticks([c.tx, ...c.perks])}<div class="spacer"></div><button class="btn ${c.popular ? 'btn-primary' : 'btn-secondary'}" data-act="open-with" data-product="${c.id}">Open this account</button></div>`;
}
ACT['open-with'] = el => { state.flow.open = { step: 1, d: { ...openDefaults(), product: el.dataset.product }, err: {} }; go('open-account'); };
function contactCards() {
  return [['phone', 'Call us', `<span class="tnum">${PHONE}</span><br><span class="xs muted">Available 24/7</span>`, `<button class="btn btn-sm btn-secondary" data-act="copy" data-text="${PHONE}">${icon('copy')}Copy number</button>`],
    ['message-circle', 'Chat with us', 'Get quick answers any time', `<button class="btn btn-sm btn-secondary" data-act="chat-toggle">Open chat</button>`],
    ['mail', 'Secure message', 'Sign in to send us a message', `<button class="btn btn-sm btn-secondary" data-go="messages">Write a message</button>`],
    ['map-pin', 'Visit a branch', 'Find a location near you', `<button class="btn btn-sm btn-secondary" data-go="locator">Find a branch</button>`]]
    .map(([ic, t, d, b]) => `<div class="card"><span class="feature-ic">${icon(ic)}</span><h3>${t}</h3><p class="small">${d}</p><div class="spacer"></div><div>${b}</div></div>`).join('');
}
const faqItem = f => `<details class="faq"><summary>${esc(f.q)}</summary><p class="faq-a">${esc(f.a)}</p></details>`;
const articleCard = a => `<button class="card art-card" data-go="article/${a.id}"><span class="art-thumb">${icon(a.icon)}</span><span class="chip">${a.cat} · ${a.mins} min read</span><h3>${a.title}</h3><span class="small muted">${a.summary}</span></button>`;
function calcFx() {
  const out = $('#fx-out'); if (!out) return;
  const amt = parseAmt($('#fx-amt').value), cur = $('#fx-cur').value, plan = $('#fx-plan').value;
  if (isNaN(amt) || amt <= 0) { out.innerHTML = `<p class="err">${icon('circle-alert')}Enter an amount, like 1000.</p>`; icons(); return; }
  const fee = plan === 'essentials' ? 9.99 : 0, rate = FX[cur][0];
  out.innerHTML = `<dl class="kv" style="padding:14px;background:var(--surface);border-radius:12px"><dt>Exchange rate</dt><dd>1 CAD = ${rate} ${cur}</dd><dt>Transfer fee</dt><dd>${fee ? money(fee) : 'Free (included transfer)'}</dd><dt>They receive</dt><dd style="font-size:1.2rem">${new Intl.NumberFormat('en-CA', { style: 'currency', currency: cur }).format(amt * rate)}</dd><dt>Total cost</dt><dd>${money(amt + fee)}</dd></dl>`;
}
INPUT.fx = calcFx;

/* ---------- Chequing ---------- */
function pChequing() {
  return `${pageHero('Chequing accounts', 'Chequing accounts', 'Pay, get paid and send money with a chequing account that fits how often you bank.', `<div class="cta-row"><button class="btn btn-primary" data-go="open-account">Open an account</button><button class="btn btn-outline-light" data-go="compare">Compare accounts</button></div>`)}
  <section class="band"><div class="wrap">${secHead('Account tiers', 'Choose your chequing account', 'Compare monthly fees and transaction allowances.')}<div class="grid g4">${CHQ.map(chqCard).join('')}</div></div></section>
  <section class="band band-alt"><div class="wrap">${secHead('Comparison', 'Compare chequing accounts side by side')}${cmpTable(CHQ, [['Monthly fee', c => money(c.fee)], ['Fee waived with', c => c.waive ? money0(c.waive) + ' min. balance' : 'No fee'], ['Transactions', c => c.tx], ['Extra transactions', c => c.extra], ['Interac e-Transfers', () => 'Unlimited'], ['Best for', c => c.who]])}</div></section>
  <section class="band"><div class="wrap grid g2" style="align-items:center"><div class="prose"><p class="eyebrow">Built for busy days</p><h2>Get paid and pay suppliers from your phone</h2><p>See payments land in real time, deposit cheques with a photo and send money with Interac e-Transfer, wherever you are working.</p></div>${photo('chequing-vendor-phone.jpg', 'A smiling food vendor checking his phone at his stall')}</div></section>
  <section class="band band-alt"><div class="wrap grid g3">
  <div class="card"><span class="feature-ic">${icon('send')}</span><h3>Interac e-Transfer</h3><p class="small muted">Send money to anyone with a Canadian bank account using their email address or mobile number. Turn on Autodeposit to receive money without answering a security question.</p>${ticks(['Send up to $3,000 per transfer', 'Request money from friends', 'Cancel a transfer that has not been deposited'])}</div>
  <div class="card"><span class="feature-ic">${icon('credit-card')}</span><h3>Debit card features</h3><p class="small muted">Your Northbridge debit card works at stores and ATMs across Canada.</p>${ticks(['Contactless payments up to $250', 'Chip and PIN security', 'Lock and unlock the card in the app', 'Add to your mobile wallet'])}</div>
  <div class="card"><span class="feature-ic">${icon('user-check')}</span><h3>Eligibility and opening</h3><p class="small muted">To open a chequing account at a real Canadian bank you typically need to be the age of majority in your province and provide government-issued ID.</p>${ticks(['Apply online in about 10 minutes', 'Bring two pieces of ID to a branch, or verify online', 'Switch your direct deposits with our pre-filled form'])}<button class="btn btn-secondary" data-go="open-account">Start an application</button></div></div></section>`;
}
function cmpTable(items, rows) {
  return `<div class="tbl-wrap"><table class="cmp"><thead><tr><th scope="col">Feature</th>${items.map(i => `<th scope="col">${esc(i.name)}</th>`).join('')}</tr></thead><tbody>${rows.map(([lbl, f]) => `<tr><th scope="row">${lbl}</th>${items.map(i => `<td>${f(i)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="xs muted" style="margin-top:8px">Rates and fees are subject to change.</p>`;
}

/* ---------- Savings ---------- */
function pSavings() {
  return `${pageHero('Savings accounts', 'Savings accounts', 'Earn interest on every dollar, track savings goals and move money whenever you need it.', `<div class="cta-row"><button class="btn btn-primary" data-act="open-with" data-product="summit">Open Summit Savings</button></div>`)}
  <section class="band"><div class="wrap"><div class="grid g4">${SAV.map(s => `<div class="card ${s.popular ? 'card-raised' : ''}">${s.popular ? '<span class="ribbon">HIGHEST RATE</span>' : ''}<h3>${s.name}</h3><p><span class="rate">${pct(s.rate)}</span> ${ILL}</p><p class="xs muted">Annual interest rate</p>${ticks(s.perks)}<div class="spacer"></div><button class="btn btn-secondary" data-act="open-with" data-product="${s.id}">Open account</button></div>`).join('')}</div></div></section>
  <section class="band band-alt"><div class="wrap grid g2"><div class="prose"><p class="eyebrow">How interest works</p><h2>Interest is calculated daily, paid monthly</h2><p>Each day, we multiply your closing balance by the annual rate and divide by 365. At the end of the month, the daily amounts are added together and paid into your account.</p><p><strong>Example:</strong> a $10,000 balance at ${pct(3.10)} earns about ${money(10000 * 0.031 / 365)} a day, or roughly ${money(10000 * 0.031 / 365 * 30)} over a 30-day month.</p><p>Because interest is paid monthly, next month's interest is calculated on a slightly higher balance. This is called compounding.</p>
  <h3>Savings goals</h3><p>Name a goal, set a target and date, and track your progress in online banking. Find it in online banking under Insights & budgets.</p><p><button class="btn btn-secondary" data-go="insights">Open savings goals</button></p></div>
  <div class="card card-raised"><h3>${icon('calculator')}Savings growth calculator</h3><div class="fields-2">${field({ id: 'sv-init', name: 'init', label: 'Starting balance', value: '5000', prefix: '$', attrs: 'inputmode="decimal" data-in="sav"' })}${field({ id: 'sv-mo', name: 'mo', label: 'Monthly deposit', value: '250', prefix: '$', attrs: 'inputmode="decimal" data-in="sav"' })}</div>
  <div class="fields-2">${selectF({ id: 'sv-rate', name: 'rate', label: 'Account', value: '3.10', options: SAV.map(s => [s.rate, `${s.name} · ${pct(s.rate)}`]), attrs: 'data-in="sav"' })}${selectF({ id: 'sv-yrs', name: 'yrs', label: 'Years', value: '5', options: [1, 2, 3, 5, 10, 15, 20].map(y => [y, `${y} year${y > 1 ? 's' : ''}`]), attrs: 'data-in="sav"' })}</div><div id="sv-out"></div></div></div></section>
  <section class="band"><div class="wrap">${secHead('Comparison', 'Compare savings accounts')}${cmpTable(SAV, [['Interest rate', s => pct(s.rate)], ['Monthly fee', s => money(s.fee)], ['Minimum balance', () => 'None'], ['Highlights', s => s.perks.join('; ')]])}</div></section>`;
}
function calcSavings() {
  const out = $('#sv-out'); if (!out) return;
  const i = parseAmt($('#sv-init').value || '0'), m = parseAmt($('#sv-mo').value || '0');
  if (isNaN(i) || isNaN(m)) { out.innerHTML = `<p class="err">${icon('circle-alert')}Enter dollar amounts, like 250 or 250.50.</p>`; icons(); return; }
  const yrs = Number($('#sv-yrs').value), r = savingsCalc(i, m, Number($('#sv-rate').value), yrs);
  out.innerHTML = `<div class="result"><p class="muted small">Estimated balance after ${yrs} year${yrs > 1 ? 's' : ''}</p><p class="big">${money(r.fv)}</p><dl class="kv"><dt>You deposit</dt><dd>${money(r.contributed)}</dd><dt>Interest earned</dt><dd>${money(r.interest)}</dd></dl></div>${lineChart(r.pts, { h: 180, label: 'Projected savings balance by year', xLabel: k => 'Yr ' + k })}<p class="xs muted">Assumes monthly compounding and a constant rate.</p>`;
}
INPUT.sav = calcSavings;

/* ---------- Credit cards ---------- */
function pCards() {
  return `${pageHero('Credit cards', 'Credit cards', 'Earn cash back, collect travel points or pay less interest. Compare annual fees, rates and rewards.')}
  <section class="band"><div class="wrap stack" style="gap:28px">${CARDS.map(c => `<div class="card card-raised grid g2" style="align-items:center"><div>${ccArt(c)}</div><div class="stack-sm"><p class="eyebrow">${c.best}</p><h3 style="font-size:1.4rem">${c.name}</h3><p>${c.rewards}</p><p class="small muted"><strong>Welcome offer:</strong> ${c.welcome}</p><dl class="kv" style="max-width:420px"><dt>Annual fee</dt><dd>${money0(c.fee)}</dd><dt>Purchase interest</dt><dd>${pct(c.purchase)}</dd><dt>Cash advance interest</dt><dd>${pct(c.cash)}</dd><dt>Income requirement</dt><dd>${c.income}</dd></dl><p class="xs muted">${ILL}</p><div class="row"><button class="btn btn-primary" data-act="open-with" data-product="${c.id}">Apply now</button></div></div></div>`).join('')}</div></section>
  <section class="band band-alt"><div class="wrap">${secHead('Comparison', 'Compare credit cards')}${cmpTable(CARDS, [['Annual fee', c => money0(c.fee)], ['Rewards', c => c.rewards], ['Purchase interest', c => pct(c.purchase)], ['Cash advance interest', c => pct(c.cash)], ['Best for', c => c.best]])}</div></section>
  <section class="band"><div class="wrap grid g2"><div class="prose"><h2>How purchase interest works</h2><p>If you pay your full statement balance by the due date, you pay no interest on new purchases. This is called the interest-free grace period, which is at least 21 days in Canada.</p><p>If you carry a balance, interest is charged daily on each purchase from the date it posted until it is paid in full.</p></div>
  <div class="prose"><h2>How cash advance interest works</h2><p>Cash advances, such as ATM withdrawals or cash-like transactions using your credit card, have no grace period. Interest starts the day of the transaction, and a cash advance fee may apply.</p><p>Balance transfers and convenience cheques are usually treated like cash advances unless a promotional rate applies.</p></div></div></section>`;
}

/* ---------- Mortgages ---------- */
function pMortgages() {
  const sc = [[500000, 100000, 25], [750000, 75000, 25], [900000, 180000, 30]];
  return `${pageHero('Mortgages', 'Mortgages', 'Estimate your payments, understand your down payment and choose between fixed and variable rates.')}
  <section class="band"><div class="wrap grid g2"><div class="card"><span class="feature-ic">${icon('lock')}</span><h3>Fixed-rate mortgages</h3><p class="muted small">Your interest rate and payment stay the same for the whole term, usually 1 to 5 years. Good if you value a predictable budget.</p></div>
  <div class="card"><span class="feature-ic">${icon('trending-up')}</span><h3>Variable-rate mortgages</h3><p class="muted small">Your rate moves with the lender's prime rate. Payments may change, or the share going to interest may change. Variable rates can save money when rates fall but carry more uncertainty.</p></div></div>
  <div class="wrap" style="margin-top:28px">${cmpTable(MORT.map(m => ({ ...m, name: m.term })), [['Rate', m => pct(m.rate)], ['Type', m => m.type], ['Payment on $500,000 over 25 years', m => money(mortgageCalc(500000, m.rate, 25, 'monthly').pmt) + '/month']])}</div></section>
  <section class="band band-alt"><div class="wrap grid g-side" style="align-items:start"><div class="card card-raised">${mortgageCalcHTML()}</div><div class="card card-raised">${downCalcHTML()}</div></div></section>
  <section class="band"><div class="wrap">${secHead('Example scenarios', 'What different homes could cost each month', `Monthly payments at the ${MORT[0].term} rate of ${pct(MORT[0].rate)}.`)}
  <div class="tbl-wrap"><table><thead><tr><th>Home price</th><th>Down payment</th><th>Amortization</th><th class="num">Insurance premium</th><th class="num">Monthly payment</th></tr></thead><tbody>${sc.map(([p, d, y]) => { const ltv = (p - d) / p, prem = (p - d) * insuranceRate(ltv), r = mortgageCalc(p - d + prem, MORT[0].rate, y, 'monthly'); return `<tr><td>${money0(p)}</td><td>${money0(d)} (${Math.round(d / p * 100)}%)</td><td>${y} years</td><td class="num">${prem ? money0(prem) : 'None'}</td><td class="num"><strong>${money(r.pmt)}</strong></td></tr>`; }).join('')}</tbody></table></div><p class="disclaimer" style="margin-top:10px">Estimates only. Insured mortgages with less than 20% down are generally limited to 25-year amortizations, with 30 years available to first-time buyers and buyers of new builds under current federal rules. Confirm current rules with a licensed mortgage professional.</p></div></section>`;
}
function mortgageCalcHTML() {
  return `<h3>${icon('calculator')}Mortgage payment calculator</h3><div class="fields-2">${field({ id: 'mc-price', name: 'price', label: 'Home price', value: '750000', prefix: '$', attrs: 'inputmode="decimal" data-in="mort"' })}${field({ id: 'mc-down', name: 'down', label: 'Down payment', value: '150000', prefix: '$', attrs: 'inputmode="decimal" data-in="mort"' })}</div>
  <div class="fields-2">${selectF({ id: 'mc-rate', name: 'rate', label: 'Rate', value: MORT[0].rate, options: MORT.map(m => [m.rate, `${m.term} · ${pct(m.rate)}`]), attrs: 'data-in="mort"' })}${selectF({ id: 'mc-amort', name: 'amort', label: 'Amortization period', value: 25, options: [10, 15, 20, 25, 30].map(y => [y, `${y} years`]), attrs: 'data-in="mort"' })}</div>
  ${selectF({ id: 'mc-freq', name: 'freq', label: 'Payment frequency', value: 'monthly', options: [['monthly', 'Monthly'], ['biweekly', 'Every two weeks'], ['accbi', 'Accelerated bi-weekly'], ['weekly', 'Weekly'], ['accwk', 'Accelerated weekly']], attrs: 'data-in="mort"' })}<div id="mc-out" aria-live="polite"></div>`;
}
function calcMortgage() {
  const out = $('#mc-out'); if (!out) return;
  const price = parseAmt($('#mc-price').value), down = parseAmt($('#mc-down').value);
  if (isNaN(price) || isNaN(down) || price <= 0) { out.innerHTML = `<p class="err">${icon('circle-alert')}Enter the home price and down payment in dollars.</p>`; icons(); return; }
  if (down >= price) { out.innerHTML = `<p class="err">${icon('circle-alert')}The down payment must be less than the home price.</p>`; icons(); return; }
  const min = minDown(price), ltv = (price - down) / price, prem = down >= min ? (price - down) * insuranceRate(ltv) : 0;
  const P = price - down + prem, yrs = Number($('#mc-amort').value), freq = $('#mc-freq').value, r = mortgageCalc(P, Number($('#mc-rate').value), yrs, freq);
  const fl = { monthly: 'month', biweekly: 'two weeks', accbi: 'two weeks', weekly: 'week', accwk: 'week' }[freq];
  out.innerHTML = `${down < min ? `<p class="notice notice-bad">${icon('triangle-alert')}<span>The minimum down payment for a ${money0(price)} home is ${money0(min)}. Increase your down payment to see a valid estimate.</span></p>` : ''}
  ${prem ? `<p class="notice notice-warn">${icon('info')}<span>With less than 20% down, mortgage default insurance of about ${money0(prem)} (${(insuranceRate(ltv) * 100).toFixed(2)}%) is added to the mortgage.</span></p>` : ''}
  <div class="result"><p class="muted small">Estimated payment every ${fl}</p><p class="big">${money(r.pmt)}</p><dl class="kv"><dt>Mortgage amount</dt><dd>${money0(P)}</dd><dt>Paid off in</dt><dd>${r.yearsActual.toFixed(1)} years</dd><dt>Interest over the first 5 years</dt><dd>${money0(r.termInterest)}</dd><dt>Total interest (full amortization)</dt><dd>${money0(r.totalInterest)}</dd></dl></div>
  ${lineChart(r.yearly, { h: 180, label: 'Remaining mortgage balance by year', xLabel: k => 'Yr ' + k })}<p class="xs muted">Rates are compounded semi-annually, as is standard for Canadian fixed-rate mortgages. Assumes the rate stays the same for the full amortization.</p>`;
  icons();
}
INPUT.mort = calcMortgage;
function downCalcHTML() { return `<h3>${icon('house')}Down payment calculator</h3>${field({ id: 'dp-price', name: 'price', label: 'Purchase price', value: '850000', prefix: '$', attrs: 'inputmode="decimal" data-in="down"' })}<div id="dp-out" aria-live="polite"></div>`; }
function calcDown() {
  const out = $('#dp-out'); if (!out) return;
  const p = parseAmt($('#dp-price').value);
  if (isNaN(p) || p <= 0) { out.innerHTML = `<p class="err">${icon('circle-alert')}Enter a purchase price, like 650000.</p>`; icons(); return; }
  const min = minDown(p), ltv = (p - min) / p, prem = p < 1500000 ? (p - min) * insuranceRate(ltv) : 0;
  out.innerHTML = `<dl class="kv" style="padding:16px;background:var(--surface);border-radius:12px"><dt>5% of the first $500,000</dt><dd>${money0(0.05 * Math.min(p, 500000))}</dd>${p > 500000 && p < 1500000 ? `<dt>10% of the remaining ${money0(p - 500000)}</dt><dd>${money0(0.1 * (p - 500000))}</dd>` : ''}${p >= 1500000 ? '<dt>Homes $1.5M and over</dt><dd>20% required</dd>' : ''}<dt><strong>Minimum down payment</strong></dt><dd style="font-size:1.15rem">${money0(min)}</dd><dt>Insurance premium at the minimum</dt><dd>${prem ? money0(prem) : 'None'}</dd><dt>20% down (no insurance)</dt><dd>${money0(p * 0.2)}</dd></dl><p class="xs muted">Based on Canadian minimum down payment rules for owner-occupied homes. Confirm current rules before you buy.</p>`;
}
INPUT.down = calcDown;

/* ---------- Loans ---------- */
function pLoans() {
  return `${pageHero('Loans and lines of credit', 'Personal loans and lines of credit', 'Consolidate debt, renovate or cover a big purchase with a predictable payment or flexible access to credit.')}
  <section class="band"><div class="wrap grid g3">
  <div class="card"><span class="feature-ic">${icon('hand-coins')}</span><h3>Personal loan</h3><p><span class="rate">${pct(LOANS.personal)}</span> ${ILL}</p><p class="small muted">Borrow $1,000 to $50,000 with fixed payments over 1 to 7 years. Pay it off early with no prepayment charge.</p></div>
  <div class="card"><span class="feature-ic">${icon('repeat')}</span><h3>Unsecured line of credit</h3><p><span class="rate">${pct(LOANS.loc)}</span> ${ILL}</p><p class="small muted">Borrow what you need, when you need it. Pay interest only on what you use; minimum payments start at interest only.</p></div>
  <div class="card"><span class="feature-ic">${icon('house')}</span><h3>Home equity line of credit</h3><p><span class="rate">${pct(LOANS.secured)}</span> ${ILL}</p><p class="small muted">Borrow against your home equity at a lower rate. Combined with your mortgage, you can generally borrow up to 80% of your home's value.</p></div></div></section>
  <section class="band band-alt"><div class="wrap grid g-side" style="align-items:start"><div class="card card-raised"><h3>${icon('calculator')}Repayment calculator</h3>
  <div class="fields-2">${field({ id: 'ln-amt', name: 'amt', label: 'Loan amount', value: '15000', prefix: '$', hint: 'Between $1,000 and $50,000', attrs: 'inputmode="decimal" data-in="loan"' })}${selectF({ id: 'ln-term', name: 'term', label: 'Repayment term', value: 48, options: [12, 24, 36, 48, 60, 72, 84].map(m => [m, `${m} months (${m / 12} yr)`]), attrs: 'data-in="loan"' })}</div>
  ${selectF({ id: 'ln-rate', name: 'rate', label: 'Product and rate', value: LOANS.personal, options: [[LOANS.personal, `Personal loan · ${pct(LOANS.personal)}`], [LOANS.loc, `Line of credit (paid like a loan) · ${pct(LOANS.loc)}`], [LOANS.secured, `Secured line of credit · ${pct(LOANS.secured)}`]], attrs: 'data-in="loan"' })}<div id="ln-out" aria-live="polite"></div></div>
  <div class="card"><h3>Eligibility</h3>${ticks(['Be the age of majority in your province or territory', 'Be a Canadian resident with a Canadian bank account', 'Have a steady source of income', 'Pass a credit check (soft check to see your rate in a real application)'])}<p class="small muted">Your actual rate would depend on your credit history, income and existing debts.</p><button class="btn btn-secondary" data-go="contact">Talk to a lending specialist</button></div></div></section>`;
}
function calcLoan() {
  const out = $('#ln-out'); if (!out) return;
  const P = parseAmt($('#ln-amt').value);
  if (isNaN(P) || P < 1000 || P > 50000) { out.innerHTML = `<p class="err">${icon('circle-alert')}Enter an amount between $1,000 and $50,000.</p>`; icons(); return; }
  const n = Number($('#ln-term').value), r = loanCalc(P, Number($('#ln-rate').value), n);
  out.innerHTML = `<div class="result"><p class="muted small">Estimated monthly payment</p><p class="big">${money(r.pmt)}</p><dl class="kv"><dt>Number of payments</dt><dd>${n}</dd><dt>Total interest</dt><dd>${money(r.interest)}</dd><dt>Total repaid</dt><dd>${money(r.total)}</dd></dl></div><p class="xs muted">Estimate with a fixed rate and monthly payments.</p>`;
}
INPUT.loan = calcLoan;

/* ---------- Investing ---------- */
function pInvesting() {
  return `${pageHero('Investing and retirement', 'Investing and retirement', 'Learn how registered plans, GICs and mutual funds can work together toward your goals.')}
  <section class="band"><div class="wrap">${secHead('Registered plans', 'TFSA, RRSP and FHSA at a glance')}
  <div class="tbl-wrap"><table class="cmp"><thead><tr><th>Feature</th><th>TFSA</th><th>RRSP</th><th>FHSA</th></tr></thead><tbody>
  <tr><th scope="row">Purpose</th><td>Any savings goal</td><td>Retirement</td><td>Buying a first home</td></tr>
  <tr><th scope="row">Contributions</th><td>Not tax-deductible</td><td>Tax-deductible</td><td>Tax-deductible</td></tr>
  <tr><th scope="row">Withdrawals</th><td>Tax-free, any time</td><td>Taxed as income (except Home Buyers' Plan and Lifelong Learning Plan)</td><td>Tax-free for a qualifying first home</td></tr>
  <tr><th scope="row">Limit</th><td>Annual dollar limit set by the federal government; unused room carries forward</td><td>18% of last year's earned income, up to the annual maximum</td><td>$8,000 a year, $40,000 lifetime</td></tr>
  <tr><th scope="row">Who can open</th><td>Residents 18+ with a SIN</td><td>Anyone with earned income, until the end of the year they turn 71</td><td>First-time home buyers, 18+, resident in Canada</td></tr></tbody></table></div>
  <p class="disclaimer" style="margin-top:10px">General information only, not tax advice. Check current limits with the Canada Revenue Agency.</p></div></section>
  <section class="band band-alt"><div class="wrap grid g2"><div class="stack">${secHead('GICs', 'Guaranteed Investment Certificates', 'Lock in a rate for a fixed term. Your principal is guaranteed by the issuer.')}
  <div class="tbl-wrap"><table><thead><tr><th>Term</th><th class="num">Rate</th><th class="num">Minimum</th></tr></thead><tbody>${GICS.map(g => `<tr><td>${g.term}</td><td class="num">${pct(g.rate)}</td><td class="num">${money0(g.min)}</td></tr>`).join('')}</tbody></table></div><p class="xs muted">Rates are subject to change. Minimum deposits apply.</p></div>
  <div class="prose"><p class="eyebrow">Mutual funds</p><h2>What is a mutual fund?</h2><p>A mutual fund pools money from many investors to buy a mix of stocks, bonds or other investments chosen by a professional manager.</p>${ticks(['Diversification: one fund can hold hundreds of investments.', 'Fees: the management expense ratio (MER) is charged every year and reduces your return.', 'Value changes: unlike a GIC, a fund\'s value can go down as well as up.'])}<p class="small muted">Mutual funds are not guaranteed, their values change frequently and past performance may not be repeated.</p></div></div></section>
  <section class="band"><div class="wrap grid g2"><div class="stack">${secHead('Risk', 'Understand investment risk')}
  ${[['Low', 'good', 'GICs, high-interest savings, money market funds. Steady and predictable, with lower long-term growth.'], ['Medium', 'warn', 'Balanced funds with stocks and bonds. Moderate ups and downs, more growth potential.'], ['High', 'bad', 'Equity funds and individual stocks. Large swings in value are possible; best for long time horizons.']].map(([l, c, d]) => `<div class="row" style="align-items:flex-start;flex-wrap:nowrap"><span class="chip chip-${c}" style="min-width:70px;justify-content:center">${l}</span><p class="small">${d}</p></div>`).join('')}</div>
  <div class="card card-raised"><h3>${icon('gauge')}Quick risk profile</h3><form class="form" data-form="risk">${[['q1', 'When will you need this money?', [['1', 'Within 3 years'], ['2', 'In 3 to 10 years'], ['3', 'In more than 10 years']]], ['q2', 'If your investment fell 15% in a month, you would…', [['1', 'Sell to avoid further losses'], ['2', 'Wait and see'], ['3', 'Invest more while prices are lower']]], ['q3', 'Your main goal is to…', [['1', 'Protect what I have'], ['2', 'Balance growth and stability'], ['3', 'Grow as much as possible']]]].map(([n, q, opts]) => `<fieldset style="border:0;padding:0;margin:0" class="stack-sm"><legend class="label" style="margin-bottom:6px">${q}</legend>${opts.map(([v, l]) => `<label class="check"><input type="radio" name="${n}" value="${v}" ${v === '2' ? 'checked' : ''}>${l}</label>`).join('')}</fieldset>`).join('')}<button class="btn btn-primary">See my profile</button><div id="risk-out" aria-live="polite"></div></form></div></div></section>
  <section class="band band-alt"><div class="wrap">${secHead('Retirement planning', 'Resources to plan your retirement')}<div class="grid g3">${ARTICLES.filter(a => ['Retirement', 'Investing'].includes(a.cat)).slice(0, 3).map(articleCard).join('')}</div>
  <p class="disclaimer" style="margin-top:24px">Nothing on this page is investment, tax or legal advice. Investments other than GICs and deposits are not guaranteed and may lose value.</p></div></section>`;
}
FORMS.risk = f => {
  const s = ['q1', 'q2', 'q3'].reduce((t, k) => t + Number(f[k].value), 0);
  const [p, d] = s <= 4 ? ['Conservative', 'You value stability. A mix weighted to GICs, savings and bonds may suit you.'] : s <= 7 ? ['Balanced', 'You want growth with moderate ups and downs. A mix of stocks and bonds may suit you.'] : ['Growth', 'You have a long time horizon and accept larger swings for higher growth potential.'];
  $('#risk-out').innerHTML = `<div class="notice notice-good">${icon('circle-check')}<span><strong>${p} profile.</strong> ${d} This quiz is not a suitability assessment. Speak with an advisor before you invest.</span></div>`; icons();
};
