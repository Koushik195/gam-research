// Force Motors initiation: shared context for the Part B files. Loads the research JSONs and the built model,
// checks the three-line revenue build (vehicles, engines, parts/other) against the model, restates EPS before
// exceptional items and one-off tax credits, and derives the P/E and EV/EBITDA multiples once (house rule,
// PLAYBOOK §4 and §7c, batch practice A18 for material exceptional items). As of 30-Sep-2026 (Q1FY27 basis).
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'FORCEMOT', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'FORCEMOT.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'FORCEMOT', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', POST = '2024-04-01', R12 = '2025-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q);
const yr = fy => SA.find(a => a.fy === fy);
const A26 = yr('FY26'), A25 = yr('FY25'), Q1 = C.q1fy27;
const b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E

// 1) Revenue build (vehicles = units × realisation; engines; parts & other) vs model revenue and volume
const BL = AS.build, bld = [];
{ let u = BL.base.units, real = BL.base.vehicleRev * 1e7 / BL.base.units, eng = BL.base.engineRev, oth = BL.base.otherRev;
  F.years.forEach((y, i) => { u *= 1 + BL.unitGrowth[i] / 100; real *= 1 + BL.realisationGrowth[i] / 100; eng *= 1 + BL.engineGrowth[i] / 100; oth *= 1 + BL.otherGrowth[i] / 100;
    const veh = u * real / 1e7, rev = veh + eng + oth; bld.push({ y, units: u, real, veh, eng, oth, rev, model: F.sales[i], gapPct: (F.sales[i] / rev - 1) * 100 }); }); }
bld.forEach((r, i) => { if (Math.abs(r.gapPct) > 0.5 || Math.abs(F.volume[i] / r.units - 1) > 0.001) throw new Error(`FORCEMOT build check failed ${r.y}: model ${n0(r.model)} vs build ${n0(r.rev)} (${r.gapPct.toFixed(2)}%)`); });
const real26 = BL.base.vehicleRev * 1e7 / BL.base.units, real25 = A25.vehicleRev * 1e7 / A25.units;

// 2) EPS before exceptional items and one-off tax credits (§4 one-offs; batch practice A18). Exceptional items
//    taxed at the statutory rate of the year (old regime 34.944%, new regime 25.168%); FY26 also removes the
//    Rs85.46 cr tax credit from moving to the new regime. Consolidated, attributable ≈ total (NCI Rs0.12 cr).
const T_OLD = 0.34944, T_NEW = 0.25168, SH = A.shares[b];
const EX = {
  FY23: { pat: C.fy23.pat, exc: C.fy23.exceptional, t: T_OLD, taxOneOff: 0 },
  FY25: { pat: C.fy25.pat, exc: C.fy25.exceptional, t: T_OLD, taxOneOff: 0 },
  FY26: { pat: C.fy26.pat, exc: C.fy26.exceptional.total, t: T_NEW, taxOneOff: C.fy26.tax.taxRegimeOneOff },
};
Object.values(EX).forEach(e => { e.exPat = e.pat - e.exc * (1 - e.t) - e.taxOneOff; e.exEps = e.exPat / SH; });
const repEps = {}; const pl = S.tables['profit-loss']; pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) repEps[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
const exEpsBy = { ...repEps }; Object.entries(EX).forEach(([fy, e]) => { exEpsBy[2000 + +fy.slice(2)] = e.exEps; });
F.years.forEach((y, i) => { const k = 2000 + +y.slice(2, 4); exEpsBy[k] = F.eps[i]; repEps[k] = F.eps[i]; });

// 3) Forward P/E history on the house grid (every 5th weekly close, as forwardSeries) with ex-one-off EPS;
//    trough years left out by the house rule (forward EPS a loss or < half the previous three years' high)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const grid = S.charts.price.Price.filter(([d]) => d <= ASOF).filter((_, i) => i % 5 === 0);
const trough = (by, fy) => { const prev = [by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[fy] > 0) || (pk > 0 && by[fy] < 0.5 * pk); };
const seriesOn = (by, from) => grid.filter(([d]) => d >= from).filter(([d]) => !trough(by, fyOf(d))).map(([d, p]) => [d, Math.round(p / by[fyOf(d)] * 10) / 10]);
const exSeries = seriesOn(exEpsBy, FROM), exAllFy = [...new Set(grid.filter(([d]) => d >= FROM).map(([d]) => fyOf(d)))];
const exTrough = exAllFy.filter(fy => trough(exEpsBy, fy)).map(fy => `FY${String(fy).slice(2)}`);
const stats = a => ({ med: pct(a.map(x => x[1]), 0.5), p25: pct(a.map(x => x[1]), 0.25), p75: pct(a.map(x => x[1]), 0.75), n: a.length });
const OWN21 = stats(exSeries); // since Apr-2021: sensitivity only (PLAYBOOK §7c turnarounds)
const FM = forwardMedian('FORCEMOT', M); // house function on reported EPS: sensitivity row
// Turnaround rule (PLAYBOOK §7c, 24-Nov-2026): the own window starts at the structural break, 1-Apr-2024 (first
// date whose trailing full-year EPS before one-offs, FY24 Rs294.5, followed the FY23 loss), paired with the peers'
// move against their own medians over the same window
const postSeries = exSeries.filter(([d]) => d >= POST), OWN = stats(postSeries), POSTMED = OWN.med;
const r12Series = exSeries.filter(([d]) => d >= R12), R12MED = pct(r12Series.map(x => x[1]), 0.5);
const byFyMed = Object.fromEntries([...new Set(exSeries.map(([d]) => fyOf(d)))].map(fy => [`FY${String(fy).slice(2)}`, { med: medOf(exSeries.filter(([d]) => fyOf(d) === fy).map(x => x[1])), eps: exEpsBy[fy], n: exSeries.filter(([d]) => fyOf(d) === fy).length }]));
const fwdNow = price / F.eps[1], trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 4) Sector de-rating: auto-OEM peers' trailing P/E at the 30-Sep close vs five-year medians (PLAYBOOK §7c)
const PEER_SYMS = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = PEER_SYMS.filter(s => !EXCL.includes(s));
const PEERS = peersAsOf([...PEER_SYMS, 'FORCEMOT'], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const peSer = sym => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.pe?.['Price to Earning'] || []);
const medSince = (s, from) => pct(peSer(s).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]), 0.5);
const MEDP = Object.fromEntries(PEER_SYMS.map(s => [s, medSince(s, POST)])), MED12 = Object.fromEntries(PEER_SYMS.map(s => [s, medSince(s, R12)]));
const MED5 = Object.fromEntries(PEER_SYMS.map(s => [s, pct(peSer(s).filter(([d, x]) => d <= ASOF && d >= '2021-09-30' && x > 0).map(x => x[1]), 0.5)]));
const moveVs = MED => Object.fromEntries(PEER_SYMS.map(s => [s, P[s]?.pe && MED[s] ? (P[s].pe / MED[s] - 1) * 100 : null]));
const derate = moveVs(MEDP), derate5 = moveVs(MED5), derate12 = moveVs(MED12); // derate = same window as Force's own (base)
const sectorDr = medOf(USED.map(s => derate[s])), sectorDrAll = medOf(PEER_SYMS.map(s => derate[s])), k = 1 + sectorDr / 100;
const sectorDr5 = medOf(USED.map(s => derate5[s])), k5 = 1 + sectorDr5 / 100, sector12 = medOf(USED.map(s => derate12[s])), k12 = 1 + sector12 / 100;
const shortName = s => ({ MARUTI: 'Maruti Suzuki', 'M&M': 'Mahindra & Mahindra', 'BAJAJ-AUTO': 'Bajaj Auto', EICHERMOT: 'Eicher Motors', HEROMOTOCO: 'Hero MotoCorp', TVSMOTOR: 'TVS Motor', ASHOKLEY: 'Ashok Leyland', ESCORTS: 'Escorts Kubota', FORCEMOT: 'Force Motors' }[s] || s);

// 5) Multiples (derived, nearest half-turn): base = own ex-one-off median since the break × same-window sector move; bull = no sector move;
//    bear = own 25th percentile × sector move. Sensitivities are shown, never used for the target (§7c).
const MULT = { base: half(OWN.med * k), bull: half(OWN.med), bear: half(OWN.p25 * k) };
const SENS = { since2021: half(OWN21.med * k5), reported: half(FM.median * k5), r12: half(R12MED * k12) };
// EV/EBITDA cross-check: own trailing EV/EBITDA (Screener; EBITDA incl. other income, excl. exceptional) since
// the break (Apr-2024), leaving out trough dates (trailing EBITDA below half its previous three-year high), × sector move,
// restated from the trailing EBITDA basis at 30-Sep to Sep-28E EBITDA
const EVS = S.charts.evEbitda['EV Multiple'].filter(([d, x]) => d >= POST && d <= ASOF && x > 0), EBS = S.charts.evEbitda.EBITDA.filter(([d]) => d <= ASOF);
const ebAt = d => { let v = null; for (const [x, e] of EBS) { if (x <= d) v = e; else break; } return v; };
const evTrough = d => { const e = ebAt(d), lo = new Date(d); lo.setFullYear(lo.getFullYear() - 3); const pk = Math.max(...EBS.filter(([x]) => x >= lo.toISOString().slice(0, 10) && x < d).map(x => x[1])); return !(e > 0) || e < 0.5 * pk; };
const evKept = EVS.filter(([d]) => !evTrough(d)), evDropped = EVS.length - evKept.length, evFirst = evKept[0]?.[0];
const evMed = pct(evKept.map(x => x[1]), 0.5), evP25 = pct(evKept.map(x => x[1]), 0.25);
const ttmEbitdaS = ebAt(ASOF), ebitdaSep28 = sep(F.ebitda), rest = ttmEbitdaS / ebitdaSep28;
const evMULT = { base: half(evMed * k * rest), bull: half(evMed * rest), bear: half(evP25 * k * rest) };

const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const treas26 = A.cash[b] + A.investments[b] + AS.otherTreasury.base;

// Street as it stood on 30-Sep-2026 (fundamental targets only; the IDBI technical pick is shown, not counted)
const ST = D.street.brokers, FUND = ST.filter(s => !s.technical && s.tp);
const medTp = medOf(FUND.map(s => s.tp)), streetPe = medTp / epsSep.base;

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, POST, R12, n0, n1, pc, pc1, half, medOf, pct, SA, SQ, QL, yr, A26, A25, Q1, b, price, shares, mcap, sep,
  bld, real26, real25, EX, exEpsBy, repEps, exSeries, postSeries, exTrough, OWN, OWN21, FM, POSTMED, R12MED, byFyMed, fwdNow, trailEps, trailPe, fyOf,
  PEER_SYMS, EXCL, USED, PEERS, P, MED5, MEDP, derate, derate5, sectorDr, sectorDrAll, k, sectorDr5, k5, sector12, k12, shortName, MULT, SENS,
  evMed, evP25, evKept, evDropped, evFirst, ttmEbitdaS, ebitdaSep28, rest, evMULT, BM, mv, epsSep, rating, buyBelow, sellAbove, treas26, ST, FUND, medTp, streetPe };
