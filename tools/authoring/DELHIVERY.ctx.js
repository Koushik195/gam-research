// Delhivery initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis). Consolidated (Ecom Express from 18-Jul-2025).
//
// PEER SET: the settled LOGISTICS set at the top of BLUEDART.ctx.js (CONCOR, TCI, VRLLOG) plus BLUEDART, now published (Delhivery was
//   excluded from that set; each report leaves itself out). Four usable names, so no widening; sub-sets are sensitivity rows. Excluded as in
//   BLUEDART.ctx.js: TCIEXP (Screener series blank before 26-May-2023; sensitivity row), MAHLOG (losses FY24-25), ALLCARGO (EPS collapse),
//   GATI (no Screener page). Shadowfax (closest express rival, cited by JM) has no data in the library.
// PRIMARY METHOD: EV/EBITDA on Sep-28E. Brokers split: DCF (MOSL, Emkay, ICICI Securities; each also quotes implied EV/EBITDA) vs EV/EBITDA
//   (PL 35x, JM 30x FY28E). A DCF cannot be derived by the house rule, the lead's guidance asks for an own-window multiple x the logistics move,
//   and BLUEDART/CONCOR (same set) use EV/EBITDA, so EV/EBITDA is primary and the DCF (the majority method) is the cross-check that we show
//   prominently. LEASES count as debt: EV = market value + borrowings incl. lease liabilities - company cash (incl. deposits in other assets)
//   - associate at book; EBITDA is Screener's (after Ind AS 116 and the ESOP charge).
// TURNAROUND RULE (24-Nov; window start 1 April after the first full recovery year): EPS -15.7 / -13.8 / -3.4 / +2.2 / +2.0 (FY22-26),
//   EBITDA -475 / -452 / +127 / +376 / +640. FY25 is the first full year of profit, so the own window starts 1-Apr-2025 and pairs with the
//   peers' move against their medians over the same window. Since-Apr-2024 (first positive-EBITDA year done) and the last 12 months are
//   sensitivity rows; a since-listing median is meaningless (forward EBITDA negative or ~zero in FY23-24). P/E is not used as a cross-check:
//   forward EPS of Rs3-13 with no tax charge makes it 50-120x and unstable (shown in the text only).
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'DELHIVERY', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'DELHIVERY.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'DELHIVERY', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2025-04-01', ALT24 = '2024-04-01', L12 = '2025-10-01', FIVE = '2021-09-30';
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
const price = M.price.last, SHARES = 74.861, shares = F.shares, mcap = price * SHARES;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26, BS = C.balanceMar26, CF = C.cashflow, G = C.guidance;

// 1) Service-line build reproduces model revenue
const BL = AJ.build, LINES = ['express', 'ptl', 'scs', 'others', 'newInit', 'otherOp'];
const build = (() => { const v = { ...BL.base }; return F.years.map((y, i) => { LINES.forEach(k => { v[k] *= 1 + BL.growth[k][i] / 100; }); return { y, ...Object.fromEntries(LINES.map(k => [k, v[k]])), rev: LINES.reduce((s, k) => s + v[k], 0) }; }); })();
build.forEach((x, i) => { if (Math.abs(x.rev / F.sales[i] - 1) > 0.003) throw new Error(`DELHIVERY build ${x.y}: ${n0(x.rev)} vs model ${n0(F.sales[i])}`); });

// 2) Own one-year-forward EV/EBITDA on every weekly close plus the as-of close (net cash at the last reported year-end)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const weekly = M.price.series.filter(([d]) => d <= ASOF);
if (weekly.at(-1)[0] < ASOF) weekly.push([ASOF, price]);
const ebBy = {}, epsBy = {}, ndBy = {};
A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; epsBy[y] = A.eps[i]; });
F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
// net debt = borrowings (leases) - company cash - associate at book. Mar-24 associate taken at the Mar-25 value (gap, labelled).
const CASHCO = { 2024: [BS.companyCashMar24, 327.9], 2025: [BS.companyCashMar25, 327.9], 2026: [BS.companyCash, BS.associate] };
A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); if (CASHCO[y]) ndBy[y] = A.borrowings[i] - CASHCO[y][0] - CASHCO[y][1]; });
const evAt = (d, p) => { const fy = fyOf(d), nd = ndBy[fy - 2], e = ebBy[fy]; return nd != null && e > 0 ? Math.round((p * SHARES + nd) / e * 10) / 10 : null; };
const fwdEvAll = weekly.filter(([d]) => d >= ALT24).map(([d, p]) => [d, evAt(d, p)]).filter(x => x[1] != null);
const fwdEv = fwdEvAll.filter(x => x[0] >= FROM);
const fwdPe = weekly.filter(([d]) => d >= FROM).map(([d, p]) => [d, Math.round(p / epsBy[fyOf(d)] * 10) / 10]);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const EVS = stat(fwdEv, FROM), EV24 = stat(fwdEvAll, ALT24), EV12 = stat(fwdEv, L12), PES = stat(fwdPe, FROM);
const byFY = (s, fy) => stat(s, `${fy - 2}-04-01`, `${fy - 1}-03-31`);
const trough = (by, fy) => { const prev = [by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null); return !(by[fy] > 0) || by[fy] < 0.5 * Math.max(...prev); };
const ebTrough = [2027, 2028].filter(fy => trough(ebBy, fy));
const evNow = (mcap + ndBy[2026]) / F.ebitda[1], evSepNow = (mcap + ndBy[2026]) / sep(F.ebitda), evFy27Now = (mcap + ndBy[2026]) / F.ebitda[0];

// 3) Sector move: peers' trailing EV/EBITDA (and P/E) at the 30-Sep close vs their own medians over the same window
const SET = D.peers.set, USED = D.peers.used, EXCL = Object.keys(D.peers.excluded).filter(s => SET.includes(s));
const ALLS = ['DELHIVERY', ...SET];
const PEERS = peersAsOf(ALLS, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const raw = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts;
const series = (sym, kind) => (kind === 'ev' ? raw(sym)?.evEbitda?.['EV Multiple'] : raw(sym)?.pe?.['Price to Earning']) || [];
const medFrom = (sym, from, kind) => { const v = series(sym, kind).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const cur = (s, kind) => (kind === 'ev' ? P[s]?.evEbitda : P[s]?.pe);
const mvFrom = (from, kind) => Object.fromEntries(ALLS.map(s => { const m = medFrom(s, from, kind); return [s, cur(s, kind) && m ? (cur(s, kind) / m - 1) * 100 : null]; }));
const evW = mvFrom(FROM, 'ev'), peW = mvFrom(FROM, 'pe'), ev24 = mvFrom(ALT24, 'ev'), ev12 = mvFrom(L12, 'ev'), ev5 = mvFrom(FIVE, 'ev');
const medEvW = Object.fromEntries(ALLS.map(s => [s, medFrom(s, FROM, 'ev')]));
const secEv = qmed(USED.map(s => evW[s])), secPe = qmed(USED.map(s => peW[s])), kEv = 1 + secEv / 100;
const subsets = { ev24: qmed(USED.map(s => ev24[s])), ev12: qmed(USED.map(s => ev12[s])), ev5: qmed(USED.map(s => ev5[s])),
  exBd: qmed(USED.filter(s => s !== 'BLUEDART').map(s => evW[s])), exConcor: qmed(USED.filter(s => s !== 'CONCOR').map(s => evW[s])), withTciex: qmed([...USED, 'TCIEXP'].map(s => evW[s])) };
const ownEvW = evW.DELHIVERY;
const shortName = s => ({ DELHIVERY: 'Delhivery', BLUEDART: 'Blue Dart', CONCOR: 'Container Corp', TCI: 'Transport Corp of India', VRLLOG: 'VRL Logistics', TCIEXP: 'TCI Express', MAHLOG: 'Mahindra Logistics', ALLCARGO: 'Allcargo' }[s] || s);
const cagr = sym => { const T = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).tables['profit-loss'];
  const v = p => { const i = T.periods.indexOf(p); return i >= 0 ? (T.rows.Sales || T.rows.Revenue)[i] : null; }; const a = v('Mar 2023'), z = v('Mar 2026'); return a && z ? (Math.pow(z / a, 1 / 3) - 1) * 100 : null; };
const CAGR = Object.fromEntries(ALLS.map(s => [s, cagr(s)]));

// 4) Multiples (nearest half-turn): base = own median since Apr-2025 x same-window move; bull = no move; bear = 25th percentile x move
const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.med), bear: half(EVS.p25 * kEv) };
const ebSep = { base: sep(F.ebitda) }, ndSep = -sep(F.treasury);
const tpEv = m => Math.round((m * ebSep.base - ndSep) / shares / 5) * 5;
const ALT = { ev24: half(EV24.med * (1 + subsets.ev24 / 100)), ev12: half(EV12.med * (1 + subsets.ev12 / 100)), ev5: half(EVS.med * (1 + subsets.ev5 / 100)),
  exBd: half(EVS.med * (1 + subsets.exBd / 100)), exConcor: half(EVS.med * (1 + subsets.exConcor / 100)), withTciex: half(EVS.med * (1 + subsets.withTciex / 100)), evOwn: half(EVS.med * (1 + ownEvW / 100)) };

// 5) DCF with tax: the engine applies FY29E's 0% forever; replicate its rows with 25.17% tax on EBIT (sensitivity)
const dcfTaxed = (() => { const d = AS.dcf, ke = V.ke, t = 0.2517; let pv = 0; const rows = V.rows.map((r, k) => { const dep = r.sales * d.depPctOfSales / 100, fc = r.fcff - (r.ebitda - dep) * t; pv += fc * r.disc; return fc; });
  const last = rows.at(-1), tv = last * (1 + d.terminalGrowth / 100) / ((ke - d.terminalGrowth) / 100), pvTv = tv / Math.pow(1 + ke / 100, rows.length);
  return Math.round((pv + pvTv + V.netCash) / shares * Math.pow(1 + ke / 100, (d.rollForwardMonths ?? 6) / 12) / 10) * 10; })();

const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const ST = D.street.brokers, current = ST.filter(s => s.tp), medTp = medOf(current.map(s => s.tp)), postQ1 = ST.filter(s => !s.preQ1), medPost = medOf(postQ1.map(s => s.tp));
const sb = n => ST.find(s => s.broker.startsWith(n)), mo = sb('Motilal'), em = sb('Emkay'), pl = sb('PL'), jm = sb('JM'), ic = sb('ICICI'), ko = sb('Kotak');
const px = S.charts.price.Price.filter(([d]) => d <= ASOF), pxYr = px.filter(([d]) => d >= '2025-09-30').map(x => x[1]);
const hi52 = Math.max(...pxYr, price), lo52 = Math.min(...pxYr, price);
const ipo = 487, fromIpo = (price / ipo - 1) * 100;

module.exports = { ROOT, RD, C, D, SG, AJ, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, ALT24, L12, n0, n1, n2, pc, pc1, half, medOf, qmed, SA, SQ, sa, sq, b, price, SHARES, shares, mcap, sep,
  Q1, FY26, BS, CF, G, BL, LINES, build, fyOf, ebBy, epsBy, ndBy, fwdEv, fwdEvAll, fwdPe, EVS, EV24, EV12, PES, byFY, ebTrough, evNow, evSepNow, evFy27Now,
  SET, USED, EXCL, PEERS, P, evW, peW, ev24, ev12, ev5, medEvW, secEv, secPe, kEv, subsets, ownEvW, shortName, CAGR, evMULT, ebSep, ndSep, tpEv, ALT, dcfTaxed,
  BM, mv, rating, buyBelow, sellAbove, ST, current, medTp, postQ1, medPost, mo, em, pl, jm, ic, ko, hi52, lo52, ipo, fromIpo };

if (require.main === module) {
  console.log('build', build.map(r => `${r.y} ${n0(r.rev)}`).join(' | '), 'model', F.sales.map(n0).join('/'), 'ndBy', JSON.stringify(ndBy));
  console.log('EVS', EVS, 'EV24', EV24.med, 'EV12', EV12.med, 'byFY', [2026, 2027, 2028].map(y => `FY${y - 2000}:${byFY(fwdEvAll, y).med}`).join(' '), 'now', n1(evNow), n1(evSepNow), n1(evFy27Now), 'troughs', ebTrough);
  console.log('PE', PES, 'evW', JSON.stringify(Object.fromEntries(Object.entries(evW).map(([s, v]) => [s, v && +v.toFixed(1)]))), 'peW', JSON.stringify(Object.fromEntries(Object.entries(peW).map(([s, v]) => [s, v && +v.toFixed(1)]))));
  console.log('secEv', secEv.toFixed(2), 'secPe', secPe && secPe.toFixed(2), 'subsets', JSON.stringify(Object.fromEntries(Object.entries(subsets).map(([a, v]) => [a, v && +v.toFixed(1)]))));
  console.log('evMULT', evMULT, 'ALT', ALT, 'tpALT', Object.fromEntries(Object.entries(ALT).map(([k, m]) => [k, tpEv(m)])), 'ebSep', n0(ebSep.base), 'ndSep', n0(ndSep), 'tp', V.tp, 'up', V.upside.toFixed(1), rating, 'medTp', medTp, medPost, 'methods', BM.map(m => [m.key, Math.round(m.value)]), 'dcfTaxed', dcfTaxed, 'scen', SC.bull.tp, SC.bear.tp, 'hi/lo', hi52, lo52);
}
