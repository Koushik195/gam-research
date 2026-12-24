// RBL Bank initiation: shared context for the Part B files (research.js, part2-6). Loads the research JSONs and the
// built model and computes the valuation inputs once: exact one-year-forward P/B history (daily closes; the ENBD issue
// check), the bank-set move from FEDERALBNK.bankset.js (RBL is outside the set: it uses all four usable members), the
// multiple derivation (turnaround window from 1-Apr-2023), the ENBD arithmetic, bank-style cost-to-income and the
// street table. As of 30-Sep-2026 (Q1FY27 basis).
//
// METHOD NOTE vs the bank-set note (top of FEDERALBNK.ctx.js): same members, same trailing-P/B move definition, same
// Screener mapping (fees in otherIncome, feeIncome empty). Differences, both required by the rules: (1) RBL had a FY22
// loss and a structural upward earnings break (FY22 −₹2.77 EPS → FY23 ₹15.34), so the 24-Nov turnaround rule starts the
// own window on 1-Apr-2023 (the April after the first full recovery year) and pairs it with the set's move over the same
// window; the since-Apr-2021 median (the note's default window) is the first sensitivity row. (2) The ENBD deal
// (announced 18-Oct-2025) is a regime break: the post-announcement median is a flagged sensitivity row (1-Dec practice).
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const BS = require('./FEDERALBNK.bankset');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'RBLBANK', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'RBLBANK.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'RBLBANK', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1; // FY26
const Q1 = C.q1fy27, EN = C.enbd, G27 = C.fy27Guidance, QK = C.quarterlyKpis;
const AK = Object.fromEntries(C.annualKpis.map(r => [r.fy, r]));

// Price, shares, ENBD arithmetic
const price = M.price.last, shares26 = F.shares, sharesNow = Q1.sharesCr, mcap = price * sharesNow;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.bvps[b], eps26 = A.eps[b], nw26 = A.netWorth[b], raise = AS.capitalRaise[0];
const bvProForma = (nw26 + raise) / sharesNow;
const tw = 79 / 365; // 1-Apr to 18-Jun-2026 on the old equity
const carryEngine = raise / 2 * AS.costOfFunds[0] / 100 * (1 - AS.taxRate[0] / 100); // engine: opening/closing average
const patEx27 = F.patAttrib[0] - carryEngine, epsEx27 = patEx27 / shares26;
const nwEx27 = nw26 + patEx27 * (1 - AS.payout[0] / 100), bvEx27 = nwEx27 / shares26, roeEx27 = patEx27 / ((nw26 + nwEx27) / 2) * 100;
const avgNwTw27 = tw * nw26 + (1 - tw) * ((nw26 + raise) + F.netWorth[0]) / 2, roeTw27 = F.patAttrib[0] / avgNwTw27 * 100;
// Bank-style ratios (other income counted as income): cost-to-income and PPOP, history (consolidated) and forecast
const bankCI = i => fin.opex[i] / (fin.nii[i] + fin.otherIncome[i]) * 100, bankPpop = i => fin.nii[i] + fin.otherIncome[i] - fin.opex[i];
const ppopF = [0, 1, 2].map(i => F.nii[i] + F.otherIncome[i] - F.opex[i]), ciF = [0, 1, 2].map(i => F.opex[i] / (F.nii[i] + F.otherIncome[i]) * 100);

// Exact one-year-forward P/B (price ÷ next-but-one March book, house definition), on every close to the as-of date
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const by = {}; A.labels.forEach((l, i) => (by[2000 + +l.slice(2, 4)] = A.bvps[i])); F.years.forEach((y, i) => (by[2000 + +y.slice(2, 4)] = F.bvps[i]));
// House points: every 5th weekly close (valuation-blend forwardSeries), exact book, plus the as-of close.
const pxAll = S.charts.price.Price.filter(([d, v]) => d <= ASOF && v > 0).filter((_, i) => i % 5 === 0); if (pxAll.at(-1)[0] < ASOF) pxAll.push([ASOF, price]);
const fwdPbRaw = pxAll.filter(([d]) => d >= '2016-04-01').map(([d, p]) => [d, p / by[fyOf(d)]]).filter(x => isFinite(x[1]) && x[1] > 0);
// ENBD issue (₹280, 1.03x Mar-26 book; allotted 18-Jun-2026), GODREJPROP.mult.js method: for every point before the issue,
// add the ₹26,016 cr to market value and, where the forward book is still pre-issue (forward year FY26 or earlier), to book
// too, so every point is on the capital base of the book we multiply (new cash valued at 1.0x on both sides).
const SH_PRE = shares26, SH_POST = sharesNow, ISSUE = EN.completed;
const fwdPb = fwdPbRaw.map(([d, v]) => { if (d >= ISSUE) return [d, v]; const fy = fyOf(d), p = v * by[fy];
  return [d, (p * SH_PRE + raise) / (fy >= 2027 ? by[fy] * SH_POST : by[fy] * SH_PRE + raise)]; });
// Per-share alternative (SHRIRAMFIN method): forward FY27 book without the issue for points before the announcement
const fwdPbEx = fwdPbRaw.map(([d, v]) => (fyOf(d) === 2027 && d < EN.announced ? [d, v * by[2027] / bvEx27] : [d, v]));
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c), m = v.length / 2;
  return { med: v.length % 2 ? v[Math.floor(m)] : (v[m - 1] + v[m]) / 2, p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const PB23 = stat(fwdPb, '2023-04-01'), PB21 = stat(fwdPb, '2021-04-01'), PBpost = stat(fwdPbRaw, EN.announced), PB23ex = stat(fwdPbEx, '2023-04-01'), PB16 = stat(fwdPbRaw, '2016-04-01', '2020-03-31');
const PB23raw = stat(fwdPbRaw, '2023-04-01'), PB21raw = stat(fwdPbRaw, '2021-04-01');
const fwdPbNow = price / F.bvps[1], trailPbNow = price / Q1.bvps;

// Bank set (FEDERALBNK.bankset.js): RBL is outside the set, so all four usable members
const med = BS.med, USABLE = BS.MEMBERS.filter(s => !BS.EXCLUDED[s]);
const move = (syms, from) => med(syms.map(s => { const r = BS.bank(s); return (r.pbNow / med(r.trail.filter(([d]) => d >= from).map(x => x[1])) - 1) * 100; }));
const set21 = BS.setMove('RBLBANK'), set5y = BS.setMove('RBLBANK', { five: true });
const mv23 = move(USABLE, '2023-04-01'), mv21 = set21.move, mvPost = move(USABLE, EN.announced);
const mvLarge = BS.setMove('RBLBANK', { syms: BS.LARGE }).move, mvAll = BS.setMove('RBLBANK', { syms: BS.MEMBERS }).move;
const r05 = v => Math.round(v * 20) / 20;
const pbDerived = r05(PB23.med * (1 + mv23 / 100));
const pbBull = r05(PB23.p75 * (1 + mv23 / 100)), pbBear = r05(PB23.p25 * (1 + mv23 / 100));
const sens = {
  unadjusted: r05(PB23raw.med * (1 + mv23 / 100)), perShare: r05(PB23ex.med * (1 + mv23 / 100)),
  since21: r05(PB21.med * (1 + mv21 / 100)), since21raw: r05(PB21raw.med * (1 + mv21 / 100)), five: r05(PB21.med * (1 + set5y.move / 100)),
  noFactor: r05(PB23.med), post: r05(PBpost.med * (1 + mvPost / 100)), postRaw: r05(PBpost.med),
  large: r05(PB23.med * (1 + move(BS.LARGE, '2023-04-01') / 100)), all: r05(PB23.med * (1 + move(BS.MEMBERS.filter(s => s !== 'RBLBANK'), '2023-04-01') / 100)),
};
if (Math.abs(pbDerived - pbMult) > 0.001) console.warn(`RBLBANK: derived P/B ${pbDerived}x differs from assumptions ${pbMult}x`);
const peerRow = s => { const r = BS.bank(s), P = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
  const pl = P.tables['profit-loss'], bs = P.tables['balance-sheet'], i = pl.periods.indexOf('Mar 2026'), j = bs.periods.indexOf('Mar 2026'), j0 = bs.periods.indexOf('Mar 2025');
  const nw = k => bs.rows['Equity Capital'][k] + bs.rows['Reserves'][k], ta = k => bs.rows['Total Assets'][k];
  return { sym: s, name: P.name.replace(/ Ltd$/, ''), pb: r.pbNow, med21: r.medTrail, mv21: r.moveTrail, med23: med(r.trail.filter(([d]) => d >= '2023-04-01').map(x => x[1])), roe: pl.rows['Net Profit'][i] / ((nw(j) + nw(j0)) / 2) * 100, roa: pl.rows['Net Profit'][i] / ((ta(j) + ta(j0)) / 2) * 100, excluded: BS.EXCLUDED[s] }; };
const PEERS = [...BS.MEMBERS, ...BS.LARGE].map(peerRow);

// P/E cross-check: own forward P/E (Screener EPS, our FY27-28E) median since Apr-2023, no sector factor (the bank set has no P/E move)
const fwdPe = forwardSeries('RBLBANK', M, 'eps'), PE23 = stat(fwdPe, '2023-04-01'), fmPe = forwardMedian('RBLBANK', M);
const peDerived = Math.round(PE23.med * 2) / 2;
if (Math.abs(peDerived - peMult) > 0.001) console.warn(`RBLBANK: derived P/E ${peDerived}x differs from assumptions ${peMult}x`);

// Rating (rule, never typed) and street
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const tpAt = x => Math.round(x * bvSep28 / 5) * 5;
const ST = D.street.brokers, tps = ST.map(s => s.tp).sort((x, y) => x - y);
const tpMed = med(tps), tpAvg = tps.reduce((a, c) => a + c, 0) / tps.length, tpHi = tps.at(-1), tpLo = tps[0];
const HS = D.street.hsieForecasts;

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, fin, fi, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, shortDate, b, Q1, EN, G27, QK, AK,
  price, shares26, sharesNow, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26, nw26, raise, bvProForma, carryEngine, patEx27, epsEx27, bvEx27, roeEx27, avgNwTw27, roeTw27,
  bankCI, bankPpop, ppopF, ciF, fwdPb, fwdPbRaw, fwdPbEx, PB23, PB21, PBpost, PB23ex, PB16, PB23raw, PB21raw, pbBull, pbBear, fwdPbNow, trailPbNow, USABLE, set21, set5y, mv23, mv21, mvPost, mvLarge, mvAll, pbDerived, sens, PEERS,
  fwdPe, PE23, fmPe, peDerived, rating, buyBelow, sellAbove, tpAt, ST, tpMed, tpAvg, tpHi, tpLo, HS };

if (require.main === module) {
  console.log({ PB23raw: PB23raw.med, PB21raw: PB21raw.med, pbBull, pbBear, p25: PB23.p25, p75: PB23.p75, PB21: PB21.med, PB23: PB23.med, PB23ex: PB23ex.med, PBpost: PBpost.med, mv21, mv23, mvPost, mvLarge, mvAll, pbDerived, sens, PE23: PE23.med, peDerived, fwdPbNow, trailPbNow, roeTw27, epsEx27, bvEx27, ppopF, ciF, tp: V.tp, rating, tpMed });
}
