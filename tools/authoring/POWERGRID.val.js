// POWERGRID: the street's method (price-to-book on FY28E book: MOSL 2.5x, PL 2.7x, Geojit 2.4x; ICICI Direct uses 17x FY28E
// P/E, Antique 9x FY28E EV/EBITDA, Kotak a sum of the parts) on the house rules: Power Grid's own median one-year-forward
// P/B since Apr-2021 (exact book) x the nine power peers' five-year P/B move (exact book, Power Grid excluded), to 0.05x,
// on Sep-28E consolidated book (half FY28E + half FY29E). Bull/bear: 75th / 25th percentile x the same factor.
// No sum of the parts: the only listed holding is 15% of PGInvIT (about Rs1 a share, already in book at fair value).
// Also syncs the other-income build. Usage: node tools/authoring/POWERGRID.val.js   (also run by POWERGRID.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'POWERGRID', 'research', 'assumptions.json');

function syncMultiples() {
  const B = require('./POWERGRID.build');
  const s = B.sync();
  for (const key of Object.keys(require.cache)) if (/POWERGRID\.mult/.test(key)) delete require.cache[key];
  const X = require('./POWERGRID.mult');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as), ms = as.valuation.blend.methods;
  const pb = ms.find(m => m.key === 'pb'), pe = ms.find(m => m.key === 'pe'), f2 = x => x.toFixed(2), p = x => `${x >= 0 ? '+' : '-'}${Math.abs(x).toFixed(2)}%`;
  pb.multiple = { ...X.MULT.pb };
  pe.multiple = { ...X.MULT.pe };
  pb.why = `How the street values Power Grid: price-to-book on FY28E book (MOSL 2.5x, PL 2.7x, Geojit 2.4x, Aug-2026); ICICI Direct uses 17x FY28E P/E and Antique 9x FY28E EV/EBITDA. Ours, on the house rule: ${X.MULT.pb.base}x = Power Grid's own median one-year-forward P/B since Apr-2021 (${f2(X.HPB.med)}x, exact book, ${X.HPB.n} points) x the nine power peers' five-year P/B move (${p(X.PB5.f)}, exact book, Power Grid excluded), to 0.05x, on Sep-28E book (half FY28E + half FY29E). Bull/bear ${X.MULT.pb.bull}x / ${X.MULT.pb.bear}x (75th / 25th percentile ${f2(X.HPB.p75)}x / ${f2(X.HPB.p25)}x x the same factor). The post-2023 re-rating window gives ${X.SENS[1].m}x (a sensitivity row and a flag).`;
  pe.why = `Cross-check. ${X.MULT.pe.base}x = Power Grid's own median one-year-forward P/E since Apr-2021 on EPS before one-offs (${X.HPE.med}x; ${X.HPE_R.med}x on reported EPS) x the power set's five-year P/E move (${X.REF.pe.toFixed(2)}%), half-turn; bull/bear ${X.MULT.pe.bull}x / ${X.MULT.pe.bear}x.`;
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`POWERGRID.val: other income ${s.changed ? 'updated' : 'unchanged'}; multiples ${changed ? 'updated' : 'unchanged'}${s.changed || changed ? ' (re-run node src/model.js POWERGRID, then node tools/authoring/POWERGRID.js)' : ''}. P/B ${X.MULT.pb.base}x (bull ${X.MULT.pb.bull}x, bear ${X.MULT.pb.bear}x); P/E ${X.MULT.pe.base}x.`);
  return { changed: changed || s.changed, X };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
