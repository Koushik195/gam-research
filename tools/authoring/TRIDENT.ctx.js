// Trident initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
// TEXTILE PEER SET: fixed at the top of ALOKINDS.ctx.js (16-Dec-2026): KPRMILL, WELSPUNLIV, VTL, TRIDENT, ARVIND, FILATEX;
//   RSWM and INDORAMA outside it (loss years); PAGEIND sensitivity only. This report excludes Trident itself and, as
//   KPRMILL.ctx.js does on P/E and EV/EBITDA, WELSPUNLIV as trough-distorted (FY26 EPS below half of FY24's; trailing
//   EV/EBITDA 2.1x its five-year median). Base = KPRMILL, VTL, ARVIND, FILATEX. Sensitivity rows: with Welspun Living;
//   with Page; with RSWM and Indo Rama; the home-textile sub-set (WELSPUNLIV, ICIL = Indo Count, HIMATSEIDE).
// METHOD: EV/EBITDA on Sep-28E. Two brokers cover the stock: MOFSL (21-Jul-2026, 12x FY28E EV/EBITDA) and JM Financial
//   (25-May-2026, 28x FY28E P/E). With the two split we take the later note's method, which is also the street's method
//   for the closest covered peer (Welspun Living); P/E is the cross-check.
//   Multiple = own one-year-forward EV/EBITDA median since Apr-2021 (trough years out under the PLAYBOOK §4 rule applied
//   to EBITDA: none qualifies) × the textile set's EV/EBITDA move vs five-year medians, nearest half-turn.
// EV on each weekly close = price × 509.5956 cr shares (unchanged through the window) + net debt on Screener's basis
//   (borrowings incl. leases − cash − investments, latest published 31-March balance sheet, switching on 30 May; the
//   Rs258 cr TGCL associate stake bought in Sep-2025 is inside investments at book from Mar-2026). No minorities.
//   Forward EBITDA = the next full year's operating profit before other income (Screener; our FY27E / FY28E for recent dates).
// REGIME BREAK (1-Dec rule; flagged in the report): the forward multiple was 17-23x for dates to Mar-2025 (the shareholder
//   count rose from 5.5 lakh to 21 lakh in FY21-FY22 and the price reached Rs60) and has been 11-15x since. We publish on
//   the rule (since Apr-2021) and show the since-Apr-2024 and last-12-month windows, each with the peers' move over the
//   same window, as flagged sensitivity rows. They give a far lower value.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const { buildOf } = require('./TRIDENT.val');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TRIDENT', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const rawOf = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TRIDENT.json'), 'utf8'));
const S = rawOf('TRIDENT');
const CL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', L12 = '2025-10-01', L30 = '2024-04-01';
const SH = C.shares.outstanding;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, yr = fy => SA.find(a => a.fy === fy), QS = SG.quarterly, Q1 = QS[QS.length - 1], Q1Y = QS[QS.length - 5];
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E

// 1) Segment build vs the model
const LB = AS.lineBuild, B0 = buildOf(LB);
const bld = F.years.map((y, i) => ({ y, ...B0[i], mRev: F.sales[i], ebitda: F.ebitda[i], margin: F.ebitdaMargin[i] }));
bld.forEach(r => { if (Math.abs(r.mRev / r.rev - 1) > 0.005) throw new Error(`TRIDENT build check failed ${r.y}: model revenue ${n0(r.mRev)} vs build ${n0(r.rev)}`); });

// 2) Own one-year-forward EV/EBITDA since Apr-2021 (every weekly close + the 30-Sep close), trough years left out
const pl = S.tables['profit-loss'], bsT = S.tables['balance-sheet'], sbs = S.schedules['balance-sheet'];
const opBy = {}, ndBy = {}, epsBy = {}, ND = {}, NDY = ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) { opBy[+p.slice(-4)] = pl.rows['Operating Profit'][i]; epsBy[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; } });
NDY.forEach(f => { const y = 2000 + +f.slice(2), p = `Mar ${y}`, i = bsT.periods.indexOf(p); ND[f] = bsT.rows.Borrowings[i] - sbs['Other Assets']['Cash Equivalents'][p] - bsT.rows.Investments[i]; ndBy[y] = { nd: ND[f] }; });
F.years.forEach((y, i) => { opBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const bsAt = d => ndBy[d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1];
const troughOf = by => fy => { const pk = Math.max(by[fy - 1], by[fy - 2], by[fy - 3]); return !(by[fy] > 0) || by[fy] < 0.5 * pk; };
const troughEb = troughOf(opBy), troughEps = troughOf(epsBy);
const ratioToPeak = (fy, by = opBy) => by[fy] / Math.max(by[fy - 1], by[fy - 2], by[fy - 3]);
const weekly = S.charts.price.Price.filter(([d]) => d >= FROM && d < ASOF).concat([[ASOF, CL.TRIDENT]]);
const evRows = weekly.map(([d, p]) => { const q = bsAt(d), fy = fyOf(d), ev = p * SH + q.nd; return { d, fy, p, ev, m: ev / opBy[fy], t: troughEb(fy) }; });
const evKept = evRows.filter(r => !r.t), evVals = evKept.map(r => r.m);
const OWN = { med: pct(evVals, 0.5), p25: pct(evVals, 0.25), p75: pct(evVals, 0.75), n: evKept.length, all: pct(evRows.map(r => r.m), 0.5) };
const winMed = (from, rows = evKept) => pct(rows.filter(r => r.d >= from).map(r => r.m), 0.5);
const OWN_12M = winMed(L12), OWN_30M = winMed(L30);
const evTroughFy = [...new Set(evRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const evByFy = Object.fromEntries([...new Set(evRows.map(r => r.fy))].map(fy => [`FY${String(fy).slice(2)}`, { med: medOf(evRows.filter(r => r.fy === fy).map(r => r.m)), px: medOf(evRows.filter(r => r.fy === fy).map(r => r.p)), eb: opBy[fy], n: evRows.filter(r => r.fy === fy).length, trough: troughEb(fy), toPeak: ratioToPeak(fy) }]));
const evNow = evRows[evRows.length - 1];
const nd26 = ND.FY26, NCI = 0;
const evCoreNow = mcap + nd26;
const fwdEvNow = evCoreNow / F.ebitda[1], fwdEv27 = evCoreNow / F.ebitda[0], fwdEvSep = evCoreNow / sep(F.ebitda);

// 3) Sector move (EV/EBITDA and P/E) vs five-year medians, at the 30-Sep-2026 close
const USED = D.peers.set, EXCL = Object.keys(D.peers.excluded), OUT = Object.keys(D.peers.outsideSet), HT = D.peers.homeTextileSubset.set;
const ALL = [...new Set(['TRIDENT', ...USED, ...EXCL, ...OUT, 'PAGEIND', ...HT])];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, k) => rawOf(sym).charts?.[ch]?.[k] || [];
const medFrom = (sym, ch, k, from) => { const v = ser(sym, ch, k).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]); return v.length ? medOf(v) : null; };
const mvMap = (cur, ch, k, from) => Object.fromEntries(ALL.map(s => { const m = medFrom(s, ch, k, from); return [s, P[s]?.[cur] && m ? (P[s][cur] / m - 1) * 100 : null]; }));
const EVMED5 = Object.fromEntries(ALL.map(s => [s, medFrom(s, 'evEbitda', 'EV Multiple', FIVE)]));
const PEMED5 = Object.fromEntries(ALL.map(s => [s, medFrom(s, 'pe', 'Price to Earning', FIVE)]));
const evMove = mvMap('evEbitda', 'evEbitda', 'EV Multiple', FIVE), peMove = mvMap('pe', 'pe', 'Price to Earning', FIVE);
const evMove12 = mvMap('evEbitda', 'evEbitda', 'EV Multiple', L12), evMove30 = mvMap('evEbitda', 'evEbitda', 'EV Multiple', L30);
const mvOf = (list, mv = evMove) => medOf(list.map(s => mv[s]).filter(v => v != null));
const sectorMv = mvOf(USED), k = 1 + sectorMv / 100;
const SENSMV = { ht: mvOf(HT), withWel: mvOf([...USED, ...EXCL]), withPage: mvOf([...USED, 'PAGEIND']), all7: mvOf([...USED, ...EXCL, ...OUT]), pe: mvOf(USED, peMove), m12: mvOf(USED, evMove12), m30: mvOf(USED, evMove30) };
const shortName = s => ({ KPRMILL: 'KPR Mill', WELSPUNLIV: 'Welspun Living', VTL: 'Vardhman Textiles', TRIDENT: 'Trident', ARVIND: 'Arvind', FILATEX: 'Filatex India', RSWM: 'RSWM', INDORAMA: 'Indo Rama Synthetics', PAGEIND: 'Page Industries', ICIL: 'Indo Count', HIMATSEIDE: 'Himatsingka Seide' }[s] || s);

// 4) Multiples (nearest half-turn); P/E cross-check with the P/E move
const RAWMULT = OWN.med * k;
const MULT = { base: half(RAWMULT), bull: Math.max(half(RAWMULT), half(OWN.med)), bear: half(OWN.p25 * k) };
const peRows = weekly.map(([d, p]) => ({ d, fy: fyOf(d), m: p / epsBy[fyOf(d)], t: troughEps(fyOf(d)) }));
const peKept = peRows.filter(r => !r.t), PEOWN = { med: pct(peKept.map(r => r.m), 0.5), p25: pct(peKept.map(r => r.m), 0.25), n: peKept.length, all: pct(peRows.map(r => r.m), 0.5) };
const peTroughFy = [...new Set(peRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const kPe = 1 + SENSMV.pe / 100, PEMULT = { base: half(PEOWN.med * kPe), bull: Math.max(half(PEOWN.med * kPe), half(PEOWN.med)), bear: half(PEOWN.p25 * kPe) };
const FM = forwardMedian('TRIDENT', M); // house function on Screener's reported EPS: reference

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, L12, L30, SH, n0, n1, n2, pc, pc1, half, medOf, pct, SA, yr, QS, Q1, Q1Y, price, shares, mcap, sep,
  LB, bld, ND, NDY, opBy, epsBy, evRows, evKept, OWN, OWN_12M, OWN_30M, evTroughFy, evByFy, evNow, nd26, NCI, evCoreNow, fwdEvNow, fwdEv27, fwdEvSep, ratioToPeak,
  USED, EXCL, OUT, HT, ALL, PEERS, P, EVMED5, PEMED5, evMove, peMove, evMove12, evMove30, sectorMv, k, SENSMV, shortName, RAWMULT, MULT, peRows, PEOWN, peTroughFy, kPe, PEMULT, FM, buyAt, sellAt, ratingFor };
Object.assign(module.exports, require('./TRIDENT.ctx2')(module.exports));
