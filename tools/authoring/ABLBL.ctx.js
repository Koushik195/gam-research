// Aditya Birla Lifestyle Brands initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis). STANDALONE.
//
// CHOICES MADE BEFORE COMPUTING ANY RESULT
// METHOD: EV/EBITDA on Sep-28E EBITDA, the street's method (MOSL ~15x Sep-28E pre-Ind AS, i.e. 8x post-Ind AS EBITDA for Lifestyle
//   Brands + 1x sales for Emerging; HSIE 18x Jun-28E pre-Ind AS for Lifestyle Brands + 1x EV/sales; Emkay 25x Sep-27E EBITDA in
//   Nov-2025). P/E and DCF are cross-checks. LEASES (Ind AS 116) count as debt throughout (the engine's treatment, BLUEDART /
//   MANYAVAR precedents): EV = market value + borrowings incl. lease liabilities - cash - investments; EBITDA is after Ind AS 116.
//   Brokers' pre-Ind AS multiples are not comparable with ours and are shown separately.
// WINDOW (recently listed; PLAYBOOK 7c, HYUNDAI / HDBFS / NSDL precedents): demerged from ABFRL (effective 1-May-2025, record date
//   22-May-2025), listed 23-Jun-2025. Listing months (Jun-Sep 2025) skipped; own window 1-Oct-2025 to 30-Sep-2026 = exactly 12
//   months, on EVERY weekly close plus the as-of close. No pre-listing price exists, and the carved-out business has no reported
//   history before FY25, so no longer window is possible. Every forward year inside the window (FY27E, FY28E) is our forecast.
// SECTOR MOVE: the house retail set (DMART.ctx.js; as matched by MANYAVAR): DMART, TRENT, METROBRAND, BATAINDIA, PAGEIND; each
//   peer's multiple at the 30-Sep close vs its own median over the SAME window (sector-factor.js method). ABFRL and SHOPERSTOP
//   excluded (losses / distorted P/E), VMM excluded as in the house set (sensitivity row). Apparel sub-set = sensitivity.
// TROUGH TEST: forward EPS FY27E/FY28E above half of FY24-26 peak; no trough. FY25 (EPS Rs0.57 after the Forever 21 write-down)
//   to FY26 (Rs1.10) is before the window, so the turnaround rule does not apply.
// REGIME: the stock fell ~44% over the window while peers' multiples fell ~13%: a stock-specific de-rating (HAVELLS / BATAINDIA
//   pattern). Published on the rule; the own-move row is a sensitivity, flagged.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ABLBL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ABLBL.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'ABLBL', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2025-06-23', FROM = '2025-10-01', H2 = '2026-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK 7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const qmed = a => { const s = [...a].filter(x => x != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const SA = SG.annual, SQ = SG.quarterly, sa = fy => SA.find(r => r.fy === fy), sq = q => SQ.find(r => r.q === q);
const b = A.labels.length - 1; // FY26
const price = M.price.last, SHARES = 122.0521649, shares = F.shares, mcap = price * SHARES;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = half FY28E + half FY29E
const Q1 = C.q1fy27, FY26 = C.fy26, BS = C.balanceMar26, CF = C.cashflow;
const leaseCash = y => CF[y].leasePrincipal + CF[y].leaseInterest;
const fcfAfterLeases = y => CF[y].cfo - CF[y].capex - leaseCash(y) - CF[y].interestPaid;
const netDebtMar26 = BS.bankDebt + BS.leaseTotal - BS.cash - BS.currentInvestments;

// 1) Segment build reproduces model revenue (consolidated segments scaled to the standalone base)
const BL = AJ.build;
const build = (() => { let l = BL.base.lifestyle, e = BL.base.emerging, x = BL.base.elimination;
  return F.years.map((y, i) => { l *= 1 + BL.lifestyleGrowth[i] / 100; e *= 1 + BL.emergingGrowth[i] / 100; x *= 1 + BL.elimGrowth[i] / 100;
    return { y, l, e, x, cons: l + e + x, rev: (l + e + x) * BL.base.standaloneToConsolidated }; }); })();
build.forEach((r, i) => { if (Math.abs(r.rev / F.sales[i] - 1) > 0.01) throw new Error(`ABLBL build ${r.y}: ${n0(r.rev)} vs model ${n0(F.sales[i])}`); });

// 2) Own one-year-forward EV/EBITDA and P/E on every weekly close plus the as-of close
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsBy = {}, ebBy = {}, ndBy = {};
A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); epsBy[y] = A.eps[i]; ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); });
F.years.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); epsBy[fy] = F.eps[i]; ebBy[fy] = F.ebitda[i]; });
const weekly = M.price.series.filter(([d]) => d <= ASOF);
if (weekly.at(-1)[0] < ASOF) weekly.push([ASOF, price]);
const fwdEvAll = weekly.filter(([d]) => d >= LISTED).map(([d, p]) => { const fy = fyOf(d); return [d, Math.round((p * SHARES + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
const fwdPeAll = weekly.filter(([d]) => d >= LISTED).map(([d, p]) => [d, Math.round(p / epsBy[fyOf(d)] * 10) / 10]);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: qmed(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const EVS = stat(fwdEvAll, FROM), EVL = stat(fwdEvAll, LISTED), EVH2 = stat(fwdEvAll, H2);
const PES = stat(fwdPeAll, FROM), PEL = stat(fwdPeAll, LISTED), PEH2 = stat(fwdPeAll, H2);
const evNow = (mcap + ndBy[2026]) / F.ebitda[1], evSepNow = (mcap - sep(F.treasury)) / sep(F.ebitda);
const peNow = price / F.eps[1], peSepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;
const trough = fy => { const prev = [epsBy[fy - 1], epsBy[fy - 2], epsBy[fy - 3]].filter(v => v != null); return !(epsBy[fy] > 0) || (prev.length && epsBy[fy] < 0.5 * Math.max(...prev)); };
const troughYears = [2027, 2028].filter(trough);

// 3) Sector moves over the same window (peers' Screener series, positive points; current multiple from asof-peers.js)
const SET = D.peers.set, USED = D.peers.used, APP = D.peers.apparel;
const ALLS = ['ABLBL', ...SET, 'VMM', 'ABFRL', 'SHOPERSTOP', ...APP.filter(s => !SET.includes(s))];
const PEERS = peersAsOf(ALLS, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const raw = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts;
const series = (sym, kind) => (kind === 'ev' ? raw(sym)?.evEbitda?.['EV Multiple'] : raw(sym)?.pe?.['Price to Earning']) || [];
const negIn = (sym, from, kind) => series(sym, kind).some(([d, x]) => d >= from && d <= ASOF && !(x > 0));
const medFrom = (sym, from, kind) => { const v = series(sym, kind).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const cur = (s, kind) => (kind === 'ev' ? P[s]?.evEbitda : P[s]?.pe);
const mvFrom = (from, kind) => Object.fromEntries(ALLS.map(s => { const m = medFrom(s, from, kind); return [s, cur(s, kind) && m && !negIn(s, from, kind) ? (cur(s, kind) / m - 1) * 100 : null]; }));
const evW = mvFrom(FROM, 'ev'), peW = mvFrom(FROM, 'pe'), evL = mvFrom(LISTED, 'ev'), peL = mvFrom(LISTED, 'pe'), evH = mvFrom(H2, 'ev'), peH = mvFrom(H2, 'pe');
const medEv = Object.fromEntries(ALLS.map(s => [s, medFrom(s, FROM, 'ev')])), medPe = Object.fromEntries(ALLS.map(s => [s, medFrom(s, FROM, 'pe')]));
const secEv = qmed(USED.map(s => evW[s])), secPe = qmed(USED.map(s => peW[s])), kEv = 1 + secEv / 100, kPe = 1 + secPe / 100;
const EXT = USED.filter(s => s !== 'TRENT');
const subsets = { evListed: qmed(USED.map(s => evL[s])), peListed: qmed(USED.map(s => peL[s])), evH2: qmed(USED.map(s => evH[s])), peH2: qmed(USED.map(s => peH[s])),
  evVmm: qmed([...USED, 'VMM'].map(s => evW[s])), peVmm: qmed([...USED, 'VMM'].map(s => peW[s])), evApp: qmed(APP.map(s => evW[s])), peApp: qmed(APP.map(s => peW[s])),
  evExTrent: qmed(EXT.map(s => evW[s])) };
const ownEv = evW.ABLBL, ownPe = peW.ABLBL;
const shortName = s => ({ ABLBL: 'ABLBL', DMART: 'DMart', TRENT: 'Trent', METROBRAND: 'Metro Brands', BATAINDIA: 'Bata India', PAGEIND: 'Page Industries', ABFRL: 'Aditya Birla Fashion', SHOPERSTOP: 'Shoppers Stop', VMM: 'Vishal Mega Mart', GOCOLORS: 'Go Fashion', ARVINDFASN: 'Arvind Fashions', MANYAVAR: 'Vedant Fashions' }[s] || s);

// 4) Multiples (nearest half-turn): base = own 12-month median x same-window move; bull = no move; bear = p25 x move
const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.med), bear: half(EVS.p25 * kEv) };
const MULT = { base: half(PES.med * kPe), bull: half(PES.med), bear: half(PES.p25 * kPe) };
const ebSep = sep(F.ebitda), ndSep = -sep(F.treasury);
const met = (blend, key) => blend.methods.find(m => m.key === key).metric;
const epsSep = { base: met(V.blend, 'pe'), bull: met(SC.bull.blend, 'pe'), bear: met(SC.bear.blend, 'pe') };
const tpEv = m => Math.round((m * ebSep - ndSep) / shares / 5) * 5, tpPe = m => Math.round(m * epsSep.base / 5) * 5;
const ALT = { evListed: half(EVL.med * (1 + subsets.evListed / 100)), evH2: half(EVH2.med * (1 + subsets.evH2 / 100)), evVmm: half(EVS.med * (1 + subsets.evVmm / 100)),
  evApp: half(EVS.med * (1 + subsets.evApp / 100)), evExTrent: half(EVS.med * (1 + subsets.evExTrent / 100)), evOwn: half(EVS.med * (1 + ownEv / 100)), evNoMove: half(EVS.med),
  peListed: half(PEL.med * (1 + subsets.peListed / 100)), peH2: half(PEH2.med * (1 + subsets.peH2 / 100)) };

const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
const ST = D.street.brokers, current = ST.filter(s => !s.pre && s.tp), medTp = medOf(current.map(s => s.tp));
const mo = ST.find(s => s.broker === 'Motilal Oswal' && !s.pre), hs = ST.find(s => s.broker.startsWith('HDFC') && !s.pre), em = ST.find(s => s.broker === 'Emkay Global' && !s.pre);
const px = S.charts.price.Price.filter(([d]) => d <= ASOF), pxYr = px.filter(([d]) => d >= '2025-09-30').map(x => x[1]);
const hi52 = Math.max(...pxYr, price), lo52 = Math.min(...pxYr, price), firstWeek = px.find(([d]) => d >= LISTED);

module.exports = { ROOT, RD, C, D, SG, AJ, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, LISTED, FROM, H2, n0, n1, n2, pc, pc1, half, medOf, qmed, SA, SQ, sa, sq, b, price, SHARES, shares, mcap, sep,
  Q1, FY26, BS, CF, leaseCash, fcfAfterLeases, netDebtMar26, BL, build, fyOf, epsBy, ebBy, ndBy, fwdEvAll, fwdPeAll, EVS, EVL, EVH2, PES, PEL, PEH2, evNow, evSepNow, peNow, peSepNow, trailEps, trailPe, troughYears,
  SET, USED, APP, ALLS, PEERS, P, evW, peW, evL, peL, evH, peH, medEv, medPe, secEv, secPe, kEv, kPe, subsets, ownEv, ownPe, shortName, evMULT, MULT, ebSep, ndSep, epsSep, tpEv, tpPe, ALT,
  BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, current, medTp, mo, hs, em, hi52, lo52, firstWeek };

if (require.main === module) {
  console.log('build', build.map(r => `${r.y} L ${n0(r.l)} E ${n0(r.e)} rev ${n0(r.rev)}`).join(' | '), 'model', F.sales.map(n0).join('/'));
  console.log('EVS', EVS, 'listed', EVL.med, 'H2', EVH2.med, '| PES', PES, 'listed', PEL.med, 'H2', PEH2.med, 'troughs', troughYears);
  console.log('now EV fwd', n1(evNow), 'Sep', n1(evSepNow), 'PE fwd', n1(peNow), 'Sep', n1(peSepNow), 'trail', n1(trailPe), n2(trailEps), 'ndBy', JSON.stringify(ndBy));
  console.log('evW', Object.entries(evW).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)}`).join(', '));
  console.log('peW', Object.entries(peW).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)}`).join(', '));
  console.log('secEv', secEv.toFixed(2), 'secPe', secPe.toFixed(2), 'subsets', JSON.stringify(Object.fromEntries(Object.entries(subsets).map(([a, v]) => [a, v == null ? null : +v.toFixed(1)]))));
  console.log('evMULT', evMULT, 'MULT', MULT, 'ALT', ALT, 'ebSep', n0(ebSep), 'ndSep', n0(ndSep), 'epsSep', epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), rating, 'medTp', medTp, 'methods', BM.map(m => [m.key, Math.round(m.value)]), 'scen', SC.bull.tp, SC.bear.tp, 'hi/lo', hi52, lo52);
}
