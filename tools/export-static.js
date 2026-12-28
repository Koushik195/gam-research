// Export the published library as a static website (for GitHub Pages: no server needed).
// It reads everything from the running app (http://localhost:5180), so start the app first.
//   node tools/export-static.js [--base /gam-research/] [--out site] [--no-pdf]
// Output: <out>/index.html (all companies), library/, company/<SYM>/initiation/, api/*.json|xlsx|pdf,
// static/ (page code, rewritten to static paths), assets/. Only published reports are exported.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const APP = 'http://localhost:5180';
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const B = arg('--base', '/gam-research/');
const OUT = path.resolve(ROOT, arg('--out', 'site'));
const PDF = !process.argv.includes('--no-pdf');
const stamp = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

const write = (rel, data) => { const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, data); };
async function get(p, binary) {
  // One retry on a dropped connection: after a long synchronous step (building the Quarterly Movement data and the
  // live-ranked filter tags) the app has closed its idle keep-alive socket, and the first request on it is reset.
  let r;
  for (let k = 0; ; k++) {
    try { r = await fetch(APP + p); break; } catch (e) {
      if (k < 1 && /ECONNRESET|UND_ERR_SOCKET|EPIPE/.test(e.cause?.code || '')) continue;
      throw new Error(`${p}: ${e.message} (${e.cause?.code || e.cause?.message || 'no detail'})`);
    }
  }
  if (!r.ok) throw new Error(`${p}: HTTP ${r.status}`);
  return binary ? Buffer.from(await r.arrayBuffer()) : r.text();
}

// Rewrite the app's absolute server URLs to static files under the base path.
function rewrite(src, name) {
  let s = src;
  const rep = (from, to) => { if (!s.includes(from)) return; s = s.split(from).join(to); };
  s = s.replace(/(["'`(])\/(static|assets)\//g, `$1${B}$2/`);
  rep('href="/favicon.ico"', `href="${B}assets/guardian-logo.png"`);
  rep('href="/library"', `href="${B}library/"`);
  rep('href="/"', `href="${B}"`);
  // GitHub Pages lets browsers cache files for 10 minutes; 'no-cache' makes the page re-check the data
  // (a cheap 304 when unchanged), so a new export shows up on the next page load.
  const NC = ", { cache: 'no-cache' }";
  rep("fetch('/api/universe')", `fetch('${B}api/universe.json'${NC})`);
  rep("fetch('/api/coverage' + (refresh ? '?refresh=1' : ''))", `fetch('${B}api/coverage.json'${NC})`);
  rep("fetch('/api/coverage')", `fetch('${B}api/coverage.json'${NC})`);
  rep("fetch(`/api/model/${encodeURIComponent(SYMBOL)}${refresh ? '?refresh=1' : ''}`)", `fetch(\`${B}api/model/\${encodeURIComponent(SYMBOL)}.json\`${NC})`);
  rep('fetch(`/api/model/${encodeURIComponent(SYMBOL)}`)', `fetch(\`${B}api/model/\${encodeURIComponent(SYMBOL)}.json\`${NC})`);
  // Results-update page (public/update.js) names its symbol SYM.
  rep('fetch(`/api/model/${encodeURIComponent(SYM)}`)', `fetch(\`${B}api/model/\${encodeURIComponent(SYM)}.json\`${NC})`);
  for (const [kind, ext] of [['excel', 'xlsx'], ['pdf', 'pdf']]) {
    rep(`\`/api/${kind}/\${encodeURIComponent(SYMBOL)}\``, `\`${B}api/${kind}/\${encodeURIComponent(SYMBOL)}.${ext}\``);
    rep(`"/api/${kind}/\${c.symbol}"`, `"${B}api/${kind}/\${c.symbol}.${ext}"`);
    rep(`\`/api/${kind}/\${SYM}\``, `\`${B}api/${kind}/\${SYM}.${ext}\``);
  }
  // Financials tracker: a snapshot of /api/financials (exported companies only), served as a static page.
  rep('href="/financials"', `href="${B}financials/"`);
  rep("fetch('/api/financials')", `fetch('${B}api/financials.json'${NC})`);
  s = s.replace(/(["'`])\/company\/(\$\{[^}]+\})(\/initiation)?/g, (_, q, sym) => `${q}${B}company/${sym}/initiation/`);
  rep("location.pathname.split('/')[2]", `location.pathname.slice(${B.length - 1}).split('/')[2]`);
  // Nothing may still point at the live server.
  const left = s.match(/["'`(]\/(api|company|library|static|assets)\b[^"'`)]{0,40}/g);
  if (left) throw new Error(`${name}: unrewritten server URLs: ${left.join(' | ')}`);
  if (name.endsWith('.html')) {
    const css = '<style>#refresh{display:none!important}.snapnote{position:fixed;right:10px;bottom:8px;font:11px system-ui,sans-serif;color:#6b7280;background:#fffc;padding:3px 8px;border-radius:6px;z-index:50}@media print{.snapnote{display:none}}</style>';
    s = s.replace('</head>', `${css}\n</head>`).replace('</body>', `<div class="snapnote">Snapshot exported ${stamp} · prices as of export</div>\n</body>`);
  }
  return s;
}

(async () => {
  fs.rmSync(OUT, { recursive: true, force: true });
  const cov = JSON.parse(await get('/api/coverage'));
  // tools/export-hold.txt: symbols published locally but held off the website pending review (one per line, # comments)
  const holdFile = path.join(ROOT, 'tools', 'export-hold.txt');
  const HOLD = fs.existsSync(holdFile) ? fs.readFileSync(holdFile, 'utf8').split(/\r?\n/).map(l => l.replace(/#.*/, '').trim()).filter(Boolean) : [];
  if (HOLD.length) console.log(`Held off the website: ${HOLD.join(', ')}`);
  // A report reaches the website only after Team A has checked and committed it: a published report whose
  // research/history.json is not yet tracked in git (e.g. just published by Team B) is left out until then.
  let UNCHECKED = [];
  try {
    const st = require('child_process').execSync('git status --porcelain --untracked-files=all -- data/raw', { cwd: ROOT, encoding: 'utf8' });
    UNCHECKED = [...new Set(st.split(/\r?\n/).map(l => l.match(/^\?\? data\/raw\/([^/]+)\/research\/history\.json$/)).filter(Boolean).map(m => m[1]))];
  } catch (e) { console.warn(`git status failed (${e.message}); exporting without the committed-only check`); }
  if (UNCHECKED.length) console.log(`Not yet checked and committed, held off the website: ${UNCHECKED.join(', ')}`);
  const rows = (cov.rows || cov.companies || cov).filter(r => r.published && !HOLD.includes(r.symbol) && !UNCHECKED.includes(r.symbol));
  const syms = rows.map(r => r.symbol);
  if (Array.isArray(cov)) write('api/coverage.json', JSON.stringify(rows));
  else write('api/coverage.json', JSON.stringify({ ...cov, [cov.rows ? 'rows' : 'companies']: rows }));
  const fin = JSON.parse(await get('/api/financials'));
  write('api/financials.json', JSON.stringify({ ...fin, companies: fin.companies.filter(c => syms.includes(c.symbol)) }));
  const uni = JSON.parse(await get('/api/universe'));
  write('api/universe.json', JSON.stringify({ ...uni, companies: uni.companies.filter(c => syms.includes(c.symbol)) }));

  const PUB = path.join(ROOT, 'public');
  // Only committed page code goes to the website: new uncommitted page files (e.g. a local tool still being
  // built) are left off, and a page with uncommitted edits is exported as last committed.
  const cp = require('child_process');
  let NEWPUB = [], EDITED = [];
  try {
    const lines = cp.execSync('git status --porcelain --untracked-files=all -- public', { cwd: ROOT, encoding: 'utf8' }).split(/\r?\n/);
    NEWPUB = lines.map(l => l.match(/^\?\? public\/(.+)$/)).filter(Boolean).map(m => m[1]);
    EDITED = lines.map(l => l.match(/^.M public\/(.+)$/)).filter(Boolean).map(m => m[1]);
  } catch (e) { console.warn(`git status failed (${e.message}); exporting page files as they are`); }
  if (NEWPUB.length) console.log(`Uncommitted page files, left off the website: ${NEWPUB.join(', ')}`);
  if (EDITED.length) console.log(`Pages with uncommitted edits, exported as last committed: ${EDITED.join(', ')}`);
  const GENERATED = /^(quarterly-movement|universe-tags)\./;           // local build of the Quarterly Movement data; rebuilt below
  for (const f of fs.readdirSync(PUB)) {
    if (fs.statSync(path.join(PUB, f)).isDirectory()) continue;        // public/frozen is exported per company below
    if (NEWPUB.includes(f) || GENERATED.test(f)) continue;
    const txt = EDITED.includes(f) ? cp.execSync(`git show HEAD:public/${f}`, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }) : fs.readFileSync(path.join(PUB, f), 'utf8');
    const out = /\.(js|html)$/.test(f) ? rewrite(txt, f) : txt;
    if (f === 'index.html') write('index.html', out);
    else if (f === 'library.html') write('library/index.html', out);
    else if (f === 'financials.html') write('financials/index.html', out);
    else if (f === 'initiation.html') { for (const s of syms) write(`company/${s}/initiation/index.html`, out); }
    write(`static/${f}`, out);
  }
  // Quarterly Movement: rebuilt from the models for the exported companies only (held or unchecked reports stay off).
  if (fs.existsSync(path.join(PUB, 'quarterly.html')) && !NEWPUB.includes('quarterly.html')) {
    const QM = require('./quarterly-movement.js');
    const D = QM.build({ include: syms });
    D.companies = D.companies.filter(c => syms.includes(c.sym));
    D.behind = D.behind.filter(s => syms.includes(s));
    write('static/quarterly-movement.json', JSON.stringify(D));
    await QM.writeXlsx(D, path.join(OUT, 'static', 'quarterly-movement.xlsx'));
    console.log(`Quarterly Movement: ${D.companies.length} companies`);
  }
  // Home-page filter tags (sector, size) for the exported companies; sizes stay ranked on the full BSE-500 list.
  write('static/universe-tags.json', JSON.stringify(require('./quarterly-movement.js').universeTags({ include: syms })));
  fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
  for (const f of fs.readdirSync(path.join(ROOT, 'assets'))) fs.copyFileSync(path.join(ROOT, 'assets', f), path.join(OUT, 'assets', f));
  write('.nojekyll', '');

  // Results updates: the initiation page shows the report as first published, from the model frozen at its as-of date
  // (public/frozen/<SYM>.json, read by initiation.js); the update page reads the live model. Committed copies only.
  let frozen = 0;
  for (const s of syms) {
    const rel = `frozen/${s}.json`;
    if (!fs.existsSync(path.join(PUB, rel)) || NEWPUB.includes(rel)) continue;
    fs.mkdirSync(path.join(OUT, 'static', 'frozen'), { recursive: true });
    fs.copyFileSync(path.join(PUB, rel), path.join(OUT, 'static', rel));
    frozen++;
  }
  console.log(`Frozen initiation copies: ${frozen}`);

  let n = 0;
  for (const s of syms) {
    write(`api/model/${s}.json`, await get(`/api/model/${s}`));
    write(`api/excel/${s}.xlsx`, await get(`/api/excel/${s}`, true));
    if (PDF) { try { write(`api/pdf/${s}.pdf`, await get(`/api/pdf/${s}`, true)); } catch (e) { console.warn(`PDF ${s}: ${e.message}`); } }
    console.log(`${++n}/${syms.length} ${s}`);
  }
  console.log(`Exported ${syms.length} published reports to ${OUT} (base ${B})`);
})().catch(e => { console.error(e.message); process.exit(1); });
