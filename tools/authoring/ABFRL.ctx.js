// Aditya Birla Fashion and Retail initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis). CONSOLIDATED.
//
// CHOICES MADE BEFORE COMPUTING ANY RESULT
// METHOD: sum of the parts on Sep-28E, the street's method where it shows its working (Motilal Oswal 10-Aug-2026: Pantaloons 9x
//   EBITDA, designer ethnic 11x on ABFRL's share, premium ethnic 1x sales, TMRW 0.9x sales, luxury 1.5x sales, less net debt
//   incl. leases; Sharekhan SOTP Jun-2025; Axis 13x EV/EBITDA Jun-2025; only Emkay uses a DCF). Segment multiples are
//   BROKER-ANCHORED (SWIGGY / NYKAA / RELIANCE E&P precedent): ABFRL's own history cannot be split by segment and one multiple
//   on group EBITDA would capitalise TMRW's start-up losses. TMRW: EV/sales less the present value of losses to breakeven
//   (PLAYBOOK 7c). LEASES count as debt throughout (ABLBL / MANYAVAR / BLUEDART precedents); EBITDA is after Ind AS 116.
// CROSS-CHECKS: (1) whole-company EV/EBITDA on the house rule, exactly as ABLBL: own one-year-forward EV/EBITDA on every weekly
//   close plus the as-of close, window 1-Oct-2025 to 30-Sep-2026 (demerger ex-date 22-May-2025; first months skipped as for a
//   listing; no clean pre-demerger perimeter exists), times the retail peers' move over the SAME window. (2) DCF. P/E unusable.
// SECTOR MOVE: house retail set as used by MANYAVAR and ABLBL: DMART, TRENT, METROBRAND, BATAINDIA, PAGEIND. SHOPERSTOP excluded
//   (distorted), VMM (2024 listing) and ABLBL (demerged sibling, Jun-2025 listing) are sensitivity rows.
// REGIME: the stock fell ~47% over the window, far more than peers' multiples: a stock-specific de-rating. The cross-check is
//   published on the rule; the own-move row is a flagged sensitivity.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ABFRL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ABFRL.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'ABFRL', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', EXDATE = '2025-05-22', FROM = '2025-10-01', H2 = '2026-04-01';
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
const price = M.price.last, SHARES = 122.054, shares = F.shares, mcap = price * SHARES;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = half FY28E + half FY29E
const sep27 = a => (a[0] + a[1]) / 2; // Sep-27E = half Mar-27E + half Mar-28E
const Q1 = C.q1fy27, FY26 = C.fy26, FY25 = C.fy25, BS = C.balanceMar26, B25 = C.balanceMar25, CF = C.cashflow, LS = C.leasesFY26;
const leaseCash = y => CF[y].leasePrincipal + CF[y].leaseInterest;
const fcfAfterLeases = y => CF[y].cfo - CF[y].capex + CF[y].capexProceeds - leaseCash(y) - CF[y].interestPaid;
const netDebtCo = BS.grossDebt + BS.leaseTotal - BS.cashAndLiquid, netDebtEngine = (A.borrowings[b] || 0) - (A.cash[b] || 0) - (A.investments[b] || 0);
const seg = k => F.seg[k];
const SEGS = ['pant', 'eth', 'tmrw', 'oth', 'elim'];
const segSum = i => SEGS.reduce((s, k) => s + seg(k).adjEbitda[i], 0);
F.years.forEach((y, i) => { const r = SEGS.reduce((s, k) => s + seg(k).revenue[i], 0); if (Math.abs(r / F.sales[i] - 1) > 0.001) throw new Error(`ABFRL build ${y}: segments ${n0(r)} vs model ${n0(F.sales[i])}`); });

// 1) TMRW: present value at Sep-27E of the losses still to come (H2FY28E, FY29E, then the path in assumptions.tmrwLossPath), at 13.1%
const KE = AJ.dcf.rf + AJ.dcf.beta * AJ.dcf.erp;
const tmrwPath = kase => { const s = AJ.segments.find(x => x.key === 'tmrw'), d = AJ.scenarios[kase]?.segments?.tmrw || {}; let rev = s.base; const out = [];
  s.growth.forEach((g, i) => { rev *= 1 + (g + (d.growthDelta || 0)) / 100; out.push({ y: AJ.years[i], rev, ebitda: rev * (s.marginPct[i] + (d.marginDelta || 0)) / 100 }); });
  AJ.tmrwLossPath[kase].forEach((m, j) => { rev *= 1 + AJ.tmrwLossPath.growthAfter / 100; out.push({ y: `FY${30 + j}E`, rev, ebitda: rev * m / 100 }); });
  return out; };
const pvLosses = kase => { const p = tmrwPath(kase); let pv = Math.min(p[1].ebitda, 0) * 0.5 / Math.pow(1 + KE / 100, 0.25);
  p.slice(2).forEach((r, j) => { pv += Math.min(r.ebitda, 0) / Math.pow(1 + KE / 100, 1 + j); }); return Math.round(pv / 5) * 5; };
const TMRW_ADJ = { base: pvLosses('base'), bull: pvLosses('bull'), bear: pvLosses('bear') };

// 2) Own one-year-forward EV/EBITDA on every weekly close plus the as-of close (EBITDA before other income; net debt incl. leases
//    at the latest March balance sheet; minorities left out here and in the engine's cross-check alike)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const ebBy = {}, ndBy = {};
A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); });
F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const weekly = M.price.series.filter(([d]) => d <= ASOF);
if (weekly.at(-1)[0] < ASOF) weekly.push([ASOF, price]);
const fwdEvAll = weekly.filter(([d]) => d >= EXDATE).map(([d, p]) => { const fy = fyOf(d); return [d, Math.round((p * SHARES + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: qmed(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const EVS = stat(fwdEvAll, FROM), EVL = stat(fwdEvAll, EXDATE), EVH2 = stat(fwdEvAll, H2);
const evNow = (mcap + ndBy[2026]) / F.ebitda[1], evSepNow = (mcap - sep(F.treasury)) / sep(F.ebitda);

// 3) Retail peers' EV/EBITDA move over the same window (Screener series; current multiple from asof-peers.js)
const SET = D.peers.set, USED = D.peers.used, SENS = D.peers.sensitivity;
const ALLS = ['ABFRL', ...SET, ...SENS, 'SHOPERSTOP'];
const PEERS = peersAsOf(ALLS, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const raw = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts;
const series = sym => raw(sym)?.evEbitda?.['EV Multiple'] || [];
const medFrom = (sym, from) => { const v = series(sym).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvFrom = from => Object.fromEntries(ALLS.map(s => { const m = medFrom(s, from); return [s, P[s]?.evEbitda && m ? (P[s].evEbitda / m - 1) * 100 : null]; }));
const evW = mvFrom(FROM), evL = mvFrom(EXDATE), evH = mvFrom(H2);
const medEv = Object.fromEntries(ALLS.map(s => [s, medFrom(s, FROM)]));
const secEv = qmed(USED.map(s => evW[s])), kEv = 1 + secEv / 100;
const subsets = { evListed: qmed(USED.map(s => evL[s])), evH2: qmed(USED.map(s => evH[s])), evWide: qmed([...USED, ...SENS].map(s => evW[s])), evExTrent: qmed(USED.filter(s => s !== 'TRENT').map(s => evW[s])) };
const ownEv = (evNow / EVS.med - 1) * 100;
const shortName = s => ({ ABFRL: 'ABFRL', ABLBL: 'Aditya Birla Lifestyle', DMART: 'DMart', TRENT: 'Trent', METROBRAND: 'Metro Brands', BATAINDIA: 'Bata India', PAGEIND: 'Page Industries', SHOPERSTOP: 'Shoppers Stop', VMM: 'Vishal Mega Mart' }[s] || s);

// 4) Cross-check multiple (nearest half-turn): base = own 12-month median x same-window move; bull = no move; bear = p25 x move
const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.med), bear: half(EVS.p25 * kEv) };
const ebSep = sep(F.ebitda), ndSep = -sep(F.treasury), ndSep27 = -sep27(F.treasury);
const tpEv = m => (m * ebSep - ndSep) / shares;
const ALT = { evListed: half(EVL.med * (1 + subsets.evListed / 100)), evH2: half(EVH2.med * (1 + subsets.evH2 / 100)), evWide: half(EVS.med * (1 + subsets.evWide / 100)), evExTrent: half(EVS.med * (1 + subsets.evExTrent / 100)), evOwn: half(EVS.med * (1 + ownEv / 100)), evNoMove: half(EVS.med) };

// 4b) Segment multiples for the sum of the parts: broker anchor x the same sector move (EBITDA multiples to the nearest half-turn,
//     sales multiples to 0.05x); bull = broker multiple unmoved; bear = one step below the broker multiple, moved
const r05 = x => Math.round(x * 20 + 1e-9) / 20;
const segMULT = Object.fromEntries(AJ.valuation.parts.filter(p => p.broker).map(p => { const r = p.field === 'revenue' ? r05 : half; return [p.seg, { base: r(p.broker.base * kEv), bull: p.broker.base, bear: r(p.broker.bear * kEv) }]; }));

// 5) SOTP read-outs and sensitivities
const SP = V.sotp, parts = SP.parts, part = n => parts.find(p => p.name.startsWith(n));
const sotpPs = SP.equity / shares, sotpUp = (sotpPs / price - 1) * 100;
const evSotp = parts.filter(p => !p.name.startsWith('Less: net debt')).reduce((s, p) => s + p.value, 0);
const sens = (name, dm) => { const p = part(name); return (SP.equity + p.metric * dm) / shares; };
const rnd5 = x => Math.round(x / 5) * 5;
// the same parts on the brokers' multiples as they are (no sector move): flagged sensitivity
const sotpUnmoved = (SP.equity + AJ.valuation.parts.reduce((s, p, i) => s + (p.broker ? parts[i].metric * (p.broker.base - parts[i].mult) : 0), 0)) / shares;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) * 10) / 10, sellAbove = Math.round(sellAt(V.tp) * 10) / 10;
const ST = D.street.brokers, current = ST.filter(s => !s.pre && s.tp), medTp = medOf(current.map(s => s.tp));
const mo = ST.find(s => s.broker === 'Motilal Oswal' && !s.pre), em = ST.find(s => s.broker === 'Emkay Global' && !s.pre);
const px = S.charts.price.Price.filter(([d]) => d <= ASOF), pxYr = px.filter(([d]) => d >= '2025-09-30').map(x => x[1]);
const hi52 = Math.max(...pxYr, price), lo52 = Math.min(...pxYr, price), pxFrom = px.find(([d]) => d >= FROM)[1];
const bookPs = A.netWorth[b] / SHARES;

module.exports = { ROOT, RD, C, D, SG, AJ, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, EXDATE, FROM, H2, n0, n1, n2, pc, pc1, half, medOf, qmed, SA, SQ, sa, sq, b, price, SHARES, shares, mcap, sep, sep27,
  Q1, FY26, FY25, BS, B25, CF, LS, leaseCash, fcfAfterLeases, netDebtCo, netDebtEngine, seg, SEGS, segSum, KE, tmrwPath, pvLosses, TMRW_ADJ, fyOf, ebBy, ndBy, fwdEvAll, EVS, EVL, EVH2, evNow, evSepNow,
  SET, USED, SENS, ALLS, PEERS, P, evW, evL, evH, medEv, secEv, kEv, subsets, ownEv, shortName, evMULT, ebSep, ndSep, ndSep27, tpEv, ALT, SP, parts, part, sotpPs, sotpUp, evSotp, sens, rnd5, segMULT, sotpUnmoved,
  BM, mv, rating, buyBelow, sellAbove, ST, current, medTp, mo, em, hi52, lo52, pxFrom, bookPs };

if (require.main === module) {
  console.log('segSum', F.years.map((y, i) => `${y} ${n0(segSum(i))} -> EBITDA ${n0(F.ebitda[i])}`).join(' | '), '| sales', F.sales.map(n0).join('/'));
  console.log('TMRW path', JSON.stringify(Object.fromEntries(['base', 'bull', 'bear'].map(k => [k, tmrwPath(k).map(r => Math.round(r.ebitda))]))), 'PV', TMRW_ADJ);
  console.log('EVS', EVS, 'since ex-date', EVL.med, 'H2', EVH2.med, 'now fwd', n1(evNow), 'Sep', n1(evSepNow), 'ndBy', JSON.stringify(ndBy), 'own move', n1(ownEv));
  console.log('evW', Object.entries(evW).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)} (med ${medEv[s]?.toFixed(1)}, now ${P[s]?.evEbitda})`).join(', '));
  console.log('secEv', secEv.toFixed(2), 'subsets', JSON.stringify(Object.fromEntries(Object.entries(subsets).map(([a, v]) => [a, v == null ? null : +v.toFixed(1)]))), 'evMULT', evMULT, 'ALT', ALT);
  console.log('SOTP', parts.map(p => `${p.name.slice(0, 18)} ${n0(p.value)}`).join(' | '), 'EV', n0(evSotp), 'equity/sh', n2(sotpPs), pc1(sotpUp), 'tp', V.tp, pc1(V.upside), rating, 'buyBelow', buyBelow, 'sellAbove', sellAbove);
  console.log('methods', BM.map(m => [m.key, n1(m.value)]), 'scen', SC.bull.tp, SC.bear.tp, 'medTp', medTp, 'hi/lo', hi52, lo52, 'ndSep27', n0(ndSep27), 'ndSep', n0(ndSep), 'netDebt co/engine', n0(netDebtCo), n0(netDebtEngine), 'book/sh', n1(bookPs));
}
