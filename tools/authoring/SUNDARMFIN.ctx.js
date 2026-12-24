// Sundaram Finance initiation: shared context for the Part B files (research.js, part2-6). As of 30-Sep-2026.
// METHOD NOTE (read before changing):
//  - Basis: STANDALONE (screener.json = standalone fetch; consolidated copy in research/screener-consolidated.json). The street
//    forecasts the standalone lender and adds the subsidiaries as a sum of the parts (PL 4-Aug-2026 Exhibit 3, HSIE 4-Aug-2026).
//  - Primary = SOTP: standalone lender on the house P/B rule + subsidiaries at the street's per-share values (PL's itemised
//    SOTP: Sundaram Home Finance ₹311, Sundaram AMC ₹697, 50% of Royal Sundaram ₹137, others ₹7) less PL's 20% holding
//    discount = ₹922 a share. The engine has no lender SOTP, so SUNDARMFIN.sotp.js writes the SOTP as an implied multiple of
//    standalone Sep-28E book (SBIN.sotp.js precedent).
//  - Own multiple on the CORE lender (HDFCBANK.ctx.js §5, ICICIBANK.mult.js): forward P/B on the price less the subsidiaries
//    at their 30-Sep-2026 share of the price (unlisted: held constant), ÷ standalone book; median since Apr-2021 (no share
//    issues; P/B has no trough years). As-traded median shown as a sensitivity row.
//  - Sector move: the ten-lender set of HDBFS/TATACAP (BAJFINANCE, CHOLAFIN, SHRIRAMFIN, MUTHOOTFIN, SBICARD, MANAPPURAM, LTF,
//    M&MFIN, POONAWALLA, ABCAPITAL standalone lender file), trailing P/B at the 30-Sep close vs five-year median (MANAPPURAM /
//    MUTHOOTFIN method). Out: SUNDARMFIN (itself), HDBFS (listed Jul-2025) and BAJAJHFL (Sep-2024): no five-year history.
//    Vehicle-finance sub-set (CHOLAFIN, SHRIRAMFIN, M&MFIN) is a sensitivity row (PLAYBOOK §7c: full set in the base).
const fs = require('fs');
const path = require('path');
const { forwardMedian, forwardMedianPb } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const MU = require('./SUNDARMFIN.mult');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SUNDARMFIN', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SUNDARMFIN.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1; // FY26
const Q1 = C.q1fy27, F26 = C.fy26, SUB = C.subsidiaries;

// Price and model outputs
const price = M.price.last, shares = F.shares, mcap = price * shares;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.bvps ? A.bvps[b] : A.netWorth[b] / shares, eps26 = A.eps[b];
const trailPb = price / bvps26, fwdPbNow = price / F.bvps[1], fwdPeNow = price / F.eps[1], trailPe = price / eps26;

// Subsidiaries (street per-share values, PL Exhibit 3) and the core lender's own forward P/B history
const subsGross = SUB.grossPs, HOLD = SUB.holdDiscount, subsNet = subsGross * (1 - HOLD / 100);
const OWN = MU.ownSeries(M, subsNet), fSubs = OWN.f;
const CORE21 = MU.stat(OWN.core, MU.FROM), CORE5 = MU.stat(OWN.core, MU.FROM5), CORE16 = MU.stat(OWN.core, '2016-04-01'), CORE24 = MU.stat(OWN.core, '2024-04-01');
const PB21 = MU.stat(OWN.fwd, MU.FROM);
const fmPb = forwardMedianPb('SUNDARMFIN', M), fmPe = forwardMedian('SUNDARMFIN', M);
const coreNow = OWN.core.at(-1)[1];
const dOf = (s, v) => (s.find(x => x[0] >= MU.FROM && Math.abs(x[1] - v) < 1e-9) || [''])[0];

// Lender set's move
const SM = MU.setMove(), P = SM.P, DR_SYMS = MU.SET, VEH = MU.VEH;
const sectorPbDr = SM.pb, sectorPeDr = SM.pe, vehPbDr = SM.pbVeh;
const shortName = s => ({ BAJFINANCE: 'Bajaj Finance', CHOLAFIN: 'Cholamandalam', SHRIRAMFIN: 'Shriram Finance', MUTHOOTFIN: 'Muthoot Finance', SBICARD: 'SBI Cards', MANAPPURAM: 'Manappuram', LTF: 'L&T Finance', 'M&MFIN': 'M&M Financial', POONAWALLA: 'Poonawalla Fincorp', ABCAPITAL: 'Aditya Birla Capital', HDBFS: 'HDB Financial', BAJAJHFL: 'Bajaj Housing Finance', SUNDARMFIN: 'Sundaram Finance' }[s] || s);

// Multiple derivation (nearest 0.05x P/B, 0.5x P/E)
const r05 = x => Math.round(x * 20) / 20, r5 = x => Math.round(x * 2) / 2;
const fac = 1 + sectorPbDr / 100;
const coreRaw = CORE21.med * fac, coreMult = r05(coreRaw);
const coreBull = r05(CORE21.p75 * fac), coreBear = r05(CORE21.p25 * fac);
const peRaw = fmPe.median * (1 + sectorPeDr / 100), peDerived = r5(peRaw);
const bvBull = SC.bull.blend.methods.find(m => m.key === 'pb').metric, bvBear = SC.bear.blend.methods.find(m => m.key === 'pb').metric;
const part = (mult, bv) => ({ core: mult * bv, subs: subsNet, perShare: mult * bv + subsNet, implied: (mult * bv + subsNet) / bv, mult, bv });
const SOTP = { base: part(coreMult, bvSep28), bull: part(coreBull, bvBull), bear: part(coreBear, bvBear) };
const tpAt = (mult, subs = subsNet) => Math.round((mult * bvSep28 + subs) / 10) * 10;
const sens = {
  asTraded: r05(PB21.med * fac), // whole price ÷ standalone book, no SOTP add
  five: r05(CORE5.med * fac), veh: r05(CORE21.med * (1 + vehPbDr / 100)), noSector: r05(CORE21.med), since24: r05(CORE24.med * fac),
};

const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const ST = D.street.brokers, tps = ST.map(s => s.tp), tpHi = Math.max(...tps), tpLo = Math.min(...tps);
const medOf = a => MU.med(a);
const tpMed = medOf(tps);

if (Math.abs(peDerived - peMult) > 0.01) console.warn(`SUNDARMFIN: derived P/E ${peDerived}x (raw ${peRaw.toFixed(3)}) differs from assumptions ${peMult}x`);

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, fin, fi, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, shortDate, b, Q1, F26, SUB, MU,
  price, shares, mcap, mv, bvSep28, peMult, epsSep28, bvps26, eps26, trailPb, fwdPbNow, fwdPeNow, trailPe,
  subsGross, HOLD, subsNet, OWN, fSubs, CORE21, CORE5, CORE16, CORE24, PB21, fmPb, fmPe, coreNow, dOf,
  SM, P, DR_SYMS, VEH, sectorPbDr, sectorPeDr, vehPbDr, shortName, r05, fac, coreRaw, coreMult, coreBull, coreBear, peRaw, peDerived,
  bvBull, bvBear, SOTP, tpAt, sens, rating, buyBelow, sellAbove, ST, tps, tpHi, tpLo, tpMed, medOf };

if (require.main === module) {
  console.log({ fSubs, CORE21, PB21, fmPb: fmPb.median, fmPe: fmPe.median, troughs: fmPe.troughYears, sectorPbDr, sectorPeDr, vehPbDr, coreRaw, coreMult, coreBull, coreBear, peRaw, peDerived, bvSep28, SOTP, sens, tp: V.tp, upside: V.upside, rating, tpMed });
}
