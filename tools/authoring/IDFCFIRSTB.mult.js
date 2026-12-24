// IDFC First Bank: own forward P/B history and the target-multiple derivation (as of 30-Sep-2026). Method as in the
// bank-set note at the top of FEDERALBNK.ctx.js (book per share = Screener charts.pb "Book value" steps, not rounded;
// set move from FEDERALBNK.bankset.js). Read-only use of the bank-set file.
// Forward P/B (house definition, forwardSeries): price ÷ book at the next-but-one March (Apr-25 → Mar-27). March books
// FY22-FY26 are the published ones; FY27E and FY28E come from our model.
// Share issues inside the window:
//  - IDFC Ltd merger (effective 1-Oct-2024): as-traded book per share (GUIDES: use as-traded book), no adjustment.
//  - ₹7,500 cr CCPS to Warburg Pincus / ADIA at ₹60 (announced 17-Apr-2025, converted Oct-2025), above book (~₹52):
//    share-issue-neutral series (GODREJPROP.mult.js / PRESTIGE.mult.js practice): for dates before the announcement
//    whose forward March book already includes the issue (forward year FY26 or later), add the proceeds to market value.
//    The unadjusted "rule as written" median is kept as a sensitivity row.
const fs = require('fs');
const path = require('path');
const BS = require('./FEDERALBNK.bankset');
const ROOT = path.join(__dirname, '..', '..');
const ASOF = '2026-09-30', FROM = '2021-04-01', ANN = '2025-04-17', PROCEEDS = 7500;

function compute(M) {
  const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'IDFCFIRSTB', 'screener.json'), 'utf8'));
  const me = BS.bank('IDFCFIRSTB');
  const F = M.forecast.F, fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
  const marBook = fy => (me.steps.find(([x]) => x >= `${fy}-04-01` && x <= `${fy}-07-15`) || [])[1] ?? null;
  const book = {}; for (let fy = 2017; fy <= 2026; fy++) book[fy] = marBook(fy);
  book[2027] = F.bvps[0]; book[2028] = F.bvps[1];
  // shares in issue (crore) by date: equity capital ÷ ₹10 at each March (as traded); the CCPS converted in Oct-2025
  const bs = S.tables['balance-sheet'], sh = {}; bs.periods.forEach((p, i) => { if (/^Mar/.test(p)) sh[+p.slice(4, 8)] = bs.rows['Equity Capital'][i] / 10; });
  const sharesAt = d => { const y = +d.slice(0, 4), m = +d.slice(5, 7); const fyEnd = m >= 4 ? y : y - 1; return sh[fyEnd] ?? sh[2026]; };
  const px = S.charts.price.Price.filter(([d, v]) => d >= '2016-04-01' && d <= ASOF && v > 0);
  const raw = [], adj = [];
  for (const [d, p] of px) {
    const fy = fyOf(d), b = book[fy]; if (!(b > 0)) continue;
    raw.push([d, p / b]);
    const n = sharesAt(d), pre = d < ANN && fy >= 2026;
    adj.push([d, pre ? (p * n + PROCEEDS) / (b * (n + PROCEEDS / 60)) : p / b]);
  }
  const med = BS.med, win = (s, a, z = '9999') => s.filter(([d]) => d >= a && d <= z).map(x => x[1]);
  const pct = (s, a, q) => { const v = win(s, a).sort((x, y) => x - y); return v[Math.floor(v.length * q)]; };
  const set = BS.setMove('IDFCFIRSTB'), set5 = BS.setMove('IDFCFIRSTB', { five: true });
  const large = BS.setMove('IDFCFIRSTB', { syms: BS.LARGE }), allNine = BS.setMove('IDFCFIRSTB', { syms: BS.MEMBERS });
  const R = {
    raw, adj, book,
    medAdj: med(win(adj, FROM)), medRaw: med(win(raw, FROM)), med5: med(win(adj, '2021-09-30')),
    medPostMfi: med(win(adj, '2024-04-01')), medPreMfi: med(win(adj, FROM, '2024-03-31')),
    p25: pct(adj, FROM, 0.25), p75: pct(adj, FROM, 0.75), min: Math.min(...win(adj, FROM)), max: Math.max(...win(adj, FROM)),
    n: win(adj, FROM).length, fwdNow: adj.at(-1)[1], trail: me,
    set, set5, large, allNine,
  };
  const r = (x, s = 0.05) => Math.round(x / s) * s;
  R.derived = r(R.medAdj * (1 + set.move / 100));
  R.sens = {
    ruleAsWritten: R.medRaw * (1 + set.move / 100), five: R.med5 * (1 + set5.move / 100), large: R.medAdj * (1 + large.move / 100),
    allNine: R.medAdj * (1 + allNine.move / 100), noFactor: R.medAdj, ownTrailMove: R.medAdj * (1 + me.moveTrail / 100),
  };
  return R;
}
module.exports = { compute };

if (require.main === module) {
  const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'IDFCFIRSTB.json'), 'utf8'));
  const R = compute(M), f = v => v.toFixed(3);
  console.log('books', JSON.stringify(R.book));
  console.log('fwd P/B median since Apr-21 adj', f(R.medAdj), 'raw', f(R.medRaw), '5y', f(R.med5), 'post-MFI(Apr-24)', f(R.medPostMfi), 'pre', f(R.medPreMfi), 'p25', f(R.p25), 'p75', f(R.p75), 'min', f(R.min), 'max', f(R.max), 'n', R.n, 'now', f(R.fwdNow));
  console.log('set', R.set.syms.join(','), R.set.move.toFixed(2), '5y', R.set5.move.toFixed(2), 'large', R.large.move.toFixed(2), 'all9', R.allNine.move.toFixed(2), 'own trailing move', R.trail.moveTrail.toFixed(2));
  console.log('derived', R.derived.toFixed(2), 'sens', JSON.stringify(Object.fromEntries(Object.entries(R.sens).map(([k, v]) => [k, +v.toFixed(3)]))));
  for (const y of ['2021', '2022', '2023', '2024', '2025', '2026']) console.log(y, f(BS.med(R.adj.filter(([d]) => d.startsWith(y)).map(x => x[1]))));
}
