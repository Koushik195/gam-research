// GIC Re initiation: shared context for the report parts. As of 30-Sep-2026 (Q1FY27 basis). Basis: standalone (GICRE.patch.js).
// METHOD NOTE (non-life set note at the top of STARHEALTH.ctx.js, 21-Dec-2026; NIACL built at the same time):
// - Street: HSIE (ADD Rs500, 18-Aug-2026) 0.8x Mar-28E ADJUSTED book (book INCLUDING the fair value change account, FVCA);
//   Angel One (BUY Rs441, 1-Sep-2026) 7.8x FY28E EPS with 1.18x FY28E book shown. Primary = P/B, on book including unrealised
//   gains, as the set note says brokers do for NIACL/GICRE ("brokers add them to book").
// - Difference from NIACL: NIACL found no dated broker method and uses book EXCLUDING FVCA as primary (adjusted book a sensitivity).
//   We follow the dated street method for GIC Re, so the order is reversed: adjusted book primary, ex-FVCA book a sensitivity
//   row (it gives Rs305 vs Rs265; same rating). The peer set is the same as NIACL's (ICICIGI + NIACL + the three listed private
//   life insurers on the thin-peer rule; LICI and STARHEALTH sensitivity rows), with NIACL in place of GICRE.
// - House rule: own one-year-forward P/B median since Apr-2021 (58 house points) x the set's P/B move, rounded to 0.05x, on
//   Sep-28E book (half FY28E + half FY29E). P/E cross-check with the trough rule (no trough years in the forward window;
//   FY20's loss lies before it). RI cross-check from the engine.
// - Regime break: own P/B 0.27x in FY23, 0.81x in FY25 (re-rated on the combined-ratio turnaround, the A- rating and PSU
//   re-rating). Not a turnaround case (FY21-22 EPS ~Rs11, not near zero). We publish on the rule and put the post-break
//   window (from 1-Apr-2023) on the cover as the value we would underwrite (stock-specific pattern, brief).
const fs = require('fs');
const path = require('path');
const { ruleText, buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const MX = require('./GICRE.mult');
const ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', 'GICRE', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AS = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GICRE.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, A = M.annual, KF = M.kfin;
const ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN').replace('-', '−'), n1 = v => (Math.round(v * 10) / 10).toFixed(1), n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const chg = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`, x2 = v => `${n2(v)}x`;
const price = M.price.last, sh = C.shares.crore, K = C.annualKpis, Q1 = C.q1fy27, SA = SG.annual, SQ = C.quarterlyKpis;
const up = v => (v / price - 1) * 100;
const BL = V.blend.methods, PBM = BL.find(m => m.key === 'pb'), RIM = BL.find(m => m.key === 'ri'), PEM = BL.find(m => m.key === 'pe');
const { HPB, HPB5, PB, PBNL, PB5, PBLICI, PBSTAR, OWN, PE, HPE, HEX, HPOST, PBPOST, MULT, SENS, bookT, exT, nowPb, nowPbFwd, byFy, sPb, tpOf, fvJun, POSTD } = MX;
const mult = MULT.pb.base;
if (Math.abs(PBM.mult - mult) > 1e-9) console.warn(`GICRE: engine multiple ${PBM.mult} differs from mult.js ${mult}`);
if (tpOf(mult) !== V.tp) console.warn(`GICRE: mult.js target ${tpOf(mult)} differs from engine ${V.tp}`);
const sens = SENS.map(s => ({ ...s, up: up(s.tp), rating: ratingFor(up(s.tp)) }));
const POSTROW = sens.at(-1), multPost = POSTROW.m, tpPost = POSTROW.tp;
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const beMult = price * 0.95 / bookT, beBuyMult = price * 1.15 / bookT;
// Book per share: adjusted (incl. FVCA) vs company net worth (ex-FVCA).
const BH = C.bookHistory.rows, jun = BH.at(-1), adjJun = jun.adjusted / sh, exJun = jun.nwExFvca / sh, fvShare = fvJun / sh;
const pbJun = price / adjJun, pbExJun = price / exJun, mcap = price * sh;
const bv = i => F.bvps[i], exBv = i => F.bvps[i] - fvShare;
// Street.
const ST = D.street, HS = ST.brokers[0], AO = ST.brokers[1];
const bvMar28 = F.bvps[1], streetVal = Math.round(0.8 * bvMar28 / 5) * 5, aoVal = Math.round(7.8 * F.eps[1] / 5) * 5;
// Company ROE (on net worth ex-FVCA) vs ours (on adjusted book).
const NWX = { FY21: 22452.34, FY22: 24439.72, FY23: 32356.08, FY24: 37581.78, FY25: 43106.52, FY26: 51301.27, FY20: 20529.45 };
const fyPrev = f => 'FY' + String(+f.slice(2) - 1).padStart(2, '0');
const roeEx = f => { const k = K.find(r => r.fy === f); return k ? k.pat / ((NWX[f] + NWX[fyPrev(f)]) / 2) * 100 : null; };
const roeAdj = f => A.roe[A.labels.indexOf(f)];
const peNow = price / F.eps[0], peFwd = price / ((F.eps[1] + F.eps[2]) / 2), dy = F.dps[0] / price * 100;
module.exports = { fs, path, RD, C, D, SG, AS, M, F, V, SC, A, KF, ASOF_TXT, n0, n1, n2, chg, x2, price, sh, K, Q1, SA, SQ, up, BL, PBM, RIM, PEM, MX,
  HPB, HPB5, PB, PBNL, PB5, PBLICI, PBSTAR, OWN, PE, HPE, HEX, HPOST, PBPOST, MULT, SENS, bookT, exT, nowPb, nowPbFwd, byFy, sPb, tpOf, fvJun, POSTD, mult, sens, POSTROW, multPost, tpPost,
  rating, buyBelow, sellAbove, ruleText, ratingFor, beMult, beBuyMult, BH, adjJun, exJun, fvShare, pbJun, pbExJun, mcap, bv, exBv, ST, HS, AO, bvMar28, streetVal, aoVal, NWX, roeEx, roeAdj, peNow, peFwd, dy };
if (require.main === module) {
  console.log('tp', V.tp, n1(V.upside), rating, 'buyBelow', buyBelow, 'sellAbove', sellAbove, 'be', n2(beMult), n2(beBuyMult), 'post', multPost, tpPost, POSTROW.rating);
  console.log('adjJun', n1(adjJun), 'exJun', n1(exJun), 'pbJun', n2(pbJun), 'pbEx', n2(pbExJun), 'mcap', n0(mcap), 'street', streetVal, 'ao', aoVal, 'pe', n1(peNow), n1(peFwd), 'dy', n1(dy));
  console.log('roeEx', K.map(k => k.fy + ' ' + n1(roeEx(k.fy))).join(', '), '| roeAdj', A.labels.map(l => l + ' ' + n1(roeAdj(l))).join(', '));
  sens.forEach(s => console.log(' ', s.m, s.tp, chg(s.up), s.rating, s.t.slice(0, 50)));
  console.log('bvps', F.bvps.map(n1), 'exBv', [0, 1, 2].map(i => n1(exBv(i))), 'eps', F.eps, 'dps', F.dps, 'RI', n0(RIM.value), 'PE', n0(PEM.value), PEM.metric);
}
