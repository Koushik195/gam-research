// IDBI Bank initiation: shared context for the Part B files (research.js, part2-6). Loads the research JSONs and the
// built model and computes the valuation inputs once: exact one-year-forward P/B and P/E history (all weekly closes plus
// the 30-Sep-2026 close), the PSU-bank set's move (SBIN.psuset.js; IDBI excluded as self), the multiple derivation, the
// deal-price arithmetic and the street (deal) references. As of 30-Sep-2026 (Q1FY27 basis).
//
// METHOD NOTE vs the PSU-bank set note (top of SBIN.ctx.js): same members, same distortion screen, same trailing-P/B move
// definition and the same Screener mapping (fees in otherIncome, feeIncome empty; FEDERALBNK.ctx.js). IDBI passes the
// screen (no loss year FY21-FY26; trailing P/E at most 40x) and is a usable member for the others. Differences:
// (1) Turnaround rule: IDBI lost money in FY16-FY20 and FY21 (₹1,532 cr consolidated) was the first full profit year, so
//     the rule's window (1-Apr after the first full recovery year) is 1-Apr-2021, the same as the default window: no change.
// (2) Street: no broker covers IDBI (Trendlyne's list ends in 2020); the only valuation references are the press-reported
//     Fairfax bids (₹77, ₹81). They are shown as the street's reference and as a cross-check; the primary stays P/B.
// (3) Regime break (1-Dec practice): the stock re-rated from ~1.0x to ~1.3-1.4x forward book from late 2023 as profits
//     jumped and the sale advanced; the since-Oct-2023 median × same-window set move is a flagged sensitivity row.
// (4) Bear multiple = own 25th percentile × set move (RBLBANK convention, symmetric with the bull's 75th percentile).
const fs = require('fs');
const path = require('path');
const { forwardMedian, forwardMedianPb } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const PS = require('./SBIN.psuset');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'IDBI', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'IDBI.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'IDBI', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const x2 = v => (Math.round(v * 100) / 100).toFixed(2);
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1; // FY26
const Q1 = C.q1fy27, SALE = C.sale, QK = C.quarterlyKpis, OWN = C.ownership;
const AK = Object.fromEntries(C.annualKpis.map(r => [r.fy, r]));

const price = M.price.last, shares = F.shares, mcap = price * Q1.sharesCr;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.bvps[b], eps26 = A.eps[b];
const bankCI = i => fin.opex[i] / (fin.nii[i] + fin.otherIncome[i]) * 100, bankPpop = i => fin.nii[i] + fin.otherIncome[i] - fin.opex[i];
const ppopF = [0, 1, 2].map(i => F.nii[i] + F.otherIncome[i] - F.opex[i]), ciF = [0, 1, 2].map(i => F.opex[i] / (F.nii[i] + F.otherIncome[i]) * 100);

// One-year-forward P/B and P/E on every weekly close (house definition: price ÷ book / EPS of the next-but-one March;
// our FY27-28E for recent dates), exact book (Screener net worth ÷ shares, the series the PSU set uses), plus the as-of close.
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const lab = fy => `FY${String(fy).slice(2)}${fy >= 2027 ? 'E' : ''}`;
const px = S.charts.price.Price.filter(([d, v]) => d >= '2016-04-01' && d < ASOF && v > 0); px.push([ASOF, price]);
const fwdPb = px.map(([d, p]) => { const bv = fin.bvps[fi(lab(fyOf(d)))]; return bv > 0 ? [d, p / bv] : null; }).filter(Boolean);
const fwdPe = px.map(([d, p]) => { const e = fin.eps[fi(lab(fyOf(d)))]; return e > 0 ? [d, p / e] : null; }).filter(Boolean);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c), m = v.length / 2;
  return { med: v.length % 2 ? v[Math.floor(m)] : (v[m - 1] + v[m]) / 2, p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const PB21 = stat(fwdPb, '2021-04-01'), PB5 = stat(fwdPb, PS.FROM5), PB23 = stat(fwdPb, '2023-10-01'), PBpre = stat(fwdPb, '2016-04-01', '2021-03-31'), PE21 = stat(fwdPe, '2021-04-01');
const fmPb = forwardMedianPb('IDBI', M), fmPe = forwardMedian('IDBI', M);
const fwdPbNow = price / F.bvps[1], trailPbNow = price / bvps26, fwdPeNow = price / F.eps[1];

// PSU-bank set (SBIN.psuset.js): move excluding IDBI; sensitivity windows and sets
const SET = PS.setMove('IDBI'), SET5 = PS.setMove('IDBI', { five: true }), SET23 = PS.setMove('IDBI', { from: '2023-10-01' });
const LARGE = PS.setMove('IDBI', { syms: PS.LARGE }), ALL = PS.setMove('IDBI', { syms: PS.MEMBERS });
const own = PS.bank('IDBI');
const r05 = v => Math.round(v * 20) / 20;
const pbDerived = r05(PB21.med * (1 + SET.move / 100)), pbBull = r05(PB21.p75 * (1 + SET.move / 100)), pbBear = r05(PB21.p25 * (1 + SET.move / 100));
const peDerived = Math.round(PE21.med * 2) / 2, peBull = Math.round(PE21.p75 * 2) / 2, peBear = Math.round(PE21.p25 * 2) / 2;
const chk = (a, x, t) => { if (Math.abs(a - x) > 1e-6) console.warn(`IDBI: ${t} should be ${x} (assumptions ${a})`); };
const pbM = AS.valuation.blend.methods.find(m => m.key === 'pb').multiple, peM = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple;
chk(pbM.base, pbDerived, 'P/B base'); chk(pbM.bull, pbBull, 'P/B bull'); chk(pbM.bear, pbBear, 'P/B bear');
chk(peM.base, peDerived, 'P/E base'); chk(peM.bull, peBull, 'P/E bull'); chk(peM.bear, peBear, 'P/E bear');
const tpAt = x => Math.round(x * bvSep28);
const sens = { five: r05(PB5.med * (1 + SET5.move / 100)), post23: r05(PB23.med * (1 + SET23.move / 100)), noFactor: r05(PB21.med), large: r05(PB21.med * (1 + LARGE.move / 100)), all: r05(PB21.med * (1 + ALL.move / 100)) };

// Deal price arithmetic (press-reported Fairfax bid; not confirmed by 30-Sep-2026)
const bid = SALE.reportedBid, bidStake = SALE.stakeOnOffer;
const deal = { bid, valueCr: bid * Q1.sharesCr * bidStake / 100, vsPrice: (bid / price - 1) * 100, pbScreener: bid / bvps26, pbBank: bid / Q1.bvps, pbSep28: bid / bvSep28, pe27: bid / F.eps[0], impliedMcap: bid * Q1.sharesCr };

// Peers at the as-of close (PSU set)
const peerRow = s => { const r = PS.bank(s), P = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
  const pl = P.tables['profit-loss'], bs = P.tables['balance-sheet'], i = pl.periods.indexOf('Mar 2026'), j = bs.periods.indexOf('Mar 2026'), j0 = bs.periods.indexOf('Mar 2025');
  const nw = k => bs.rows['Equity Capital'][k] + bs.rows.Reserves[k];
  return { sym: s, name: P.name.replace(/ Ltd\.?$/, ''), pb: r.pbNow, med21: r.medTrail, mv21: r.moveTrail, roe: pl.rows['Net Profit'][i] / ((nw(j) + nw(j0)) / 2) * 100, excluded: PS.EXCLUDED[s] }; };
const PEERS = PS.MEMBERS.filter(PS.have).map(peerRow);

// Rating (rule, never typed); street = deal references
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers;

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, fin, fi, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, x2, b, Q1, SALE, QK, OWN, AK, PS,
  price, shares, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26, bankCI, bankPpop, ppopF, ciF, fwdPb, fwdPe, PB21, PB5, PB23, PBpre, PE21, fmPb, fmPe,
  fwdPbNow, trailPbNow, fwdPeNow, SET, SET5, SET23, LARGE, ALL, own, pbDerived, pbBull, pbBear, peDerived, peBull, peBear, tpAt, sens, deal, PEERS, rating, buyBelow, sellAbove, ST };

if (require.main === module) console.log({ PB21, PB5, PB23, PBpre, PE21, fmPb: fmPb.median, fmPe: fmPe.median, set: SET.move, setSyms: SET.syms.join(','), set5: SET5.move, set23: SET23.move, large: LARGE.move, all: ALL.move,
  pbDerived, pbBull, pbBear, peDerived, peBull, peBear, sens, tp: V.tp, upside: V.upside, rating, fwdPbNow, trailPbNow, deal, bvSep28, epsSep28, ownMove: own.moveTrail, excluded: PS.EXCLUDED });
