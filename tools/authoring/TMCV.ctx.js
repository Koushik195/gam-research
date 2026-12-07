// Tata Motors Ltd (TMCV, the demerged commercial-vehicle company) initiation: shared context for the Part B files.
// Loads the research JSONs and the built model, checks the domestic/export build, and derives the multiples once
// (house rule, PLAYBOOK §4 and §7c). Listed 12-Nov-2025: own window from the first full trading week (17-Nov-2025)
// to 30-Sep-2026, computed on every daily close, paired with the auto-OEM peers' move over the same window.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TMCV', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const scr = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TMCV.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2025-11-12', FROM = '2025-11-17';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const q = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const at = (series, d) => { const s = (series || []).filter(([x, v]) => x <= d && v != null); return s.length ? s[s.length - 1][1] : null; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(x => x.q), yr = fy => SA.find(a => a.fy === fy);
const A26 = yr('FY26'), A25 = yr('FY25'), Q1 = C.q1fy27, b = A.labels.length - 1;
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;

// 1) Domestic / export build vs model volume
const BL = AS.build, bld = []; { let dom = BL.base.domestic; F.years.forEach((y, i) => { dom *= 1 + BL.domesticGrowth[i] / 100; bld.push({ y, dom, ex: BL.exports[i], units: dom + BL.exports[i], model: F.volume[i] }); }); }
bld.forEach(r => { if (Math.abs(r.model / r.units - 1) > 0.001) throw new Error(`TMCV build ${r.y}: model ${n0(r.model)} vs build ${n0(r.units)}`); });
const rpu26 = A.sales[b] * 1e7 / A26.units;

// 2) Tata Capital stake (186.2 mn via TMF Holdings + 4.3 mn direct). In the engine's treasury it sits at book
//    (TMF Holdings equity after impairment + perpetual debentures + direct shares); we value it at market less 20%.
const TC = C.tataCapital, TC_SH = (TC.sharesViaTmfh + TC.sharesDirect) / 1e7; // crore shares
const TC_BOOK = TC.tmfhCostCr - TC.tmfhImpairmentCr + TC.tmfhPerpetualCr + TC.directMar26Cr;
const TCS = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'TMCV', 'tatacap', 'screener.json'), 'utf8'));
const tcPx = d => (d === ASOF ? closes.TATACAP : at(TCS.charts.price.Price, d));
const TC_MV = TC_SH * closes.TATACAP, TC_DISC = 0.2, TC_UPLIFT = TC_MV * (1 - TC_DISC) - TC_BOOK;

// 3) Own forward EV/EBITDA of the standalone operations on every close since FROM. EV = market value less
//    (company net cash at the last published quarter + the constant gap to Screener's treasury, i.e. strategic
//    investments at book) less the Tata Capital stake's market value above book. Forward = next full fiscal year:
//    FY27E for Nov-25..Mar-26, FY28E for Apr-26..Sep-26 (our estimates; no actual exists for those years).
const NC = C.netCashStandalone, ncQ = NC.quarters.filter(x => x[0] !== 'Mar-25').map(([, v, d]) => [d, v]).sort();
const GAP = NC.screenerTreasuryMar26 - 7451, ncAt = d => { let v = null; for (const [p, x] of ncQ) if (p <= d) v = x; return v; };
const S = scr('TMCV');
const px = [...S.charts.price.Price.filter(([d]) => d >= FROM && d < ASOF), [ASOF, price]];
const fi = d => (d < '2026-04-01' ? 0 : 1);
const own = px.map(([d, p]) => { const i = fi(d), tc = TC_SH * tcPx(d), ev = p * shares - ncAt(d) - GAP - (tc - TC_BOOK);
  return { d, p, ev: Math.round(ev / F.ebitda[i] * 100) / 100, pe: Math.round(p / F.eps[i] * 100) / 100 }; });
const stat = k => { const v = own.map(x => x[k]); return { med: q(v, 0.5), p25: q(v, 0.25), p75: q(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const EVS = stat('ev'), PES = stat('pe'), evNow = own.at(-1).ev, peNow = own.at(-1).pe;
const FM = forwardMedian('TMCV', M, { from: FROM }); // house function (every 5th close), shown only
const trailEbitda = M.quarterly.ebitda.slice(-4).reduce((s, x) => s + x, 0);

// 4) Sector move: auto-OEM peers' trailing EV/EBITDA (and P/E) at the 30-Sep close vs their own medians over the
//    same window (PLAYBOOK §7c); five-year move shown; CV sub-set (Ashok Leyland, Eicher, Force) as sensitivity
const PEER_SYMS = D.peers.set, CVS = D.peers.cvSubset, SHOWN = D.peers.shown, EXCL = Object.keys(D.peers.excluded), USED = PEER_SYMS.filter(s => !EXCL.includes(s));
const ALL = [...new Set([...PEER_SYMS, ...CVS, ...SHOWN])];
const PEERS = peersAsOf([...ALL, 'TMCV'], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (s, k) => (k === 'ev' ? scr(s).charts?.evEbitda?.['EV Multiple'] : scr(s).charts?.pe?.['Price to Earning']) || [];
const medFrom = (s, k, from) => medOf(ser(s, k).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const mv = (s, k, from) => { const now = k === 'ev' ? P[s].evEbitda : P[s].pe, m = medFrom(s, k, from); return now && m ? (now / m - 1) * 100 : null; };
const drEv = Object.fromEntries([...PEER_SYMS, ...CVS].map(s => [s, mv(s, 'ev', FROM)])), drPe = Object.fromEntries([...PEER_SYMS, ...CVS].map(s => [s, mv(s, 'pe', FROM)]));
const drEv5 = Object.fromEntries(PEER_SYMS.map(s => [s, mv(s, 'ev', '2021-09-30')])), drPe5 = Object.fromEntries(PEER_SYMS.map(s => [s, mv(s, 'pe', '2021-09-30')]));
const secEv = medOf(USED.map(s => drEv[s])), secEvAll = medOf(PEER_SYMS.map(s => drEv[s])), secEvCv = medOf(CVS.map(s => drEv[s])), secEv5 = medOf(USED.map(s => drEv5[s]));
const secPe = medOf(USED.map(s => drPe[s])), secPe5 = medOf(USED.map(s => drPe5[s]));
const k = 1 + secEv / 100, kPe = 1 + secPe / 100, kCv = 1 + secEvCv / 100, k5 = 1 + secEv5 / 100;
const shortName = s => ({ MARUTI: 'Maruti Suzuki', 'M&M': 'Mahindra & Mahindra', 'BAJAJ-AUTO': 'Bajaj Auto', EICHERMOT: 'Eicher Motors', HEROMOTOCO: 'Hero MotoCorp', TVSMOTOR: 'TVS Motor', ASHOKLEY: 'Ashok Leyland', ESCORTS: 'Escorts Kubota', FORCEMOT: 'Force Motors', HYUNDAI: 'Hyundai Motor India', TMPV: 'Tata Motors PV', TMCV: 'Tata Motors (CV)' }[s] || s);

// 5) Multiples (nearest half-turn). Operating EV/EBITDA: base = own median x sector move; bull = no move; bear =
//    25th percentile x move. The engine has no SOTP for a volume model, so the SOTP (operations + Tata Capital at
//    market less 20% + net cash incl. other investments at book) is carried as an implied EV/EBITDA multiple of
//    each case's Sep-28E EBITDA (EICHERMOT precedent); TMCV.mult.js writes it to assumptions.json.
const MULT = { base: half(EVS.med * k), bull: half(EVS.med), bear: half(EVS.p25 * k) };
const BM = V.blend.methods, mvv = key => BM.find(m => m.key === key);
const ebSep = { base: sep(F.ebitda), bull: SC.bull.blend.methods.find(m => m.key === 'ev').metric, bear: SC.bear.blend.methods.find(m => m.key === 'ev').metric };
const IMPL = Object.fromEntries(['base', 'bull', 'bear'].map(c => [c, Math.round((MULT[c] + TC_UPLIFT / ebSep[c]) * 1000) / 1000]));
const PEM = { base: half(PES.med * kPe), bull: half(PES.med), bear: half(PES.p25 * kPe) };
const ALT = { cv: half(EVS.med * kCv), five: half(EVS.med * k5), all: half(EVS.med * (1 + secEvAll / 100)), street: 13 };
const treasSep = sep(F.treasury), opsVal = c => (c === 'base' ? ebSep.base : ebSep[c]) * MULT[c];
const valAt = m => Math.round((ebSep.base * m + treasSep + TC_UPLIFT) / shares); // per share at a given operating multiple
const epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;

// 6) Street as it stood on 30-Sep-2026
const ST = D.street.brokers, postQ1 = ST.filter(s => s.tp), medTp = medOf(postQ1.map(s => s.tp)), withEps = ST.filter(s => s.eps && !s.basis);
const evMults = ST.map(s => parseFloat(s.multiple)).filter(x => x > 0 && ST.find(t => parseFloat(t.multiple) === x).metric === 'EV/EBITDA'), medStreetMult = medOf(evMults);

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, LISTED, FROM, n0, n1, pc, pc1, rup, half, shortDate, q, medOf, SA, SQ, QL, yr, A26, A25, Q1, b, price, shares, mcap, sep, closes,
  bld, rpu26, TC, TC_SH, TC_BOOK, TC_MV, TC_DISC, TC_UPLIFT, GAP, own, EVS, PES, evNow, peNow, FM, trailEbitda,
  PEER_SYMS, CVS, SHOWN, EXCL, USED, PEERS, P, drEv, drPe, drEv5, drPe5, secEv, secEvAll, secEvCv, secEv5, secPe, secPe5, k, kPe, kCv, k5, shortName,
  MULT, IMPL, PEM, ALT, BM, mvv, ebSep, treasSep, opsVal, valAt, epsSep, rating, buyBelow, sellAbove, ST, postQ1, medTp, withEps, medStreetMult };
