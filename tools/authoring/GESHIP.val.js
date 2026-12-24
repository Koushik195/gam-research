// GESHIP: writes the derived multiples (GESHIP.mult.js) into assumptions.json. Primary: P/B on Sep-28E book, the closest
// rule-based form of the street's NAV method (Nomura, 28-Sep-2026: 0.75x Sep-28E ex-cash NAV plus net cash). Cross-checks:
// P/E, EV/EBITDA (same construction, the set's P/E and EV/EBITDA moves) and the DCF. NAV itself is a cross-check in the text.
// Usage: node tools/authoring/GESHIP.val.js (also run by GESHIP.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'GESHIP', 'research', 'assumptions.json');

function syncVal() {
  for (const key of Object.keys(require.cache)) if (/GESHIP\.mult/.test(key)) delete require.cache[key];
  const X = require('./GESHIP.mult');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as), ms = as.valuation.blend.methods, by = key => ms.find(m => m.key === key);
  const f2 = x => x.toFixed(2), f1 = x => x.toFixed(1), p = x => `${x >= 0 ? '+' : '-'}${Math.abs(x).toFixed(2)}%`;
  by('pb').multiple = { ...X.MULT.pb };
  by('pe').multiple = { ...X.MULT.pe };
  by('ev').multiple = { ...X.MULT.ev };
  by('pb').why = `How the street values GE Shipping: on net asset value (Nomura, 28-Sep-2026: 0.75x Sep-28E ex-cash NAV plus net cash); our NAV history cannot be rebuilt for past dates, so we use the closest rule-based form, price-to-book. ${X.MULT.pb.base}x = own median one-year-forward P/B since Apr-2021 (${f2(X.HPB.med)}x, ${X.HPB.n} weekly points, no trough test for book) x the five-year P/B move of the 13-name infrastructure-asset set (${p(X.PB5.f)}, exact book; thin-peer rule, ADANIPORTS.ctx.js), to 0.05x, on Sep-28E book (half FY28E + half FY29E). Bull/bear ${X.MULT.pb.bull}x / ${X.MULT.pb.bear}x (75th / 25th percentile ${f2(X.HPB.p75)}x / ${f2(X.HPB.p25)}x x the same move).`;
  by('pe').why = `Cross-check. ${X.MULT.pe.base}x = own median one-year-forward P/E since Apr-2021 (${f1(X.HPE.med)}x on realised forward EPS; no trough year) x the set's five-year P/E move (${p(X.PE5.pe)}), half-turn; bull/bear ${X.MULT.pe.bull}x / ${X.MULT.pe.bear}x.`;
  by('ev').why = `Cross-check. ${X.MULT.ev.base}x = own median one-year-forward EV/EBITDA since Apr-2021 (${f1(X.HEV.med)}x; EV = market value plus net debt at the latest published balance sheet) x the set's five-year EV/EBITDA move (${p(X.PE5.ev)}), half-turn; Sep-28E EBITDA plus Sep-28E net cash.`;
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`GESHIP.val: multiples ${changed ? 'updated (re-run node src/model.js GESHIP, then node tools/authoring/GESHIP.js)' : 'unchanged'}. P/B ${X.MULT.pb.base}x (bull ${X.MULT.pb.bull}x, bear ${X.MULT.pb.bear}x); P/E ${X.MULT.pe.base}x; EV/EBITDA ${X.MULT.ev.base}x.`);
  return { changed, X };
}

module.exports = { syncVal };
if (require.main === module) syncVal();
