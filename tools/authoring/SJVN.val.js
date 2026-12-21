// SJVN: the street's most-used method, price-to-book (HDFC Securities 2.0x FY28E book, Feb-2026; Elara's sum of the parts
// is ~60% a 2.0x P/B on FY28E regulated equity, Feb-2026; Monarch averages 15x P/E and 10x EV/EBITDA, Dec-2025; JM
// Financial does not disclose) on the house rules: SJVN's own median one-year-forward P/B since Apr-2021 (exact book) x
// the nine power peers' five-year P/B move (exact book, SJVN excluded), to 0.05x, on Sep-28E consolidated owners' book
// (half FY28E + half FY29E). Bull/bear: 75th / 25th percentile x the same factor. No sum of the parts: SJVN has no listed
// holding; Buxar (STPL), SJVN Green Energy and the Nepal companies are wholly owned and sit in consolidated book.
// Also syncs the business, other-income and dividend builds. Usage: node tools/authoring/SJVN.val.js (also run by SJVN.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'SJVN', 'research', 'assumptions.json');

function syncMultiples() {
  const B = require('./SJVN.build');
  const s = B.sync();
  for (const key of Object.keys(require.cache)) if (/SJVN\.mult/.test(key)) delete require.cache[key];
  const X = require('./SJVN.mult');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as), ms = as.valuation.blend.methods;
  const pb = ms.find(m => m.key === 'pb'), pe = ms.find(m => m.key === 'pe'), f2 = x => x.toFixed(2), p = x => `${x >= 0 ? '+' : '-'}${Math.abs(x).toFixed(2)}%`;
  pb.multiple = { ...X.MULT.pb };
  pe.multiple = { ...X.MULT.pe };
  pb.why = `How the street values SJVN: price-to-book (HDFC Securities 2.0x FY28E book, Feb-2026; Elara's sum of the parts is mostly 2.0x FY28E regulated equity plus 12x EV/EBITDA on renewables, Feb-2026); Monarch averages 15x P/E and 10x EV/EBITDA (Sep-27E, Dec-2025); JM Financial does not disclose. Ours, on the house rule: ${X.MULT.pb.base}x = SJVN's own median one-year-forward P/B since Apr-2021 (${f2(X.HPB.med)}x, exact book, ${X.HPB.n} points) x the nine power peers' five-year P/B move (${p(X.PB5.f)}, exact book, SJVN excluded), to 0.05x, on Sep-28E owners' book (half FY28E + half FY29E). Bull/bear ${X.MULT.pb.bull}x / ${X.MULT.pb.bear}x (75th / 25th percentile ${f2(X.HPB.p75)}x / ${f2(X.HPB.p25)}x x the same factor). The window straddles a regime break: ${f2(X.HPB_PRE.med)}x before Jul-2023, ${f2(X.HPB_RR.med)}x after; the post-break window gives ${X.SENS[1].m}x (a sensitivity row and a flag).`;
  pe.why = `Cross-check. ${X.MULT.pe.base}x = SJVN's own median one-year-forward P/E since Apr-2021 on EPS before one-offs (${X.HPE.med}x; ${X.HPE_R.med}x on reported EPS; FY26 left out as a trough year) x the power set's five-year P/E move (${X.REF.pe.toFixed(2)}%), half-turn; bull/bear ${X.MULT.pe.bull}x / ${X.MULT.pe.bear}x.`;
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`SJVN.val: builds ${s.changed ? 'updated' : 'unchanged'}; multiples ${changed ? 'updated' : 'unchanged'}${s.changed || changed ? ' (re-run node src/model.js SJVN, then node tools/authoring/SJVN.js)' : ''}. P/B ${X.MULT.pb.base}x (bull ${X.MULT.pb.bull}x, bear ${X.MULT.pb.bear}x); P/E ${X.MULT.pe.base}x.`);
  return { changed: changed || s.changed, X };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
