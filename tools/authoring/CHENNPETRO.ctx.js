// Chennai Petroleum initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
// Method (matches the OMC/refiner set in IOC.ctx.js): sum of the parts on EV/EBITDA, the street's method (Elara one-year
//   forward EV/EBITDA; YES Securities P/BV with an EV/EBITDA cross-check): refining EBITDA on Sep-28E × one derived
//   multiple, plus net cash at Sep-27E (CBRPL project assets at book inside it), CBRPL written down to land in the bear.
// Multiple: own ONE-YEAR-FORWARD CORE EV/EBITDA since Apr-2021 on every weekly close: EV = price × shares + borrowings
//   − cash − investments − CBRPL assets held for transfer (latest published book), ÷ next full year's EBITDA (Screener
//   basis; our FY27E/FY28E for recent dates). Trough years out: forward EBITDA below half the highest of the previous three
//   years (FY25). Sector move: peers' trailing EV/EBITDA at the 30-Sep-2026 close vs five-year medians, IOC, BPCL, MRPL
//   (HPCL excluded as distorted, CPCL itself excluded). Base = own median × (1 + move); bull = own median; bear = 25th
//   percentile × move; nearest half-turn. Alternatives (sensitivity only): trough kept, post-deleveraging window, P/E.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CHENNPETRO', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CHENNPETRO.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'CHENNPETRO', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FROM2 = '2023-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, yr = fy => SA.find(a => a.fy === fy), A26 = yr('FY26'), Q1 = SG.quarterly[SG.quarterly.length - 1];
const b = A.labels.length - 1, price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const CB = C.cbrpl.invested, HFT = AS.otherTreasury.base;

// 1) Refining build (throughput × realisation; throughput × (GRM × bbl/t × Rs/US$ − cost/t) + one-offs) vs the model
const GB = AS.grmBuild, bld = [];
{ let v = GB.base.vol, r = GB.base.rev * 10 / GB.base.vol;
  F.years.forEach((y, i) => { v = GB.throughput[i]; r *= 1 + GB.realGrowth[i] / 100;
    const ept = GB.grm[i] * GB.bblPerTonne * GB.fx[i] - GB.costPerTonne[i], rev = v * r / 10, e = v * ept / 10 + GB.oneOffCr[i];
    bld.push({ y, vol: v, real: r, rev, ept, ebitda: e, grm: GB.grm[i], fx: GB.fx[i], perUsd: GB.bblPerTonne * GB.fx[i], mRev: F.seg.ref.revenue[i], mE: F.seg.ref.adjEbitda[i] }); }); }
bld.forEach(r => { if (Math.abs(r.mRev / r.rev - 1) > 0.005 || Math.abs(r.mE / r.ebitda - 1) > 0.005) throw new Error(`CPCL build check failed ${r.y}: model rev ${n0(r.mRev)} vs ${n0(r.rev)}, EBITDA ${n0(r.mE)} vs ${n0(r.ebitda)}`); });
const EPT = Object.fromEntries(['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(fy => [fy, yr(fy).ept]));
const GRMH = Object.fromEntries(['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(fy => [fy, yr(fy).grm]));
const grmAvg = Object.values(GRMH).reduce((s, x) => s + x, 0) / 5;
const perUsdM = bld[1].perUsd; // Rs per tonne per US$1/bbl of GRM (FY28E)
// Other income build check: interest at 6% on average cash excl. CBRPL + ~Rs100 cr (JV share ~60, other ~40)
const cashEx = [A.cash[b] + A.investments[b] - A.borrowings[b], ...F.treasury.map(t => t - HFT)];
const oiBuilt = F.otherIncome.map((o, i) => 0.06 * (cashEx[i] + cashEx[i + 1]) / 2 + 100);
oiBuilt.forEach((v, i) => { if (Math.abs(F.otherIncome[i] - v) > 25) throw new Error(`CPCL other-income check failed ${F.years[i]}: ${n0(F.otherIncome[i])} vs built ${n0(v)}`); });

// 2) Own one-year-forward core EV/EBITDA since Apr-2021 (every weekly close), trough years left out
const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], cashS = S.schedules['balance-sheet']['Other Assets']['Cash Equivalents'];
const opBy = {}, bsBy = {}, epsBy = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) { opBy[+p.slice(-4)] = pl.rows['Operating Profit'][i]; epsBy[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; } });
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) { const y = +p.slice(-4); bsBy[y] = { debt: bs.rows.Borrowings[i], inv: bs.rows.Investments[i], cash: cashS[p] || 0, hft: CB.history[`FY${String(y).slice(2)}`] || 0 }; } });
F.years.forEach((y, i) => { opBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const bsAt = d => bsBy[d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1]; // FY results public by ~end-May
const troughEb = fy => { const pk = Math.max(opBy[fy - 1], opBy[fy - 2], opBy[fy - 3]); return !(opBy[fy] > 0) || opBy[fy] < 0.5 * pk; };
const SH = A.eps[b] ? A.pat[b] / A.eps[b] : shares;
const weekly = S.charts.price.Price.filter(([d]) => d >= FROM && d <= ASOF);
const evRows = weekly.map(([d, p]) => { const q = bsAt(d), fy = fyOf(d), ev = p * SH + q.debt - q.cash - q.inv - q.hft; return { d, fy, p, ev, m: ev / opBy[fy], t: troughEb(fy), debt: q.debt }; });
const evKept = evRows.filter(r => !r.t), evVals = evKept.map(r => r.m);
const OWN = { med: pct(evVals, 0.5), p25: pct(evVals, 0.25), p75: pct(evVals, 0.75), n: evKept.length, all: pct(evRows.map(r => r.m), 0.5) };
const evTroughFy = [...new Set(evRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const evByFy = Object.fromEntries([...new Set(evRows.map(r => r.fy))].map(fy => [`FY${String(fy).slice(2)}`, { med: medOf(evRows.filter(r => r.fy === fy).map(r => r.m)), eb: opBy[fy], n: evRows.filter(r => r.fy === fy).length, trough: troughEb(fy) }]));
const evK2 = evKept.filter(r => r.d >= FROM2), OWN2 = { med: pct(evK2.map(r => r.m), 0.5), n: evK2.length };
const qAsOf = bsBy[2026], evCoreNow = price * SH + qAsOf.debt - qAsOf.cash - qAsOf.inv - qAsOf.hft;
const fwdEvNow = evCoreNow / F.ebitda[1], fwdEvSep = evCoreNow / sep(F.ebitda), fwdEv27 = evCoreNow / F.ebitda[0];

// 3) Sector move (EV/EBITDA and P/E) vs five-year medians, at the 30-Sep-2026 close
const SET = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = SET.filter(s => !EXCL.includes(s)), WIDE = [...SET, ...D.peers.widened];
const PEERS = peersAsOf(['CHENNPETRO', ...WIDE], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, k) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || [];
const med5 = (sym, ch, k) => pct(ser(sym, ch, k).filter(([d, x]) => d <= ASOF && d >= '2021-09-30' && x > 0).map(x => x[1]), 0.5);
const ALL = ['CHENNPETRO', ...WIDE];
const EVMED5 = Object.fromEntries(ALL.map(s => [s, med5(s, 'evEbitda', 'EV Multiple')]));
const PEMED5 = Object.fromEntries(ALL.map(s => [s, med5(s, 'pe', 'Price to Earning')]));
const evMove = Object.fromEntries(ALL.map(s => [s, P[s]?.evEbitda && EVMED5[s] ? (P[s].evEbitda / EVMED5[s] - 1) * 100 : null]));
const peMove = Object.fromEntries(ALL.map(s => [s, P[s]?.pe && PEMED5[s] ? (P[s].pe / PEMED5[s] - 1) * 100 : null]));
const sectorMv = medOf(USED.map(s => evMove[s])), k = 1 + sectorMv / 100;
const SENSMV = { withHpcl: medOf(SET.map(s => evMove[s])), wide: medOf(WIDE.filter(s => !EXCL.includes(s)).map(s => evMove[s])), pe: medOf(USED.map(s => peMove[s])) };
const shortName = s => ({ CHENNPETRO: 'Chennai Petroleum', IOC: 'Indian Oil', BPCL: 'BPCL', HINDPETRO: 'HPCL', MRPL: 'MRPL', RELIANCE: 'Reliance', ONGC: 'ONGC', OIL: 'Oil India', GAIL: 'GAIL', PETRONET: 'Petronet LNG' }[s] || s);

// 4) Multiples (nearest half-turn); P/E cross-check on every weekly close with the P/E-based move
const MULT = { base: half(OWN.med * k), bull: half(OWN.med), bear: half(OWN.p25 * k) };
const troughEps = fy => { const pk = Math.max(epsBy[fy - 1], epsBy[fy - 2], epsBy[fy - 3]); return !(epsBy[fy] > 0) || epsBy[fy] < 0.5 * pk; };
const peRows = weekly.map(([d, p]) => ({ d, fy: fyOf(d), m: p / epsBy[fyOf(d)], t: troughEps(fyOf(d)) }));
const peKept = peRows.filter(r => !r.t), PEOWN = { med: pct(peKept.map(r => r.m), 0.5), p25: pct(peKept.map(r => r.m), 0.25), n: peKept.length, all: pct(peRows.map(r => r.m), 0.5) };
const peTroughFy = [...new Set(peRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const kPe = 1 + SENSMV.pe / 100, PEMULT = { base: half(PEOWN.med * kPe), bull: Math.max(half(PEOWN.med * kPe), half(PEOWN.med)), bear: half(PEOWN.p25 * kPe) };
const FM = forwardMedian('CHENNPETRO', M); // house function (every 5th weekly point): reference only

// Valuation outputs, street
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
const ebSep = sep(F.ebitda), epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp));
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), fwdPe = price / F.eps[1];
const netCash26 = A.cash[b] + A.investments[b] - A.borrowings[b];
const CBR_LAND = 334.54, cbrPs = HFT / shares, cbrBearPs = CBR_LAND / shares, commitPs = CB.capitalCommitment / shares;
const ebPerUsd = bld[1].perUsd * bld[1].vol / 10, perUsd = ebPerUsd * (1 - AS.taxRate[1] / 100); // Rs cr of EBITDA / PAT per US$1/bbl (FY28E)

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FROM2, n0, n1, n2, pc, pc1, half, medOf, pct, SA, yr, A26, Q1, b, price, shares, mcap, sep, CB, HFT,
  bld, GB, EPT, GRMH, grmAvg, perUsdM, oiBuilt, cashEx, evRows, evKept, OWN, OWN2, evTroughFy, evByFy, evCoreNow, fwdEvNow, fwdEvSep, fwdEv27,
  SET, EXCL, USED, WIDE, PEERS, P, EVMED5, PEMED5, evMove, peMove, sectorMv, k, SENSMV, shortName, MULT,
  peRows, PEOWN, peTroughFy, kPe, PEMULT, FM, BM, mv, SP, ebSep, epsSep, rating, buyBelow, sellAbove, ST, medTp, trailEps, fwdPe, netCash26, cbrPs, cbrBearPs, commitPs, perUsd, ebPerUsd, SH };
