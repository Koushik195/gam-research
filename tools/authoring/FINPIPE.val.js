// Finolex Industries: keep assumptions.json in step with the model. Three things are written here, never typed by hand:
// (1) otherIncome (non-treasury) = (Finolex Cables dividend + associate share) ÷ (1 − tax) + misc.: both arrive untaxed in
//     substance (s.80M; associates booked after tax) but the engine taxes all other income, so they are grossed up.
// (2) treasuryYield: the engine treasury (cash + investments − borrowings) also holds the Finolex Cables stake at its Mar-2026 fair
//     value, the associates and Finolex Infrastructure, which earn no interest. The yield is set so that treasury income = 6.5% of
//     the cash part only (FY26: ₹165 cr on ~₹2,500 cr average, 6.6%).
// (3) the primary multiple: the SOTP value per share (core P/E × core Sep-28E EPS + the FCL stake at market less 20%) ÷ Sep-28E EPS,
//     and the EV/EBITDA cross-check multiples, both derived in FINPIPE.ctx.js (KIRLOSENG / FINCABLES.sotp.js precedent).
// Usage: node tools/authoring/FINPIPE.val.js (also run by FINPIPE.js). Re-run node src/model.js FINPIPE after a change.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const FILE = path.join(ROOT, 'data', 'raw', 'FINPIPE', 'research', 'assumptions.json');
const MODEL = path.join(ROOT, 'data', 'models', 'FINPIPE.json');
const r2 = x => Math.round(x * 100) / 100;
const NONCASH = { fcl: 1722.83, associates: 195.42, finolexInfra: 13.42 }; // AR26 standalone note 4, consolidated balance sheet
const NONCASH_TOTAL = Object.values(NONCASH).reduce((s, x) => s + x, 0);
const CASH_YIELD = 6.5;

function syncOtherIncome() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8')), N = as.nonTreasury;
  const want = as.years.map((_, i) => r2((N.fclDividend[i] + N.associate[i]) / (1 - as.taxRate[i] / 100) + N.misc));
  const changed = want.some((w, i) => Math.abs(w - as.otherIncome[i]) > 0.005);
  if (changed) { as.otherIncome = want; fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); }
  console.log(`FINPIPE.val: otherIncome ${changed ? 'updated' : 'unchanged'} ${JSON.stringify(want)}`);
  return changed;
}

function openingTreasury(M) {
  const A = M.annual, F = M.forecast.F, b = A.labels.length - 1;
  const t0 = (A.cash[b] || 0) + (A.investments[b] || 0) - (A.borrowings[b] || 0);
  return F.years.map((_, i) => (i ? F.treasury[i - 1] : t0));
}

function syncYield() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8')), M = JSON.parse(fs.readFileSync(MODEL, 'utf8'));
  const want = openingTreasury(M).map(t => r2(CASH_YIELD * (t - NONCASH_TOTAL) / t));
  const changed = want.some((w, i) => Math.abs(w - as.treasuryYield[i]) > 0.005);
  if (changed) { as.treasuryYield = want; fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); }
  console.log(`FINPIPE.val: treasuryYield ${changed ? 'updated' : 'unchanged'} ${JSON.stringify(want)}`);
  return changed;
}

function syncMultiples() {
  for (const m of ['./FINPIPE.ctx', './FINPIPE.ctx2']) { try { delete require.cache[require.resolve(m)]; } catch (e) { /* not loaded */ } }
  const X = require('./FINPIPE.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const ms = as.valuation.blend.methods, prim = ms.find(m => m.role === 'primary'), ev = ms.find(m => m.key === 'ev');
  const want = Object.fromEntries(['base', 'bull', 'bear'].map(k => [k, r2(X.SOTP[k].implied)]));
  const same = (a, c) => ['base', 'bull', 'bear'].every(k => a?.[k] === c[k]);
  const changed = !same(prim.multiple, want) || !same(ev.multiple, X.evMULT);
  if (changed) { prim.multiple = want; ev.multiple = { ...X.evMULT }; fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); }
  console.log(`FINPIPE.val: multiples ${changed ? 'updated' : 'unchanged'}. Implied P/E ${JSON.stringify(want)} (SOTP ₹${X.SOTP.base.perShare.toFixed(1)} / ₹${X.SOTP.bull.perShare.toFixed(1)} / ₹${X.SOTP.bear.perShare.toFixed(1)}), EV/EBITDA ${JSON.stringify(X.evMULT)}`);
  return changed;
}

function sync() {
  const o = syncOtherIncome(), y = syncYield();
  if (o || y) { console.log('FINPIPE.val: rebuild the model (node src/model.js FINPIPE) and run again.'); return { changed: true }; }
  return { changed: syncMultiples() };
}

module.exports = { sync, syncOtherIncome, syncYield, syncMultiples, openingTreasury, NONCASH, NONCASH_TOTAL, CASH_YIELD };
if (require.main === module) sync();
