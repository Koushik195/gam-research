// NLC India: the street's method (a sum of the parts: Axis Securities, 29-May-2026, the only broker before 30-Sep that
// discloses one; SBI Securities gives no method) on the house rules, carried into the engine as a P/B multiple of
// consolidated Sep-28E book value per scenario (the NTPC.val.js pattern). Also syncs the other-income and tax builds.
//   Core = everything except NIRL (lignite mines at Neyveli and Barsingsar, the lignite power stations, NLC's 89% of NTPL,
//        51% of NUPPL (Ghatampur), Talabira coal incl. merchant sales, cash and debt outside NIRL) = consolidated Sep-28E
//        owners' book less NIRL's Sep-28E book, x NLC's own median one-year-forward P/B since Apr-2021 x the nine power
//        peers' five-year P/B move (exact book), to 0.05x. No part has a listed history of its own, so each takes the
//        company's own median on the street's metric (house rule). Axis splits the core into thermal (1.8x FY33 regulated
//        equity), mining (2.5x Mar-28E regulated equity) and merchant coal (7.0x EV/EBITDA); NLC publishes neither a
//        regulated-equity schedule we can forecast nor coal profits apart from lignite, so we keep them on book.
//   NIRL (100%) = own median one-year-forward EV/EBITDA since Apr-2021 x the peers' five-year EV/EBITDA move (0.00%), to
//        a half-turn (Axis: 6.5x Mar-28E EBITDA), on NIRL's Sep-28E EBITDA, less NIRL's net debt at Sep-27E (reBuild).
//   Minorities: deducted once. The core is owners' book (UPRVUNL's 49% of NUPPL and TNPGCL's 11% of NTPL are outside it);
//        NIRL is valued at 100% because NLC owns 100% (its JV partners' small stakes in plants not yet built are ignored).
//        NIRL's book is taken out of the core first, so it is not counted twice.
// Usage: node tools/authoring/NLCINDIA.val.js   (also run by NLCINDIA.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'NLCINDIA', 'research', 'assumptions.json');
const MFILE = path.join(__dirname, '..', '..', 'data', 'models', 'NLCINDIA.json');
const SH = 138.6637;

function sotpOf(X, as, M, kase = 'base', coreMult, nirlMult) {
  const B = require('./NLCINDIA.build'), N = B.nirl(as);
  const sc = kase === 'base' ? M.forecast.dcf.blend : M.forecast.scenarios[kase].blend;
  const cons = sc.methods.find(m => m.key === 'pb').metric; // consolidated Sep-28E BVPS for this scenario
  const nirlBv = N.bookSep28 / SH, core = cons - nirlBv, mult = coreMult ?? X.MULT.core[kase], em = nirlMult ?? X.MULT.nirl[kase];
  const coreVal = mult * core, nirlEv = em * N.ebitda, nirlEq = nirlEv - N.netDebt, nirl = nirlEq / SH;
  const total = coreVal + nirl;
  return { kase, cons, nirlBv, core, mult, coreVal, em, nirlEv, nirlEq, nirl, N, total, composite: total / cons };
}

function syncMultiples() {
  const B = require('./NLCINDIA.build');
  const s = B.sync();
  for (const key of Object.keys(require.cache)) if (/NLCINDIA\.(mult|build)/.test(key)) delete require.cache[key];
  const X = require('./NLCINDIA.mult');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8')), M = JSON.parse(fs.readFileSync(MFILE, 'utf8'));
  const before = JSON.stringify(as), ms = as.valuation.blend.methods;
  as.valuation.blend.round = 10;
  const pb = ms.find(m => m.key === 'pb'), pe = ms.find(m => m.key === 'pe'), f2 = x => x.toFixed(2), n0 = x => Math.round(x).toLocaleString('en-IN');
  const p = x => `${x >= 0 ? '+' : '-'}${Math.abs(x).toFixed(2)}%`;
  const R = Object.fromEntries(['base', 'bull', 'bear'].map(c => [c, sotpOf(X, as, M, c)]));
  pb.name = 'SOTP (P/B-led)';
  pb.multiple = Object.fromEntries(Object.entries(R).map(([c, r]) => [c, Math.round(r.composite * 1000) / 1000]));
  pe.multiple = { ...X.MULT.pe };
  const b = R.base, N = b.N;
  pb.why = `How the street values NLC India: a sum of the parts (Axis Securities, 29-May-2026: thermal at 1.8x FY33 regulated equity, mining at 2.5x Mar-28E regulated equity, renewables at 6.5x and merchant coal at 7.0x Mar-28E EV/EBITDA). Ours, on the house rule: the core (consolidated owners' book less NIRL's book, Rs${f2(b.core)} a share at Sep-28E) at ${b.mult}x = NLC's own median one-year-forward P/B since Apr-2021 (${f2(X.HPB.med)}x, ${X.HPB.n} points) x the nine power peers' five-year P/B move (${p(X.PB5.f)}, exact book), to 0.05x; plus NIRL at ${b.em}x = own median forward EV/EBITDA since Apr-2021 (${X.HEV.med.toFixed(1)}x, ${X.HEV.n} weekly closes) x the peers' EV/EBITDA move (0.00%), on Sep-28E EBITDA of Rs${n0(N.ebitda)} cr less net debt of Rs${n0(N.netDebt)} cr at Sep-27E (Rs${Math.round(b.nirl)} a share). Total Rs${Math.round(b.total)} = ${b.composite.toFixed(3)}x consolidated Sep-28E BVPS (Rs${f2(b.cons)}). Bull/bear: core at ${R.bull.mult}x / ${R.bear.mult}x and NIRL at ${R.bull.em}x / ${R.bear.em}x (75th / 25th percentiles x factor) on scenario book.`;
  pe.why = `Cross-check. ${X.MULT.pe.base}x = NLC's own median one-year-forward P/E since Apr-2021 on EPS before exceptional items (${X.HPE.med.toFixed(1)}x, ${X.HPE.n} points; FY24 fails the trough test) x the power set's five-year P/E move (${X.REF.pe}%), half-turn; bull/bear ${X.MULT.pe.bull}x / ${X.MULT.pe.bear}x. NLC's P/E history is unstable because regulatory true-ups swing earnings by 50-100% a year (core EPS Rs5.5 to Rs18.4 over FY22-FY26), which is why the street does not use it.`;
  const changed = JSON.stringify(as) !== before;
  if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
  console.log(`NLCINDIA.val: builds ${s.changed ? 'updated' : 'unchanged'}; multiples ${changed ? 'updated' : 'unchanged'}${s.changed || changed ? ' (re-run node src/model.js NLCINDIA, then node tools/authoring/NLCINDIA.js)' : ''}. SOTP base Rs${Math.round(b.total)} (${b.composite.toFixed(3)}x; core Rs${f2(b.coreVal)}, NIRL Rs${f2(b.nirl)}), bull Rs${Math.round(R.bull.total)}, bear Rs${Math.round(R.bear.total)}.`);
  return { changed: changed || s.changed, R };
}

module.exports = { syncMultiples, sotpOf, SH };
if (require.main === module) syncMultiples();
