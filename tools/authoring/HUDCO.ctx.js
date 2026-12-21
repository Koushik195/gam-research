// HUDCO initiation: shared context for the Part B files (research.js, part2-6). Loads the research JSONs and the
// built model and computes the valuation inputs once: one-year-forward P/B and P/E history, the ten-lender sector
// factor (HDBFS.ctx.js peer() logic, reproduced), the government-financier set (sensitivity only), the multiple
// derivation, exceptional-free EPS, and the street table. As of 30-Sep-2026.
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedianPb } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'HUDCO', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HUDCO.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const SRC = 'HUDCO presentations and calls (Q4FY21-Q1FY27), Annual Report FY2025-26, Screener.in (consolidated), GAM Research';
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1; // FY26 in actuals
const Q1 = C.q1fy27, F26 = C.fy26, G = C.guidance;
const SHARES = 200.19;

// FY26 before exceptional items: remove the ₹1,532.86 cr DTL write-back and add back the ₹936.63 cr FX/derivative
// loss after tax at the 25.168% statutory rate (AR FY26 notes 27, 39). The ₹132 cr a year of deferred tax no longer
// booked on the special reserve is a lasting change, so it stays in.
const fy26Core = F26.pat - F26.dtlReversalPl + 936.63 * (1 - 0.25168), eps26Core = fy26Core / SHARES;

// Price and model outputs
const price = M.price.last, shares = F.shares, mcap = price * shares;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.bvps[b], eps26 = A.eps[b];
const trailPb = price / bvps26, fwdPbNow = price / F.bvps[1], fwdPeNow = price / F.eps[1], pbQ1 = price / ((Q1.netWorth - F26.perpetual) / SHARES);

// One-year-forward P/B (house points: every 5th weekly price, 0.1x) and forward P/E on exceptional-free EPS
const fmPb = forwardMedianPb('HUDCO', M), fwdPb = forwardSeries('HUDCO', M, 'bvps').filter(x => x[0] >= '2016-04-01');
const S0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'HUDCO', 'screener.json'), 'utf8'));
const epsBy = {}; S0.tables['profit-loss'].periods.forEach((p, i) => { if (/Mar/.test(p)) epsBy[+p.slice(-4)] = S0.tables['profit-loss'].rows['EPS in Rs'][i]; });
epsBy[2026] = eps26Core; F.years.forEach((y, i) => (epsBy[2000 + +y.slice(2, 4)] = F.eps[i]));
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const fwdPe = S0.charts.price.Price.filter(([d]) => d <= ASOF).filter((_, i) => i % 5 === 0).map(([d, px]) => [d, epsBy[fyOf(d)] > 0 ? Math.round(px / epsBy[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null && x[0] >= '2016-04-01');
const fwdPeRep = forwardSeries('HUDCO', M, 'eps').filter(x => x[0] >= '2016-04-01'); // reported FY26 EPS (sensitivity)
const q = (v, p) => v[Math.floor(v.length * p)];
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: q(v, 0.25), p75: q(v, 0.75), min: v[0], max: v.at(-1), n: v.length }; };
const PB21 = stat(fwdPb, '2021-04-01'), PBpost = stat(fwdPb, '2023-10-01'), PBpre = stat(fwdPb, '2021-04-01', '2023-09-30');
const PE21 = stat(fwdPe, '2021-04-01'), PEpost = stat(fwdPe, '2023-10-01'), PE21rep = stat(fwdPeRep, '2021-04-01');
const minDate = (s, from, v) => (s.find(x => x[0] >= from && x[1] === v) || [''])[0];

// Peers at the 30-Sep-2026 close: Screener trailing P/B and P/E vs own median since 30-Sep-2021 (HDBFS.ctx.js
// peer(): weekly ratio scaled to the close, positive points, at least 200 of them); FY26 ROE / ROA.
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const at = (s, d) => { const f = (s || []).filter(([x, v]) => x <= d && v != null); return f.length ? f[f.length - 1][1] : null; };
const numOf = s => Number(String(s).replace(/[^0-9.]/g, ''));
function peer(sym, from = '2021-09-30') {
  const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
  const wk = at(S.charts.price.Price, ASOF), c = closes[sym] ?? wk, k = c / wk;
  const series = (ch, nm) => (S.charts[ch]?.[nm] || []);
  const med = s => { const v = s.filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]).sort((a, z) => a - z); return v.length >= (from === '2021-09-30' ? 200 : 40) ? v[Math.floor(v.length / 2)] : null; };
  const pb = at(series('pb', 'Price to book value'), ASOF), pe = at(series('pe', 'Price to Earning'), ASOF);
  const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], i = pl.periods.indexOf('Mar 2026'), j = bs.periods.indexOf('Mar 2026'), j0 = bs.periods.indexOf('Mar 2025');
  const nw = jj => (bs.rows['Equity Capital']?.[jj] || 0) + (bs.rows['Reserves']?.[jj] || 0), ta = jj => bs.rows['Total Assets']?.[jj];
  const pat = pl.rows['Net Profit']?.[i];
  const o = { symbol: sym, price: c, mcapCr: Math.round(numOf(S.topRatios['Market Cap']) / numOf(S.topRatios['Current Price']) * c),
    pb: pb ? pb * k : null, pbMed: med(series('pb', 'Price to book value')), pe: pe ? pe * k : null, peMed: med(series('pe', 'Price to Earning')),
    roe: j0 >= 0 ? pat / ((nw(j) + nw(j0)) / 2) * 100 : null, roa: j0 >= 0 ? pat / ((ta(j) + ta(j0)) / 2) * 100 : null };
  o.pbVs = o.pb && o.pbMed ? (o.pb / o.pbMed - 1) * 100 : null; o.peVs = o.pe && o.peMed ? (o.pe / o.peMed - 1) * 100 : null;
  return o;
}
const medOf = a => { const s = a.filter(x => x != null).sort((x, y) => x - y), m = s.length / 2; return s.length % 2 ? s[Math.floor(m)] : (s[m - 1] + s[m]) / 2; };
const DR_SYMS = ['BAJFINANCE', 'CHOLAFIN', 'SHRIRAMFIN', 'MUTHOOTFIN', 'SBICARD', 'MANAPPURAM', 'LTF', 'M&MFIN', 'POONAWALLA', 'ABCAPITAL'];
const GOV_SYMS = ['PFC', 'RECLTD', 'IRFC'];
const PEERS = [...DR_SYMS, ...GOV_SYMS, 'IREDA', 'HUDCO'].map(s => peer(s)), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const sectorPbDr = medOf(DR_SYMS.map(s => P[s].pbVs)), sectorPeDr = medOf(DR_SYMS.map(s => P[s].peVs));
const govPbDr = medOf(GOV_SYMS.map(s => P[s].pbVs)), govPeDr = medOf(GOV_SYMS.map(s => P[s].peVs));
// Post-break window (Oct-2023 on: re-rating after the second OFS and the growth pivot): peers' same-window move
const POST = '2023-10-01';
const peersPost = DR_SYMS.map(s => peer(s, POST)), sectorPbPost = medOf(peersPost.map(p => p.pbVs));
const shortName = s => ({ MUTHOOTFIN: 'Muthoot Finance', MANAPPURAM: 'Manappuram Finance', BAJFINANCE: 'Bajaj Finance', CHOLAFIN: 'Cholamandalam Inv.', SHRIRAMFIN: 'Shriram Finance', SBICARD: 'SBI Cards', LTF: 'L&T Finance', 'M&MFIN': 'M&M Financial', POONAWALLA: 'Poonawalla Fincorp', ABCAPITAL: 'Aditya Birla Capital', PFC: 'Power Finance Corp.', RECLTD: 'REC', IRFC: 'IRFC', IREDA: 'IREDA', HUDCO: 'HUDCO' }[s] || s);

// Multiple derivation: own forward median since Apr-2021 × (1 + sector factor), nearest 0.05x / 0.5x
const r05 = x => Math.round(x * 20) / 20, r5 = x => Math.round(x * 2) / 2;
const pbRaw = fmPb.median * (1 + sectorPbDr / 100), pbDerived = r05(pbRaw);
const pbBull = r05(PB21.p75 * (1 + sectorPbDr / 100)), pbBear = r05(PB21.p25 * (1 + sectorPbDr / 100));
const peRaw = PE21.med * (1 + sectorPeDr / 100), peDerived = r5(peRaw), peBull = r5(PE21.p75 * (1 + sectorPeDr / 100)), peBear = r5(PE21.p25 * (1 + sectorPeDr / 100));
// Sensitivities (not used for the target): gov-financier factor; post-break window; reported FY26 EPS
const pbGov = r05(fmPb.median * (1 + govPbDr / 100)), pbPost = r05(PBpost.med * (1 + sectorPbPost / 100)), peRep = r5(PE21rep.med * (1 + sectorPeDr / 100));
if (Math.abs(pbDerived - pbMult) > 0.01) console.warn(`HUDCO: derived P/B ${pbDerived}x (raw ${pbRaw.toFixed(3)}) differs from assumptions ${pbMult}x`);
if (Math.abs(peDerived - peMult) > 0.01) console.warn(`HUDCO: derived P/E ${peDerived}x (raw ${peRaw.toFixed(3)}) differs from assumptions ${peMult}x`);

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));

// Street as it stood on 30-Sep-2026
const ST = D.street.brokers, cur = ST.filter(s => !s.stale), tps = cur.map(s => s.tp).filter(x => x), tpHi = Math.max(...tps), tpLo = Math.min(...tps), tpMed = medOf(tps);
const shk = ST.find(s => s.broker === 'Mirae Asset Sharekhan' && !s.stale);
const streetEps = { shkFY27: 18.0, shkFY28: 22.1, shkPatFY27: 3598, shkPatFY28: 4427 };

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, fin, fi, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, SRC, b, Q1, F26, G, SHARES, fy26Core, eps26Core,
  price, shares, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26, trailPb, fwdPbNow, fwdPeNow, pbQ1, fmPb, fwdPb, fwdPe, fwdPeRep, PB21, PBpost, PBpre, PE21, PEpost, PE21rep, minDate,
  PEERS, P, DR_SYMS, GOV_SYMS, sectorPbDr, sectorPeDr, govPbDr, govPeDr, POST, peersPost, sectorPbPost, shortName, pbRaw, pbDerived, pbBull, pbBear, peRaw, peDerived, peBull, peBear, pbGov, pbPost, peRep,
  rating, buyBelow, sellAbove, ST, cur, tpHi, tpLo, tpMed, shk, streetEps };

if (require.main === module) {
  console.log({ price, trailPb: n2(trailPb), pbQ1: n2(pbQ1), fwdPbNow: n2(fwdPbNow), fmPb: { median: fmPb.median, min: fmPb.min, max: fmPb.max, n: fmPb.series.length }, PB21, PBpost, PBpre, PE21, PEpost, PE21rep, eps26Core: n2(eps26Core) });
  console.log({ sectorPbDr, sectorPeDr, govPbDr, govPeDr, sectorPbPost, pbRaw, pbDerived, pbBull, pbBear, peRaw, peDerived, peBull, peBear, pbGov, pbPost, peRep, tp: V.tp, upside: V.upside, rating });
}
