// Tata Power: turn the bottom-up cluster build (assumptions.json segBuild) into the engine's segment growth / margin
// inputs, the unallocated bridge and the other-income line. Idempotent; run before `node src/model.js TATAPOWER`
// (TATAPOWER.js runs it through TATAPOWER.val.js).
// Basis. The company reports cluster EBITDA including other income and regulatory (rate-regulated) income; Screener's
// operating profit (the engine's EBITDA, and the basis of our own-history EV/EBITDA) excludes both, and books them,
// with the share of JVs and exceptional items, in other income. So:
//   engine EBITDA   = Σ cluster EBITDA − unallocated, unallocated = company other income + regulatory income;
//   engine other income = company other income + regulatory income + share of JVs and associates (no one-offs).
// FY26 check: clusters ₹16,090 cr − (₹1,743 cr + ₹1,076 cr) = ₹13,271 cr = Screener operating profit.
// Usage: node tools/authoring/TATAPOWER.build.js
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'TATAPOWER', 'research', 'assumptions.json');
const r4 = v => Math.round(v * 10000) / 10000;
const add = (...a) => a[0].map((_, i) => a.reduce((s, x) => s + x[i], 0));

function segPaths(B) {
  const t = B.thermal, r = B.re, d = B.td, o = B.oth;
  const roof = r.rooftopRev.map((v, i) => v * r.rooftopMarginPct / 100 + r.epcEbitda[i]);
  return {
    thermal: { rev: add(t.mplRev, t.tradRev, t.mundraRev, t.othRev, t.icRev), eb: add(t.mplEbitda, t.tradEbitda, t.mundraEbitda, t.othEbitda) },
    re: { rev: add(r.regenRev, r.mfgRev, r.rooftopRev, r.epcRev, r.elimRev), eb: add(r.regenEbitda, r.mfgEbitda, roof, r.elimEbitda) },
    td: { rev: add(d.mtRev, d.mdRev, d.odRev, d.dlRev, d.tbcbRev, d.othRev), eb: add(d.mtEbitda, d.mdEbitda, d.odEbitda, d.dlEbitda, d.tbcbEbitda, d.othEbitda) },
    oth: { rev: o.rev, eb: o.ebitda },
  };
}

function build() {
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify([as.segments, as.unallocated, as.otherIncome]);
  const B = as.segBuild, P = segPaths(B);
  for (const sg of as.segments) {
    const p = P[sg.key];
    sg.growth = p.rev.map((v, i) => r4((v / (i ? p.rev[i - 1] : sg.base) - 1) * 100));
    sg.revPct = [100, 100, 100];
    sg.marginPct = p.eb.map((e, i) => r4(e / p.rev[i] * 100));
  }
  const O = B.otherIncome;
  as.unallocated = O.company.map((v, i) => v + O.regulatory[i]);
  as.otherIncome = O.company.map((v, i) => v + O.regulatory[i] + O.jv[i]);
  const changed = JSON.stringify([as.segments, as.unallocated, as.otherIncome]) !== before;
  fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  const tot = [0, 1, 2].map(i => Object.values(P).reduce((s, p) => s + p.eb[i], 0));
  console.log(`TATAPOWER.build: ${changed ? 'updated' : 'unchanged'}. Cluster EBITDA ${tot.map(Math.round).join('/')}; less bridge ${as.unallocated.join('/')} = ${tot.map((t, i) => Math.round(t - as.unallocated[i])).join('/')}; other income ${as.otherIncome.join('/')}`);
  return { changed, P };
}

module.exports = { build, segPaths };
if (require.main === module) build();
