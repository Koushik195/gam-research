// Escorts Kubota (ESCORTS) initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
// Loads the research JSONs and the built model, checks the four-line revenue build (tractors = units x realisation;
// non-tractor agri; construction equipment; other) against the model, restates EPS before one-offs on the company's
// share basis, and derives the P/E and EV/EBITDA multiples once (PLAYBOOK §4, §7c; A18 one-off practice).
// Year end: March throughout the window (no label/period patch). AUTO-OEM PEER SET (matches HYUNDAI/EICHERMOT/
// FORCEMOT/TMCV/ASHOKLEY): MARUTI, M&M, EICHERMOT, HEROMOTOCO, TVSMOTOR, ASHOKLEY; BAJAJ-AUTO excluded (KTM
// consolidation gain), ESCORTS itself excluded. Tractor sub-set (M&M) = sensitivity row.
// Per-share basis: Screener's FY21-FY23 EPS divides by all issued shares incl. the 2.14 cr welfare-trust treasury
// shares (cancelled in FY24); the company's reported basic EPS excludes them. We use the company's EPS before one-offs
// (railway-sale gain, land gain, Labour Code charge, Tadano JV loss, FY25 tax one-offs).
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ESCORTS', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const scr = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ESCORTS.json'), 'utf8'));
const S = scr('ESCORTS');
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const T26 = C.fy26.treasury;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), yr = fy => SA.find(a => a.fy === fy);
const A26 = yr('FY26'), A25 = yr('FY25'), Q1 = C.q1fy27, b = A.labels.length - 1;
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E

// 1) Four-line revenue build vs model revenue and volume
const BL = AS.build, bld = [];
{ let u = BL.base.units, tr = BL.base.tractorRev, nt = BL.base.nonTractorRev, ce = BL.base.ceRev, ot = BL.base.otherRev;
  F.years.forEach((y, i) => { u *= 1 + BL.unitGrowth[i] / 100; tr *= (1 + BL.unitGrowth[i] / 100) * (1 + BL.realisationGrowth[i] / 100); nt *= 1 + BL.nonTractorGrowth[i] / 100; ce *= 1 + BL.ceGrowth[i] / 100; ot *= 1 + BL.otherGrowth[i] / 100;
    const rev = tr + nt + ce + ot; bld.push({ y, units: u, tr, nt, ce, ot, rev, real: tr * 1e7 / u, model: F.sales[i], gapPct: (F.sales[i] / rev - 1) * 100 }); }); }
bld.forEach((r, i) => { if (Math.abs(r.gapPct) > 0.5 || Math.abs(F.volume[i] / r.units - 1) > 0.001) throw new Error(`ESCORTS build check failed ${r.y}: model ${n0(r.model)} vs build ${n0(r.rev)} (${r.gapPct.toFixed(2)}%)`); });
const real26 = BL.base.tractorRev * 1e7 / BL.base.units;

// 2) EPS before one-offs, company share basis (company.json epsHistory)
const EH = C.epsHistory.rows.map(r => ({ ...r, exPat: r.pat - r.oneOffsAT, exEps: (r.pat - r.oneOffsAT) / r.shares }));
const eh = fy => EH.find(r => r.fy === fy);
const exEpsBy = {}, coEps = {}, scrEps = {};
EH.forEach(r => { const k = 2000 + +r.fy.slice(2); exEpsBy[k] = r.exEps; coEps[k] = r.eps; });
const pl = S.tables['profit-loss']; pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) scrEps[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
[2019, 2020].forEach(k => { exEpsBy[k] = scrEps[k]; coEps[k] = scrEps[k]; }); // only for the trough test of FY22-23 (lower than FY21 either way)
F.years.forEach((y, i) => { const k = 2000 + +y.slice(2, 4); exEpsBy[k] = F.eps[i]; coEps[k] = F.eps[i]; scrEps[k] = F.eps[i]; });

// 3) Forward P/E on the house grid (every 5th weekly close, as forwardSeries); trough years left out
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const grid = S.charts.price.Price.filter(([d]) => d <= ASOF).filter((_, i) => i % 5 === 0);
const trough = (by, fy) => { const prev = [by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[fy] > 0) || (pk > 0 && by[fy] < 0.5 * pk); };
const seriesOn = (by, from) => grid.filter(([d]) => d >= from).filter(([d]) => !trough(by, fyOf(d))).map(([d, p]) => [d, Math.round(p / by[fyOf(d)] * 10) / 10]);
const stats = a => ({ med: pct(a.map(x => x[1]), 0.5), p25: pct(a.map(x => x[1]), 0.25), p75: pct(a.map(x => x[1]), 0.75), min: Math.min(...a.map(x => x[1])), max: Math.max(...a.map(x => x[1])), n: a.length });
const exSeries = seriesOn(exEpsBy, FROM), coSeries = seriesOn(coEps, FROM);
const exTrough = [...new Set(grid.filter(([d]) => d >= FROM).map(([d]) => fyOf(d)))].filter(fy => trough(exEpsBy, fy)).map(fy => `FY${String(fy).slice(2)}`);
const OWN = stats(exSeries), OWNCO = stats(coSeries);
const FM = forwardMedian('ESCORTS', M); // house function on Screener EPS (trust shares in the count): sensitivity
const byFyMed = [...new Set(exSeries.map(([d]) => fyOf(d)))].map(fy => ({ fy: `FY${String(fy).slice(2)}${fy >= 2027 ? 'E' : ''}`, med: medOf(exSeries.filter(([d]) => fyOf(d) === fy).map(x => x[1])), eps: exEpsBy[fy], n: exSeries.filter(([d]) => fyOf(d) === fy).length }));
const fwdNow = price / F.eps[1], fwd27 = price / F.eps[0];
const trailEpsRep = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPeRep = price / trailEpsRep;
const trailExEps = (eh('FY26').exPat - C.fy26.discontinued.opsPat + Q1.pat - Q1.patLYexExc) / eh('FY26').shares; // TTM to Jun-26: FY26 ex one-offs and railway ops, + Q1FY27 - Q1FY26 (ex exceptional)
const trailExPe = price / trailExEps;

// 4) Sector move: peers' trailing P/E at the 30-Sep close vs five-year medians (PLAYBOOK §7c)
const PEER_SYMS = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = PEER_SYMS.filter(s => !EXCL.includes(s)), TRAC = D.peers.tractorSubset;
const PEERS = peersAsOf([...PEER_SYMS, 'ESCORTS'], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const peSer = s => scr(s).charts?.pe?.['Price to Earning'] || [];
const medSince = (s, from) => pct(peSer(s).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]), 0.5);
const MED5 = Object.fromEntries([...PEER_SYMS, 'ESCORTS'].map(s => [s, medSince(s, FIVE)]));
const derate5 = Object.fromEntries([...PEER_SYMS, 'ESCORTS'].map(s => [s, P[s]?.pe && MED5[s] ? (P[s].pe / MED5[s] - 1) * 100 : null]));
const sectorDr = medOf(USED.map(s => derate5[s])), sectorDrAll = medOf(PEER_SYMS.map(s => derate5[s])), k = 1 + sectorDr / 100;
const tracDr = medOf(TRAC.map(s => derate5[s])), kTrac = 1 + tracDr / 100, kAll = 1 + sectorDrAll / 100;
const shortName = s => ({ MARUTI: 'Maruti Suzuki', 'M&M': 'Mahindra & Mahindra', 'BAJAJ-AUTO': 'Bajaj Auto', EICHERMOT: 'Eicher Motors', HEROMOTOCO: 'Hero MotoCorp', TVSMOTOR: 'TVS Motor', ASHOKLEY: 'Ashok Leyland', ESCORTS: 'Escorts Kubota', FORCEMOT: 'Force Motors', HYUNDAI: 'Hyundai Motor India' }[s] || s);

// 5) Multiples (nearest half-turn): base = own median (EPS before one-offs) x sector move; bull = no move; bear = 25th pct x move
const MULT = { base: half(OWN.med * k), bull: half(OWN.med), bear: half(OWN.p25 * k) };
const SENS = { company: half(OWNCO.med * k), screener: half(FM.median * k), tractor: half(OWN.med * kTrac), all: half(OWN.med * kAll) };
// EV/EBITDA cross-check: own one-year-forward EV/EBITDA on the same grid since Apr-2021. EV per share = price less
// Screener treasury (cash + investments - borrowings) at the last March year-end published by then (results by end-May)
// per company-basis share; forward = next full year's EBITDA (Screener actuals, our FY27E-FY28E). Screener's own EV
// series counts the ~Rs8,000 cr of treasury investments as part of EV, so it is not used. x sector move; Sep-28E EBITDA.
const shBy = {}; EH.forEach(r => { shBy[2000 + +r.fy.slice(2)] = r.shares; }); F.years.forEach((y, i) => { shBy[2000 + +y.slice(2, 4)] = shares; });
const ebBy = {}, trBy = {}; A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; trBy[y] = (A.cash[i] || 0) + (A.investments[i] || 0) - (A.borrowings[i] || 0); });
F.years.forEach((l, i) => { ebBy[2000 + +l.slice(2, 4)] = F.ebitda[i]; });
const trAt = d => { const y = +d.slice(0, 4); return trBy[d >= `${y}-05-31` ? y : y - 1]; };
const shAt = d => { const y = +d.slice(0, 4); return shBy[d >= `${y}-05-31` ? y : y - 1] || shares; };
const evSeries = grid.filter(([d]) => d >= FROM).map(([d, p]) => [d, Math.round((p * shAt(d) - trAt(d)) / ebBy[fyOf(d)] * 10) / 10]);
const evKept = evSeries.filter(([, x]) => x > 0), evDropped = evSeries.length - evKept.length;
const evMed = pct(evKept.map(x => x[1]), 0.5), evP25 = pct(evKept.map(x => x[1]), 0.25), evNowS = (mcap - (F.treasury[0] + T26.net) / 2) / F.ebitda[1];
const ebitdaSep28 = sep(F.ebitda), rest = 1;
const evMULT = { base: half(evMed * k), bull: half(evMed), bear: half(evP25 * k) };
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const netCashSh = T26.net / shares, cashPctMcap = T26.net / mcap * 100;
const exPeCash = (price - netCashSh) / (F.eps[1] - F.otherIncome[1] * (1 - AS.taxRate[1] / 100) / shares); // FY28E P/E of the business ex cash

// Street as it stood on 30-Sep-2026
const ST = D.street.brokers, POSTQ1 = ST.filter(s => s.postQ1), medTp = medOf(POSTQ1.map(s => s.tp)), medTpAll = medOf(ST.map(s => s.tp));
const peSt = ST.filter(s => s.metric === 'P/E').map(s => parseFloat(s.multiple)), medStreetPe = medOf(peSt);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, n0, n1, pc, pc1, half, medOf, pct, SA, SQ, QL, yr, A26, A25, Q1, b, price, shares, mcap, sep,
  bld, real26, EH, eh, exEpsBy, coEps, scrEps, exSeries, coSeries, exTrough, OWN, OWNCO, FM, byFyMed, fwdNow, fwd27, trailEpsRep, trailPeRep, trailExEps, trailExPe, fyOf,
  PEER_SYMS, EXCL, USED, TRAC, PEERS, P, MED5, derate5, sectorDr, sectorDrAll, k, tracDr, kTrac, kAll, shortName, MULT, SENS,
  evMed, evP25, evNowS, evKept, evDropped, evSeries, ebitdaSep28, rest, evMULT, BM, mv, epsSep, rating, buyBelow, sellAbove, T26, netCashSh, cashPctMcap, exPeCash,
  ST, POSTQ1, medTp, medTpAll, peSt, medStreetPe };
