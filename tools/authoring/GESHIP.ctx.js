// GE Shipping initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis). Loads the research JSONs,
// the built model and the multiple derivation (GESHIP.mult.js); checks that P/B x Sep-28E book reproduces the engine target
// (base, bull, bear); computes the NAV cross-check, street aggregates, sensitivities and the rating (never typed).
// PEER SET (thin-peer rule; GESHIP sets the shipping practice): no listed Indian shipowner with a usable five-year history
//   except SCI (government-controlled; book not like for like after the FY23 SCILAL demerger) -> SCI is a sensitivity row.
//   Base = the 13-name infrastructure-asset set at the top of ADANIPORTS.ctx.js (GESHIP outside it, so all 13), as INDIGO
//   (another NSE 'Transport Services' name) did. Sub-sets (ports and rail; power) are sensitivity rows.
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, RULE } = require('../../src/ratings');
const X = require('./GESHIP.mult');
const PATCH = require('./GESHIP.patch');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'GESHIP', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), ASJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GESHIP.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const SRC = 'GE Shipping annual report FY26, quarterly presentations and Q1FY27 call (BSE filings); Screener.in; GAM Research';

// Model outputs
const price = M.price.last, b = A.labels.length - 1, SH = F.shares, mcap = price * SH;
const eps = F.eps, BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const bvSep28 = mv('pb').metric, epsSep28 = mv('pe').metric, ebSep28 = mv('ev').metric, pbMult = mv('pb').mult, peMult = mv('pe').mult, evMult = mv('ev').mult;
const ncSep28 = X.ncSep28, ncPerShSep28 = ncSep28;
const rnd = v => Math.round(v), r10 = v => Math.round(v / 10) * 10;
if (r10(X.MULT.pb.base * bvSep28) !== V.tp) throw new Error(`GESHIP P/B ${X.MULT.pb.base}x x ${n2(bvSep28)} does not reproduce the engine target ${V.tp}`);
['bull', 'bear'].forEach(c => { const m = SC[c].blend.methods.find(x => x.key === 'pb'); if (r10(X.MULT.pb[c] * m.metric) !== SC[c].tp) throw new Error(`GESHIP ${c}: ${X.MULT.pb[c]}x x ${n2(m.metric)} vs engine ${SC[c].tp}`); });
if (Math.abs(SH - PATCH.SHARES) > 0.001) throw new Error(`GESHIP shares ${SH} vs post-buyback ${PATCH.SHARES}`);

// Sensitivities on the Sep-28E book
const row = (k0, v, m) => ({ k: k0, m, v: r10(v), up: (r10(v) / price - 1) * 100 });
const SENSV = X.SENS.map(s => row(s.k, s.m * bvSep28, `${n2(s.m)}x`));
const exMult = X.p05(X.HEX.med * X.k(X.PB5.f));
const EXCASH = row(`Ex-cash form: own median P/B on book less net cash (${n2(X.HEX.med)}x) × factor on Sep-28E ex-cash book ₹${n0(X.exBookSep28)}, plus net cash ₹${n0(ncSep28)} at 1.0x`, exMult * X.exBookSep28 + ncSep28, `${n2(exMult)}x`);

// NAV cross-check (company NAV, Jun-2026; Nomura's form on our cash)
const Q1 = C.q1fy27, navMid = (Q1.navPerShareCons[0] + Q1.navPerShareCons[1]) / 2, shAR = PATCH.SHARES_AR;
const cashJun = Q1.netCashCons, cashPerJun = cashJun / shAR, fleetNavCr = (navMid - cashPerJun) * shAR;
const cashNow = cashJun - PATCH.BUYBACK_CR;
const pNav = price / navMid, pExNav = (mcap - cashNow) / fleetNavCr;
const nomuraForm = (fleetChg = 0, m = 0.75) => (m * fleetNavCr * (1 + fleetChg) + ncSep28 * SH) / SH;
const NAVX = { navMid, cashPerJun, fleetNavCr, pNav, pExNav, flat: nomuraForm(0), down20: nomuraForm(-0.2), down35: nomuraForm(-0.35), tpPNav: V.tp / navMid, tpExNav: (V.tp * SH - cashNow) / fleetNavCr };

// Rating from the house rule
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const tpBuy = price * (1 + RULE.buy / 100), tpSell = price * (1 + RULE.sell / 100), pbForSell = tpSell / bvSep28, pbForBuy = tpBuy / bvSep28;
const pbImplied = price / bvSep28, pbTrail = price / A.bvps[b], peTrail = price / A.eps[b];

// Street as it stood on 30-Sep-2026
const ST = D.street.brokers.filter(s => s.date <= ASOF), withTp = ST.filter(s => s.tp);
const tps = withTp.map(s => s.tp).sort((a, c) => a - c), medTp = X.medI(tps);
const NOM = ST.find(s => s.broker === 'Nomura');
const NAMES = { ADANIPORTS: 'Adani Ports', GPPL: 'Gujarat Pipavav', CONCOR: 'CONCOR', NTPC: 'NTPC', POWERGRID: 'Power Grid', TATAPOWER: 'Tata Power', JSWENERGY: 'JSW Energy', NHPC: 'NHPC', TORNTPOWER: 'Torrent Power', NLCINDIA: 'NLC India', SJVN: 'SJVN', CESC: 'CESC', NAVA: 'Nava', SCI: 'Shipping Corp (SCI)', GESHIP: 'GE Shipping' };
const shortName = s => NAMES[s] || s;
const QS = SG.quarterly, qq = q => QS.find(x => x.q === q), TCY = C.tcy, CAP = C.capital, FL = C.fleetAug26;

module.exports = { ...X, X, PATCH, fs, path, ROOT, RD, C, D, SG, ASJ, M, F, V, A, AS, SC, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, rup, shortDate, SRC,
  price, b, SH, mcap, eps, BM, mv, bvSep28, epsSep28, ebSep28, pbMult, peMult, evMult, ncSep28, ncPerShSep28, rnd, r10, SENSV, EXCASH, exMult, Q1, NAVX, cashNow,
  rating, ratingFor, RULE, buyBelow, sellAbove, tpBuy, tpSell, pbForSell, pbForBuy, pbImplied, pbTrail, peTrail, ST, withTp, tps, medTp, NOM, NAMES, shortName, QS, qq, TCY, CAP, FL };
if (require.main === module) {
  console.log('rating', rating, V.tp, n1(V.upside), 'buy<', buyBelow, 'sell>', sellAbove, 'eps', eps.map(n1), 'sep28 eps', n1(epsSep28), 'bv', n1(bvSep28), 'nc', n0(ncSep28));
  console.log('pb implied', n2(pbImplied), 'trail', n2(pbTrail), 'peTrail', n1(peTrail), 'forSell', n2(pbForSell), 'forBuy', n2(pbForBuy));
  console.log('NAV', JSON.stringify(Object.fromEntries(Object.entries(NAVX).map(([a, v]) => [a, Math.round(v * 100) / 100]))));
  [...SENSV, EXCASH].forEach(s => console.log(' ', s.m, s.v, n1(s.up), ratingFor(s.up), s.k));
  console.log('cross', BM.map(m => [m.key, rnd(m.value)]), 'bull', SC.bull.tp, 'bear', SC.bear.tp, 'street', tps, medTp);
}
