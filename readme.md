# Northbridge International Bank: Digital Banking Demo

> **DEMO BANKING APPLICATION. NOT A REAL FINANCIAL INSTITUTION.**
> Northbridge International Bank is fictional. No real accounts, money, cards, payment networks or customer information are used. It is not affiliated with any real company with a similar name.

A front-end demonstration of a Canadian retail banking website, written in plain **HTML, CSS and JavaScript** with no build step. It has public product pages and calculators, a simulated sign-in, a customer dashboard, simulated transfers and payments, credit card management, budgeting tools, settings and customer support.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black) ![Netlify](https://img.shields.io/badge/Netlify-00C7B7?logo=netlify&logoColor=white)

## Project highlights

- Canadian retail banking product catalogue and financial calculators
- Simulated customer dashboard, accounts, transfers and bill payments
- Credit card management, spending insights and savings goals
- Custom SVG charts, client-side routing and modular JavaScript
- Light and dark themes, keyboard navigation and accessibility preferences

## Live demo

[Launch Northbridge International Bank demo](https://northbridge-bank.netlify.app/)

This is a fictional banking portfolio project, not a live financial service.

## Quick start

**Option 1: open the file.** Double-click `index.html`. Everything works offline except the icons and web fonts, which load from a CDN.

**Option 2: run a local dev server with auto-reload** (needs [Node.js](https://nodejs.org) 18 or newer):

```bash
npm start          # live-server on http://localhost:5173, reloads on save
npm run serve      # plain static server on http://localhost:5173
npm run check      # syntax-check all scripts
npm run format     # format the code with Prettier
```

No `npm install` is needed. The scripts use `npx` to fetch pinned tool versions the first time they run.

In VS Code, you can also install the recommended **Live Server** extension, right-click `index.html` and choose **Open with Live Server**.

### Sign-in

| Username | Password |
| --- | --- |
| `james.aleksander` | `Northbridge#2026` |

The credentials are not shown on the sign-in page. They are set in `CREDS` in `js/core.js`, checked in the browser and never sent anywhere.

## Project structure

```
northbridge-international-bank/
├── index.html            Page shell, script load order
├── css/
│   └── styles.css        Design tokens (light and dark), layout, components
├── js/
│   ├── core.js           Helpers, product catalogue, calculators, demo data, state, money movement
│   ├── ui.js             Components, SVG charts, modal, toast, receipts, statements, headers, app shell, router
│   ├── public1.js        Homepage, chequing, savings, cards, mortgages, loans, investing
│   ├── public2.js        Articles, FAQ, locator, business, wealth, about, careers, contact, help, legal, sign-in, account opening
│   ├── app.js            Dashboard, account details, transactions, transfers, bill payments, e-Transfer, scheduled payments
│   ├── app2.js           Credit card, insights and budgets, savings goals, calculators, secure messages, settings
│   └── boot.js           Route table, preferences, session timeout, event delegation, start-up
├── assets/
│   ├── northbridge-icon.svg        Logo mark used across the site
│   ├── northbridge-favicon.svg     Browser-tab icon
│   └── northbridge-logo-*.svg      Full logos (horizontal, stacked, white)
├── scripts/
│   └── check.js          Syntax check used by `npm run check`
├── package.json          Dev scripts (live-server, serve, prettier)
├── .editorconfig  .prettierrc  .gitignore  .vscode/extensions.json
└── README.md
```

The scripts are classic `<script>` files that share globals, so **their load order in `index.html` matters**.

## How it works

- **Routing:** `go('path/param')` sets the current route, and `render()` draws it from `ROUTES` in `boot.js`. Routes marked `auth: true` use the signed-in app shell and redirect to sign-in when you are signed out.
- **Events:** one listener each for clicks, submits and input:
  - `data-go="route"` navigates
  - `data-act="name"` calls `ACT[name]`
  - `<form data-form="name">` calls `FORMS[name]`
  - `data-in="name"` calls `INPUT[name]` as you type
- **State:** everything lives in the `state` object in `core.js`. Transactions are generated from a fixed seed, so the data is the same each time. `postTx()` updates balances and running balances. Transfers, bills, e-Transfers, rewards and goal contributions all go through it, so charts and budgets update straight away.
- **Charts:** hand-written SVG (`barChart`, `lineChart`, `donut` in `ui.js`) that uses the theme's colours.
- **Calculators:** Canadian conventions are used.
  - Mortgage interest is compounded semi-annually.
  - Minimum down payment is 5%, then 10% above $500,000, and 20% at $1.5M or more.
  - Mortgage default insurance premiums are applied below 20% down.
- **Theme and accessibility:** light, dark or system theme; larger text; reduced motion; underlined links. Menus, dialogs and forms work with the keyboard, and fields have labels and clear error messages.

## Data and privacy

- **Local storage:** only display preferences (`nib.prefs`) and, if you opt in, the username (`nib.rememberUser`) are saved.
- **Passwords:** never saved, and no tokens or account data are stored.
- **Reloading:** signs you out and resets all demo data.
- **Inactivity:** the session signs out after 15 minutes without activity.

## Customising

| To change | Edit |
| --- | --- |
| Colours, fonts, spacing | `:root` tokens at the top of `css/styles.css` |
| Products, rates, fees | `CHQ`, `SAV`, `CARDS`, `MORT`, `GICS`, `LOANS`, `FX` in `js/core.js` |
| Demo customer, accounts, balances | `state` in `js/core.js` |
| Generated transactions | `MERCHANTS` and `genTxs()` in `js/core.js` |
| Articles, FAQs, locations, jobs | top of `js/public2.js` |
| Add a page | write a function returning HTML, then add it to `ROUTES` in `js/boot.js` |

## Moving to a real backend

This is not a secure banking system. A production version would need:

- **Server-side API:** authentication done on the server, with sessions in secure, HttpOnly, SameSite cookies.
- **Passwords and sign-in:** passwords hashed with Argon2id or bcrypt, multi-factor authentication, rate limiting and account lockout.
- **Authorisation:** checked on every request, with audit logging of every financial action.
- **Database:** transactions and idempotency keys for money movement.
- **Hardening:** a content security policy, CSRF protection, input validation on the server, and an independent security review and penetration test.

All rates, fees and figures are illustrative examples, not offers. Interac and e-Transfer are trademarks of their owner and are mentioned only to describe the feature. No real payment network is connected.

## Developer

**Abon Bamise (Tense)** — [GitHub profile](https://github.com/Tense731)
