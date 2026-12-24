// Aadhar Housing Finance initiation: shared context for the Part B files (research.js, part2-6). Loads the research
// JSONs and the built model and computes the valuation inputs once: forward P/B and P/E history on every weekly close
// (listed 15-May-2024: recently-listed rule, window from 15-Nov-2024 = six months after listing, the NUVAMA/GROWW/
// ICICIAMC practice), the housing-finance set's P/B and P/E against their own medians over the SAME window, the
// multiple derivation, the street table and the Blackstone ownership facts. Written as of 30-Sep-2026 (Q1FY27 basis).
//
// HOUSING-FINANCE SET (eighth batch, GUIDES.md): LICHSGFIN, PNBHOUSING, CANFINHOME, AAVAS, HOMEFIRST, APTUS, AADHARHFC,
// BAJAJHFL (+ SAMMAANCAP for history). For Aadhar's base move: the six with a full window, excluding Aadhar itself.
// BAJAJHFL is excluded from the base move: over our window (Nov-2024 onward) its own multiple still carried the IPO
// scarcity premium its published report sets aside (BAJAJHFL.ctx.js uses only the last 12 months); shown as a
// sensitivity row. SAMMAANCAP excluded: net losses in FY25 and FY26 (₹-1,807 cr, ₹-7,145 cr) distort book and P/B.
// P/B is computed on exact book (price ÷ Screener's book-value step series), not Screener's 0.1x-rounded P/B chart.
const fs = require('fs');
const path = require('path');
const { forwardMedianPb } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'AADHARHFC', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'AADHARHFC.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2024-05-15', WIN = '2024-11-15', R12 = '2025-10-01', Y5 = '2021-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const SRC = 'Aadhar Housing Finance presentations, calls and annual report (FY24-Q1FY27), Screener.in (consolidated), GAM Research';
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const b = A.labels.length - 1; // FY26
const Q1 = C.q1fy27, GD = C.guidance, PL = C.pnlCompany;
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const price = M.price.last, shares = F.shares, mcap = price * shares;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.netWorth[b] / shares, eps26 = A.eps[b], bvJun26 = Q1.netWorth / shares;

// Forward P/B and P/E on every weekly close (forwardSeries keeps every 5th point: too few for a 28-month history)
const S0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'AADHARHFC', 'screener.json'), 'utf8'));
const byBv = {}, byEps = {};
A.labels.forEach((l, i) => { byBv[2000 + +l.slice(2, 4)] = A.bvps[i]; byEps[2000 + +l.slice(2, 4)] = A.eps[i]; });
F.years.forEach((y, i) => { byBv[2000 + +y.slice(2, 4)] = F.bvps[i]; byEps[2000 + +y.slice(2, 4)] = F.eps[i]; });
const pxW = S0.charts.price.Price.filter(([d, p]) => d <= ASOF && p != null);
if (pxW.at(-1)[0] < ASOF) pxW.push([ASOF, price]);
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const fwdPb = pxW.map(([d, p]) => [d, Math.round(p / byBv[fyOf(d)] * 100) / 100]);
const fwdPe = pxW.map(([d, p]) => [d, Math.round(p / byEps[fyOf(d)] * 10) / 10]);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const PBW = stat(fwdPb, WIN), PBL = stat(fwdPb, LISTED), PB12 = stat(fwdPb, R12), PBPO = stat(fwdPb, '2026-02-27');
const PEW = stat(fwdPe, WIN), PE12 = stat(fwdPe, R12);
const fmCheck = forwardMedianPb('AADHARHFC', M, { from: WIN }); // every 5th point: shown only as a check
const fwdPbNow = price / F.bvps[1], fwdPeNow = price / F.eps[1], trailPb = price / bvps26, trailPbJun = price / bvJun26, trailPe = price / eps26;

// Peers at the 30-Sep-2026 close: exact P/B (price ÷ last published book) and Screener P/E (scaled to the close)
const at = (s, d) => { const f = (s || []).filter(([x, v]) => x <= d && v != null); return f.length ? f[f.length - 1][1] : null; };
const med = a => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : null; };
const numOf = s => Number(String(s).replace(/[^0-9.]/g, ''));
function peer(sym) {
  const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
  const px = S.charts.price.Price.filter(([d, p]) => d <= ASOF && p != null), c = closes[sym] ?? at(px, ASOF), k = c / at(px, ASOF);
  const bv = (S.charts.pb?.['Book value'] || []).filter(x => x[1] != null);
  const pbS = px.map(([d, p]) => [d, at(bv, d) ? p / at(bv, d) : null]).filter(x => x[1]);
  const peS = (S.charts.pe?.['Price to Earning'] || []).filter(([d, x]) => d <= ASOF && x > 0);
  const first = pbS.length ? pbS[0][0] : '9999';
  const mW = (s, from, minN) => { if (first > from) return null; const v = s.filter(([d]) => d >= from).map(x => x[1]); return v.length >= minN ? med(v) : null; };
  const pb = sym === 'AADHARHFC' ? trailPb : (at(bv, ASOF) ? c / at(bv, ASOF) : null), pe = at(peS, ASOF) ? at(peS, ASOF) * k : null;
  const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], i = pl.periods.indexOf('Mar 2026'), j = bs.periods.indexOf('Mar 2026'), j0 = bs.periods.indexOf('Mar 2025');
  const nw = jj => (bs.rows['Equity Capital']?.[jj] || 0) + (bs.rows.Reserves?.[jj] || 0);
  const pat = pl.rows['Net Profit']?.[i];
  const o = { symbol: sym, name: S.name, basis: S.basis, price: c, mcapCr: Math.round(numOf(S.topRatios['Market Cap']) / numOf(S.topRatios['Current Price']) * c), pb, pe,
    pbMed5: mW(pbS, Y5, 200), pbMedW: mW(pbS, WIN, 60), pbMed12: mW(pbS, R12, 40), peMed5: mW(peS, Y5, 200), peMedW: mW(peS, WIN, 60), peMed12: mW(peS, R12, 40),
    roe: j0 >= 0 && i >= 0 ? pat / ((nw(j) + nw(j0)) / 2) * 100 : null, pat, revG: pl.rows.Revenue?.[i] / pl.rows.Revenue?.[i - 1] * 100 - 100 };
  const vs = (x, m) => (x != null && m ? (x / m - 1) * 100 : null);
  Object.assign(o, { pbVs5: vs(o.pb, o.pbMed5), pbVsW: vs(o.pb, o.pbMedW), pbVs12: vs(o.pb, o.pbMed12), peVs5: vs(o.pe, o.peMed5), peVsW: vs(o.pe, o.peMedW), peVs12: vs(o.pe, o.peMed12) });
  return o;
}
const BASE = ['LICHSGFIN', 'PNBHOUSING', 'CANFINHOME', 'AAVAS', 'HOMEFIRST', 'APTUS'];
const PEERS = [...BASE, 'BAJAJHFL', 'SAMMAANCAP', 'AADHARHFC'].map(peer), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const medOf = a => { const s = a.filter(x => x != null).sort((x, y) => x - y), m = s.length / 2; return s.length ? (s.length % 2 ? s[Math.floor(m)] : (s[m - 1] + s[m]) / 2) : null; };
const mvOf = (syms, k) => medOf(syms.map(s => P[s][k]));
const setPbW = mvOf(BASE, 'pbVsW'), setPeW = mvOf(BASE, 'peVsW'), setPb12 = mvOf(BASE, 'pbVs12'), setPe12 = mvOf(BASE, 'peVs12'), setPb5 = mvOf(BASE.filter(s => s !== 'APTUS'), 'pbVs5');
const setPbWBh = mvOf([...BASE, 'BAJAJHFL'], 'pbVsW'), AFF = ['AAVAS', 'HOMEFIRST', 'APTUS'], affPbW = mvOf(AFF, 'pbVsW');
const shortName = s => ({ LICHSGFIN: 'LIC Housing Finance', PNBHOUSING: 'PNB Housing Finance', CANFINHOME: 'Can Fin Homes', AAVAS: 'Aavas Financiers', HOMEFIRST: 'Home First Finance', APTUS: 'Aptus Value Housing', BAJAJHFL: 'Bajaj Housing Finance', SAMMAANCAP: 'Sammaan Capital', AADHARHFC: 'Aadhar Housing Finance' }[s] || s);

// Multiple derivation (P/B primary, P/E cross-check): own forward median since 15-Nov-2024 × the set's move over the same window
const r05 = x => Math.round(x * 20) / 20, r5 = x => Math.round(x * 2) / 2;
const pbDerived = r05(PBW.med * (1 + setPbW / 100)), peDerived = r5(PEW.med * (1 + setPeW / 100));
if (Math.abs(pbDerived - pbMult) > 0.001) console.warn(`AADHARHFC: derived P/B ${pbDerived}x differs from assumptions ${pbMult}x`);
if (Math.abs(peDerived - peMult) > 0.001) console.warn(`AADHARHFC: derived P/E ${peDerived}x differs from assumptions ${peMult}x`);
const tpAt = x => Math.round(x * bvSep28);
const SENS = [
  ['Base: own median since 15-Nov-2024 × six-HFC move, same window', PBW.med, setPbW],
  ['Set incl. Bajaj Housing Finance (same window)', PBW.med, setPbWBh],
  ['Affordable HFCs only (Aavas, Home First, Aptus)', PBW.med, affPbW],
  ['Last 12 months (Bajaj Housing template): own × set 12-month move', PB12.med, setPb12],
  ['Since listing (no months skipped) × set five-year move', PBL.med, setPb5],
  ['Own median since 15-Nov-2024, no sector move', PBW.med, 0],
  ['Today\'s forward multiple (FY28E book)', fwdPbNow, 0],
].map(([k, m, s]) => { const x = r05(m * (1 + s / 100)), tp = tpAt(x); return { k, own: m, move: s, mult: x, tp, up: (tp / price - 1) * 100, rating: ratingFor((tp / price - 1) * 100) }; });

// Ownership
const AXDI_SH = 4.4139236, AXDI_PCT = AXDI_SH / shares * 100, PROMO_SH = 28.2788827;

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, CONS = D.street.consensus, SE = D.street.streetEstimates;
const tps = ST.map(s => s.tp), tpHi = Math.max(...tps), tpLo = Math.min(...tps);

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, fin, ASOF, ASOF_TXT, LISTED, WIN, R12, n0, n1, n2, pc, pc1, SRC, shortDate, b, Q1, GD, PL,
  price, shares, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26, bvJun26, fwdPb, fwdPe, PBW, PBL, PB12, PBPO, PEW, PE12, fmCheck, fwdPbNow, fwdPeNow, trailPb, trailPbJun, trailPe,
  PEERS, P, BASE, AFF, setPbW, setPeW, setPb12, setPe12, setPb5, setPbWBh, affPbW, shortName, medOf, pbDerived, peDerived, tpAt, SENS,
  AXDI_SH, AXDI_PCT, PROMO_SH, rating, buyBelow, sellAbove, ST, CONS, SE, tpHi, tpLo };

if (require.main === module) {
  console.log({ PBW, PBL, PB12, PBPO, PEW, PE12, fm: fmCheck.median, fwdPbNow, fwdPeNow, trailPb, trailPbJun, setPbW, setPeW, setPb12, setPe12, setPb5, setPbWBh, affPbW, pbDerived, peDerived });
  PEERS.forEach(p => console.log(p.symbol, ['pb', 'pbMedW', 'pbVsW', 'pbVs12', 'pbVs5', 'pe', 'peMedW', 'peVsW', 'roe'].map(k => `${k}=${p[k] == null ? '-' : n2(p[k])}`).join(' ')));
  SENS.forEach(s => console.log(s.k, n2(s.own), n1(s.move), s.mult, s.tp, n1(s.up), s.rating));
}
