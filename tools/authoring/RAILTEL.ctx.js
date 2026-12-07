// RailTel initiation: shared context for the Part B files. Loads the research JSONs and the built model, checks the segment
// build and the other-income build, and derives the P/E (primary) and EV/EBITDA (cross-check) multiples once
// (PLAYBOOK §4 and §7c). As of 30-Sep-2026 (Q1FY27 basis). Standalone accounts (Screener's consolidated page is stale).
// PEER SET (B49): base = railway PSUs on P/E (RITES, CONCOR, IRCON, RVNL; IRCTC excluded: Screener's P/E series is negative
// before May-2024, so no five-year median). Sensitivity = the published telecom set (BHARTIARTL.ctx.js: BHARTIARTL, INDUSTOWER,
// TATACOMM; IDEA excluded, BHARTIHEXA too new) on P/E and on EV/EBITDA, the two sets combined, and sub-sets.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'RAILTEL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'RAILTEL.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'RAILTEL', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, SQ = SG.quarterly, yr = fy => SA.find(a => a.fy === fy), q = k => SQ.find(x => x.q === k);
const A26 = yr('FY26'), A25 = yr('FY25'), Q1 = C.q1fy27, T = C.treasuryMar26;
const b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E

// 1) Segment build: model revenue and EBITDA equal the segments less the unallocated line
const seg = F.seg, KEYS = Object.keys(seg);
F.years.forEach((y, i) => { const rev = KEYS.reduce((t, k) => t + seg[k].revenue[i], 0), e = KEYS.reduce((t, k) => t + seg[k].adjEbitda[i], 0) - AS.unallocated[i];
  if (Math.abs(rev - F.sales[i]) > 1 || Math.abs(e - F.ebitda[i]) > 1) throw new Error(`RAILTEL segment check failed ${y}`); });
SA.forEach(a => { if (Math.abs(a.segRev - a.sales) > 1.5) throw new Error(`RAILTEL segment history ${a.fy} does not sum to revenue`); });
const telShare = i => seg.tel.adjEbitda[i] / (seg.tel.adjEbitda[i] + seg.proj.adjEbitda[i]) * 100;

// 2) Other income: treasury yield on opening net treasury + non-treasury items (misc income less ECL); FY27E vs FY26 and TTM
const tre0 = (A.cash[b] || 0) + (A.investments[b] || 0) + AS.otherTreasury.base - A.borrowings[b];
const OIS = S.schedules['profit-loss']['Other Income'], QOI = S.schedules.quarters['Other Income'];
const TTMQ = ['Sep 2025', 'Dec 2025', 'Mar 2026', 'Jun 2026'];
const ttmOI = TTMQ.reduce((t, k) => t + QOI['Other income normal'][k] + QOI['Exceptional items'][k], 0), oi26 = C.fy26.otherIncome - C.fy26.ecl;
if (Math.abs(F.otherIncome[0] - ttmOI) > 6) throw new Error(`RAILTEL other-income check: FY27E ${n1(F.otherIncome[0])} vs TTM ${n1(ttmOI)}`);

// 3) Own forward P/E (house function), Apr-2021 to the as-of date (listed Feb-2021). Trough rule: none of FY23-FY27E is a trough.
const FM = forwardMedian('RAILTEL', M);
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const medFrom = from => medI(FM.series.filter(x => x[0] >= from).map(x => x[1]));
const p25 = pct(FM.series.map(x => x[1]), 0.25), p75 = pct(FM.series.map(x => x[1]), 0.75);
const byFy = {}; FM.series.forEach(([d, v]) => (byFy[d.slice(0, 4)] ||= []).push(v));
const BREAK = '2023-07-01', L12 = '2025-10-01'; // PSU re-rating from mid-2023 (regime break, 1-Dec decision: sensitivity only)
const postMed = medFrom(BREAK), l12Med = medFrom(L12), preMed = medI(FM.series.filter(x => x[0] < BREAK).map(x => x[1]));
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps);
const WIN0 = '2021-09-30'; // five-year window for the peers' medians

// 4) Sector moves (PLAYBOOK §7c): each peer's multiple at the 30-Sep close vs its own median over the window (sector-factor.js method)
const RAIL = D.peers.set, TEL = D.peers.telecom, ALL = [...RAIL, ...TEL], SHOW = ['RAILTEL', ...RAIL, 'IRCTC', ...TEL, 'BHARTIHEXA'];
const PEERS = peersAsOf(SHOW, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const SER = { pe: ['pe', 'Price to Earning', 'pe'], ev: ['evEbitda', 'EV Multiple', 'evEbitda'] };
const raw = {}; const scr = s => (raw[s] ||= JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8')));
const medPeer = (s, from, m = 'pe') => medI((scr(s).charts?.[SER[m][0]]?.[SER[m][1]] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const firstPos = (s, m = 'pe') => ((scr(s).charts?.[SER[m][0]]?.[SER[m][1]] || []).find(([d, x]) => d >= WIN0 && x > 0) || [])[0];
const mv1 = (s, from, m = 'pe') => { const md = medPeer(s, from, m), cur = P[s]?.[SER[m][2]]; return md && cur ? (cur / +md.toFixed(1) - 1) * 100 : null; };
const moves = (set, from, m = 'pe') => Object.fromEntries(set.map(s => [s, mv1(s, from, m)]));
const MED5 = Object.fromEntries(SHOW.map(s => [s, medPeer(s, WIN0)])), dr5 = moves(SHOW, WIN0), ev5 = moves(SHOW, WIN0, 'ev');
const setMove = (set, dr) => medI(set.map(s => dr[s]).filter(v => v != null));
const MV = { rail: setMove(RAIL, dr5), tel: setMove(TEL, dr5), telEv: setMove(TEL, ev5), all: setMove(ALL, dr5), core: setMove(['RITES', 'CONCOR'], dr5), withIrctc: setMove([...RAIL, 'IRCTC'], { ...dr5, IRCTC: mv1('IRCTC', '2024-05-31') }) };
MV.railPost = setMove(RAIL, moves(RAIL, BREAK)); MV.railL12 = setMove(RAIL, moves(RAIL, L12));
const kBase = 1 + MV.rail / 100;
const shortName = s => ({ RAILTEL: 'RailTel', RITES: 'RITES', CONCOR: 'Container Corp', IRCON: 'Ircon', RVNL: 'Rail Vikas Nigam', IRCTC: 'IRCTC', BHARTIARTL: 'Bharti Airtel', INDUSTOWER: 'Indus Towers', TATACOMM: 'Tata Communications', BHARTIHEXA: 'Bharti Hexacom' }[s] || s);

// 5) Multiples (nearest half-turn). Base: own median × railway-PSU move. Bull: own median since the mid-2023 re-rating, no move
// (the re-rated range holds). Bear: own 25th percentile × move.
const MULT = { base: half(FM.median * kBase), bull: half(postMed), bear: half(p25 * kBase) };
const epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const at = m => Math.round(m * epsSep.base / 5) * 5;
const SENS = { none: half(FM.median), tel: half(FM.median * (1 + MV.tel / 100)), telEv: half(FM.median * (1 + MV.telEv / 100)), all: half(FM.median * (1 + MV.all / 100)), core: half(FM.median * (1 + MV.core / 100)),
  withIrctc: half(FM.median * (1 + MV.withIrctc / 100)), post: half(postMed * (1 + MV.railPost / 100)), l12: half(l12Med * (1 + MV.railL12 / 100)), street: 20 };

// 6) EV/EBITDA cross-check: own forward EV/EBITDA (price × shares − net treasury at the last March, ÷ next-year EBITDA)
const cashSch = S.schedules['balance-sheet']['Other Assets']['Cash Equivalents'], ebitdaBy = {}, ncBy = {};
A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebitdaBy[y] = A.ebitda[i]; ncBy[y] = (cashSch[`Mar ${y}`] ?? A.cash[i] ?? 0) + (A.investments[i] || 0) - (A.borrowings[i] || 0); });
F.years.forEach((y, i) => (ebitdaBy[2000 + +y.slice(2, 4)] = F.ebitda[i]));
const pxW = S.charts.price.Price.filter(([d]) => d <= ASOF).filter((_, i) => i % 5 === 0);
const evS = pxW.filter(([d]) => d >= '2021-04-01').map(([d, p]) => { const f = fyOf(d); return [d, Math.round((p * shares - ncBy[f - 2]) / ebitdaBy[f] * 10) / 10]; }).filter(x => x[1] > 0);
const evMed = medI(evS.map(x => x[1])), evP25 = pct(evS.map(x => x[1]), 0.25);
const evPost = medI(evS.filter(x => x[0] >= BREAK).map(x => x[1]));
const evMULT = { base: half(evMed * kBase), bull: half(evPost), bear: half(evP25 * kBase) };

const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const ST = D.street.brokers, medTp = medI(ST.map(s => s.tp)), isec = ST[0];
const epsH = { FY23: 5.87, FY24: 7.67, FY25: 9.34, FY26: 10.79 };
const epsCagrHist = (Math.pow(epsH.FY26 / epsH.FY23, 1 / 3) - 1) * 100, epsCagrFwd = (Math.pow(F.eps[2] / epsH.FY26, 1 / 3) - 1) * 100;
const dy = 3.25 / price * 100;

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, n0, n1, pc, pc1, half, medI, pct, SA, SQ, yr, q, A26, A25, Q1, T, b, price, shares, mcap, sep,
  seg, KEYS, telShare, tre0, ttmOI, oi26, FM, fyOf, p25, p75, byFy, BREAK, L12, postMed, l12Med, preMed, fwdNow, sepNow, WIN0,
  RAIL, TEL, ALL, PEERS, P, MED5, dr5, ev5, MV, kBase, shortName, firstPos, MULT, epsSep, at, SENS, evS, evMed, evP25, evPost, evMULT, BM, mv, rating, buyBelow, sellAbove, ST, medTp, isec, epsH, epsCagrHist, epsCagrFwd, dy };

if (require.main === module) {
  console.log('tre0', n0(tre0), 'OI', F.otherIncome, 'ttm', n1(ttmOI), 'FY26 net', n1(oi26));
  console.log('FM', FM.median, FM.medianAll, FM.troughYears, 'n', FM.series.length, 'p25', p25, 'p75', p75, 'pre', preMed, 'post', postMed, 'l12', l12Med);
  console.log('byYear', Object.entries(byFy).map(([f, v]) => `${f}:${n1(medI(v))}`).join(' '));
  console.log('dr5', Object.entries(dr5).map(([s, v]) => `${s} ${v == null ? '-' : n1(v)}`).join(', '));
  console.log('ev5', Object.entries(ev5).map(([s, v]) => `${s} ${v == null ? '-' : n1(v)}`).join(', '));
  console.log('MV', JSON.stringify(Object.fromEntries(Object.entries(MV).map(([k, v]) => [k, +n1(v)]))));
  console.log('MULT', MULT, 'SENS', SENS, 'ev', evMed, evP25, evMULT, 'epsSep', epsSep, 'tp', V.tp, n1(V.upside), rating, 'sepNow', n1(sepNow), 'telShare', telShare(0));
}
