// Lodha Developers initiation: shared context for the report parts. As of 30-Sep-2026 (Q1FY27 basis).
//
// METHOD (follows the large-developer note at the top of DLF.ctx.js, points 1-7; realty set from EMBDL.ctx.js):
//   Street: SOTP / NAV (Motilal Oswal 27-Jul-2026: homes at a 20% premium to NAV, rental at a 7.5% cap rate; Emkay 28-Jul-2026:
//   8x EV / embedded EBITDA + land + rental = 21% above its NAV). A like-for-like history of OUR NAV cannot be rebuilt: about
//   60% of a broker NAV is Palava / Upper Thane and data-centre land (Emkay: Rs707 of Rs1,159 a share) and there is no dated,
//   rule-based value for it in past quarters (data-centre land went from Rs2.6 cr to Rs42 cr an acre in five years).
//   So: target = Sep-28E book x [own median forward P/B since 1-Aug-2021 x (1 + realty set's five-year P/B move, LODHA excluded)],
//   to 0.05x (LODHA.mult.js). Bull / bear = 75th / 25th percentile x the same factor. NAV at 1.0x and P/E are cross-checks.
//   WHERE LODHA DIFFERS FROM DLF: (a) own window starts 1-Aug-2021, not 1-Apr-2021 (listed 19-Apr-2021; IPO months skipped);
//   (b) the NAV starts from book equity and adds profit not yet booked (Lodha does not disclose cost to complete on sold homes,
//   so DLF's "receivables less cost to complete" form cannot be used); (c) no listed/JV rental platform to value separately:
//   rental assets stay at cost inside book.
//   ENGINE: no developer working-capital model: neutralised with otherTreasury (EMBDL, DLF); no DCF, cash-flow or net-cash
//   forecast is shown.
const fs = require('fs');
const path = require('path');
const { ruleText, buyBelow: buyAt, sellAbove: sellAt, ratingFor, RULE } = require('../../src/ratings');
const X = require('./LODHA.mult');
const ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', 'LODHA', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), M = X.M;
const F = M.forecast.F, V = M.forecast.dcf, AS = M.forecast.assumptions, SC = M.forecast.scenarios, A = M.annual, Q = M.quarterly;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const neg = s => String(s).replace('-', '−');
const n0 = v => neg(Math.round(v).toLocaleString('en-IN')), n1 = v => neg((Math.round(v * 10) / 10).toFixed(1)), n2 = v => neg((Math.round(v * 100) / 100).toFixed(2));
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`, fx = s => String(s).replace(/Rs ?(?=[0-9])/g, '₹');
const price = M.price.last, sh = F.shares, mcap = price * sh, b = A.labels.length - 1, up = v => (v / price - 1) * 100;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), bvSep28 = mv('pb').metric, epsSep28 = mv('pe').metric;

// ---- NAV cross-check (Rs cr). Book equity + profit not yet booked + land the book carries at old cost. See part6 for the table.
const N = D.navInputs;
const BASE = { r: 12, tax: 25, m: 30, dcPx: N.dcPriceCr, dcBalPx: N.dcLastPriceCr, infra: 12.5, palG: 10, palM: 35, land: null };
const pvf = ([a, c], r) => { let s = 0; for (let j = a; j < c; j++) s += Math.pow(1 + r / 100, -(j + 0.5)); return s / (c - a); };
const T = { sold: [0, 3], launched: [0, 4], pipeline: [1, 9], dcSell: [0, 4], dcBal: [4, 10] };
const navOf = (o = {}) => { const p = { ...BASE, ...o }, at = 1 - p.tax / 100, mg = p.m / 100;
  let pal = 0; for (let t = 6; t <= 30; t++) pal += N.palavaHomesRunRate * Math.pow(1 + p.palG / 100, t) * p.palM / 100 * at / Math.pow(1 + p.r / 100, t);
  const parts = [
    { k: 'book', name: 'Book equity (owners), 30-Jun-2026', v: N.bookOwnersJun26 },
    { k: 'sold', name: 'Profit not yet booked on homes already sold', v: N.rpoMar26 * mg * at * pvf(T.sold, p.r) },
    { k: 'launched', name: 'Launched, unsold stock', v: N.launchedUnsold * mg * at * pvf(T.launched, p.r) },
    { k: 'pipeline', name: 'Pipeline not yet launched', v: (N.unsoldGdv - N.launchedUnsold) * mg * at * pvf(T.pipeline, p.r) },
    { k: 'dcSell', name: 'Data-centre land to be sold (143 acres)', v: N.dcAcresToSell * p.dcPx * (1 - p.infra / 100) * at * pvf(T.dcSell, p.r) },
    { k: 'dcBal', name: 'Other data-centre park land (390 acres)', v: N.dcBalanceAcres * p.dcBalPx * (1 - p.infra / 100) * at * pvf(T.dcBal, p.r) },
    { k: 'palava', name: 'Palava / Upper Thane land beyond the five-year plan', v: p.land != null ? p.land : pal },
  ];
  const nav = parts.reduce((s, x) => s + x.v, 0); return { parts, nav, navPs: nav / sh, pnav: price / (nav / sh) }; };
const NAV = navOf(), NAV_BULL = navOf({ m: 33, r: 11, dcPx: 65, dcBalPx: 60, palG: 12 }), NAV_BEAR = navOf({ m: 27, r: 13, dcPx: N.dcLastPriceCr, dcBalPx: N.dcPrevPriceCr, palG: 8 });
const NAV_STREETLAND = navOf({ land: N.emkayLand }), NAV_11 = navOf({ r: 11 }), NAV_NOLAND = navOf({ land: 0, dcBalPx: 0 });
const part = (n, key) => n.parts.find(x => x.k === key).v;

// ---- Rating, sensitivity rows, street
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const r5 = v => Math.round(v / 5) * 5, row = (k0, m) => { const t = r5(m * bvSep28); return { k: k0, m, t, up: up(t), rating: ratingFor(up(t)) }; };
const SENSV = X.SENS.map(s => row(s.k, s.m));
const pbForBuy = price * (1 + RULE.buy / 100) / bvSep28, pbForSell = price * (1 + RULE.sell / 100) / bvSep28;
const ST = D.street.brokers.filter(s => s.date <= ASOF), LIVE = ST.filter(s => !s.stale), tps = LIVE.map(s => s.tp).sort((a, c) => a - c), medTp = X.medI(tps), tpsAll = ST.map(s => s.tp).sort((a, c) => a - c), medAll = X.medI(tpsAll);
const EMK = ST.find(s => /Emkay/.test(s.broker)), MOSL = ST.find(s => /Motilal/.test(s.broker));
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${MON[+m - 1]}-${y.slice(2)}`; };

// ---- Checks: the derived multiples must be the ones in assumptions.json and must reproduce the engine target
const AF = path.join(RD, 'assumptions.json'), a0 = JSON.parse(fs.readFileSync(AF, 'utf8'));
const N3 = { base: NAV, bull: NAV_BULL, bear: NAV_BEAR }, r1 = v => Math.round(v * 10) / 10;
const want = NAV.parts.map((p0, i) => ({ name: p0.name, adj: Object.fromEntries(Object.entries(N3).map(([c, n]) => [c, r1(n.parts[i].v)])) }));
const m0 = a0.valuation.blend.methods, same = (u, w) => ['base', 'bull', 'bear'].every(c => Math.abs(u[c] - w[c]) < 1e-9);
const drift = a0.valuation.parts.length !== want.length || a0.valuation.parts.some((p0, i) => ['base', 'bull', 'bear'].some(c => Math.abs((p0.adj[c] ?? 0) - want[i].adj[c]) > 0.06)) || !same(m0[0].multiple, X.MULT.pb) || !same(m0[2].multiple, X.MULT.pe);
if (process.argv.includes('--sync')) {
  a0.valuation.parts = want.map((w, i) => ({ ...(a0.valuation.parts[i] || {}), name: w.name, adj: w.adj }));
  m0[0].multiple = { base: X.MULT.pb.base, bull: X.MULT.pb.bull, bear: X.MULT.pb.bear }; m0[2].multiple = { base: X.MULT.pe.base, bull: X.MULT.pe.bull, bear: X.MULT.pe.bear };
  fs.writeFileSync(AF, JSON.stringify(a0, null, 1)); console.log('assumptions.json valuation synced; rebuild the model');
} else if (drift) console.warn('LODHA: valuation in assumptions.json differs from the derived values; run node tools/authoring/LODHA.ctx.js --sync, then rebuild the model');
else if (r5(X.MULT.pb.base * bvSep28) !== V.tp) throw new Error(`LODHA: ${X.MULT.pb.base}x x ${n2(bvSep28)} does not reproduce the engine target ${V.tp}`);

module.exports = { ...X, X, fs, path, ROOT, RD, C, D, SG, M, F, V, AS, SC, A, Q, ASOF, ASOF_TXT, n0, n1, n2, pc1, fx, price, sh, mcap, b, up, BM, mv, bvSep28, epsSep28,
  N, BASE, T, pvf, navOf, NAV, NAV_BULL, NAV_BEAR, NAV_STREETLAND, NAV_11, NAV_NOLAND, part, rating, ratingFor, ruleText, RULE, buyBelow, sellAbove, r5, row, SENSV, pbForBuy, pbForSell,
  ST, LIVE, tps, medTp, medAll, EMK, MOSL, shortDate };
if (require.main === module && !process.argv.includes('--sync')) {
  console.log('rating', rating, V.tp, n1(V.upside), 'bull', SC.bull.tp, 'bear', SC.bear.tp, 'bvSep28', n2(bvSep28), 'epsSep28', n2(epsSep28), 'buy<', buyBelow, 'sell>', sellAbove, 'pbForBuy', n2(pbForBuy), 'pbForSell', n2(pbForSell));
  for (const [c, n] of Object.entries({ ...N3, streetLand: NAV_STREETLAND, r11: NAV_11, noLand: NAV_NOLAND })) console.log(c.padEnd(10), 'NAV', n0(n.nav), 'per share', n0(n.navPs), 'P/NAV', n2(n.pnav), n.parts.map(x => `${x.k} ${n0(x.v)}`).join(' | '));
  console.log('street live', tps, medTp, 'all', tpsAll, medAll);
  SENSV.forEach(s => console.log(' ', s.m, s.t, n1(s.up), s.rating, s.k));
  console.log('methods', BM.map(m => [m.key, Math.round(m.value)]).join(' '), 'bull', SC.bull.blend.methods.map(m => Math.round(m.value)).join(' '), 'bear', SC.bear.blend.methods.map(m => Math.round(m.value)).join(' '));
}
