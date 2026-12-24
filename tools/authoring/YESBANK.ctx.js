// Yes Bank initiation: shared context for the Part B files (research.js, part2-6). Loads the research JSONs and the
// built model and computes the valuation inputs once. As of 30-Sep-2026 (Q1FY27 basis).
//
// METHOD NOTE vs the bank-set note (top of FEDERALBNK.ctx.js): same members, same trailing-P/B move definition, same
// Screener mapping (fees in otherIncome, feeIncome empty). Yes Bank is one of the five members excluded as distorted
// (FY21 loss, P/E up to ~121x), so it is OUTSIDE the set and uses the move of all four usable banks (FEDERALBNK, AUBANK,
// CUB, KARURVYSYA). Yes-specific steps, each required by a settled rule:
// (1) Turnaround (24-Nov rule; RBLBANK precedent): losses in FY20 and FY21 (the 2020 reconstruction), first full profit
//     year FY22, so the own window starts on 1-Apr-2022 and is paired with the set's move over the same window. The
//     since-Apr-2021 window (set-note default) is a sensitivity row. P/B has no trough years (LENDER-NOTES).
// (2) Share-issue-neutral own history (17-Dec rule; GODREJPROP / RBLBANK method): the Carlyle and Advent preferential
//     shares and warrants (allotted Dec-2022, warrants converted later) were issued at ₹13.78, close to book. For dates
//     before each tranche was paid, its proceeds are added to market value and, where the forward book does not yet
//     contain them, to book. The unadjusted series is the first flagged sensitivity row.
// (3) Regime break (1-Dec practice): SMBC's purchase of up to 24.99% (announced 9-May-2025) is shown as a flagged
//     post-break window × same-window set move; the last 12 months (since 1-Oct-2025, as BANDHANBNK) is the value we
//     would underwrite when the rule lands far above every broker (HAVELLS / BANDHANBNK pattern).
const fs = require('fs');
const path = require('path');
const { forwardMedianPb } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const BS = require('./FEDERALBNK.bankset');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'YESBANK', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'YESBANK.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'YESBANK', 'screener.json'), 'utf8'));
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
const Q1 = C.q1fy27, QK = C.quarterlyKpis, AK = Object.fromEntries(C.annualKpis.map(r => [r.fy, r])), SM = C.smbc, IS = C.issues;
const med = BS.med;

// Price, shares, model outputs
const price = M.price.last, shares26 = F.shares, mcap = price * shares26;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.bvps[b], eps26 = A.eps[b];
const bankCI = i => fin.opex[i] / (fin.nii[i] + fin.otherIncome[i]) * 100, bankPpop = i => fin.nii[i] + fin.otherIncome[i] - fin.opex[i];
const ppopF = [0, 1, 2].map(i => F.nii[i] + F.otherIncome[i] - F.opex[i]), ciF = [0, 1, 2].map(i => F.opex[i] / (F.nii[i] + F.otherIncome[i]) * 100);

// Exact one-year-forward P/B on every weekly close (price ÷ next-but-one March book, house definition), and the
// share-issue-neutral version on totals: (price × shares then + proceeds not yet paid) ÷ (forward net worth + proceeds
// that the forward book does not yet hold).
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const lab = fy => `FY${String(fy).slice(2)}${fy >= 2027 ? 'E' : ''}`;
const bvOf = fy => fin.bvps[fi(lab(fy))], nwOf = fy => fin.netWorth[fi(lab(fy))];
const px = S.charts.price.Price.filter(([d, v]) => d >= '2016-04-01' && d <= ASOF && v > 0); if (px.at(-1)[0] < ASOF) px.push([ASOF, price]);
const TR = IS.tranches; // [{ date, amountCr, sharesCr, what }]
const sharesAt = d => shares26 - TR.filter(t => t.date > d).reduce((a, t) => a + t.sharesCr, 0);
const fwdPbRaw = px.map(([d, p]) => { const bv = bvOf(fyOf(d)); return bv > 0 ? [d, p / bv] : null; }).filter(Boolean);
const fwdPb = px.map(([d, p]) => { const fy = fyOf(d), nw = nwOf(fy); if (!(nw > 0)) return null;
  const unpaid = TR.filter(t => t.date > d), notInBook = unpaid.filter(t => t.date > `${fy}-03-31`);
  if (!unpaid.length) return [d, p / bvOf(fy)];
  const mvAdj = p * sharesAt(d) + unpaid.reduce((a, t) => a + t.amountCr, 0), bkAdj = nw + notInBook.reduce((a, t) => a + t.amountCr, 0);
  return [d, mvAdj / bkAdj]; }).filter(Boolean);
const fwdPe = px.map(([d, p]) => { const e = fin.eps[fi(lab(fyOf(d)))]; return e > 0 ? [d, p / e] : null; }).filter(Boolean);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c);
  return { med: med(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const W0 = '2022-04-01', WSMBC = SM.announced, W12 = '2025-10-01';
const PB22 = stat(fwdPb, W0), PB22raw = stat(fwdPbRaw, W0), PB21 = stat(fwdPb, '2021-04-01'), PBsmbc = stat(fwdPb, WSMBC), PB12 = stat(fwdPb, W12), PB16 = stat(fwdPbRaw, '2016-04-01', '2019-03-31');
const fmPb = forwardMedianPb('YESBANK', M);
const fwdPbNow = price / F.bvps[1], trailPbNow = price / Q1.bvps, pe27 = price / F.eps[0], pe28 = price / F.eps[1];

// Bank set (FEDERALBNK.bankset.js): Yes Bank outside the set → all four usable banks; same-window moves
const USABLE = BS.MEMBERS.filter(s => !BS.EXCLUDED[s]);
const move = (syms, from) => med(syms.map(s => { const r = BS.bank(s); return (r.pbNow / med(r.trail.filter(([d]) => d >= from).map(x => x[1])) - 1) * 100; }));
const set21 = BS.setMove('YESBANK'), set5y = BS.setMove('YESBANK', { five: true });
const mv22 = move(USABLE, W0), mv21 = set21.move, mvSmbc = move(USABLE, WSMBC), mv12 = move(USABLE, W12);
const mvLarge = move(BS.LARGE, W0), mvAll = move(BS.MEMBERS.filter(s => s !== 'YESBANK'), W0);
const own = BS.bank('YESBANK');
const r05 = v => Math.round(v * 20) / 20;
const pbDerived = r05(PB22.med * (1 + mv22 / 100)), pbBull = r05(PB22.p75 * (1 + mv22 / 100)), pbBear = r05(PB22.med);
const tpAt = x => Math.round(x * bvSep28 * 2) / 2;
const sensDefs = [
  ['unadjusted', 'Rule as written: unadjusted series since Apr-2022', PB22raw.med, mv22, 'First flagged row (share-issue rule)'],
  ['since21', 'Since Apr-2021 (set-note default window)', PB21.med, mv21, 'Turnaround rule not applied'],
  ['five', 'Since Apr-2021 × five-year set move', PB21.med, set5y.move, 'Set move since 30-Sep-2021'],
  ['smbc', 'Post-SMBC window (since 9-May-2025) × same-window move', PBsmbc.med, mvSmbc, 'Regime break (1-Dec practice)'],
  ['last12', 'Last 12 months (since 1-Oct-2025) × same-window move', PB12.med, mv12, 'The value we would underwrite (BANDHANBNK pattern)'],
  ['noFactor', 'No sector factor', PB22.med, 0, 'The 2025-26 mid-bank re-rating reverses'],
  ['all', 'All other eight members (incl. distorted)', PB22.med, mvAll, 'Same window'],
  ['large', 'Large four banks\' move', PB22.med, mvLarge, 'Same window'],
  ['own', 'Yes Bank\'s own move applied (not the rule; §7c)', PB22.med, (trailPbNow / med(own.trail.filter(([d]) => d >= W0).map(x => x[1])) - 1) * 100, 'Own trailing P/B vs own median since Apr-2022'],
];
const sens = Object.fromEntries(sensDefs.map(([k, name, base, m, why]) => { const mult = r05(base * (1 + m / 100)); return [k, { k, name, base, move: m, mult, tp: tpAt(mult), up: (tpAt(mult) / price - 1) * 100, why }]; }));
const underwrite = sens.last12.tp;
const chk = (a, x, t) => { if (Math.abs(a - x) > 1e-6) console.warn(`YESBANK: ${t} should be ${x} (assumptions ${a})`); };
const pbM = AS.valuation.blend.methods.find(m => m.key === 'pb').multiple, peM = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple;
chk(pbM.base, pbDerived, 'P/B base'); chk(pbM.bull, pbBull, 'P/B bull'); chk(pbM.bear, pbBear, 'P/B bear');

// P/E cross-check: own forward P/E since 1-Apr-2025 (forward EPS FY26 onward, after EPS left the near-zero range), no
// sector factor (the bank set has no P/E move); earlier forward EPS of ₹0.26-0.78 gives P/Es of 20-80x that mean little.
const PE25 = stat(fwdPe, '2025-04-01'), PE22 = stat(fwdPe, W0);
const peDerived = Math.round(PE25.med * 2) / 2, peBull = Math.round(PE25.p75 * 2) / 2, peBear = Math.round(PE25.p25 * 2) / 2;
chk(peM.base, peDerived, 'P/E base'); chk(peM.bull, peBull, 'P/E bull'); chk(peM.bear, peBear, 'P/E bear');

// Peers table (bank set file)
const peerRow = s => { const r = BS.bank(s), P = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
  const pl = P.tables['profit-loss'], bs = P.tables['balance-sheet'], i = pl.periods.indexOf('Mar 2026'), j = bs.periods.indexOf('Mar 2026'), j0 = bs.periods.indexOf('Mar 2025');
  const nw = k => bs.rows['Equity Capital'][k] + bs.rows.Reserves[k], ta = k => bs.rows['Total Assets'][k];
  return { sym: s, name: P.name.replace(/ Ltd\.?$/, ''), pb: r.pbNow, med21: r.medTrail, mv21: r.moveTrail, med22: med(r.trail.filter(([d]) => d >= W0).map(x => x[1])), roe: pl.rows['Net Profit'][i] / ((nw(j) + nw(j0)) / 2) * 100, roa: pl.rows['Net Profit'][i] / ((ta(j) + ta(j0)) / 2) * 100, excluded: BS.EXCLUDED[s] }; };
const PEERS = [...BS.MEMBERS, ...BS.LARGE].map(peerRow);

// Rating (rule, never typed) and street
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) * 2) / 2, sellAbove = Math.round(sellAt(V.tp) * 2) / 2;
const ST = D.street.brokers, tps = ST.map(s => s.tp).sort((x, y) => x - y);
const tpMed = med(tps), tpHi = tps.at(-1), tpLo = tps[0];
const JM = D.street.forecasts.jm, IC = D.street.forecasts.icicisec;

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, fin, fi, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, shortDate, b, Q1, QK, AK, SM, IS, med,
  price, shares26, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26, bankCI, bankPpop, ppopF, ciF,
  fwdPb, fwdPbRaw, fwdPe, PB22, PB22raw, PB21, PBsmbc, PB12, PB16, fmPb, fwdPbNow, trailPbNow, pe27, pe28,
  USABLE, set21, set5y, mv22, mv21, mvSmbc, mv12, mvLarge, mvAll, own, pbDerived, pbBull, pbBear, tpAt, sens, underwrite,
  PE25, PE22, peDerived, peBull, peBear, PEERS, rating, buyBelow, sellAbove, ST, tps, tpMed, tpHi, tpLo, JM, IC, W0, WSMBC, W12 };

if (require.main === module) {
  console.log({ PB22, PB22raw: PB22raw.med, PB21: PB21.med, PBsmbc: PBsmbc.med, PB12: PB12.med, mv22, mv21, mvSmbc, mv12, mvLarge, mvAll, pbDerived, pbBull, pbBear,
    PE25, peDerived, peBull, peBear, fwdPbNow, trailPbNow, tp: V.tp, upside: V.upside, rating, tpMed, underwrite, fmPb: fmPb.median,
    sens: Object.values(sens).map(s => [s.k, n2(s.base), n1(s.move), s.mult, s.tp, Math.round(s.up)]) });
}
