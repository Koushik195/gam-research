// Aequs: write the derived EV/EBITDA and EV/Sales multiples into assumptions.json. AEQUS.ctx.js derives them (own one-year-forward
// multiple median over the recently-listed window, 1-Jan-2026 to 30-Sep-2026, on every daily close, x the defence/aerospace peers'
// move against their own medians over the same window; nearest half-turn; bull = no move, bear = 25th percentile x move). This
// script stores them, with the "why" text, so the engine and the Excel model carry the same target. Run until "unchanged".
// Usage: node tools/authoring/AEQUS.val.js (also run by AEQUS.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'AEQUS', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./AEQUS.ctx')];
  const X = require('./AEQUS.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const ev = as.valuation.blend.methods.find(m => m.key === 'ev'), evs = as.valuation.blend.methods.find(m => m.key === 'evs');
  const names = X.USED.map(X.shortName).join(', ');
  const evWhy = `How the street values Aequs: JM Financial uses EV/EBITDA (26x FY30E, discounted back; 26-May-2026), the only multiple method disclosed (Nuvama uses a DCF; IIFL does not say); P/E cannot be used while the group makes losses. House rule (PLAYBOOK §4/§7c, recently-listed rule): own one-year-forward EV/EBITDA on every daily close from 1-Jan-2026 (the listing month skipped) to 30-Sep-2026 has a median of ${X.n1(X.EVW.med)}x (25th percentile ${X.n1(X.EVW.p25)}x, ${X.EVW.n} closes); the defence/aerospace peers (${names}) trade ${X.pc1(X.secEv)} against their own medians over the same window, so the base multiple is ${X.n1(X.EVW.med)}x × ${X.n2(X.kEv)} = ${X.evMULT.base}x to the nearest half-turn (bull ${X.evMULT.bull}x with no sector move; bear ${X.evMULT.bear}x = 25th percentile × move). Applied to Sep-28E EBITDA of ₹${X.n0(X.ebitdaSep)} cr less net debt at the target date.`;
  const evsWhy = `Cross-check: own forward EV/Sales median over the same window ${X.n2(X.EVSW.med)}x × the peers' market-cap-to-sales move (${X.pc1(X.secMs)}) = ${X.evsMULT.base}x Sep-28E revenue of ₹${X.n0(X.salesSep)} cr.`;
  const same = (m, k) => ['base', 'bull', 'bear'].every(c => m.multiple?.[c] === k[c]);
  const changed = !same(ev, X.evMULT) || !same(evs, X.evsMULT) || ev.why !== evWhy || evs.why !== evsWhy;
  if (changed) {
    ev.multiple = { ...X.evMULT }; ev.why = evWhy;
    evs.multiple = { ...X.evsMULT }; evs.why = evsWhy;
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`AEQUS.val: updated. EV ${JSON.stringify(X.evMULT)} EV/S ${JSON.stringify(X.evsMULT)}. Re-run node src/model.js AEQUS, then node tools/authoring/AEQUS.js.`);
  } else console.log(`AEQUS.val: unchanged. EV ${JSON.stringify(X.evMULT)} EV/S ${JSON.stringify(X.evsMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
