// Manipal Health Enterprises initiation: shared context for Part B (research.js, part2-6). As of 30-Sep-2026.
// PEER SET (thin own history): listed 5-Aug-2026, 56 days before the as-of date, so the house own-history median cannot
// be formed (GUIDES 22-Dec-2026, tenth batch). The target multiple is the median one-year-forward EV/EBITDA of the
// settled hospital set at the 30-Sep-2026 close: APOLLOHOSP, MAXHEALTH, FORTIS, NH, MEDANTA, RAINBOW (the CORE set of
// every published hospital report). KIMS and ASTERDM are left out as in those reports (new-hospital losses; the 2024 GCC
// demerger) and shown as a sensitivity row; JLHL is in the core set for sector moves but has no GAM forecast, so it has
// no forward multiple (trailing only, in the peer table). Forward multiple on one basis for every name: EV = 30-Sep
// close × model shares + Mar-26 borrowings incl. leases − cash − investments − otherTreasury; ÷ FY28E EBITDA from the
// peer's published GAM model. No separate sector move: the set's level at 30-Sep already carries it.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MANIPALHOS', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const model = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${s}.json`), 'utf8'));
const M = model('MANIPALHOS');
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2026-08-05';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const SRC = 'RHP (restated consolidated), Q1FY27 presentation and call, Screener.in; GAM Research';
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const SA = SG.annual, SQ = SG.quarterly, Q1 = C.q1fy27, FY26 = C.fy26, AK = C.annualKpis;
const b = A.labels.length - 1, YRS = F.years;

// Bed build must sum to model revenue
const BL = AS.businessLines, NW = BL.network;
const bedRev = YRS.map((_, i) => NW.opBeds[i] * 365 * NW.occupancyPct[i] / 100 * NW.arpob[i] / 1e7 + BL.other[i]);
YRS.forEach((y, i) => { if (Math.abs(bedRev[i] / F.sales[i] - 1) > 0.003) throw new Error(`MANIPALHOS bed build ${y}: ${n0(bedRev[i])} != model ${n0(F.sales[i])}`); });

// Price and valuation outputs
const price = M.price.last, mcap = price * F.shares;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const PARTS = V.sotp.parts, evPart = PARTS[0], cashPart = PARTS[1], minPart = PARTS[2];
const evMult = evPart.mult, ebitdaSep28 = evPart.metric, evTarget = evPart.value, netCashSep28 = cashPart.value, minorities = -minPart.value;
const peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const ndPf = -((A.cash[b] || 0) + (A.investments[b] || 0) - A.borrowings[b]); // pro forma Mar-26 net debt incl. leases (patched)
const leases = FY26.leases;
const evNow = (mcap + ndPf) / F.ebitda[1], evNow27 = (mcap + ndPf) / F.ebitda[0], peNow = price / F.eps[1];
const ebitdaCagrFwd = (Math.pow(F.ebitda[2] / A.ebitda[b], 1 / 3) - 1) * 100, salesCagrFwd = (Math.pow(F.sales[2] / A.sales[b], 1 / 3) - 1) * 100;
const salesCagrHist = (Math.pow(A.sales[b] / A.sales[b - 3], 1 / 3) - 1) * 100;

// Own trading since listing (sensitivity only): forward EV/EBITDA on FY28E, pro forma net debt
const ownFwd = M.price.series.filter(([d]) => d >= LISTED && d <= ASOF).map(([d, p]) => [d, Math.round((p * F.shares + ndPf) / F.ebitda[1] * 10) / 10]);
const median = a => { const v = a.slice().sort((x, y) => x - y), k = v.length; return k % 2 ? v[(k - 1) / 2] : (v[k / 2 - 1] + v[k / 2]) / 2; };
const pctl = (a, p) => { const v = a.slice().sort((x, y) => x - y); return v[Math.floor(v.length * p)]; };
const ownMed = median(ownFwd.map(x => x[1]));

// Peer forward multiples at 30-Sep-2026 on GAM's published forecasts
const CORE = ['APOLLOHOSP', 'MAXHEALTH', 'FORTIS', 'NH', 'MEDANTA', 'RAINBOW'], LEFT_OUT = ['KIMS', 'ASTERDM'], NO_FWD = ['JLHL'];
const fwdOf = s => {
  const m = model(s), a = m.annual, f = m.forecast.F, i = a.labels.length - 1, ot = m.forecast.assumptions.otherTreasury?.base || 0;
  const nd = a.borrowings[i] - (a.cash[i] || 0) - (a.investments[i] || 0) - ot, mc = m.price.last * f.shares;
  return { symbol: s, price: m.price.last, mcap: mc, netDebt: nd, ebitda28: f.ebitda[1], eps28: f.eps[1], ev28: (mc + nd) / f.ebitda[1], pe28: m.price.last / f.eps[1], tp: m.forecast.dcf.tp };
};
const FWD = Object.fromEntries([...CORE, ...LEFT_OUT].map(s => [s, fwdOf(s)]));
const coreEv = CORE.map(s => FWD[s].ev28), corePe = CORE.map(s => FWD[s].pe28);
const setEv = median(coreEv), setPe = median(corePe), setEvAll = median([...CORE, ...LEFT_OUT].map(s => FWD[s].ev28));
const setEvP25 = pctl(coreEv, 0.25), setEvP75 = pctl(coreEv, 0.75), setPeP25 = pctl(corePe, 0.25), setPeP75 = pctl(corePe, 0.75);
const half = v => Math.round(v * 2) / 2;
const MUL = AS.valuation.parts[0].multiple, PEM = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple;
const want = { evBase: half(setEv), evBull: half(setEvP75), evBear: half(setEvP25), peBase: half(setPe), peBull: half(setPeP75), peBear: half(setPeP25) };
const have = { evBase: MUL.base, evBull: MUL.bull, evBear: MUL.bear, peBase: PEM.base, peBull: PEM.bull, peBear: PEM.bear };
for (const k of Object.keys(want)) if (want[k] !== have[k]) throw new Error(`MANIPALHOS multiple ${k}: assumptions ${have[k]} != derived ${want[k]}`);
const PEERS = peersAsOf(['MANIPALHOS', ...CORE, ...NO_FWD, ...LEFT_OUT], ASOF);
const shortName = s => ({ MANIPALHOS: 'Manipal', APOLLOHOSP: 'Apollo Hospitals', MAXHEALTH: 'Max Healthcare', FORTIS: 'Fortis', NH: 'Narayana Hrudayalaya', MEDANTA: 'Medanta', RAINBOW: 'Rainbow', KIMS: 'KIMS', ASTERDM: 'Aster DM', JLHL: 'Jupiter Life Line' }[s] || s);

// Sensitivities (₹ per share, base forecasts): EV/EBITDA at other multiples
const perShareAt = x => (x * ebitdaSep28 + netCashSep28 - minorities) / F.shares;

const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const ST = D.street.brokers, stTps = ST.map(s => s.tp), stMed = median(stTps), stMin = Math.min(...stTps), stMax = Math.max(...stTps);

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, LISTED, n0, n1, pc, pc1, SRC, shortDate, SA, SQ, Q1, FY26, AK, b, YRS,
  BL, NW, bedRev, price, mcap, mv, PARTS, evMult, ebitdaSep28, evTarget, netCashSep28, minorities, peMult, epsSep28, ndPf, leases, evNow, evNow27, peNow,
  ebitdaCagrFwd, salesCagrFwd, salesCagrHist, ownFwd, ownMed, CORE, LEFT_OUT, NO_FWD, FWD, setEv, setPe, setEvAll, setEvP25, setEvP75, setPeP25, setPeP75,
  PEERS, shortName, perShareAt, rating, buyBelow, sellAbove, ST, stMed, stMin, stMax, median };
