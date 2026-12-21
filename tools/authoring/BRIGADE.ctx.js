// Brigade Enterprises initiation: shared context for the report parts. As of 30-Sep-2026 (Q1FY27 basis). Consolidated.
//
// METHOD (follows the large-developer note at the top of DLF.ctx.js, points 1-7; realty set from EMBDL.ctx.js; form of LODHA):
//   Street (five notes, 14 to 20-Aug-2026): all SOTP / NAV. Homes at the present value of project cash flows, rental assets at a
//   7.5-8.5% cap rate, hotels at 15x EBITDA or at the listed subsidiary's market value; then +20% (Prabhudas Lilladher), -10%
//   (Geojit) or nothing. A like-for-like history of OUR NAV cannot be rebuilt: the launched-project cash flows are disclosed,
//   but two-fifths of a broker NAV is rental buildings whose value moves with cap rates we would have to assume for each
//   past date, and the land bank (57 mn sq ft) has no dated value. So, as for DLF and LODHA:
//     target = Sep-28E book x [own median forward P/B since 1-Apr-2021 x (1 + realty set's five-year P/B move, BRIGADE excluded)],
//     to 0.05x (BRIGADE.mult.js). Bull / bear = 75th / 25th percentile x the same factor. NAV at 1.0x and P/E are cross-checks.
//   WHERE BRIGADE DIFFERS: (a) the book itself changed inside the window: a Rs1,500 cr share sale at 7.3x book (Sep-2024) and a
//   Rs584 cr gain booked in equity when the hotel arm listed (Jul-2025). The rule is applied as written; the median restated
//   for both events is a FLAGGED sensitivity row and it changes the rating. (b) The NAV has a listed stake: 74.09% of Brigade
//   Hotel Ventures at the 30-Sep-2026 market value less 20% (PLAYBOOK 7c); the street's ways (market value; 15x EBITDA) are rows.
//   (c) Minorities: the engine has no line, so the tax-rate input carries tax plus minorities (taxBuild), as UPL / TATAPOWER.
//   ENGINE: no developer working-capital model: neutralised with otherTreasury (EMBDL, DLF, LODHA); no DCF, cash-flow or
//   net-cash forecast is shown.
const fs = require('fs');
const path = require('path');
const { ruleText, buyBelow: buyAt, sellAbove: sellAt, ratingFor, RULE } = require('../../src/ratings');
const X = require('./BRIGADE.mult');
const ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', 'BRIGADE', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), M = X.M;
const F = M.forecast.F, V = M.forecast.dcf, AS = M.forecast.assumptions, SC = M.forecast.scenarios, A = M.annual, Q = M.quarterly;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const neg = s => String(s).replace('-', '−');
const n0 = v => neg(Math.round(v).toLocaleString('en-IN')), n1 = v => neg((Math.round(v * 10) / 10).toFixed(1)), n2 = v => neg((Math.round(v * 100) / 100).toFixed(2));
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`, fx = s => String(s).replace(/Rs ?(?=[0-9])/g, '₹');
const price = M.price.last, sh = F.shares, mcap = price * sh, b = A.labels.length - 1, up = v => (v / price - 1) * 100;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), bvSep28 = mv('pb').metric, epsSep28 = mv('pe').metric;

// ---- NAV cross-check (Rs cr), built the way the street builds it, at 1.0x. See part6 for the table.
const N = D.navInputs, a0 = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const BASE = { r: 12.5, tax: 25.17, oh: 8, cm: 40, am: 22, cap: 8, hair: 20, landK: 1, hotelEq: null, prem: 0 };
const pvf = ([a, c], r) => { let s = 0; for (let j = a; j < c; j++) s += Math.pow(1 + r / 100, -(j + 0.5)); return s / (c - a); };
const T = { launched: [0, 4], pipeline: [1, 6], land: [2, 9] };
const psf = N.pipelineGdv / N.pipelineMsf * 100, pipeGdv = N.pipelineGdv * N.pipelineShareMsf / N.pipelineMsf, landMsf = N.resiLandShareMsf - N.pipelineShareMsf, landGdv = landMsf * psf / 100;
const leaseShare = F.seg.lease.revenue[0] / F.sales[0], leaseEbitda = F.seg.lease.adjEbitda[0] - a0.unallocated[0] * leaseShare;
const hospEb28 = (F.seg.hosp.adjEbitda[1] + F.seg.hosp.adjEbitda[2]) / 2 * N.bhvlEbitdaShare, bhvlMcap = N.bhvlTotalShares * N.bhvlPx, bhvlStake = N.bhvlShares / N.bhvlTotalShares;
const navOf = (o = {}) => { const p = { ...BASE, ...o }, at = 1 - p.tax / 100, keep = p.cm / 100 - p.am / 100 * p.tax / 100;
  const parts = [
    { k: 'launched', v: (N.launchedNetCashFlow - N.morganUnsold - (N.balanceCollections - N.morganUnsold) * p.oh / 100) * at * pvf(T.launched, p.r) },
    { k: 'pipeline', v: pipeGdv * keep * pvf(T.pipeline, p.r) },
    { k: 'land', v: landGdv * keep * pvf(T.land, p.r) * p.landK - N.landPayable },
    { k: 'lease', v: leaseEbitda / (p.cap / 100) * (1 - N.gicShare * N.spvRentShare) },
    { k: 'uc', v: N.ucIncurred * N.ucShare },
    { k: 'hotel', v: p.hotelEq != null ? p.hotelEq : N.bhvlShares * N.bhvlPx * (1 - p.hair / 100) },
    { k: 'debt', v: -(N.belNetDebt + N.bhvlNetCash) },
  ];
  const nav = parts.reduce((s, x) => s + x.v, 0) * (1 + p.prem / 100); return { parts, nav, navPs: nav / sh, pnav: price / (nav / sh) }; };
const hotel15 = (15 * hospEb28 + N.bhvlNetCash) * bhvlStake;
const NAV = navOf(), NAV_BULL = navOf({ r: 11, cm: 43, cap: 7.5, hair: 0 }), NAV_BEAR = navOf({ r: 13.5, cm: 35, cap: 8.5, landK: 0.5 });
const NAVS = { mkt: navOf({ hair: 0 }), h15: navOf({ hotelEq: hotel15 }), cap75: navOf({ cap: 7.5 }), cap85: navOf({ cap: 8.5 }), r11: navOf({ r: 11 }), r135: navOf({ r: 13.5 }), noLand: navOf({ landK: 0 }), prem20: navOf({ prem: 20 }), disc10: navOf({ prem: -10 }) };
const part = (n, key) => n.parts.find(x => x.k === key).v;

// ---- Tax-and-minorities build: tax on PBT, then minorities, expressed as one rate (the engine has no minority line)
const TB = a0.taxBuild, OB = a0.oiBuild, oiWant = OB.interestOnDeposits.map((v, i) => v + OB.financeLeaseAndOther[i] + OB.q1Exceptional[i]);
const TXB = F.years.map((y, i) => { const tax = F.pbt[i] * TB.taxPct[i] / 100, mi = TB.minorities[i]; return { y, pbt: F.pbt[i], tax, patAll: F.pbt[i] - tax, mi, owners: F.pbt[i] - tax - mi, rate: Math.round((tax + mi) / F.pbt[i] * 1000) / 10 }; });
const wantOT = A.otherAssets[b] - (A.cash[b] || 0) - A.otherLiab[b];

// ---- Rating, sensitivity rows, street
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const r5 = v => Math.round(v / 5) * 5, row = (k0, m, why) => { const t = r5(m * bvSep28); return { k: k0, m, t, up: up(t), rating: ratingFor(up(t)), why }; };
const SENSV = X.SENS.map(s => row(s.k, s.m, s.why));
const pbForBuy = price * (1 + RULE.buy / 100) / bvSep28, pbForSell = price * (1 + RULE.sell / 100) / bvSep28;
const ST = D.street.brokers.filter(s => s.date <= ASOF).sort((x, y) => y.tp - x.tp), tps = ST.map(s => s.tp).sort((x, y) => x - y), medTp = X.medI(tps);
const PL = ST.find(s => /Prabhudas/.test(s.broker)), MOSL = ST.find(s => /Motilal/.test(s.broker)), BK = n => ST.find(s => s.broker.startsWith(n));
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${MON[+m - 1]}-${y.slice(2)}`; };

// ---- Sync / drift: the derived values must be the ones in assumptions.json and must reproduce the engine target
const AF = path.join(RD, 'assumptions.json'), N3 = { base: NAV, bull: NAV_BULL, bear: NAV_BEAR }, r1 = v => Math.round(v * 10) / 10;
const want = NAV.parts.map((_, i) => Object.fromEntries(Object.entries(N3).map(([c, n]) => [c, r1(n.parts[i].v)])));
const m0 = a0.valuation.blend.methods, same = (u, w) => ['base', 'bull', 'bear'].every(c => Math.abs(u[c] - w[c]) < 1e-9);
const drift = a0.valuation.parts.some((p0, i) => ['base', 'bull', 'bear'].some(c => Math.abs((p0.adj[c] ?? 0) - want[i][c]) > 0.06)) || !same(m0[0].multiple, X.MULT.pb) || !same(m0[2].multiple, X.MULT.pe)
  || Math.abs(a0.otherTreasury.base - wantOT) > 0.5 || a0.taxRate.some((t, i) => Math.abs(t - TXB[i].rate) > 0.05) || a0.otherIncome.some((v, i) => Math.abs(v - oiWant[i]) > 0.5);
if (process.argv.includes('--sync')) {
  a0.valuation.parts.forEach((p0, i) => (p0.adj = want[i])); a0.otherTreasury.base = wantOT; a0.taxRate = TXB.map(t => t.rate); a0.otherIncome = oiWant;
  for (const [i, key] of [[0, 'pb'], [2, 'pe']]) m0[i].multiple = { base: X.MULT[key].base, bull: X.MULT[key].bull, bear: X.MULT[key].bear };
  m0[0].why = `The street values Brigade on NAV / sum of the parts (five notes, Aug-2026). A like-for-like history of our NAV cannot be rebuilt, so we use the closest rule-based form, as for DLF and Lodha: Brigade's own median one-year-forward P/B since 1-Apr-2021 (${n2(X.HPB.med)}x, exact book) x the realty peers' five-year P/B move (${X.PB5.f.toFixed(1)}%, Brigade excluded), to 0.05x, on Sep-28E book (half FY28E + half FY29E). Bull / bear: 75th / 25th percentile x the same factor. Flag: restated for the 2024 share sale and the 2025 hotel-listing gain the median is ${n2(X.HPB_ADJ.med)}x.`;
  m0[2].why = `Cross-check: own median forward P/E since 1-Apr-2021 (${n1(X.FM.median)}x; no trough year falls in the window) x the same realty P/B move (the realty set has no usable P/E factor), to the half-turn.`;
  fs.writeFileSync(AF, JSON.stringify(a0, null, 1)); console.log('assumptions.json synced: OT', wantOT, 'tax', a0.taxRate, 'oi', oiWant, 'pb', JSON.stringify(m0[0].multiple), '(rebuild the model, then sync again until stable)');
} else if (drift) console.warn('BRIGADE: assumptions.json differs from the derived values; run node tools/authoring/BRIGADE.ctx.js --sync, then rebuild the model');
else if (r5(X.MULT.pb.base * bvSep28) !== V.tp) throw new Error(`BRIGADE: ${X.MULT.pb.base}x x ${n2(bvSep28)} does not reproduce the engine target ${V.tp}`);

module.exports = { ...X, X, fs, path, ROOT, RD, C, D, SG, M, F, V, AS, SC, A, Q, ASOF, ASOF_TXT, n0, n1, n2, pc1, fx, price, sh, mcap, b, up, BM, mv, bvSep28, epsSep28,
  N, BASE, T, pvf, navOf, NAV, NAV_BULL, NAV_BEAR, NAVS, part, psf, pipeGdv, landMsf, landGdv, leaseEbitda, hotel15, hospEb28, bhvlMcap, bhvlStake, TXB, TB, OB, rating, ratingFor, ruleText, RULE, buyBelow, sellAbove, r5, row, SENSV, pbForBuy, pbForSell,
  ST, tps, medTp, PL, MOSL, BK, shortDate };
if (require.main === module && !process.argv.includes('--sync')) {
  console.log('rating', rating, V.tp, n1(V.upside), 'bull', SC.bull.tp, 'bear', SC.bear.tp, 'bvSep28', n2(bvSep28), 'epsSep28', n2(epsSep28), 'buy<', buyBelow, 'sell>', sellAbove, 'pbForBuy', n2(pbForBuy), 'pbForSell', n2(pbForSell), 'shares', n2(sh));
  for (const [c, n] of Object.entries({ ...N3, ...NAVS })) console.log(c.padEnd(7), 'NAV', n0(n.nav), 'per share', n0(n.navPs), 'P/NAV', n2(n.pnav), n.parts.map(x => `${x.k} ${n0(x.v)}`).join(' | '));
  console.log('street', tps, medTp, '| F', F.sales.map(n0), F.ebitda.map(n0), F.pbt.map(n0), F.pat.map(n0), F.eps.map(n2), F.bvps.map(n1), '| TXB', TXB.map(t => `${n0(t.tax)}+${t.mi}=${t.rate}%`).join(' '));
  SENSV.forEach(s => console.log(' ', s.m, s.t, n1(s.up), s.rating, s.k.slice(0, 90)));
  console.log('methods', BM.map(m => [m.key, Math.round(m.value)]).join(' '), 'bull', SC.bull.blend.methods.map(m => Math.round(m.value)).join(' '), 'bear', SC.bear.blend.methods.map(m => Math.round(m.value)).join(' '));
}
