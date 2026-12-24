// Five-Star Business Finance initiation: shared context for the Part B files (research.js, part2-6). Loads the
// research JSONs and the built model and computes the valuation inputs once. Written as of 30-Sep-2026 (Q1FY27).
//
// PEER SET (small-business / small-ticket lenders, per the eighth-batch guide): CREDITACC, CGCL, APTUS, HOMEFIRST,
// AAVAS; Five-Star itself excluded. All five have P/B history over the whole own window (since 1-Mar-2023), so the
// thin-peer rule is not needed; the set widened to CHOLAFIN and POONAWALLA is a sensitivity row (bull multiple).
// METHOD (recently-listed rule, HDBFS/BAJAJHFL precedent): Five-Star listed 21-Nov-2022 (OFS-only IPO). Own window =
// 1-Mar-2023 to 30-Sep-2026 (listing and the first three months skipped), forward P/B on EVERY weekly close (the
// house forwardSeries keeps every 5th point) plus the 30-Sep close; × the set's trailing-P/B move against its own
// medians over the SAME window (Screener P/B chart, scaled to the NSE close, as in the published lender reports).
// REGIME BREAK (flagged): the own window holds the 2023-24 re-rating (3.1-3.3x) and the FY26 asset-quality break
// (1.1-1.9x in 2026). Published on the rule as written; post-break windows (since Apr-2025, last 12 months) are
// sensitivity rows, and the 12-month rule is the bear multiple.
const fs = require('fs');
const path = require('path');
const { forwardMedianPb, forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'FIVESTAR', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'FIVESTAR.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2022-11-21', W0 = '2023-03-01', BRK = '2025-04-01', R12 = '2025-10-01', D5 = '2021-09-30';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const SRC = 'Five-Star presentations, calls and annual reports (FY23-Q1FY27), Screener.in (standalone), GAM Research';
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const b = A.labels.length - 1; // FY26
const Q1 = C.q1fy27, F26 = C.fy26, GD = C.guidance;

const price = M.price.last, shares = F.shares, mcap = price * shares;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.netWorth[b] / shares, eps26 = A.eps[b], bvJun26 = Q1.bvps;

// Forward P/B and P/E on every weekly close (next full fiscal year's book / EPS), plus the 30-Sep close
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'FIVESTAR', 'screener.json'), 'utf8'));
const byB = {}, byE = {};
A.labels.forEach((l, i) => { byB[2000 + +l.slice(2, 4)] = A.bvps[i]; byE[2000 + +l.slice(2, 4)] = A.eps[i]; });
F.years.forEach((y, i) => { byB[2000 + +y.slice(2, 4)] = F.bvps[i]; byE[2000 + +y.slice(2, 4)] = F.eps[i]; });
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const px = S.charts.price.Price.filter(([d]) => d <= ASOF);
if (px.at(-1)[0] < ASOF) px.push([ASOF, price]);
const fwdPb = px.map(([d, p]) => [d, Math.round(p / byB[fyOf(d)] * 100) / 100]), fwdPe = px.map(([d, p]) => [d, Math.round(p / byE[fyOf(d)] * 10) / 10]);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const PBW = stat(fwdPb, W0), PBL = stat(fwdPb, LISTED), PBB = stat(fwdPb, BRK), PB12 = stat(fwdPb, R12), PB23 = stat(fwdPb, '2023-01-01', '2023-12-31'), PB24 = stat(fwdPb, '2024-01-01', '2024-12-31'), PB26 = stat(fwdPb, '2026-01-01');
const PEW = stat(fwdPe, W0), PE12 = stat(fwdPe, R12);
const fmPbW = forwardMedianPb('FIVESTAR', M, { from: W0 }), fmPeW = forwardMedian('FIVESTAR', M, { from: W0 });
const fwdPbNow = price / F.bvps[1], fwdPeNow = price / F.eps[1], trailPb = price / bvps26, trailPbJun = price / bvJun26;

// Peers at the 30-Sep-2026 close: trailing P/B and P/E vs their own medians (five-year, own window, post-break, 12 months)
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const at = (s, d) => { const f = (s || []).filter(([x, v]) => x <= d && v != null); return f.length ? f[f.length - 1][1] : null; };
const numOf = s => Number(String(s).replace(/[^0-9.]/g, ''));
function peer(sym) {
  const P0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
  const wk = at(P0.charts.price.Price, ASOF), c = closes[sym] ?? wk, k = c / wk;
  const pbS = P0.charts.pb?.['Price to book value'] || [], peS = P0.charts.pe?.['Price to Earning'] || [];
  const med = (s, from) => { const v = s.filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]).sort((a, z) => a - z); return v.length >= 20 ? v[Math.floor(v.length / 2)] : null; };
  const pl = P0.tables['profit-loss'], bs = P0.tables['balance-sheet'], i = pl.periods.indexOf('Mar 2026'), j = bs.periods.indexOf('Mar 2026'), j0 = bs.periods.indexOf('Mar 2025');
  const nw = jj => (bs.rows['Equity Capital']?.[jj] || 0) + (bs.rows.Reserves?.[jj] || 0), ta = jj => bs.rows['Total Assets']?.[jj];
  const pat = pl.rows['Net Profit']?.[i];
  const o = { symbol: sym, basis: P0.basis, price: c, mcapCr: Math.round(numOf(P0.topRatios['Market Cap']) / numOf(P0.topRatios['Current Price']) * c),
    pb: at(pbS, ASOF) * k, pe: at(peS, ASOF) * k, roe: pat / ((nw(j) + nw(j0)) / 2) * 100, roa: pat / ((ta(j) + ta(j0)) / 2) * 100 };
  for (const [key, from] of [['5', D5], ['W', W0], ['B', BRK], ['12', R12]]) {
    o[`pbMed${key}`] = med(pbS, from); o[`peMed${key}`] = med(peS, from);
    o[`pbVs${key}`] = o[`pbMed${key}`] ? (o.pb / o[`pbMed${key}`] - 1) * 100 : null; o[`peVs${key}`] = o[`peMed${key}`] ? (o.pe / o[`peMed${key}`] - 1) * 100 : null;
  }
  if (sym === 'FIVESTAR') { o.pbVs5 = null; o.peVs5 = null; } // listed Nov-2022: no five-year median
  return o;
}
const DR_SYMS = ['CREDITACC', 'CGCL', 'APTUS', 'HOMEFIRST', 'AAVAS'], WIDE = [...DR_SYMS, 'CHOLAFIN', 'POONAWALLA'];
const PEERS = [...WIDE, 'FIVESTAR'].map(peer), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const medOf = a => { const s = a.filter(x => x != null).sort((x, y) => x - y), m = s.length / 2; return s.length ? (s.length % 2 ? s[Math.floor(m)] : (s[m - 1] + s[m]) / 2) : null; };
const sec = (k, set = DR_SYMS) => medOf(set.map(s => P[s][k]));
const secPbW = sec('pbVsW'), secPb5 = sec('pbVs5'), secPbB = sec('pbVsB'), secPb12 = sec('pbVs12'), secPeW = sec('peVsW'), secPbWide = sec('pbVsW', WIDE);
const shortName = s => ({ CREDITACC: 'CreditAccess Grameen', CGCL: 'Capri Global', APTUS: 'Aptus Value Housing', HOMEFIRST: 'Home First Finance', AAVAS: 'Aavas Financiers', CHOLAFIN: 'Cholamandalam', POONAWALLA: 'Poonawalla Fincorp', FIVESTAR: 'Five-Star' }[s] || s);

// Multiple derivation (rule as written) and the sensitivity rows
const r1 = x => Math.round(x * 10) / 10;
const pbDerived = r1(PBW.med * (1 + secPbW / 100)), peDerived = Math.round(PEW.med * (1 + secPeW / 100) * 2) / 2;
if (Math.abs(pbDerived - pbMult) > 0.001) console.warn(`FIVESTAR: derived P/B ${pbDerived}x differs from assumptions ${pbMult}x`);
if (Math.abs(peDerived - peMult) > 0.001) console.warn(`FIVESTAR: derived P/E ${peDerived}x differs from assumptions ${peMult}x`);
const tpAt = x => Math.round(x * bvSep28 / 10) * 10;
const SENS = [
  { k: 'Rule as written (base)', d: `Own ${n2(PBW.med)}x since 1-Mar-23 × small-ticket set ${pc1(secPbW)}`, x: pbDerived },
  { k: 'Set widened to Cholamandalam, Poonawalla (bull)', d: `Own ${n2(PBW.med)}x × seven lenders ${pc1(secPbWide)}`, x: r1(PBW.med * (1 + secPbWide / 100)) },
  { k: 'Since listing (incl. IPO months)', d: `Own ${n2(PBL.med)}x × set ${pc1(secPbW)}`, x: r1(PBL.med * (1 + secPbW / 100)) },
  { k: 'Own window × five-year sector move', d: `Own ${n2(PBW.med)}x × set vs five-year medians ${pc1(secPb5)}`, x: r1(PBW.med * (1 + secPb5 / 100)) },
  { k: 'Post-break: since Apr-2025 (flagged)', d: `Own ${n2(PBB.med)}x × set ${pc1(secPbB)}`, x: r1(PBB.med * (1 + secPbB / 100)) },
  { k: 'Post-break: last 12 months (bear)', d: `Own ${n2(PB12.med)}x × set ${pc1(secPb12)}`, x: r1(PB12.med * (1 + secPb12 / 100)) },
  { k: 'No sector move', d: `Own ${n2(PBW.med)}x since 1-Mar-23`, x: r1(PBW.med) },
].map(s => ({ ...s, tp: tpAt(s.x), up: (tpAt(s.x) / price - 1) * 100 }));

const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, CONS = D.street.consensus, mosl = ST.find(s => s.broker === 'Motilal Oswal');
const onSep28 = x => x * F.bvps[1] / bvSep28; // a multiple of Mar-28E book restated on Sep-28E book
const bp10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100; // 10bp of AUM, % of FY28E profit

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, fin, ASOF, ASOF_TXT, LISTED, n0, n1, n2, pc, pc1, SRC, shortDate, b, Q1, F26, GD,
  price, shares, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26, bvJun26, fwdPb, fwdPe, PBW, PBL, PBB, PB12, PB23, PB24, PB26, PEW, PE12, fmPbW, fmPeW,
  fwdPbNow, fwdPeNow, trailPb, trailPbJun, PEERS, P, DR_SYMS, WIDE, secPbW, secPb5, secPbB, secPb12, secPeW, secPbWide, shortName, medOf, pbDerived, peDerived, tpAt, SENS,
  rating, buyBelow, sellAbove, ST, CONS, mosl, onSep28, bp10 };

if (require.main === module) {
  console.log({ pbDerived, peDerived, PBW, PEW, PBB, PB12, secPbW, secPeW, secPb5, secPbB, secPb12, secPbWide, fmPbW, fmPeW, rating, tp: V.tp, fwdPbNow, trailPb });
  console.log(SENS.map(s => `${s.k}: ${s.x}x ₹${s.tp} ${pc(s.up)}`).join('\n'));
  console.log(PEERS.map(p => `${p.symbol} pb ${n2(p.pb)} vsW ${pc1(p.pbVsW ?? NaN)} vs12 ${pc1(p.pbVs12 ?? NaN)} roe ${n1(p.roe)} roa ${n1(p.roa)}`).join('\n'));
}
