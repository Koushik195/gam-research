// NHPC: the street's most-used method (price-to-book on FY28E book: JM Financial 1.8x, Elara 2.0x 'FY28E regulated
// equity'; ICICI Securities uses a sum of the parts, HDFC Securities 14x FY28E EV/EBITDA) on the house rules: NHPC's own
// median one-year-forward P/B since Apr-2021 (exact book) x the nine power peers' five-year P/B move (exact book, NHPC
// excluded), to 0.05x, on Sep-28E consolidated owners' book (half FY28E + half FY29E). Bull/bear: 75th / 25th percentile x
// the same factor. No sum of the parts: NHPC has no listed holding; NHDC, CVPPL and the other subsidiaries are in
// consolidated book (owners' share), the way the P/B brokers value them.
// Also syncs the other-income and tax-plus-minorities builds. Usage: node tools/authoring/NHPC.val.js (also run by NHPC.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'NHPC', 'research', 'assumptions.json');

function syncMultiples() {
  const B = require('./NHPC.build');
  const s = B.sync();
  for (const key of Object.keys(require.cache)) if (/NHPC\.mult/.test(key)) delete require.cache[key];
  const X = require('./NHPC.mult');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as), ms = as.valuation.blend.methods;
  const pb = ms.find(m => m.key === 'pb'), pe = ms.find(m => m.key === 'pe'), f2 = x => x.toFixed(2), p = x => `${x >= 0 ? '+' : '-'}${Math.abs(x).toFixed(2)}%`;
  pb.multiple = { ...X.MULT.pb };
  pe.multiple = { ...X.MULT.pe };
  pb.why = `How the street values NHPC: price-to-book on FY28E book (JM Financial 1.8x, Elara 2.0x, May-2026); ICICI Securities uses a sum of the parts and HDFC Securities 14x FY28E EV/EBITDA. Ours, on the house rule: ${X.MULT.pb.base}x = NHPC's own median one-year-forward P/B since Apr-2021 (${f2(X.HPB.med)}x, exact book, ${X.HPB.n} points) x the nine power peers' five-year P/B move (${p(X.PB5.f)}, exact book, NHPC excluded), to 0.05x, on Sep-28E owners' book (half FY28E + half FY29E). Bull/bear ${X.MULT.pb.bull}x / ${X.MULT.pb.bear}x (75th / 25th percentile ${f2(X.HPB.p75)}x / ${f2(X.HPB.p25)}x x the same factor). The post-2023 re-rating window gives ${X.SENS[1].m}x (a sensitivity row and a flag).`;
  pe.why = `Cross-check. ${X.MULT.pe.base}x = NHPC's own median one-year-forward P/E since Apr-2021 on EPS before one-offs (${X.HPE.med}x; ${X.HPE_R.med}x on reported EPS) x the power set's five-year P/E move (${X.REF.pe.toFixed(2)}%), half-turn; bull/bear ${X.MULT.pe.bull}x / ${X.MULT.pe.bear}x.`;
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`NHPC.val: builds ${s.changed ? 'updated' : 'unchanged'}; multiples ${changed ? 'updated' : 'unchanged'}${s.changed || changed ? ' (re-run node src/model.js NHPC, then node tools/authoring/NHPC.js)' : ''}. P/B ${X.MULT.pb.base}x (bull ${X.MULT.pb.bull}x, bear ${X.MULT.pb.bear}x); P/E ${X.MULT.pe.base}x.`);
  return { changed: changed || s.changed, X };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
