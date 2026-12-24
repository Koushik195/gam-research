// Tata Capital initiation: shared context for the Part B files (research.js, part2-6). Loads the research JSONs and
// the built model and computes the valuation inputs once: forward P/B and P/E on every daily close since listing
// (13-Oct-2025) with the 30-Sep-2026 close, lender peers' P/B and P/E against their own medians over the same
// window (and five-year), the multiple derivation and the street table. Written as of 30-Sep-2026 (Q1FY27 basis).
//
// PEER SET AND WINDOW (read before changing). Set = the ten lenders HDBFS.ctx.js used (BAJFINANCE, CHOLAFIN,
// SHRIRAMFIN, MUTHOOTFIN, SBICARD, MANAPPURAM, LTF, M&MFIN, POONAWALLA, ABCAPITAL standalone lender file) plus
// HDBFS itself, which has a full history over Tata Capital's window (listed Jul-2025). Tata Capital excluded
// (itself); BAJAJHFL shown but left out of the medians (a mortgage lender, as in HDBFS). Window: recently-listed
// rule (PLAYBOOK §7c, HDBFS/BAJAJHFL precedent): listed 13-Oct-2025, so there is no 12-month post-listing window;
// we skip the listing month (Oct-2025) and use 1-Nov-2025 to 30-Sep-2026, paired with the peers' P/B move against
// their own medians over the same window. Since-listing is a sensitivity row.
const fs = require('fs');
const path = require('path');
const { forwardMedianPb, forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TATACAP', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TATACAP.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2025-10-13', W = '2025-11-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const SRC = 'Tata Capital presentations and calls (Q1FY27), Screener.in (consolidated), GAM Research';
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1; // FY26
const Q1 = C.q1fy27, F26 = C.fy26, GD = C.guidance;

// Price and model outputs
const price = M.price.last, shares = F.shares, mcap = price * shares;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.netWorth[b] / shares, eps26 = A.eps[b], bvJun26 = Q1.netWorth / shares;

// Forward P/B and P/E on every daily close (Screener's series is daily for this short history; the house
// forwardSeries keeps every 5th point). Next full fiscal year's book / EPS.
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'TATACAP', 'screener.json'), 'utf8'));
const byB = {}, byE = {};
A.labels.forEach((l, i) => { byB[2000 + +l.slice(2, 4)] = A.bvps[i]; byE[2000 + +l.slice(2, 4)] = A.eps[i]; });
F.years.forEach((y, i) => { byB[2000 + +y.slice(2, 4)] = F.bvps[i]; byE[2000 + +y.slice(2, 4)] = F.eps[i]; });
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const px = S.charts.price.Price.filter(([d]) => d <= ASOF);
if (px.at(-1)[0] < ASOF) px.push([ASOF, price]); else px[px.length - 1] = [ASOF, price];
const fwdPb = px.map(([d, p]) => [d, Math.round(p / byB[fyOf(d)] * 100) / 100]), fwdPe = px.map(([d, p]) => [d, Math.round(p / byE[fyOf(d)] * 10) / 10]);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const PBL = stat(fwdPb, LISTED), PBW = stat(fwdPb, W), PB6 = stat(fwdPb, '2026-04-01'), PEL = stat(fwdPe, LISTED), PEW = stat(fwdPe, W);
const fmPbL = forwardMedianPb('TATACAP', M, { from: LISTED }), fmPbW = forwardMedianPb('TATACAP', M, { from: W }), fmPeW = forwardMedian('TATACAP', M, { from: W });
const fwdPbNow = price / F.bvps[1], fwdPeNow = price / F.eps[1], trailPb = price / bvps26, trailPbJun = price / bvJun26, fwdPb27 = price / F.bvps[0];

// Peers at the 30-Sep-2026 close: trailing P/B and P/E vs their own medians (same method as HDBFS.ctx.js).
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const at = (s, d) => { const f = (s || []).filter(([x, v]) => x <= d && v != null); return f.length ? f[f.length - 1][1] : null; };
const numOf = s => Number(String(s).replace(/[^0-9.]/g, ''));
function peer(sym) {
  const P0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
  const wk = at(P0.charts.price.Price, ASOF), c = closes[sym] ?? wk, k = c / wk;
  const series = (ch, nm) => (P0.charts[ch]?.[nm] || []);
  const med = (s, from, minN) => { const v = s.filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]).sort((a, z) => a - z); return v.length >= minN ? v[Math.floor(v.length / 2)] : null; };
  const pbS = series('pb', 'Price to book value'), peS = series('pe', 'Price to Earning');
  const pb = at(pbS, ASOF), pe = at(peS, ASOF);
  const pl = P0.tables['profit-loss'], bs = P0.tables['balance-sheet'], i = pl.periods.indexOf('Mar 2026'), j = bs.periods.indexOf('Mar 2026'), j0 = bs.periods.indexOf('Mar 2025');
  const nw = jj => (bs.rows['Equity Capital']?.[jj] || 0) + (bs.rows.Reserves?.[jj] || 0), ta = jj => bs.rows['Total Assets']?.[jj];
  const pat = pl.rows['Net Profit']?.[i];
  const o = { symbol: sym, basis: P0.basis, price: c, assetsCr: ta(j),
    pb: pb ? pb * k : null, pbMed5: med(pbS, '2021-09-30', 200), pbMedL: med(pbS, LISTED, 40), pbMedW: med(pbS, W, 40),
    pe: pe ? pe * k : null, peMed5: med(peS, '2021-09-30', 200), peMedW: med(peS, W, 40),
    roe: j0 >= 0 && i >= 0 ? pat / ((nw(j) + nw(j0)) / 2) * 100 : null };
  const vs = (x, m) => (x && m ? (x / m - 1) * 100 : null);
  Object.assign(o, { pbVs5: vs(o.pb, o.pbMed5), pbVsL: vs(o.pb, o.pbMedL), pbVsW: vs(o.pb, o.pbMedW), peVs5: vs(o.pe, o.peMed5), peVsW: vs(o.pe, o.peMedW) });
  return o;
}
const DR_SYMS = ['BAJFINANCE', 'CHOLAFIN', 'SHRIRAMFIN', 'MUTHOOTFIN', 'SBICARD', 'MANAPPURAM', 'LTF', 'M&MFIN', 'POONAWALLA', 'ABCAPITAL', 'HDBFS'];
const PEERS = [...DR_SYMS, 'BAJAJHFL', 'TATACAP'].map(peer), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const medOf = a => { const s = a.filter(x => x != null).sort((x, y) => x - y), m = s.length / 2; return s.length ? (s.length % 2 ? s[Math.floor(m)] : (s[m - 1] + s[m]) / 2) : null; };
const sec = (k, syms = DR_SYMS) => medOf(syms.map(s => P[s][k]));
const secPbW = sec('pbVsW'), secPbL = sec('pbVsL'), secPb5 = sec('pbVs5'), secPeW = sec('peVsW');
const secPbW10 = sec('pbVsW', DR_SYMS.filter(s => s !== 'HDBFS')); // HDBFS's own ten, as a sensitivity
const shortName = s => ({ BAJFINANCE: 'Bajaj Finance', CHOLAFIN: 'Cholamandalam', SHRIRAMFIN: 'Shriram Finance', MUTHOOTFIN: 'Muthoot Finance', SBICARD: 'SBI Cards', MANAPPURAM: 'Manappuram', LTF: 'L&T Finance', 'M&MFIN': 'M&M Financial', POONAWALLA: 'Poonawalla Fincorp', ABCAPITAL: 'Aditya Birla Capital', BAJAJHFL: 'Bajaj Housing Finance', HDBFS: 'HDB Financial', TATACAP: 'Tata Capital' }[s] || s);

// Multiple derivation: own forward P/B median (1-Nov-2025 to 30-Sep-2026) × the lenders' same-window move.
const r05 = x => Math.round(x * 20) / 20; // P/B to the nearest 0.05x (PLAYBOOK §7c)
const pbDerived = r05(PBW.med * (1 + secPbW / 100));
const peDerived = Math.round(PEW.med * (1 + secPeW / 100) * 2) / 2;
if (Math.abs(pbDerived - pbMult) > 0.001) console.warn(`TATACAP: derived P/B ${pbDerived}x differs from assumptions ${pbMult}x`);
if (Math.abs(peDerived - peMult) > 0.001) console.warn(`TATACAP: derived P/E ${peDerived}x differs from assumptions ${peMult}x`);
const tpAt = x => Math.round(x * bvSep28 / 5) * 5;
const altListing = r05(PBL.med * (1 + secPbL / 100)); // since listing × same-window move
const altTen = r05(PBW.med * (1 + secPbW10 / 100)); // HDBFS's ten names only
const altNoSector = r05(PBW.med); // no sector move (shown only; never the base)

const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, CONS = D.street.consensus, SE = D.street.streetEstimates;
const tps = ST.map(s => s.tp), tpHi = Math.max(...tps), tpLo = Math.min(...tps);
const mosl = ST.find(s => s.broker === 'Motilal Oswal'), jm = ST.find(s => s.broker === 'JM Financial');
const onSep28 = x => x * F.bvps[1] / bvSep28; // a multiple of Mar-28E book restated on Sep-28E book

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, fin, fi, ASOF, ASOF_TXT, LISTED, W, n0, n1, n2, pc, pc1, SRC, shortDate, b, Q1, F26, GD, S,
  price, shares, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26, bvJun26, fwdPb, fwdPe, PBL, PBW, PB6, PEL, PEW, fmPbL, fmPbW, fmPeW, fwdPbNow, fwdPeNow, trailPb, trailPbJun, fwdPb27,
  PEERS, P, DR_SYMS, secPbW, secPbL, secPb5, secPeW, secPbW10, shortName, medOf, pbDerived, peDerived, tpAt, altListing, altTen, altNoSector,
  rating, buyBelow, sellAbove, ST, CONS, SE, tpHi, tpLo, mosl, jm, onSep28 };

if (require.main === module) {
  console.log({ PBL, PBW, PB6, PEL, PEW, fmPbW: fmPbW.median, fmPbL: fmPbL.median, fwdPbNow, trailPb, secPbW, secPbL, secPb5, secPeW, secPbW10, pbDerived, peDerived, altListing, altTen, altNoSector, bvSep28, tp: V.tp, rating });
  PEERS.forEach(p => console.log(p.symbol.padEnd(11), [p.pb, p.pbMedW, p.pbVsW, p.pbVsL, p.pbVs5, p.pe, p.peVsW, p.roe].map(v => v == null ? '-' : v.toFixed(2)).join(' ')));
}
