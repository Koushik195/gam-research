// Daily prices for the website. Puts the latest exchange close on the two list pages, Initiating Coverage
// and Quarterly Update, without re-exporting anything else. Reports, targets and ratings on the website stay
// exactly as last deployed by tools/deploy-pages.js. Only the price-driven figures are recomputed, with the
// same formulas the app uses (src/live-market.js): price, market cap, P/E, P/B (lenders), upside and the
// rule-now rating. A target is restated per share after a bonus or split, as in the app.
//
// How: keeps its own clone of the gh-pages branch in ../gam-research-pages, resets it to what is live,
// edits api/coverage.json, api/universe.json and the price note on the two list pages, then makes one
// normal (not forced) commit and push. If nothing newer than the website's close is on file, it does nothing.
// Run by the Windows task "GAM Research daily prices" each weekday evening. By hand:
//   node tools/publish-prices.js [--dry-run]
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const live = require('../src/live-market.js');

const ROOT = path.join(__dirname, '..');
const DIR = path.join(ROOT, '..', 'gam-research-pages');
const REMOTE = 'https://github.com/Koushik195/gam-research.git';
const DRY = process.argv.includes('--dry-run');
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dt = d => { const [y, m, day] = String(d).split('-'); return `${+day} ${MON[+m - 1]} ${y}`; };
const git = (args, cwd = DIR) => execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
const log = (...a) => console.log(new Date().toISOString().slice(0, 19).replace('T', ' '), ...a);
const r2 = v => (typeof v === 'number' && Number.isFinite(v) ? Math.round(v * 100) / 100 : v);

function syncClone() {
  if (!fs.existsSync(path.join(DIR, '.git'))) {
    // Files exactly as on the website (no CRLF conversion), so a commit changes only what this script edits.
    git(['clone', '-q', '-c', 'core.autocrlf=false', '--depth', '1', '--branch', 'gh-pages', '--single-branch', REMOTE, DIR], ROOT);
  }
  // This folder is only ever written by this script: make it match the live website exactly.
  git(['config', 'core.autocrlf', 'false']);
  git(['fetch', '-q', '--depth', '1', 'origin', 'gh-pages']);
  git(['reset', '-q', '--hard', 'origin/gh-pages']);
}

// The call as published: undo a restatement already applied to the website copy, so atPrice() can apply
// the share changes from the publish date to today's close afresh.
function asPublished(st) {
  if (!st?.restated) return st;
  const f = st.restated.factor;
  return { ...st, tp: st.restated.publishedTp, bull: r2(st.bull * f), bear: r2(st.bear * f), restated: null };
}

function update() {
  const C = live.info();
  const covFile = path.join(DIR, 'api', 'coverage.json'), uniFile = path.join(DIR, 'api', 'universe.json');
  const cov = JSON.parse(fs.readFileSync(covFile, 'utf8')), uni = JSON.parse(fs.readFileSync(uniFile, 'utf8'));
  const was = cov.prices || {};
  if (!C?.date) return { skip: 'no closing prices on file' };
  if (C.date < (was.date || '')) return { skip: `the website already has a newer close (${was.date}) than this computer (${C.date})` };
  const pages = ['index.html', path.join('library', 'index.html')].map(f => path.join(DIR, f));
  const note = `prices: exchange close of ${dt(C.date)}, updated each trading evening`;
  const notesDone = pages.every(f => fs.readFileSync(f, 'utf8').includes(note));
  if (C.date === was.date && (C.bse || null) === (was.bse || null) && notesDone) return { skip: `the website is already on the ${dt(C.date)} close` };

  const rows = cov.companies || cov.rows;
  let moved = 0, missing = [];
  for (const row of rows) {
    const L = live.quote(row.symbol);
    if (!L || !row.status) { missing.push(row.symbol); continue; }
    const before = row.status;
    row.status = live.atPrice(asPublished(before), L, row.symbol);
    if (row.status.rating !== before.rating) throw new Error(`${row.symbol}: rating changed (${before.rating} -> ${row.status.rating}); the daily job must never change a call`);
    Object.assign(row, { marketCap: L.mcap ?? row.marketCap, pe: L.pe ?? null, peLoss: !!L.peLoss, pb: L.lender ? L.pb : null, lender: !!L.lender });
    if (row.status.priceDate !== before.priceDate) moved++;
  }
  for (const c of uni.companies) {
    const L = live.quote(c.symbol);
    if (!L) continue;
    Object.assign(c, { 'CMP Rs.': L.price, 'Mar Cap Rs.Cr.': L.mcap, 'P/E': L.pe, peLoss: L.peLoss, 'P/B': L.lender ? L.pb : null, lender: L.lender, priceDate: L.date, priceSource: L.source });
  }
  if (missing.length > rows.length * 0.05) throw new Error(`no close for ${missing.length} of ${rows.length} companies (${missing.slice(0, 10).join(', ')}...): not publishing`);
  cov.prices = C; uni.prices = C;
  fs.writeFileSync(covFile, JSON.stringify(cov));
  fs.writeFileSync(uniFile, JSON.stringify(uni));
  for (const f of pages) {
    const s = fs.readFileSync(f, 'utf8');
    fs.writeFileSync(f, s.replace(/(<div class="snapnote">Snapshot exported [^·<]*· )[^<]*(<\/div>)/, `$1${note}$2`));
  }
  return { from: was.date, to: C.date, moved, rows: rows.length, missing };
}

(async () => {
  const r = await live.refreshCloses().catch(e => ({ error: e.message }));
  log('closing prices:', JSON.stringify(r));
  syncClone();
  const u = update();
  if (u.skip) { log('nothing to publish:', u.skip); return; }
  log(`prices ${u.from} -> ${u.to}: ${u.moved} of ${u.rows} companies moved${u.missing.length ? `; no close for ${u.missing.join(', ')}` : ''}`);
  if (DRY) { log('dry run: not committed. Changed files:', git(['status', '--short']).replace(/\n/g, ' ')); return; }
  git(['add', 'api/coverage.json', 'api/universe.json', 'index.html', 'library/index.html']);
  git(['commit', '-q', '-m', `Prices: exchange close of ${dt(u.to)}`, '-m', 'Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>']);
  try { git(['push', '-q', 'origin', 'HEAD:gh-pages']); }
  catch (e) { // a full deploy landed in between: start again from it, once
    log('push refused, retrying on the latest website:', e.message.split('\n')[0]);
    syncClone(); const u2 = update();
    if (u2.skip) { log('nothing to publish:', u2.skip); return; }
    git(['add', 'api/coverage.json', 'api/universe.json', 'index.html', 'library/index.html']);
    git(['commit', '-q', '-m', `Prices: exchange close of ${dt(u2.to)}`, '-m', 'Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>']);
    git(['push', '-q', 'origin', 'HEAD:gh-pages']);
  }
  log(`published: the website now shows the ${dt(u.to)} close (live in about a minute)`);
})().catch(e => { log('FAILED:', e.message); process.exitCode = 1; });
