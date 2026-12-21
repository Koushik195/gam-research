// Container Corporation of India initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis). CONSOLIDATED
// (Screener basis kept: CONCOR is a peer in the published logistics, railway-PSU and infrastructure-asset sets).
//
// ===== PEER SET AND REASONS (CONCOR, 18-Dec-2026) =====
// BASE: the settled LOGISTICS set at the top of BLUEDART.ctx.js: BLUEDART, TCI, VRLLOG (CONCOR leaves itself out; Blue Dart,
//   published, comes in). Chosen by where CONCOR's own brokers place it: Motilal Oswal 'Sector: Logistics'; JM Financial and
//   Elara 'Ports and Logistics'; GAM's primer 'Logistics Solution Providers'. Three usable names with five-year P/E and EV/EBITDA
//   history, so no widening. Excluded as in BLUEDART.ctx.js: TCIEXP (Screener series blank before 26-May-2023), DELHIVERY (losses
//   FY21-24, listed 2022), MAHLOG (losses FY24-25, P/E up to 663x), ALLCARGO (EPS Rs9.4 -> Rs0.05), GATI (no Screener page).
// SENSITIVITY SETS (shown, not used): railway PSUs of TITAGARH/RVNL/RITES (RITES, IRCON, RVNL, RAILTEL); the infrastructure-asset
//   set at the top of ADANIPORTS.ctx.js without CONCOR (ADANIPORTS, GPPL + ten power names); ports only (ADANIPORTS, GPPL);
//   logistics + ports (the brokers' "ports and logistics" label); logistics + TCIEXP on its own window. THE RATING DEPENDS ON THE
//   SET: logistics peers are ~33% below their five-year EV/EBITDA medians, rail PSUs ~7% and the infrastructure set ~1%.
// METHOD: EV/EBITDA on Sep-28E (MOSL 16x FY28E; Elara P/E and JM DCF are cross-checks). Leases count as debt throughout (EV = market
//   value + borrowings incl. lease liabilities - cash, deposits and investments incl. JVs at equity value); railway land is not on
//   the balance sheet (licence fee in operating cost), so EBITDA is after the land licence fee. New right-of-use assets sit in capex.
// TROUGH TEST: forward EPS/EBITDA FY23-FY28 never below half the prior three-year peak: none. Not a turnaround. REGIME BREAK: the
//   de-rating since 2024 is shared with the logistics set (own five-year EV/EBITDA move -26% vs the set's -33%); since-Apr-2024 and
//   last-12-month windows are sensitivity rows.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CONCOR', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CONCOR.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'CONCOR', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', L12 = '2025-10-01', BRK = '2024-04-01', TCIX = '2023-05-26';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const qmed = a => { const s = [...a].filter(x => x != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const SA = SG.annual, SQ = SG.quarterly, sa = fy => SA.find(r => r.fy === fy), sq = q => SQ.find(r => r.q === q);
const b = A.labels.length - 1; // FY26
const price = M.price.last, SHARES = C.shares.count, shares = F.shares, mcap = price * SHARES;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, QS = Q1.standalone, FY26 = C.fy26, BS = C.balanceMar26, CF = C.cashflow, LLF = C.llf;
const cashMar26 = BS.cash + BS.bankDeposits, netCashMar26 = cashMar26 + BS.investmentsNonCurrent - (A.borrowings[b] || 0);
const fcfAfterLeases = y => CF[y].cfo - CF[y].capex - CF[y].leasePrincipal - CF[y].leaseInterest;

// 1) Volume x realisation build (assumptions.build) must reproduce model revenue
const BL = AJ.build;
const build = (() => { let e = BL.base.eximRev, d = BL.base.domRev, et = BL.base.eximTeu, dt = BL.base.domTeu;
  return F.years.map((y, i) => { et *= 1 + BL.eximVolGrowth[i] / 100; dt *= 1 + BL.domVolGrowth[i] / 100; e *= (1 + BL.eximVolGrowth[i] / 100) * (1 + BL.eximRealGrowth[i] / 100); d *= (1 + BL.domVolGrowth[i] / 100) * (1 + BL.domRealGrowth[i] / 100);
    return { y, et, dt, e, d, rev: e + d, er: e * 1e7 / et, dr: d * 1e7 / dt }; }); })();
build.forEach((x, i) => { if (Math.abs(x.rev / F.sales[i] - 1) > 0.003) throw new Error(`CONCOR build ${x.y}: ${n0(x.rev)} vs model ${n0(F.sales[i])}`); });

// 2) Own one-year-forward series on every weekly close plus the as-of close
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsBy = {}, ebBy = {}, ndBy = {};
A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); epsBy[y] = A.eps[i]; ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); });
F.years.forEach((y, i) => { const k = 2000 + +y.slice(2, 4); epsBy[k] = F.eps[i]; ebBy[k] = F.ebitda[i]; });
const weekly = M.price.series.filter(([d]) => d <= ASOF);
if (weekly.at(-1)[0] < ASOF) weekly.push([ASOF, price]);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const fwdAll = weekly.map(([d, p]) => [d, Math.round(p / epsBy[fyOf(d)] * 10) / 10]), fwd = fwdAll.filter(x => x[0] >= FROM);
const fwdEvAll = weekly.map(([d, p]) => { const fy = fyOf(d); return [d, Math.round((p * SHARES + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; }), fwdEv = fwdEvAll.filter(x => x[0] >= FROM);
const OWN = stat(fwd, FROM), OWN12 = stat(fwd, L12), POST = stat(fwd, BRK);
const EVS = stat(fwdEv, FROM), EV12 = stat(fwdEv, L12), EVPOST = stat(fwdEv, BRK), EVT = stat(fwdEv, TCIX);
const FM = forwardMedian('CONCOR', M, { from: FROM });
const trough = (by, fy) => { const prev = [by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null); return !(by[fy] > 0) || by[fy] < 0.5 * Math.max(...prev); };
const troughYears = [2023, 2024, 2025, 2026, 2027, 2028].filter(fy => trough(epsBy, fy)), ebTrough = [2023, 2024, 2025, 2026, 2027, 2028].filter(fy => trough(ebBy, fy));
const byFY = (s, fy) => stat(s, `${fy - 2}-04-01`, `${fy - 1}-03-31`); // weeks whose forward year is fy
const evNow = (mcap + ndBy[2026]) / F.ebitda[1], evSepNow = (mcap + ndBy[2026]) / sep(F.ebitda), fwdNow = price / F.eps[1], sepNow = price / sep(F.eps);

// 3) Sector moves: peers' multiple at the 30-Sep close vs their own medians (Screener series, positive points; sector-factor.js method)
const USED = D.peers.used, SS = D.peers.sensitivitySets, EXCL = Object.keys(D.peers.excluded).filter(s => s !== 'CONCOR');
const ALLS = [...new Set(['CONCOR', ...USED, 'TCIEXP', 'DELHIVERY', 'MAHLOG', 'ALLCARGO', ...SS.rail, ...SS.infra])];
const PEERS = peersAsOf(ALLS, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const raw = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts;
const series = (sym, kind) => (kind === 'ev' ? raw(sym)?.evEbitda?.['EV Multiple'] : raw(sym)?.pe?.['Price to Earning']) || [];
const medFrom = (sym, from, kind) => { const v = series(sym, kind).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const cur = (s, kind) => (kind === 'ev' ? P[s]?.evEbitda : P[s]?.pe);
const mvFrom = (from, kind) => Object.fromEntries(ALLS.map(s => { const m = medFrom(s, from, kind); return [s, cur(s, kind) && m ? (cur(s, kind) / m - 1) * 100 : null]; }));
const ev5 = mvFrom(FIVE, 'ev'), pe5 = mvFrom(FIVE, 'pe'), ev12 = mvFrom(L12, 'ev'), pe12 = mvFrom(L12, 'pe'), evB = mvFrom(BRK, 'ev'), peB = mvFrom(BRK, 'pe'), evT = mvFrom(TCIX, 'ev');
const medEv = Object.fromEntries(ALLS.map(s => [s, medFrom(s, FIVE, 'ev')]));
const secEv = qmed(USED.map(s => ev5[s])), secPe = qmed(USED.map(s => pe5[s])), kEv = 1 + secEv / 100, kPe = 1 + secPe / 100;
const setMv = (set, d = ev5) => qmed(set.map(s => d[s]));
const subsets = { ev12: setMv(USED, ev12), pe12: setMv(USED, pe12), evPost: setMv(USED, evB), pePost: setMv(USED, peB), evTci: setMv([...USED, 'TCIEXP'], evT),
  rail: setMv(SS.rail), infra: setMv(SS.infra), ports: setMv(SS.ports), portsLog: setMv(SS.portsLogistics), railPe: setMv(SS.rail, pe5) };
const ownEv = ev5.CONCOR, ownPe = pe5.CONCOR;
const shortName = s => ({ CONCOR: 'Container Corp', BLUEDART: 'Blue Dart', TCI: 'Transport Corp of India', VRLLOG: 'VRL Logistics', TCIEXP: 'TCI Express', DELHIVERY: 'Delhivery', MAHLOG: 'Mahindra Logistics', ALLCARGO: 'Allcargo', RITES: 'RITES', IRCON: 'Ircon', RVNL: 'RVNL', RAILTEL: 'RailTel', ADANIPORTS: 'Adani Ports', GPPL: 'Gujarat Pipavav' }[s] || s);

// 4) Multiples (nearest half-turn): base = own median since Apr-2021 x five-year logistics move; bull = no move; bear = p25 x move
const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.med), bear: half(EVS.p25 * kEv) };
const MULT = { base: half(OWN.med * kPe), bull: half(OWN.med), bear: half(OWN.p25 * kPe) };
const ebSep = { base: sep(F.ebitda) }, ndSep = -sep(F.treasury);
const peM = (blend, key) => blend.methods.find(m => m.key === key).metric;
const epsSep = { base: peM(V.blend, 'pe'), bull: peM(SC.bull.blend, 'pe'), bear: peM(SC.bear.blend, 'pe') };
const tpEv = m => Math.round((m * ebSep.base - ndSep) / shares / 5) * 5, tpPe = m => Math.round(m * epsSep.base / 5) * 5;
const ALT = { ev12: half(EV12.med * (1 + subsets.ev12 / 100)), evPost: half(EVPOST.med * (1 + subsets.evPost / 100)), evTci: half(EVT.med * (1 + subsets.evTci / 100)),
  evRail: half(EVS.med * (1 + subsets.rail / 100)), evInfra: half(EVS.med * (1 + subsets.infra / 100)), evPorts: half(EVS.med * (1 + subsets.ports / 100)), evPortsLog: half(EVS.med * (1 + subsets.portsLog / 100)),
  evOwn: half(EVS.med * (1 + ownEv / 100)), peHouse: half(FM.median * kPe), pe12: half(OWN12.med * (1 + subsets.pe12 / 100)), pePost: half(POST.med * (1 + subsets.pePost / 100)), peRail: half(OWN.med * (1 + subsets.railPe / 100)) };

const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const epsCagr = (Math.pow(F.eps[2] / epsBy[2026], 1 / 3) - 1) * 100;
const ST = D.street.brokers, current = ST.filter(s => !s.pre && s.tp), medTp = medOf(current.map(s => s.tp));
const mo = ST.find(s => s.broker === 'Motilal Oswal' && !s.pre), el = ST.find(s => s.broker === 'Elara Securities'), jm = ST.find(s => s.broker === 'JM Financial'), jf = ST.find(s => s.broker === 'Jefferies');
const px = S.charts.price.Price.filter(([d]) => d <= ASOF), pxYr = px.filter(([d]) => d >= '2025-09-30').map(x => x[1]);
const hi52 = Math.max(...pxYr, price), lo52 = Math.min(...pxYr, price);

module.exports = { ROOT, RD, C, D, SG, AJ, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, L12, BRK, TCIX, n0, n1, n2, pc, pc1, half, medOf, qmed, SA, SQ, sa, sq, b, price, SHARES, shares, mcap, sep,
  Q1, QS, FY26, BS, CF, LLF, cashMar26, netCashMar26, fcfAfterLeases, BL, build, fyOf, epsBy, ebBy, ndBy, fwd, fwdAll, fwdEv, fwdEvAll, OWN, OWN12, POST, EVS, EV12, EVPOST, EVT, FM, troughYears, ebTrough, byFY,
  evNow, evSepNow, fwdNow, sepNow, USED, SS, EXCL, PEERS, P, ev5, pe5, ev12, pe12, evB, peB, evT, medEv, secEv, secPe, kEv, kPe, setMv, subsets, ownEv, ownPe, shortName,
  evMULT, MULT, ebSep, ndSep, epsSep, tpEv, tpPe, ALT, BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, current, medTp, mo, el, jm, jf, hi52, lo52 };

if (require.main === module) {
  console.log('build', build.map(r => `${r.y} rev ${n0(r.rev)} exim/TEU ${n0(r.er)} dom/TEU ${n0(r.dr)}`).join(' | '), 'model', F.sales.map(n0).join('/'), 'cash', n1(cashMar26), 'netcash', n1(netCashMar26));
  console.log('EVS', EVS, 'EV12', EV12.med, 'EVPOST', EVPOST.med, 'byFY', [2023, 2024, 2025, 2026, 2027, 2028].map(y => `FY${y - 2000}:${byFY(fwdEv, y).med}`).join(' '), 'now', n1(evNow), n1(evSepNow));
  console.log('PE', OWN, 'house', FM.median, FM.troughYears, '12m', OWN12.med, 'post', POST.med, 'troughs', troughYears, ebTrough, 'fwdNow', n1(fwdNow), n1(sepNow));
  console.log('ev5', JSON.stringify(Object.fromEntries(Object.entries(ev5).map(([s, v]) => [s, v && +v.toFixed(1)]))));
  console.log('secEv', secEv.toFixed(2), 'secPe', secPe.toFixed(2), 'own', ownEv.toFixed(1), ownPe.toFixed(1), 'subsets', JSON.stringify(Object.fromEntries(Object.entries(subsets).map(([a, v]) => [a, v && +v.toFixed(2)]))));
  console.log('evMULT', evMULT, 'MULT', MULT, 'ALT', ALT, 'ebSep', n0(ebSep.base), 'ndSep', n0(ndSep), 'epsSep', epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), rating, 'medTp', medTp, 'methods', BM.map(m => [m.key, Math.round(m.value)]), 'scen', SC.bull.tp, SC.bear.tp, 'hi/lo', hi52, lo52, 'buy<', buyBelow, 'sell>', sellAbove);
  console.log('alt tps', Object.fromEntries(Object.entries(ALT).map(([k, m]) => [k, k.startsWith('pe') ? tpPe(m) : tpEv(m)])));
}
