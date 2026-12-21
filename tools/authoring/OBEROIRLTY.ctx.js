// Oberoi Realty initiation: shared context for the report parts. As of 30-Sep-2026 (Q1FY27 basis). Consolidated.
//
// METHOD (follows the large-developer note at the top of DLF.ctx.js, points 1-7; realty set from EMBDL.ctx.js; form of LODHA):
//   Street (verified, Jul-Sep 2026): SOTP / NAV. Homes at NAV (Motilal Oswal 10.1% WACC) plus a premium of 30-40% (Prabhudas
//   Lilladher 30% on the whole NAV, Motilal Oswal 35% and ICICI Direct 40% on residential NAV); offices and malls at a 7.5-8.0%
//   cap rate; the hotel at 18x FY28E EBITDA. The premium is the street's lever, and it moved from 35% "could be 50%" (Jul) to
//   35% "could be 60%" (Sep) with no rule behind it.
//   A like-for-like history of OUR NAV cannot be rebuilt: the company discloses no sales value for projects not yet launched
//   (the only figure is a broker's Rs45,000 cr), no cost to complete, and no land area; the pipeline is a large part of any
//   NAV and was added mostly after FY24, so a past NAV would jump with each land deal.
//   So: target = Sep-28E book x [own median one-year-forward P/B since 1-Apr-2021 x (1 + realty set's five-year P/B move,
//   OBEROIRLTY excluded)], to 0.05x (OBEROIRLTY.mult.js). Bull / bear = 75th / 25th percentile x the same factor.
//   NAV at 1.0x and P/E are cross-checks only.
//   WHERE OBEROI DIFFERS FROM DLF / LODHA: (a) the NAV starts from book equity (as LODHA: no cost to complete disclosed) and
//   ALSO marks operating rental assets and the hotel to value (cap rate / EV/EBITDA, as the street does), because a fifth of
//   revenue is rent; assets under construction stay at cost; (b) own window from 1-Apr-2021 (listed 2010), as DLF;
//   (c) no land outside the pipeline is valued (none is disclosed).
//   ENGINE: no developer working-capital model: neutralised with otherTreasury (EMBDL, DLF, LODHA); no DCF, cash-flow or
//   net-cash forecast is shown. No associate line: the share of associates' profit (Rs15 cr a year) is inside other income.
const fs = require('fs');
const path = require('path');
const { ruleText, buyBelow: buyAt, sellAbove: sellAt, ratingFor, RULE } = require('../../src/ratings');
const X = require('./OBEROIRLTY.mult');
const ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', 'OBEROIRLTY', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), M = X.M;
const F = M.forecast.F, V = M.forecast.dcf, AS = M.forecast.assumptions, SC = M.forecast.scenarios, A = M.annual, Q = M.quarterly;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const neg = s => String(s).replace('-', '−');
const n0 = v => neg(Math.round(v).toLocaleString('en-IN')), n1 = v => neg((Math.round(v * 10) / 10).toFixed(1)), n2 = v => neg((Math.round(v * 100) / 100).toFixed(2));
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`, fx = s => String(s).replace(/Rs ?(?=[0-9])/g, '₹');
const price = M.price.last, sh = F.shares || A.shares[A.labels.length - 1], mcap = price * sh, b = A.labels.length - 1, up = v => (v / price - 1) * 100;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), bvSep28 = mv('pb').metric, epsSep28 = mv('pe').metric;

// ---- NAV cross-check (Rs cr). Book equity + operating rental assets and hotel marked to value + profit not yet booked.
const N = D.navInputs, q1 = C.q1fy27, f26 = C.fy26;
const unsoldVal = q1.unsold.reduce((s, [, a, r]) => s + a * r / 1e7, 0);            // launched, unsold homes at Q1FY27 rates
const rentEbitdaNow = q1.rental.ebitda * 4, hotelEbitdaNow = f26.hotel.ebitda, cwip = A.cwip[b]; // in place today
const BASE = { r: 12, tax: 25, m: 45, mPipe: 30, cap: 7.75, hx: N.hotelMultStreet, pipe: N.pipelineGdvMosl, ncrGdv: N.ncrTotalGdv };
const pvf = ([a, c], r) => { let s = 0; for (let j = a; j < c; j++) s += Math.pow(1 + r / 100, -(j + 0.5)); return s / (c - a); };
const T = { sold: [0, 4], ncr1: [1, 6], launched: [0, 5], ncr2: [2, 7], pipeline: [1, 10] };
const navOf = (o = {}) => { const p = { ...BASE, ...o }, at = 1 - p.tax / 100, mg = p.m / 100;
  const rentVal = rentEbitdaNow / (p.cap / 100), hotelVal = hotelEbitdaNow * p.hx, opBook = N.fixedAssetsJun26 - cwip;
  const parts = [
    { k: 'book', name: 'Book equity, 30-Jun-2026', v: N.bookJun26 },
    { k: 'rental', name: 'Operating offices, malls and hotel: value above book cost', v: rentVal + hotelVal - opBook },
    { k: 'sold', name: 'Profit not yet booked on homes already sold', v: N.rpoMar26 * mg * at * pvf(T.sold, p.r) + N.ncrPhase1 * mg * at * pvf(T.ncr1, p.r) },
    { k: 'launched', name: 'Launched, unsold homes', v: unsoldVal * mg * at * pvf(T.launched, p.r) },
    { k: 'ncr2', name: 'Three Sixty North, second phase', v: (p.ncrGdv - N.ncrPhase1) * mg * at * pvf(T.ncr2, p.r) },
    { k: 'pipeline', name: 'Projects not yet launched', v: p.pipe * p.mPipe / 100 * at * pvf(T.pipeline, p.r) },
  ];
  const nav = parts.reduce((s, x) => s + x.v, 0); return { parts, nav, navPs: nav / sh, pnav: price / (nav / sh), rentVal, hotelVal, opBook }; };
const NAV = navOf(), NAV_BULL = navOf({ m: 50, mPipe: 35, r: 11, cap: 7.5 }), NAV_BEAR = navOf({ m: 40, mPipe: 25, r: 13, cap: 8, pipe: N.pipelineGdvMosl / 2 });
const NAV_NOPIPE = navOf({ pipe: 0 }), NAV_R10 = navOf({ r: N.navWacc || 10.1 }), NAV_PIPE45 = navOf({ mPipe: 45 }), NAV_CAP75 = navOf({ cap: 7.5 }), NAV_NCR16 = navOf({ ncrGdv: 16000 });
const part = (n, key) => n.parts.find(x => x.k === key).v;
const impliedPrem = (price / NAV.navPs - 1) * 100;

// ---- Rating, sensitivity rows, street
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const r5 = v => Math.round(v / 5) * 5, row = (k0, m) => { const t = r5(m * bvSep28); return { k: k0, m, t, up: up(t), rating: ratingFor(up(t)) }; };
const SENSV = X.SENS.map(s => row(s.k, s.m));
const pbForBuy = price * (1 + RULE.buy / 100) / bvSep28, pbForSell = price * (1 + RULE.sell / 100) / bvSep28;
const ST = D.street.brokers.filter(s => s.date <= ASOF), tps = ST.map(s => s.tp).sort((a, c) => a - c), medTp = X.medI(tps);
const MOSL = D.street.mosl, PL = ST.find(s => /Prabhudas/.test(s.broker)), ICICI = ST.find(s => /ICICI/.test(s.broker)), MOSL_SEP = ST.find(s => /Motilal/.test(s.broker));
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${MON[+m - 1]}-${y.slice(2)}`; };

// ---- Checks and sync: the working-capital neutraliser, NAV parts and derived multiples must be the ones in assumptions.json
const AF = path.join(RD, 'assumptions.json'), a0 = JSON.parse(fs.readFileSync(AF, 'utf8'));
const wantOT = A.otherAssets[b] - (A.cash[b] || 0) - A.otherLiab[b];
const N3 = { base: NAV, bull: NAV_BULL, bear: NAV_BEAR }, r1 = v => Math.round(v * 10) / 10;
const LBL = [
  `Equity of Rs${n0(N.bookJun26)} cr in the June 2026 balance sheet`,
  `Rent at Rs${n0(rentEbitdaNow)} cr a year (Q1FY27 x 4) on a ${BASE.cap}% cap rate, plus ${BASE.hx}x the hotel's FY26 EBITDA of Rs${n0(hotelEbitdaNow)} cr, less Rs${n0(N.fixedAssetsJun26 - cwip)} cr of book cost`,
  `(Rs${n0(N.rpoMar26)} cr not yet booked at March 2026 + Rs${n0(N.ncrPhase1)} cr of Three Sixty North bookings) x ${BASE.m}% margin, less ${BASE.tax}% tax, at ${BASE.r}%`,
  `Rs${n0(unsoldVal)} cr of unsold homes in eight launched projects x ${BASE.m}% margin, less tax, over five years`,
  `Rs${n0(BASE.ncrGdv - N.ncrPhase1)} cr (management's Rs${n0(BASE.ncrGdv)} cr less phase one) x ${BASE.m}% margin, less tax, years 2-7`,
  `Rs${n0(BASE.pipe)} cr of sales value (a broker's estimate) x ${BASE.mPipe}% margin, less tax, years 1-10`];
const want = NAV.parts.map((p0, i) => ({ name: p0.name, metricLabel: LBL[i], adj: Object.fromEntries(Object.entries(N3).map(([c, n]) => [c, r1(n.parts[i].v)])) }));
const m0 = a0.valuation.blend.methods, same = (u, w) => ['base', 'bull', 'bear'].every(c => Math.abs(u[c] - w[c]) < 1e-9);
const drift = Math.abs((a0.otherTreasury.base || 0) - wantOT) > 0.5 || a0.valuation.parts.length !== want.length || a0.valuation.parts.some((p0, i) => ['base', 'bull', 'bear'].some(c => Math.abs((p0.adj[c] ?? 0) - want[i].adj[c]) > 0.06)) || !same(m0[0].multiple, X.MULT.pb) || !same(m0[2].multiple, X.MULT.pe);
if (process.argv.includes('--sync')) {
  a0.otherTreasury.base = wantOT;
  a0.valuation.parts = want.map((w, i) => ({ ...(a0.valuation.parts[i] || {}), name: w.name, metricLabel: w.metricLabel, adj: w.adj }));
  m0[0].multiple = { base: X.MULT.pb.base, bull: X.MULT.pb.bull, bear: X.MULT.pb.bear }; m0[2].multiple = { base: X.MULT.pe.base, bull: X.MULT.pe.bull, bear: X.MULT.pe.bear };
  m0[0].why = `The street values Oberoi on NAV plus a premium (Motilal Oswal, Prabhudas Lilladher, ICICI Direct, Jul-Sep 2026). A like-for-like history of our NAV cannot be rebuilt, so we use the closest rule-based form: Oberoi's own median one-year-forward P/B since 1-Apr-2021 (${X.HPB.med.toFixed(2)}x, exact book) x the realty peers' five-year P/B move (${X.PB5.f.toFixed(1)}%, Oberoi excluded), to 0.05x, on Sep-28E book (half FY28E + half FY29E). Bull / bear: 75th / 25th percentile x the same factor.`;
  m0[2].why = `Cross-check: own median forward P/E since 1-Apr-2021 (${X.FM.median}x, no trough year) x the same realty P/B move (the realty set has no usable P/E factor), to the half-turn.`;
  fs.writeFileSync(AF, JSON.stringify(a0, null, 1)); console.log('assumptions.json synced (otherTreasury', wantOT, '); rebuild the model, then sync again until stable');
} else if (drift) console.warn('OBEROIRLTY: assumptions.json differs from the derived values; run node tools/authoring/OBEROIRLTY.ctx.js --sync, then rebuild the model');
else if (r5(X.MULT.pb.base * bvSep28) !== V.tp) throw new Error(`OBEROIRLTY: ${X.MULT.pb.base}x x ${n2(bvSep28)} does not reproduce the engine target ${V.tp}`);

module.exports = { ...X, X, fs, path, ROOT, RD, C, D, SG, M, F, V, AS, SC, A, Q, ASOF, ASOF_TXT, n0, n1, n2, pc1, fx, price, sh, mcap, b, up, BM, mv, bvSep28, epsSep28,
  N, BASE, T, pvf, navOf, NAV, NAV_BULL, NAV_BEAR, NAV_NOPIPE, NAV_R10, NAV_PIPE45, NAV_CAP75, NAV_NCR16, part, impliedPrem, unsoldVal, rentEbitdaNow, hotelEbitdaNow, cwip,
  rating, ratingFor, ruleText, RULE, buyBelow, sellAbove, r5, row, SENSV, pbForBuy, pbForSell, ST, tps, medTp, MOSL, MOSL_SEP, PL, ICICI, shortDate };
if (require.main === module && !process.argv.includes('--sync')) {
  console.log('rating', rating, V.tp, n1(V.upside), 'bull', SC.bull.tp, 'bear', SC.bear.tp, 'bvSep28', n2(bvSep28), 'epsSep28', n2(epsSep28), 'buy<', buyBelow, 'sell>', sellAbove, 'pbForBuy', n2(pbForBuy), 'pbForSell', n2(pbForSell));
  for (const [c, n] of Object.entries({ ...N3, noPipe: NAV_NOPIPE, r10: NAV_R10, pipe45: NAV_PIPE45, cap75: NAV_CAP75 })) console.log(c.padEnd(8), 'NAV', n0(n.nav), 'ps', n0(n.navPs), 'P/NAV', n2(n.pnav), n.parts.map(x => `${x.k} ${n0(x.v)}`).join(' | '));
  console.log('unsold', n0(unsoldVal), 'rentVal', n0(NAV.rentVal), 'hotelVal', n0(NAV.hotelVal), 'opBook', n0(NAV.opBook), 'street', tps, medTp, 'shares', sh);
  console.log('eps', F.eps.map(n2), 'bvps', F.bvps.map(n1), 'pat', F.pat.map(n0));
  SENSV.forEach(s => console.log(' ', s.m, s.t, n1(s.up), s.rating, s.k));
  console.log('methods', BM.map(m => [m.key, Math.round(m.value)]).join(' '), 'bull', SC.bull.blend.methods.map(m => Math.round(m.value)).join(' '), 'bear', SC.bear.blend.methods.map(m => Math.round(m.value)).join(' '));
}
