// Godrej Properties initiation: shared context for the report parts. As of 30-Sep-2026 (Q1FY27 basis). Consolidated.
//
// METHOD (follows the large-developer note at the top of DLF.ctx.js, points 1-7; realty set from EMBDL.ctx.js):
//   Street (verified, Aug-2026): NAV / sum of the parts, usually with a premium: Motilal Oswal 4-Aug-2026 (project cash flows
//   at a 10.6% WACC, 15% premium to NAV on residential), Choice 5-Aug-2026 (SOTP), BOB Capital 5-Aug-2026 (1.2x NAV);
//   Jefferies (May-2026) 12x embedded profit. A like-for-like history of OUR NAV cannot be rebuilt: the project list doubled
//   (FY26 alone added Rs42,100 cr of projects), the company's share of bookings went from 50% to 88-93%, and imputed margins
//   are disclosed only from FY24. So, as DLF and LODHA:
//     target = Sep-28E book x [own median one-year-forward P/B since 1-Apr-2021 x (1 + realty set's five-year P/B move,
//              GODREJPROP excluded)], to 0.05x (GODREJPROP.mult.js). Bull / bear = 75th / 25th percentile x the same factor.
//     NAV at 1.0x is the cross-check.
//   WHERE GODREJPROP DIFFERS FROM DLF / LODHA:
//   (a) the own series is made QIP-neutral (Dec-2024: Rs6,000 cr of new shares at about seven times book): the cash is added
//       to market value and book for every earlier point, so all points sit on today's capital base. The rule with no
//       adjustment (3.50x against 3.00x) is the first flagged sensitivity row; see the note in GODREJPROP.mult.js;
//   (b) NAV starts from book equity and adds profit not yet booked (LODHA form): cost to complete is not disclosed, and there
//       is no land bank outside projects to value; minority stakes in leased offices and the hotel stay at book;
//   (c) no P/E cross-check: reported profit is mostly other income (gains on buying out partners), not operations.
//   ENGINE: no developer working-capital model: neutralised with otherTreasury (EMBDL, DLF, LODHA); no DCF, cash-flow or
//   net-cash forecast is shown. No associate/JV line: the JV share is carried in other income (oiBuild).
const fs = require('fs');
const path = require('path');
const { ruleText, buyBelow: buyAt, sellAbove: sellAt, ratingFor, RULE } = require('../../src/ratings');
const X = require('./GODREJPROP.mult');
const ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', 'GODREJPROP', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), M = X.M;
const F = M.forecast.F, V = M.forecast.dcf, AS = M.forecast.assumptions, SC = M.forecast.scenarios, A = M.annual, Q = M.quarterly;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const neg = s => String(s).replace('-', '−');
const n0 = v => neg(Math.round(v).toLocaleString('en-IN')), n1 = v => neg((Math.round(v * 10) / 10).toFixed(1)), n2 = v => neg((Math.round(v * 100) / 100).toFixed(2));
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`, fx = s => String(s).replace(/Rs ?(?=[0-9])/g, '₹');
const price = M.price.last, sh = F.shares, mcap = price * sh, b = A.labels.length - 1, up = v => (v / price - 1) * 100;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), bvSep28 = mv('pb').metric;

// ---- NAV cross-check (Rs cr). Book equity + present value of profit after tax not yet booked. See part6 for the table.
const N = D.navInputs;
const BASE = { r: 12, m: N.imputedPatMarginPct, px: N.pricePerSqFt, pipe: 1, prem: 0 };
const pvf = ([a, c], r) => { let s = 0; for (let j = a; j < c; j++) s += Math.pow(1 + r / 100, -(j + 0.5)); return s / (c - a); };
const T = { sold: [0, 4], launched: [0, 4], pipeline: [1, 9] };
const navOf = (o = {}) => { const p = { ...BASE, ...o }, mg = p.m / 100, gdv = msf => msf * p.px / 10;
  const parts = [
    { k: 'book', name: 'Book equity (owners), 30-Jun-2026', v: N.bookOwnersJun26 },
    { k: 'sold', name: 'Profit not yet booked on homes already sold', v: N.unrecognisedRevenueMar26 * mg * pvf(T.sold, p.r) * (1 + p.prem / 100) },
    { k: 'launched', name: 'Launched, unsold stock', v: gdv(N.launchedUnsoldMsf) * mg * pvf(T.launched, p.r) * (1 + p.prem / 100) },
    { k: 'pipeline', name: 'Projects not yet launched', v: gdv(N.notLaunchedMsf) * mg * pvf(T.pipeline, p.r) * p.pipe * (1 + p.prem / 100) },
  ];
  const nav = parts.reduce((s, x) => s + x.v, 0); return { parts, nav, navPs: nav / sh, pnav: price / (nav / sh), gdvLaunched: gdv(N.launchedUnsoldMsf), gdvPipe: gdv(N.notLaunchedMsf) }; };
const NAV = navOf(), NAV_BULL = navOf({ m: 15.3, r: 10.6 }), NAV_BEAR = navOf({ m: 12.5, r: 13.5 });
const NAV_MOSL = navOf({ r: 10.6, prem: 15 }), NAV_106 = navOf({ r: 10.6 }), NAV_M10 = navOf({ m: 10 }), NAV_NOPIPE = navOf({ pipe: 0 }), NAV_PX10 = navOf({ px: N.pricePerSqFt * 0.9 });
const part = (n, key) => n.parts.find(x => x.k === key).v;

// ---- Rating, sensitivity rows, street
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const r5 = v => Math.round(v / 5) * 5, row = (k0, m, extra = {}) => { const t = r5(m * bvSep28); return { k: k0, m, t, up: up(t), rating: ratingFor(up(t)), ...extra }; };
const SENSV = X.SENS.map(s => row(s.k, s.m, { flag: s.flag, why: s.why }));
const pbForBuy = price * (1 + RULE.buy / 100) / bvSep28, pbForSell = price * (1 + RULE.sell / 100) / bvSep28;
const ST = D.street.brokers.filter(s => s.date <= ASOF), LIVE = ST.filter(s => !s.stale), tps = LIVE.map(s => s.tp).sort((a, c) => a - c), medTp = X.medI(tps), tpsAll = ST.map(s => s.tp).sort((a, c) => a - c), medAll = X.medI(tpsAll);
const BOB = ST.find(s => /BOB/.test(s.broker)), MOSL = ST.find(s => /Motilal/.test(s.broker));
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${MON[+m - 1]}-${y.slice(2)}`; };

// ---- Values the assumptions file must carry (node tools/authoring/GODREJPROP.ctx.js --sync writes them; a build warns on drift)
const AF = path.join(RD, 'assumptions.json'), a0 = JSON.parse(fs.readFileSync(AF, 'utf8'));
const N3 = { base: NAV, bull: NAV_BULL, bear: NAV_BEAR }, r1 = v => Math.round(v * 10) / 10;
const want = NAV.parts.map((p0, i) => ({ name: p0.name, adj: Object.fromEntries(Object.entries(N3).map(([c, n]) => [c, r1(n.parts[i].v)])) }));
const wantOT = A.otherAssets[b] - (A.cash[b] || 0) - A.otherLiab[b], OB = a0.oiBuild;
const wantOI = a0.years.map((_, i) => OB.interestIncome[i] + OB.investmentIncome[i] + OB.misc[i] + OB.buyoutGainsAndQ1Excess[i] + OB.jvShare[i]);
const m0 = a0.valuation.blend.methods, same = (u, w) => ['base', 'bull', 'bear'].every(c => Math.abs(u[c] - w[c]) < 1e-9);
const drift = a0.valuation.parts.some((p0, i) => ['base', 'bull', 'bear'].some(c => Math.abs((p0.adj[c] ?? 0) - want[i].adj[c]) > 0.06)) || !same(m0[0].multiple, X.MULT)
  || Math.abs(a0.otherTreasury.base - wantOT) > 0.5 || a0.otherIncome.some((v, i) => Math.abs(v - wantOI[i]) > 0.5);
if (process.argv.includes('--sync')) {
  a0.valuation.parts.forEach((p0, i) => (p0.adj = want[i].adj));
  m0[0].multiple = { base: X.MULT.base, bull: X.MULT.bull, bear: X.MULT.bear }; a0.otherTreasury.base = wantOT; a0.otherIncome = wantOI;
  fs.writeFileSync(AF, JSON.stringify(a0, null, 1)); console.log('assumptions.json synced: otherTreasury', wantOT, 'otherIncome', wantOI, 'pb', JSON.stringify(m0[0].multiple), '(rebuild the model, then sync again until stable)');
} else if (drift) console.warn('GODREJPROP: assumptions.json differs from the derived values; run node tools/authoring/GODREJPROP.ctx.js --sync, then rebuild the model');
else if (r5(X.MULT.base * bvSep28) !== V.tp) throw new Error(`GODREJPROP: ${X.MULT.base}x x ${n2(bvSep28)} does not reproduce the engine target ${V.tp}`);

module.exports = { ...X, X, fs, path, ROOT, RD, C, D, SG, M, F, V, AS, SC, A, Q, ASOF, ASOF_TXT, n0, n1, n2, pc1, fx, price, sh, mcap, b, up, BM, mv, bvSep28,
  N, BASE, T, pvf, navOf, NAV, NAV_BULL, NAV_BEAR, NAV_MOSL, NAV_106, NAV_M10, NAV_NOPIPE, NAV_PX10, part, rating, ratingFor, ruleText, RULE, buyBelow, sellAbove, r5, row, SENSV, pbForBuy, pbForSell,
  ST, LIVE, tps, medTp, medAll, BOB, MOSL, shortDate, OB };
if (require.main === module && !process.argv.includes('--sync')) {
  console.log('rating', rating, V.tp, n1(V.upside), 'bull', SC.bull.tp, 'bear', SC.bear.tp, 'bvSep28', n2(bvSep28), 'buy<', buyBelow, 'sell>', sellAbove, 'pbForBuy', n2(pbForBuy), 'pbForSell', n2(pbForSell));
  console.log('eps', F.eps.map(n2).join(' '), 'bvps', F.bvps.map(n1).join(' '), 'pat', F.pat.map(n0).join(' '), 'roe', F.roe.map(n1).join(' '));
  for (const [c, n] of Object.entries({ ...N3, mosl: NAV_MOSL, r106: NAV_106, m10: NAV_M10, noPipe: NAV_NOPIPE, px10: NAV_PX10 })) console.log(c.padEnd(8), 'NAV', n0(n.nav), 'per share', n0(n.navPs), 'P/NAV', n2(n.pnav), n.parts.map(x => `${x.k} ${n0(x.v)}`).join(' | '));
  console.log('street live', tps, medTp, 'all', tpsAll, medAll);
  SENSV.forEach(s => console.log(' ', n2(s.m), s.t, n1(s.up), s.rating, s.k));
  console.log('methods', BM.map(m => [m.key, Math.round(m.value)]).join(' '), 'bull', SC.bull.blend.methods.map(m => Math.round(m.value)).join(' '), 'bear', SC.bear.blend.methods.map(m => Math.round(m.value)).join(' '));
}
