// UCO Bank initiation: shared context for the Part B files (research.js, part2-6). Loads the research JSONs and the
// built model and computes the valuation inputs once (multiple derivation in UCOBANK.mult.js), bank-style PPOP and
// cost-to-income, the minimum-public-shareholding (MPS) arithmetic, PSU peers and the street. As of 30-Sep-2026.
//
// METHOD NOTE vs the PSU-bank set note (top of SBIN.ctx.js): same thirteen members, same trailing-P/B move definition
// (SBIN.psuset.js, read only), same Screener mapping (fees in otherIncome, feeIncome empty). Differences, each required
// by the rules: (1) UCO is screened OUT of the set's move by SBIN.psuset.js (FY21 EPS ₹0.17: trailing P/E up to ~114x
// since Apr-2021), so it uses all usable members (nothing to exclude). (2) Turnaround rule (24-Nov): losses FY16-FY20 and
// a near-zero FY21, so the own window starts 1-Apr-2022 (the April after FY22, the first full recovery year) and is paired
// with the usable members' move over the same window (setMove('UCOBANK', { from: '2022-04-01' })); the since-Apr-2021
// median is the first sensitivity row. (3) Share-issue-neutral own series for the Mar-2025 QIP (₹2,001 cr). (4) Basis:
// Screener's consolidated UCO page is stale (FY25), so screener.json is the standalone fetch (consolidated copy in
// research/). SBIN.psuset.js reads it: other PSU-bank reports see UCO on the standalone basis.
const fs = require('fs');
const path = require('path');
const { forwardMedianPb, forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const PS = require('./SBIN.psuset');
const MU = require('./UCOBANK.mult');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'UCOBANK', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'UCOBANK.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const x2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1; // FY26
const Q1 = C.q1fy27, G27 = C.fy27Guidance, QK = C.quarterlyKpis, OW = D.ownership;
const AK = Object.fromEntries(C.annualKpis.map(r => [r.fy, r]));

// Price and model outputs
const price = M.price.last, shares = F.shares, mcap = price * shares;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.bvps[b], eps26 = A.eps[b];
const tpAt = x => Math.round(x * bvSep28);
// Bank-style ratios (other income counted as income), history and forecast
const bankCI = i => fin.opex[i] / (fin.nii[i] + fin.otherIncome[i]) * 100, bankPpop = i => fin.nii[i] + fin.otherIncome[i] - fin.opex[i];
const ppopF = [0, 1, 2].map(i => F.nii[i] + F.otherIncome[i] - F.opex[i]), ciF = [0, 1, 2].map(i => F.opex[i] / (F.nii[i] + F.otherIncome[i]) * 100);
// FY27E tax check: 25.17% of PBT plus the one-time ₹1,237 cr DTA charge
const tax27 = F.pbt[0] * 0.2517 + Q1.dtaCharge, taxRate27 = tax27 / F.pbt[0] * 100, pat27exDta = F.pat[0] + Q1.dtaCharge;
if (Math.abs(taxRate27 - AS.taxRate[0]) > 0.6) console.warn(`UCOBANK: FY27E tax rate should be ~${taxRate27.toFixed(1)}% (assumptions ${AS.taxRate[0]}%)`);

// Minimum public shareholding arithmetic (Jun-2026 pattern)
const govPct = OW.government, govShares = shares * govPct / 100;
const ofsShares = govShares - shares * 0.75, ofsValue = ofsShares * price;
const qipShares = govShares / 0.75 - shares, qipValue = qipShares * price;
const qipPrice = Math.round(price * 0.95 * 100) / 100; // a QIP is usually priced at up to ~5% below the floor
const bv27 = F.bvps[0], bv27Dil = (bv27 * shares + qipShares * qipPrice) / (shares + qipShares);
const dilBook = (bv27Dil / bv27 - 1) * 100, tpDil = Math.round(pbMult * bvSep28 * (1 + dilBook / 100));

// The multiple (UCOBANK.mult.js) and checks against assumptions
const { PB, PBraw, PB21, PB23, PE, PE21, peak, mv22, mv21, mv23, mv5, mvLarge, mvAll, pbBase, pbBull, pbBear, peBase, peBull, peBear, sens, now, fwdPb, fwdPbRaw, fwdPe, QIP } = MU;
const chk = (a, x, t) => { if (Math.abs(a - x) > 1e-6) console.warn(`UCOBANK: ${t} should be ${x} (assumptions ${a})`); };
const pbM = AS.valuation.blend.methods.find(m => m.key === 'pb').multiple, peM = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple;
chk(pbM.base, pbBase, 'P/B base'); chk(pbM.bull, pbBull, 'P/B bull'); chk(pbM.bear, pbBear, 'P/B bear');
chk(peM.base, peBase, 'P/E base'); chk(peM.bull, peBull, 'P/E bull'); chk(peM.bear, peBear, 'P/E bear');
const fmPb = forwardMedianPb('UCOBANK', M), fmPe = forwardMedian('UCOBANK', M);
// Value we would underwrite (HAVELLS/BANDHANBNK pattern): post-QIP window (since 1-Apr-2025, after the low-float rally and
// the QIP re-based the stock) × the members' same-window move, to the nearest 0.05x
const r05 = v => Math.round(v * 20) / 20;
const POST_FROM = '2025-04-01';
const PBpost = (() => { const v = fwdPb.filter(x => x[0] >= POST_FROM).map(x => x[1]).sort((a, c) => a - c); return { med: PS.med(v), n: v.length }; })();
const mvPost = PS.setMove('UCOBANK', { from: POST_FROM }).move;
const pbUnder = r05(PBpost.med * (1 + mvPost / 100)), tpUnder = tpAt(pbUnder);

// PSU peers at the 30-Sep close (trailing P/B on the last published book), FY26 ROE/ROA from Screener
const shortName = s => ({ SBIN: 'State Bank of India', BANKBARODA: 'Bank of Baroda', PNB: 'Punjab National Bank', CANBK: 'Canara Bank', UNIONBANK: 'Union Bank of India', INDIANB: 'Indian Bank', BANKINDIA: 'Bank of India', CENTRALBK: 'Central Bank of India', IOB: 'Indian Overseas Bank', UCOBANK: 'UCO Bank', MAHABANK: 'Bank of Maharashtra', IDBI: 'IDBI Bank', 'J&KBANK': 'J&K Bank' }[s] || s);
const peerRow = s => { const r = PS.bank(s), P = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
  const pl = P.tables['profit-loss'], bs = P.tables['balance-sheet'], i = pl.periods.indexOf('Mar 2026'), j = bs.periods.indexOf('Mar 2026'), j0 = bs.periods.indexOf('Mar 2025');
  const nw = k => bs.rows['Equity Capital'][k] + bs.rows['Reserves'][k], ta = k => bs.rows['Total Assets'][k];
  const ok = i >= 0 && j >= 0 && j0 >= 0;
  const m22 = PS.med(r.trail.filter(([d]) => d >= MU.FROM).map(x => x[1]));
  return { sym: s, name: shortName(s), pb: r.pbNow, med21: r.medTrail, mv21: r.moveTrail, med22: m22, mv22: (r.pbNow / m22 - 1) * 100, roe: ok ? pl.rows['Net Profit'][i] / ((nw(j) + nw(j0)) / 2) * 100 : null, roa: ok ? pl.rows['Net Profit'][i] / ((ta(j) + ta(j0)) / 2) * 100 : null, excluded: PS.EXCLUDED[s] || null, usable: PS.USABLE.includes(s) }; };
const PEERS = PS.MEMBERS.filter(PS.have).map(peerRow);
const MISSING = PS.MEMBERS.filter(s => !PS.have(s));

// Rating (rule, never typed) and street
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) * 2) / 2, sellAbove = Math.round(sellAt(V.tp) * 2) / 2;
const ST = D.street.brokers, tps = ST.map(s => s.tp).sort((x, y) => x - y), tpMed = PS.med(tps);
const HS = ST[0];

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, fin, fi, ASOF, ASOF_TXT, n0, n1, n2, x2, pc, pc1, b, Q1, G27, QK, OW, AK, PS, MU,
  price, shares, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26, tpAt, bankCI, bankPpop, ppopF, ciF, tax27, taxRate27, pat27exDta,
  govPct, govShares, ofsShares, ofsValue, qipShares, qipValue, qipPrice, bv27Dil, dilBook, tpDil,
  PB, PBraw, PB21, PB23, PE, PE21, peak, mv22, mv21, mv23, mv5, mvLarge, mvAll, pbBase, pbBull, pbBear, peBase, peBull, peBear, sens, now, fwdPb, fwdPbRaw, fwdPe, QIP, fmPb, fmPe,
  POST_FROM, PBpost, mvPost, pbUnder, tpUnder, PEERS, MISSING, shortName, rating, buyBelow, sellAbove, ST, tps, tpMed, HS };

if (require.main === module) {
  console.log({ tp: V.tp, upside: V.upside, rating, pbMult, bvSep28, peMult, epsSep28, taxRate27, pat27exDta, ppopF, ciF, ofsShares, ofsValue, qipShares, qipValue, dilBook, tpDil, PBpost, mvPost, pbUnder, tpUnder, fmPb: fmPb.median, fmPe: fmPe.median, buyBelow, sellAbove, tpMed, MISSING, jpb: mv('jpb').value, ri: mv('ri').value, pe: mv('pe').value, impliedRoe: V.impliedRoe, bull: M.forecast.scenarios.bull.tp, bear: M.forecast.scenarios.bear.tp });
  console.log(PEERS.map(p => `${p.sym} ${x2(p.pb)} ${x2(p.med22)} ${pc1(p.mv22)} roe ${p.roe && n1(p.roe)} ${p.usable ? 'U' : p.excluded || ''}`).join('\n'));
}
