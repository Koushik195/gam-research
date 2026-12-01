// Mangalore Refinery & Petrochemicals initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
//
// ===== OMC/REFINER METHOD AND PEER SET: as set by the published IOC report (IOC.ctx.js), MRPL excluded ==============
// Primary method: EV/EBITDA, the way the street values MRPL (PL 6.0x FY28E, HDFC Securities 5.0x FY28E, Elara 6.7x
//   one-year forward): EBITDA on Sep-28E (½ FY28E + ½ FY29E) × one derived multiple, less net debt at Sep-27E. MRPL has no
//   listed stakes and no minorities (its only investment is the 50% Shell MRPL Aviation JV, ₹50 cr at book, inside net debt).
// Multiple: own ONE-YEAR-FORWARD CORE EV/EBITDA since Apr-2021, on every weekly close: EV = price × 175.26 cr shares +
//   borrowings incl. leases − cash − investments at the latest published book value; EBITDA = next full year's
//   consolidated operating profit (Screener basis, before other income; our FY27E/FY28E for recent dates). Trough years
//   left out: forward EBITDA below half the highest of the previous three years (FY25: ₹2,306 cr vs FY24's ₹7,857 cr).
//   Because MRPL is a pure refiner, the trough rule matters more than for the OMCs: we show the median with FY25 kept,
//   on normalised (FY22-26 average) EBITDA, and year by year, as alternatives.
// Sector move: peers' trailing EV/EBITDA at the 30-Sep-2026 close vs their own five-year medians (Screener, from
//   30-Sep-2021, positive values), median of the OMC/refiner set IOC, BPCL, HINDPETRO, CHENNPETRO, excluding HINDPETRO
//   (distorted). Three usable names = the minimum. Widened oil & gas set, the set with HPCL, CPCL alone and the P/E move
//   are sensitivity rows. Base = own median × (1 + move); bull = own median; bear = own 25th percentile × move; half-turn.
// =================================================================================================================
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MRPL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MRPL.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'MRPL', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', SH = 175.26; // crore shares in issue (ar26)
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, yr = fy => SA.find(a => a.fy === fy), A26 = yr('FY26'), A25 = yr('FY25'), Q1 = SG.quarterly[0];
const b = A.labels.length - 1, price = M.price.last, shares = F.shares, mcap = price * SH;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const ix = fy => F.years.indexOf(fy);

// 1) Refining build (throughput × realisation; throughput × EBITDA per tonne) vs the model's segment
const PB = AS.refBuild, bld = [];
{ let v = PB.base.vol, r = PB.base.rev * 10 / PB.base.vol; // ₹ per tonne (₹ cr × 1e7 / (MMT × 1e6))
  F.years.forEach((y, i) => { v *= 1 + PB.volGrowth[i] / 100; r *= 1 + PB.realGrowth[i] / 100;
    const rev = v * r / 10, e = v * PB.ebitdaPerTonne[i] / 10;
    bld.push({ y, vol: v, real: r, rev, ebitda: e, ept: PB.ebitdaPerTonne[i], mRev: F.seg.ref.revenue[i], mE: F.seg.ref.adjEbitda[i] }); }); }
bld.forEach(r => { if (Math.abs(r.mRev / r.rev - 1) > 0.005 || Math.abs(r.mE / r.ebitda - 1) > 0.005) throw new Error(`MRPL build check failed ${r.y}: model rev ${n0(r.mRev)} vs ${n0(r.rev)}, EBITDA ${n0(r.mE)} vs ${n0(r.ebitda)}`); });
const FYH = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const EPT = Object.fromEntries(FYH.map(fy => [fy, yr(fy).refEbitda * 10 / yr(fy).throughput]));
const eptAvg = Object.values(EPT).reduce((s, x) => s + x, 0) / FYH.length;
const ebAvg = FYH.reduce((s, fy) => s + yr(fy).refEbitda, 0) / FYH.length; // FY22-26 average EBITDA (normalised)

// 2) Own one-year-forward core EV/EBITDA since Apr-2021 (every weekly close), trough years left out
const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], cashS = S.schedules['balance-sheet']['Other Assets']['Cash Equivalents'];
const opBy = {}, bsBy = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) opBy[+p.slice(-4)] = pl.rows['Operating Profit'][i]; });
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) bsBy[+p.slice(-4)] = { debt: bs.rows.Borrowings[i], inv: bs.rows.Investments[i], cash: cashS[p] }; });
F.years.forEach((y, i) => { opBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const bsAt = d => bsBy[d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1]; // FY results public by ~end-May
const troughEb = fy => { const pk = Math.max(opBy[fy - 1], opBy[fy - 2], opBy[fy - 3]); return !(opBy[fy] > 0) || opBy[fy] < 0.5 * pk; };
const weekly = S.charts.price.Price.filter(([d]) => d >= FROM && d <= ASOF);
const evRows = weekly.map(([d, p]) => { const q = bsAt(d), fy = fyOf(d), ev = p * SH + q.debt - q.cash - q.inv; return { d, fy, p, ev, m: ev / opBy[fy], t: troughEb(fy) }; });
const evKept = evRows.filter(r => !r.t), evVals = evKept.map(r => r.m);
const OWN = { med: pct(evVals, 0.5), p25: pct(evVals, 0.25), p75: pct(evVals, 0.75), n: evKept.length, all: pct(evRows.map(r => r.m), 0.5), nAll: evRows.length };
const evTroughFy = [...new Set(evRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const evByFy = Object.fromEntries([...new Set(evRows.map(r => r.fy))].map(fy => [`FY${String(fy).slice(2)}`, { med: medOf(evRows.filter(r => r.fy === fy).map(r => r.m)), eb: opBy[fy], n: evRows.filter(r => r.fy === fy).length, trough: troughEb(fy) }]));
const normMed = pct(evRows.map(r => r.ev / ebAvg), 0.5); // EV ÷ FY22-26 average EBITDA, every week (through-cycle view)
const qAsOf = bsBy[2026], evCoreNow = price * SH + qAsOf.debt - qAsOf.cash - qAsOf.inv;
const fwdEvNow = evCoreNow / F.ebitda[1], fwdEvSep = evCoreNow / sep(F.ebitda), fwdEv27 = evCoreNow / F.ebitda[0];

// 3) Sector move (EV/EBITDA and P/E) vs five-year medians, at the 30-Sep-2026 close
const SET = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = SET.filter(s => !EXCL.includes(s)), WIDE = [...SET, ...D.peers.widened];
const PEERS = peersAsOf(['MRPL', ...WIDE], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, k) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || [];
const med5 = (sym, ch, k) => pct(ser(sym, ch, k).filter(([d, x]) => d <= ASOF && d >= '2021-09-30' && x > 0).map(x => x[1]), 0.5);
const EVMED5 = Object.fromEntries(['MRPL', ...WIDE].map(s => [s, med5(s, 'evEbitda', 'EV Multiple')]));
const PEMED5 = Object.fromEntries(['MRPL', ...WIDE].map(s => [s, med5(s, 'pe', 'Price to Earning')]));
const evMove = Object.fromEntries(['MRPL', ...WIDE].map(s => [s, P[s]?.evEbitda && EVMED5[s] ? (P[s].evEbitda / EVMED5[s] - 1) * 100 : null]));
const peMove = Object.fromEntries(['MRPL', ...WIDE].map(s => [s, P[s]?.pe && PEMED5[s] ? (P[s].pe / PEMED5[s] - 1) * 100 : null]));
const sectorMv = medOf(USED.map(s => evMove[s])), k = 1 + sectorMv / 100;
const SENSMV = { withHpcl: medOf(SET.map(s => evMove[s])), wide: medOf(WIDE.filter(s => !EXCL.includes(s)).map(s => evMove[s])), cpcl: evMove.CHENNPETRO, pe: medOf(USED.map(s => peMove[s])) };
const shortName = s => ({ MRPL: 'MRPL', IOC: 'Indian Oil', BPCL: 'BPCL', HINDPETRO: 'HPCL', CHENNPETRO: 'Chennai Petroleum', RELIANCE: 'Reliance', ONGC: 'ONGC', OIL: 'Oil India', GAIL: 'GAIL', PETRONET: 'Petronet LNG' }[s] || s);

// 4) Multiples (nearest half-turn); P/E cross-check on EPS before the FY26 tax one-off (every weekly close)
const MULT = { base: half(OWN.med * k), bull: half(OWN.med), bear: half(OWN.p25 * k) };
const TAX1 = C.fy26.taxOneOff.netCharge, epsRep = {}, epsAdj = {};
A.labels.forEach((l, i) => { if (/^FY\d\d$/.test(l)) epsRep[2000 + +l.slice(2)] = A.eps[i]; });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
Object.assign(epsAdj, epsRep, { 2026: epsRep[2026] + TAX1 / SH }); // FY26 EPS before the ₹661 cr deferred-tax one-off
const peSeries = eps => { const tr = fy => { const pk = Math.max(eps[fy - 1], eps[fy - 2], eps[fy - 3]); return !(eps[fy] > 0) || eps[fy] < 0.5 * pk; };
  const rows = weekly.map(([d, p]) => ({ d, fy: fyOf(d), m: p / eps[fyOf(d)], t: tr(fyOf(d)) })), kept = rows.filter(r => !r.t);
  return { rows, med: pct(kept.map(r => r.m), 0.5), p25: pct(kept.map(r => r.m), 0.25), n: kept.length, trough: [...new Set(rows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))] }; };
const PEOWN = peSeries(epsAdj), PEREP = peSeries(epsRep), peRows = PEOWN.rows, peTroughFy = PEOWN.trough;
const kPe = 1 + SENSMV.pe / 100, PEMULT = { base: half(PEOWN.med * kPe), bull: Math.max(half(PEOWN.med * kPe), half(PEOWN.med)), bear: half(PEOWN.p25 * kPe) };
const FM = forwardMedian('MRPL', M); // house function on Screener's reported EPS: reference only

// Valuation outputs, street
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
const ebSep = sep(F.seg.ref.adjEbitda), epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const ndSep = -(SP.find(p => /net debt/.test(p.name))?.value || 0);
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp)), POSTQ1 = ST.filter(s => s.date >= '2026-07-01'), medPost = medOf(POSTQ1.map(s => s.tp));
const fwdPe = price / F.eps[1];
const netDebt26 = A.borrowings[b] - A.cash[b] - A.investments[b];
const atMult = m => (ebSep * m - ndSep) / shares; // value per share at a multiple, base net debt

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, SH, n0, n1, pc, pc1, half, medOf, pct, SA, yr, A26, A25, Q1, b, price, shares, mcap, sep, ix,
  bld, FYH, EPT, eptAvg, ebAvg, evRows, evKept, OWN, evTroughFy, evByFy, normMed, evCoreNow, fwdEvNow, fwdEvSep, fwdEv27,
  SET, EXCL, USED, WIDE, PEERS, P, EVMED5, PEMED5, evMove, peMove, sectorMv, k, SENSMV, shortName, MULT,
  TAX1, epsRep, epsAdj, PEOWN, PEREP, peRows, peTroughFy, kPe, PEMULT, FM,
  BM, mv, SP, ebSep, epsSep, ndSep, rating, buyBelow, sellAbove, ST, medTp, POSTQ1, medPost, fwdPe, netDebt26, atMult };
