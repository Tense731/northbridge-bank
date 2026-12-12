// Syntax-checks every app script, then all of them together in load order
// (catches duplicate top-level names shared across the classic <script> files).
const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const order = ['core', 'ui', 'public1', 'public2', 'app', 'app2', 'boot'];
const files = order.map(n => path.join(__dirname, '..', 'js', `${n}.js`));
let failed = false;

for (const f of files) {
  try { execFileSync(process.execPath, ['--check', f], { stdio: 'pipe' }); console.log(`ok   ${path.basename(f)}`); }
  catch (e) { failed = true; console.error(`FAIL ${path.basename(f)}\n${e.stderr}`); }
}

const bundle = path.join(os.tmpdir(), 'northbridge-bundle-check.js');
fs.writeFileSync(bundle, files.map(f => fs.readFileSync(f, 'utf8')).join('\n'));
try { execFileSync(process.execPath, ['--check', bundle], { stdio: 'pipe' }); console.log('ok   combined bundle'); }
catch (e) { failed = true; console.error(`FAIL combined bundle\n${e.stderr}`); }
fs.unlinkSync(bundle);

process.exit(failed ? 1 : 0);
