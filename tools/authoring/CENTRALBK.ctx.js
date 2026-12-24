// Central Bank of India initiation: shared context for the Part B files (research.js, part2-6b). Loads the research JSONs
// and the built model and computes the valuation inputs once: exact one-year-forward P/B history (every weekly close),
// the PSU-bank set's move (SBIN.psuset.js; CENTRALBK is excluded from the set as distorted, so it uses all eleven usable
// members), the multiple derivation (turnaround window from 1-Apr-2022), the minimum-public-shareholding arithmetic,
// bank-style cost-to-income and the street table. As of 30-Sep-2026 (Q1FY27 basis).
//
// METHOD NOTE vs the PSU-bank set note (top of SBIN.ctx.js): same members, same trailing-P/B move definition, same
// Screener mapping (fees, treasury and write-off recoveries in otherIncome; feeIncome empty). Where we follow the note's
// special cases: (1) CENTRALBK is EXCLUDED from the set (FY21 loss inside the window), so its move is the median of all
// eleven usable members; (2) it had loss years inside the window, so the turnaround rule starts its own window on
// 1-Apr-2022 (the April after FY22, its first full profit year since FY15; RBLBANK precedent) and pairs it with the
// members' move over the same window (setMove(sym, {from})). The since-Apr-2021 median is the first sensitivity row; the
// post-PCA-exit window (from Oct-2022) and the post-OFS window (from 22-May-2026) are flagged rows. Share issues inside
// the window: the Q4FY25 QIP (37.0 cr shares, ₹1,500 cr, ~4% of shares at roughly book) is too small to adjust for; the
// FY22 allotment of the ₹4,800 cr government capital falls before the base window. Differences from the note: none.
const fs = require('fs');
const path = require('path');
const { forwardMedianPb, forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const PS = require('./SBIN.psuset');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CENTRALBK', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CENTRALBK.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'CENTRALBK', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2022-04-01', PCA_EXIT = '2022-10-01', OFS = '2026-05-22';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const x2 = v => `${n2(v)}x`;
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1; // FY26
const Q1 = C.q1fy27, G27 = C.fy27Guidance, QK = C.quarterlyKpis;
const AK = Object.fromEntries(C.annualKpis.map(r => [r.fy, r]));

// Price, shares, book bases
const price = M.price.last, shares = F.shares, mcap = price * shares;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.bvps[b], eps26 = A.eps[b];
const own = PS.bank('CENTRALBK');
const bookJun26 = own.bookNow, trailPbNow = price / bookJun26;
const bvCoJun26 = Q1.bvps || C.quarterlyKpis.at(-1).bvpsCompany, nnpaPerShare = QK.at(-1).aum ? 1715 / shares : 0;
const abvCo = bvCoJun26 - nnpaPerShare, pabvCo = price / abvCo, pbCo = price / bvCoJun26;
const fwdPbNow = price / F.bvps[1];
// Bank-style ratios (other income counted as income): cost-to-income and PPOP
const bankCI = i => fin.opex[i] / (fin.nii[i] + fin.otherIncome[i]) * 100, bankPpop = i => fin.nii[i] + fin.otherIncome[i] - fin.opex[i];
const ppopF = [0, 1, 2].map(i => F.nii[i] + F.otherIncome[i] - F.opex[i]), ciF = [0, 1, 2].map(i => F.opex[i] / (F.nii[i] + F.otherIncome[i]) * 100);

// Exact one-year-forward P/B and P/E (price ÷ next-but-one March book / EPS), every weekly close to the as-of date
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const lab = fy => `FY${String(fy).slice(2)}${fy >= 2027 ? 'E' : ''}`;
const px = S.charts.price.Price.filter(([d, v]) => d <= ASOF && v > 0);
if (px.at(-1)[0] < ASOF) px.push([ASOF, price]);
const fwdPb = px.map(([d, p]) => { const bv = fin.bvps[fi(lab(fyOf(d)))]; return bv > 0 ? [d, p / bv] : null; }).filter(Boolean);
const fwdPe = px.map(([d, p]) => { const e = fin.eps[fi(lab(fyOf(d)))]; return e > 0 ? [d, p / e] : null; }).filter(Boolean);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c), m = v.length / 2;
  return { med: v.length % 2 ? v[Math.floor(m)] : (v[m - 1] + v[m]) / 2, p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const PB22 = stat(fwdPb, FROM), PB21 = stat(fwdPb, '2021-04-01'), PBpca = stat(fwdPb, PCA_EXIT), PBofs = stat(fwdPb, OFS), PB16 = stat(fwdPb, '2016-04-01', '2021-03-31');
const PE22 = stat(fwdPe, FROM), fmPb = forwardMedianPb('CENTRALBK', M, { from: FROM }), fmPe = forwardMedian('CENTRALBK', M);
const yearMed = y => stat(fwdPb, `${y}-01-01`, `${y}-12-31`).med;

// PSU-bank set (SBIN.psuset.js): CENTRALBK is excluded, so all eleven usable members
const set22 = PS.setMove('CENTRALBK', { from: FROM }), set21 = PS.setMove('CENTRALBK'), set5 = PS.setMove('CENTRALBK', { five: true });
const setPca = PS.setMove('CENTRALBK', { from: PCA_EXIT }), setOfs = PS.setMove('CENTRALBK', { from: OFS });
const setLarge = PS.setMove('CENTRALBK', { syms: PS.LARGE, from: FROM }), setAll = PS.setMove('CENTRALBK', { syms: PS.MEMBERS, from: FROM });
const SMALL = ['BANKINDIA', 'IOB', 'MAHABANK', 'J&KBANK', 'UCOBANK'], setSmall = PS.setMove('CENTRALBK', { syms: SMALL, from: FROM });
const r05 = v => Math.round(v * 20) / 20;
const pbDerived = r05(PB22.med * (1 + set22.move / 100)), pbBull = r05(PB22.p75 * (1 + set22.move / 100)), pbBear = r05(PB22.p25 * (1 + set22.move / 100));
const peDerived = Math.round(PE22.med * 2) / 2, peBull = Math.round(PE22.p75 * 2) / 2, peBear = Math.round(PE22.p25 * 2) / 2;
const chk = (a, x, t) => { if (Math.abs(a - x) > 1e-6) console.warn(`CENTRALBK: ${t} should be ${x} (assumptions ${a})`); };
const pbM = AS.valuation.blend.methods.find(m => m.key === 'pb').multiple, peM = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple;
chk(pbM.base, pbDerived, 'P/B base'); chk(pbM.bull, pbBull, 'P/B bull'); chk(pbM.bear, pbBear, 'P/B bear');
chk(peM.base, peDerived, 'P/E base'); chk(peM.bull, peBull, 'P/E bull'); chk(peM.bear, peBear, 'P/E bear');
const tpAt = x => Math.round(x * bvSep28);
const sens = {
  since21: r05(PB21.med * (1 + set21.move / 100)), five: r05(PB21.med * (1 + set5.move / 100)), pca: r05(PBpca.med * (1 + setPca.move / 100)),
  ofs: r05(PBofs.med * (1 + setOfs.move / 100)), noFactor: r05(PB22.med), large: r05(PB22.med * (1 + setLarge.move / 100)),
  all: r05(PB22.med * (1 + setAll.move / 100)), small: r05(PB22.med * (1 + setSmall.move / 100)),
};
// Peer table: trailing P/B now vs own median since Apr-2021 and since Apr-2022, FY26 ROE (Screener)
const peerRow = s => { const r = PS.bank(s), P = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
  const pl = P.tables['profit-loss'], bs = P.tables['balance-sheet'], i = pl.periods.indexOf('Mar 2026'), j = bs.periods.indexOf('Mar 2026'), j0 = bs.periods.indexOf('Mar 2025');
  const nw = k => bs.rows['Equity Capital'][k] + bs.rows['Reserves'][k];
  const med22 = PS.med(r.trail.filter(([d]) => d >= FROM).map(x => x[1]));
  return { sym: s, name: P.name.replace(/ Ltd\.?$/, ''), pb: r.pbNow, med21: r.medTrail, mv21: r.moveTrail, med22, mv22: (r.pbNow / med22 - 1) * 100, roe: pl.rows['Net Profit'][i] / ((nw(j) + nw(j0)) / 2) * 100, excluded: PS.EXCLUDED[s] }; };
const PEERS = PS.MEMBERS.filter(PS.have).map(peerRow);

// Minimum public shareholding arithmetic (25% public by law; government 81.19% at Jun-2026)
const gov = D.ownership.promoter;
const mps = { sellPct: gov - 75, sellShares: shares * (gov - 75) / 100, qipShares: shares * gov / 75 - shares };
mps.sellValue = mps.sellShares * price; mps.qipValue = mps.qipShares * price;
mps.bvAfterQip = (F.netWorth[0] + mps.qipValue) / (shares + mps.qipShares); mps.bvDil = (mps.bvAfterQip / F.bvps[0] - 1) * 100;
mps.qipPct = mps.qipShares / shares * 100;

// Rating from the house rule (never typed) and the street as it stood on 30-Sep-2026
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, tps = ST.map(s => s.tp), tpMed = PS.med(tps);
const cc10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100;

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, fin, fi, ASOF, ASOF_TXT, FROM, OFS, n0, n1, n2, x2, pc, pc1, b, Q1, G27, QK, AK, PS,
  price, shares, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26, own, bookJun26, trailPbNow, bvCoJun26, abvCo, pabvCo, pbCo, fwdPbNow,
  bankCI, bankPpop, ppopF, ciF, fwdPb, fwdPe, PB22, PB21, PBpca, PBofs, PB16, PE22, fmPb, fmPe, yearMed, set22, set21, set5, setPca, setOfs, setLarge, setAll, setSmall, SMALL,
  pbDerived, pbBull, pbBear, peDerived, peBull, peBear, tpAt, sens, PEERS, gov, mps, rating, buyBelow, sellAbove, ST, tpMed, cc10 };

if (require.main === module) console.log({ PB22, PB21: PB21.med, PBpca: PBpca.med, PBofs: PBofs.med, PE22, fmPb: fmPb.median, fmPe: fmPe.median, set22: set22.move, set21: set21.move, set5: set5.move, setPca: setPca.move, setOfs: setOfs.move, setLarge: setLarge.move, setAll: setAll.move, setSmall: setSmall.move,
  pbDerived, pbBull, pbBear, peDerived, peBull, peBear, sens, tp: V.tp, upside: V.upside, rating, buyBelow, sellAbove, trailPbNow, pbCo, pabvCo, fwdPbNow, mps, cc10, years: [2021, 2022, 2023, 2024, 2025, 2026].map(yearMed) });
