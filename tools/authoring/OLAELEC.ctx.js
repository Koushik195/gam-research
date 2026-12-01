// Ola Electric initiation: shared context for the Part B files. Loads the research JSONs and the built model,
// checks the scooter / motorcycle / service / storage build against model revenue, and derives the EV/Sales
// multiple once (house rule, PLAYBOOK §4 and §7c; recently listed: 12-month window, same-window sector move,
// as ATHERENERG and HYUNDAI do). As of 30-Sep-2026.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const { SHARES_PF, QIP } = require('./OLAELEC.patch');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'OLAELEC', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'OLAELEC.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2024-08-09', R12 = '2025-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q);
const yr = fy => SA.find(a => a.fy === fy);
const A26 = yr('FY26'), A25 = yr('FY25'), A24 = yr('FY24'), Q1 = C.q1fy27;
const b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, q) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * q)]; };

// 1) Revenue build vs model revenue: vehicles (units x vehicle revenue per unit, PLI included) + service and
//    parts + cell / energy-storage sales to outsiders. Rs crore.
const BL = AS.build, bld = F.years.map((y, i) => {
  const units = BL.units[i], veh = units * BL.vehicleRpu[i] / 1e4, rev = veh + BL.service[i] + BL.storage[i];
  return { y, units, vrpu: BL.vehicleRpu[i] * 1000, veh, service: BL.service[i], storage: BL.storage[i], rev, model: F.sales[i], rpu: rev * 1e7 / units };
});
bld.forEach((r, i) => { if (Math.abs(r.model / r.rev - 1) > 0.003 || Math.abs(F.volume[i] / r.units - 1) > 0.001) throw new Error(`OLAELEC build check failed ${r.y}: model ${n0(r.model)} vs build ${n0(r.rev)}, units ${n0(F.volume[i])} vs ${n0(r.units)}`); });

// 2) Treasury: Mar-26 gross cash and borrowings (incl. leases), pro forma for the QIP of Q1FY27
const T = C.fy26.treasury;
const grossCash26 = T.cashAndEq + T.otherBank + T.depositsOFA;
const debt26 = T.borrowingsNonCurrent + T.borrowingsCurrent + T.leases, netCash26 = grossCash26 - debt26, netCashPF = netCash26 + QIP.netCr;

// 3) Own one-year-forward EV/Sales on EVERY weekly close (12 months to the as-of date) plus the as-of close.
//    Forward = next full fiscal year (FY27E for Oct-25..Mar-26, FY28E for Apr-26..Sep-26; our estimates).
//    Shares and net cash step up on the QIP allotment date.
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'OLAELEC', 'screener.json'), 'utf8'));
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const salesBy = { 2027: F.sales[0], 2028: F.sales[1], 2029: F.sales[2] };
const capAt = d => (d >= QIP.date ? { sh: SHARES_PF, nc: netCashPF } : { sh: C.shares.mar26 / 1e7, nc: netCash26 });
const px = S.charts.price.Price.filter(([d]) => d >= LISTED && d <= ASOF); if (px.at(-1)[0] < ASOF) px.push([ASOF, price]);
const evAll = px.map(([d, p]) => { const c = capAt(d), fy = fyOf(d); return [d, Math.round((p * c.sh - c.nc) / salesBy[fy] * 100) / 100, fy, p]; });
const evs = evAll.filter(x => x[0] >= R12);
const ev12 = evs.map(x => x[1]), EVS = { med: medOf(ev12), p25: pct(ev12, 0.25), p75: pct(ev12, 0.75), min: Math.min(...ev12), max: Math.max(...ev12), n: ev12.length };
const evH2 = evs.filter(x => x[2] === 2027).map(x => x[1]), evH1 = evs.filter(x => x[2] === 2028).map(x => x[1]);
const EVSH2 = medOf(evH2), EVSH1 = medOf(evH1);
const evNow = (mcap - netCashPF) / F.sales[1], evSep = (mcap - netCashPF) / sep(F.sales);
const ttmSales = M.quarterly.sales.slice(-4).reduce((s, x) => s + x, 0), evTtm = (mcap - netCashPF) / ttmSales;
const FM = forwardMedian('OLAELEC', M, { from: LISTED }); // house P/E function: every year is a trough (loss) year

// 4) Sector move: auto-OEM peers' trailing P/E at the 30-Sep close vs their own medians over the same 12 months
const PEER_SYMS = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = PEER_SYMS.filter(s => !EXCL.includes(s));
const TW = D.peers.twoWheelerSubset.filter(s => !EXCL.includes(s));
const PEERS = peersAsOf([...PEER_SYMS, 'ATHERENERG', 'OLAELEC'], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const peSeries = sym => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.pe?.['Price to Earning'] || []);
const medFrom = (sym, from) => medOf(peSeries(sym).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const MED5 = Object.fromEntries(PEER_SYMS.map(s => [s, medFrom(s, '2021-09-30')])), MED12 = Object.fromEntries(PEER_SYMS.map(s => [s, medFrom(s, R12)]));
const dr12 = Object.fromEntries(PEER_SYMS.map(s => [s, (P[s].pe / MED12[s] - 1) * 100])), dr5 = Object.fromEntries(PEER_SYMS.map(s => [s, (P[s].pe / MED5[s] - 1) * 100]));
const sector12 = medOf(USED.map(s => dr12[s])), sector12All = medOf(PEER_SYMS.map(s => dr12[s])), sector5 = medOf(USED.map(s => dr5[s])), sectorTW = medOf(TW.map(s => dr12[s]));
const k = 1 + sector12 / 100, k5 = 1 + sector5 / 100, kTW = 1 + sectorTW / 100;
const shortName = s => ({ MARUTI: 'Maruti Suzuki', 'M&M': 'Mahindra & Mahindra', 'BAJAJ-AUTO': 'Bajaj Auto', EICHERMOT: 'Eicher Motors', HEROMOTOCO: 'Hero MotoCorp', TVSMOTOR: 'TVS Motor', ASHOKLEY: 'Ashok Leyland', ESCORTS: 'Escorts Kubota', OLAELEC: 'Ola Electric', ATHERENERG: 'Ather Energy' }[s] || s);
const evSalesOf = p => (p.evEbitda > 0 && p.ebitdaMargin > 0 ? p.evEbitda * p.ebitdaMargin / 100 : null); // EV/EBITDA x margin

// 5) Ather Energy, the only listed EV peer: its forward EV/Sales at the as-of close vs its own 12-month median
//    (from its published model and research files; shown as a sensitivity, not used in the base).
const ATH = (() => { try { const X = require('./ATHERENERG.ctx'); return { now: X.evNow, sep: X.evSep, med: X.EVS.med, rel: X.evNow / X.EVS.med - 1 }; } catch (e) { return null; } })();

// 6) Multiples (derived, nearest half-turn): base = own 12-month forward EV/Sales median x same-window sector
//    move; bull = no sector move; bear = own 25th percentile x the move.
const MULT = { base: half(EVS.med * k), bull: half(EVS.med), bear: half(EVS.p25 * k) };
const ALT = { tw: half(EVS.med * kTW), h1: half(EVSH1 * k), h2: half(EVSH2 * k), five: half(EVS.med * k5) };

const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const salesSep = { base: sep(F.sales) };
const rating = ratingFor(V.upside);
const buyBelow = Math.floor(buyAt(V.tp) * 10) / 10, sellAbove = Math.floor(sellAt(V.tp) * 10) / 10; // ₹0.1 steps: the stock is ₹37
const atMult = x => Math.round((x * salesSep.base + sep(F.treasury)) / shares); // value/share at an EV/Sales multiple
const impliedMult = p => (p * shares - sep(F.treasury)) / salesSep.base; // EV/Sales a price implies on Sep-28E

// 7) DCF detail: the engine rounds its sensitivity grid to ₹10, too coarse for a ₹37 stock, so we recompute the
//    grid from the engine's own FCFF rows at ₹1 steps (same formula), and the DCF without the working-capital
//    build (engine holds working capital at FY26's % of revenue).
const KE = V.ke, ROLL = Math.pow(1 + KE / 100, (AS.dcf.rollForwardMonths ?? 6) / 12), NY = V.rows.length, lastR = V.rows[NY - 1];
const dcfAt = (w, g, rows = V.rows) => { const pv = rows.reduce((s, r, i) => s + r.fcff / Math.pow(1 + w / 100, i + 0.5), 0); const tv = rows[NY - 1].fcff * (1 + g / 100) / ((w - g) / 100) / Math.pow(1 + w / 100, NY); return (pv + tv + V.netCash) / shares * ROLL; };
const DCFG = { waccs: V.sens.waccs, gs: V.sens.gs, grid: V.sens.waccs.map(w => V.sens.gs.map(g => Math.round(dcfAt(w, g)))) };
const rowsNoWc = V.rows.map(r => ({ ...r, fcff: r.fcff + F.owcPct / 100 * r.sales * (r.growth / (100 + r.growth)) }));
const dcfNoWc = dcfAt(V.wacc, V.terminalGrowth, rowsNoWc), dcfBase = dcfAt(V.wacc, V.terminalGrowth);
if (Math.abs(dcfBase - mv('dcf').value) > 0.05) throw new Error(`OLAELEC DCF grid check failed: ${dcfBase} vs ${mv('dcf').value}`);

// Street as it stood on 30-Sep-2026
const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp));

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, LISTED, R12, n0, n1, pc, pc1, rup, half, shortDate, SA, SQ, QL, yr, A26, A25, A24, Q1, b, price, shares, mcap, sep, medOf,
  bld, grossCash26, debt26, netCash26, netCashPF, QIP, SHARES_PF, evAll, evs, EVS, EVSH2, EVSH1, evNow, evSep, ttmSales, evTtm, FM, fyOf,
  PEER_SYMS, EXCL, USED, TW, PEERS, P, MED5, MED12, dr12, dr5, sector12, sector12All, sector5, sectorTW, k, k5, kTW, shortName, evSalesOf, ATH,
  MULT, ALT, BM, mv, salesSep, rating, buyBelow, sellAbove, atMult, impliedMult, ST, medTp, DCFG, dcfNoWc, lastR };
