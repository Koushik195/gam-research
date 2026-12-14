// NTPC: the street's method (a sum of the parts with the power business on price-to-book and the listed NTPC Green
// Energy stake at market less a holding-company discount: Axis, MOSL, PL and JM; ICICI Direct uses P/E for the core,
// Geojit EV/EBITDA) on the house rules, carried into the engine as a P/B multiple of consolidated Sep-28E book value
// (CYIENT / HEROMOTOCO pattern), per scenario. Also syncs the other-income and tax-plus-minorities builds.
//   Core (everything except NGEL: NTPC standalone, THDC, NEEPCO, PVUNL, other subsidiaries, JVs at equity, cash) =
//        consolidated Sep-28E BVPS (owners) less NTPC's 89.01% of NGEL's Sep-28E book, x own median forward P/B since
//        Apr-2021 x the nine-peer five-year P/B factor (exact book), to 0.05x. Bull/bear: 75th/25th percentile x factor.
//   NGEL = 750 cr shares x Rs93.37 (30-Sep-2026 close) less 20% (PLAYBOOK §7c listed-stake rule; street uses 20-25%).
//   Minorities: none deducted separately: the core is owners' book (minorities in THDC, PVUNL etc. are already outside
//        it) and NGEL is valued as NTPC's own 89.01%. No double count: NGEL's book is taken out of the core first.
// Usage: node tools/authoring/NTPC.val.js   (also run by NTPC.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'NTPC', 'research', 'assumptions.json');
const MFILE = path.join(__dirname, '..', '..', 'data', 'models', 'NTPC.json');
const SH = 969.6667;

function sotpOf(X, as, M, kase = 'base', coreMult) {
  const N = as.ngelBuild, sc = kase === 'base' ? M.forecast.dcf.blend : M.forecast.scenarios[kase].blend;
  const cons = sc.methods.find(m => m.key === 'pb').metric; // consolidated Sep-28E BVPS for this scenario
  const ngelBv = (X.ngBvps(2028) + X.ngBvps(2029)) / 2, core = cons - ngelBv, mult = coreMult ?? X.MULT.core[kase];
  const coreVal = mult * core, ngelMkt = N.ntpcShares * N.price, ngelCr = ngelMkt * (1 - N.haircut), ngel = ngelCr / SH;
  const total = coreVal + ngel;
  return { kase, cons, ngelBv, core, mult, coreVal, ngelMkt, ngelCr, ngel, total, composite: total / cons };
}

function syncMultiples() {
  const B = require('./NTPC.build');
  const s = B.sync();
  for (const key of Object.keys(require.cache)) if (/NTPC\.mult/.test(key)) delete require.cache[key];
  const X = require('./NTPC.mult');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8')), M = JSON.parse(fs.readFileSync(MFILE, 'utf8'));
  const before = JSON.stringify(as), ms = as.valuation.blend.methods;
  const pb = ms.find(m => m.key === 'pb'), pe = ms.find(m => m.key === 'pe'), f2 = x => x.toFixed(2), p = x => `${x >= 0 ? '+' : '-'}${Math.abs(x).toFixed(2)}%`;
  const R = Object.fromEntries(['base', 'bull', 'bear'].map(c => [c, sotpOf(X, as, M, c)]));
  pb.multiple = Object.fromEntries(Object.entries(R).map(([c, r]) => [c, Math.round(r.composite * 1000) / 1000]));
  pe.multiple = { ...X.MULT.pe };
  const b = R.base;
  pb.why = `How the street values NTPC: a sum of the parts (Axis, MOSL, PL and JM, Jul-Sep 2026): the power business at 1.9-2.3x book or regulated equity (FY28E/Sep-28E) plus the NGEL stake at market less 20-25%. Ours, on the house rule: the core (consolidated owners' book less NTPC's share of NGEL's book, Rs${f2(b.core)} a share at Sep-28E) at ${b.mult}x = NTPC's own median one-year-forward P/B since Apr-2021 (${f2(X.HPB.med)}x, exact book, ${X.HPB.n} points) x the nine power peers' five-year P/B move (${p(X.PB5.f)}, exact book), to 0.05x; plus NGEL at 750 cr shares x Rs93.37 less 20% (Rs${Math.round(b.ngel)} a share). Total Rs${Math.round(b.total)} = ${b.composite.toFixed(3)}x consolidated Sep-28E BVPS (Rs${f2(b.cons)}). Bull/bear: core at ${R.bull.mult}x / ${R.bear.mult}x (75th / 25th percentile x factor) on scenario book; NGEL unchanged.`;
  pe.why = `Cross-check. ${X.MULT.pe.base}x = NTPC's own median one-year-forward P/E since Apr-2021 on EPS before one-offs (${X.HPE.med}x; ${X.HPE_R.med}x on reported EPS) x the power set's five-year P/E move (${X.REF.pe}%), half-turn; bull/bear ${X.MULT.pe.bull}x / ${X.MULT.pe.bear}x. Consolidated EPS, so NGEL counts at its share of profit, not at market.`;
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`NTPC.val: builds ${s.changed ? 'updated' : 'unchanged'}; multiples ${changed ? 'updated' : 'unchanged'}${s.changed || changed ? ' (re-run node src/model.js NTPC, then node tools/authoring/NTPC.js)' : ''}. SOTP base Rs${Math.round(b.total)} (${b.composite.toFixed(3)}x), bull Rs${Math.round(R.bull.total)}, bear Rs${Math.round(R.bear.total)}.`);
  return { changed: changed || s.changed, R };
}

module.exports = { syncMultiples, sotpOf, SH };
if (require.main === module) syncMultiples();
