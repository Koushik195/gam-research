// Ashok Leyland (ASHOKLEY) initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
// The engine models the STANDALONE company (Screener standalone; the street's basis). Subsidiaries sit in its treasury at
// cost; the sum of the parts here adds Hinduja Leyland Finance (HLF) at its listed-proxy value, deducts the Switch UK
// (Optare) debt that Ashok Leyland guarantees and is repaying, and the remaining OHM start-up losses (PLAYBOOK §7c).
// AUTO-OEM PEER SET (matches TMCV.ctx.js, 05-Dec-2026): MARUTI, M&M, EICHERMOT, HEROMOTOCO, TVSMOTOR (BAJAJ-AUTO and
// ESCORTS excluded as distorted; ASHOKLEY itself excluded; TMCV listed Nov-2025 → shown only). CV sub-set (EICHERMOT,
// FORCEMOT) = sensitivity row. Turnaround rule (§7c, 24-Nov-2026): EPS went from a loss (FY21) and near zero (FY22, 0.04
// before exceptional items) to Rs2.35 (FY23) and Rs4.46 (FY24); the trough rule does not catch it, so the own window
// starts at the break, 1-Apr-2023 (first date after FY23, the first full post-break year; FORCEMOT precedent), paired
// with the peers' move over the same window. Since-2021 = sensitivity row.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ASHOKLEY', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const scr = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ASHOKLEY.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', POST = '2023-04-01', FIVE = '2021-09-30', RR = '2025-04-01'; // RR: re-rating check (1-Dec rule)
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const q = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const SA = SG.annual, SQ = SG.quarterly, yr = fy => SA.find(a => a.fy === fy), A26 = yr('FY26'), Q1 = C.q1fy27, b = A.labels.length - 1;
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;

// 1) Domestic / export build vs model volume
const BL = AS.build, bld = []; { let dom = BL.base.domestic; F.years.forEach((y, i) => { dom *= 1 + BL.domesticGrowth[i] / 100; bld.push({ y, dom, ex: BL.exports[i], units: dom + BL.exports[i], model: F.volume[i] }); }); }
bld.forEach(r => { if (Math.abs(r.model / r.units - 1) > 0.001) throw new Error(`ASHOKLEY build ${r.y}: model ${n0(r.model)} vs build ${n0(r.units)}`); });

// 2) Sum-of-the-parts adjustments (Rs crore). HLF: AL's 33.32 cr HLF shares become 83.31 cr NDL Ventures shares (25:10);
//    listed-proxy value at the 30-Sep close less 20% (§7c listed-stake convention), minus the Rs2,131 cr cost already in treasury.
const H = C.hlf, HLF_NDL_SH = H.alShares * 2.5 / 1e7, NDL_PX = closes.NDLVENTURE, HLF_MV = HLF_NDL_SH * NDL_PX, HLF_DISC = 0.2;
const HLF_VAL = HLF_MV * (1 - HLF_DISC), HLF_BOOK = H.costCr, HLF_UP = HLF_VAL - HLF_BOOK;
const HLF_TOTAL = H.alShares / (H.alStakePct / 100) * 2.5 / 1e7 * NDL_PX, HLF_PB = HLF_TOTAL / H.netWorthGroupFy26Cr; // implied P/B of all HLF
const OPT = C.subsidiariesAtCost.switchUkGuaranteeCr; // GBP50m Switch UK debt AL guarantees and will repay in FY27-28: no value back
const OHM_PV = Math.round(-C.subsidiariesAtCost.fy26Results.ohmPatCr / 2); // one more year at half the FY26 loss, then breakeven (q1call)
const UPLIFT = HLF_UP - OPT - OHM_PV;
const SUBS = C.subsidiariesAtCost.rows, SUBS_BOOK = SUBS.reduce((s, r) => s + r[1], 0), SWITCH_BOOK = SUBS[1][1] + SUBS[2][1];

// 3) Own one-year-forward EV/EBITDA on every weekly close since Apr-2021. EV of the standalone business = market value less
//    Screener treasury (cash + investments incl. subsidiaries at cost − borrowings) at the last March year-end published by
//    then (results by end-May). Forward = next full fiscal year's EBITDA (actuals to FY26, our FY27E/FY28E after).
const S = scr('ASHOKLEY'), fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; };
const ebBy = {}, epsBy = {}, trBy = {};
A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; epsBy[y] = A.eps[i]; trBy[y] = A.cashAndInvestments[i] - A.borrowings[i]; });
F.years.forEach((l, i) => { const y = 2000 + +l.slice(2, 4); ebBy[y] = F.ebitda[i]; epsBy[y] = F.eps[i]; });
const trAt = d => { const y = +d.slice(0, 4); return trBy[d >= `${y}-05-31` ? y : y - 1]; };
const px = [...S.charts.price.Price.filter(([d]) => d >= FROM && d < ASOF), [ASOF, price]];
const own = px.map(([d, p]) => ({ d, p, ev: Math.round((p * shares - trAt(d)) / ebBy[fyOf(d)] * 100) / 100, pe: Math.round(p / epsBy[fyOf(d)] * 100) / 100 }));
const troughEb = [...new Set(own.map(x => fyOf(x.d)))].filter(fy => { const pk = Math.max(ebBy[fy - 1], ebBy[fy - 2], ebBy[fy - 3]); return !(ebBy[fy] > 0) || ebBy[fy] < 0.5 * pk; });
const stat = (arr, k) => { const v = arr.map(x => x[k]); return { med: q(v, 0.5), p25: q(v, 0.25), p75: q(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const ownPost = own.filter(x => x.d >= POST), EVS = stat(ownPost, 'ev'), EVS21 = stat(own, 'ev'), PES = stat(ownPost, 'pe'), PES21 = stat(own, 'pe');
const byYear = [2021, 2022, 2023, 2024, 2025, 2026].map(y => { const s = own.filter(x => x.d >= `${y}-04-01` && x.d < `${y + 1}-04-01`); return { y: `Apr-${String(y).slice(2)}–Mar-${String(y + 1).slice(2)}`, fwd: `FY${String(fyOf(`${y}-06-30`)).slice(2)}${y >= 2025 ? 'E' : ''}`, ev: medOf(s.map(x => x.ev)), pe: medOf(s.map(x => x.pe)), n: s.length }; });
const evNow = own.at(-1).ev, peNow = own.at(-1).pe, FM = forwardMedian('ASHOKLEY', M), FMP = forwardMedian('ASHOKLEY', M, { from: POST });

// 4) Sector move: peers' trailing EV/EBITDA (and P/E) at the 30-Sep close vs their own medians over the same window
const PEER_SYMS = D.peers.set, CVS = D.peers.cvSubset, SHOWN = D.peers.shown, EXCL = Object.keys(D.peers.excluded), USED = PEER_SYMS.filter(s => !EXCL.includes(s));
const ALL = [...new Set([...PEER_SYMS, ...CVS, ...SHOWN])];
const PEERS = peersAsOf([...ALL, 'ASHOKLEY'], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (s, k) => (k === 'ev' ? scr(s).charts?.evEbitda?.['EV Multiple'] : scr(s).charts?.pe?.['Price to Earning']) || [];
const medFrom = (s, k, from) => medOf(ser(s, k).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const mv = (s, k, from) => { const now = k === 'ev' ? P[s].evEbitda : P[s].pe, m = medFrom(s, k, from); return now && m ? (now / m - 1) * 100 : null; };
const mvMap = (k, from) => Object.fromEntries(ALL.map(s => [s, mv(s, k, from)]));
const drEvRR = mvMap('ev', RR), secEvRR = medOf(USED.map(s => drEvRR[s])), EVSRR = stat(own.filter(x => x.d >= RR), 'ev');
const drEv = mvMap('ev', POST), drPe = mvMap('pe', POST), drEv5 = mvMap('ev', FIVE), drPe5 = mvMap('pe', FIVE);
const secEv = medOf(USED.map(s => drEv[s])), secEvAll = medOf(PEER_SYMS.map(s => drEv[s])), secEvCv = medOf(CVS.map(s => drEv[s])), secEv5 = medOf(USED.map(s => drEv5[s]));
const secPe = medOf(USED.map(s => drPe[s])), secPe5 = medOf(USED.map(s => drPe5[s]));
const k = 1 + secEv / 100, kPe = 1 + secPe / 100, kCv = 1 + secEvCv / 100, k5 = 1 + secEv5 / 100, kAll = 1 + secEvAll / 100;
const shortName = s => ({ MARUTI: 'Maruti Suzuki', 'M&M': 'Mahindra & Mahindra', 'BAJAJ-AUTO': 'Bajaj Auto', EICHERMOT: 'Eicher Motors', HEROMOTOCO: 'Hero MotoCorp', TVSMOTOR: 'TVS Motor', ASHOKLEY: 'Ashok Leyland', ESCORTS: 'Escorts Kubota', FORCEMOT: 'Force Motors', HYUNDAI: 'Hyundai Motor India', TMCV: 'Tata Motors (CV)' }[s] || s);

// 5) Multiples (nearest half-turn): base = own median since the break × same-window sector move; bull = no move; bear =
//    25th percentile × move. The engine has no SOTP for a volume model, so the SOTP is carried as an implied EV/EBITDA
//    multiple of each case's Sep-28E EBITDA (TMCV/EICHERMOT precedent); ASHOKLEY.mult.js writes it to assumptions.json.
const MULT = { base: half(EVS.med * k), bull: half(EVS.med), bear: half(EVS.p25 * k) };
const BM = V.blend.methods, mvv = key => BM.find(m => m.key === key);
const ebSep = { base: sep(F.ebitda), bull: SC.bull.blend.methods.find(m => m.key === 'ev').metric, bear: SC.bear.blend.methods.find(m => m.key === 'ev').metric };
const IMPL = Object.fromEntries(['base', 'bull', 'bear'].map(c => [c, Math.round((MULT[c] + UPLIFT / ebSep[c]) * 1000) / 1000]));
const PEM = { base: half(PES.med * kPe), bull: half(PES.med), bear: half(PES.p25 * kPe) };
const ALT = { rerate: half(EVSRR.med * (1 + secEvRR / 100)), since21: half(EVS21.med * k5), cv: half(EVS.med * kCv), five: half(EVS.med * k5), all: half(EVS.med * kAll) };
const treasSep = sep(F.treasury), ops = ebSep.base * MULT.base;
const valAt = (m, up = UPLIFT) => Math.round((ebSep.base * m + treasSep + up) / shares); // per share at an operating multiple
const epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;

// 6) Street as it stood on 30-Sep-2026
const ST = D.street.brokers, postQ1 = ST.filter(s => s.tp && s.date >= '2026-08-14'), medTp = medOf(postQ1.map(s => s.tp));
const evSt = ST.filter(s => s.metric === 'EV/EBITDA').map(s => parseFloat(s.multiple)).filter(x => x > 0), medStreetMult = medOf(evSt);
const peSt = ST.filter(s => s.metric === 'P/E').map(s => parseFloat(s.multiple)).filter(x => x > 0), medStreetPe = medOf(peSt);

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, POST, n0, n1, pc, pc1, rup, half, shortDate, q, medOf, SA, SQ, yr, A26, Q1, b, price, shares, mcap, sep, closes,
  bld, H, HLF_NDL_SH, NDL_PX, HLF_MV, HLF_DISC, HLF_VAL, HLF_BOOK, HLF_UP, HLF_TOTAL, HLF_PB, OPT, OHM_PV, UPLIFT, SUBS, SUBS_BOOK, SWITCH_BOOK,
  own, ownPost, troughEb, EVS, EVS21, PES, PES21, byYear, evNow, peNow, FM, FMP, epsBy,
  RR, EVSRR, secEvRR, drEvRR, PEER_SYMS, CVS, SHOWN, EXCL, USED, PEERS, P, drEv, drPe, drEv5, drPe5, secEv, secEvAll, secEvCv, secEv5, secPe, secPe5, k, kPe, kCv, k5, kAll, shortName,
  MULT, IMPL, PEM, ALT, BM, mvv, ebSep, treasSep, ops, valAt, epsSep, rating, buyBelow, sellAbove, ST, postQ1, medTp, medStreetMult, medStreetPe, evSt, peSt };
