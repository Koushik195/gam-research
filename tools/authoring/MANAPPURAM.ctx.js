// Manappuram Finance initiation: shared context for the Part B files (research.js, part2-6). As of 30-Sep-2026.
// Template: Team A's published MUTHOOTFIN.ctx.js. Same lender peer set and the same trailing-P/B-vs-five-year-median
// method for the sector move, with Muthoot in place of Manappuram (we exclude ourselves):
//   MUTHOOTFIN, BAJFINANCE, CHOLAFIN, SHRIRAMFIN, SBICARD, LTF, M&MFIN, POONAWALLA, ABCAPITAL (nine names).
//   Out: HDBFS (listed Jul-2025) and BAJAJHFL (Sep-2024), no five-year history; IIFL (gold + other loans; RBI's gold-loan
//   embargo of Mar-Sep 2024 distorts its window; its screener.json belongs to another agent and was not present);
//   CGCL (Capri Global: gold + MSME) shown as a sensitivity only, as the gold-loan sub-set has fewer than three names
//   (thin-peer rule: use the widened lender set, as Muthoot did).
// Differences from Muthoot: (1) own P/B median is computed on exact weekly book values and made share-issue-neutral
// for the Bain issue (MANAPPURAM.mult.js); (2) no 'regime' step is applied (PLAYBOOK §7c: no growth/returns
// adjustment; Muthoot's regime factor was 1.0 in effect, ours would be ~1.01); the post-Bain window is a flagged
// sensitivity row (regime-break rule).
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian, forwardMedianPb } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const MU = require('./MANAPPURAM.mult');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MANAPPURAM', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MANAPPURAM.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1;
const Q1 = C.q1fy27, F26 = C.fy26, G = C.guidance, BN = C.bain, AV = C.asirvad;
const kp = fy => C.annualKpis.find(k => k.fy === fy);

// Price and model outputs
const price = M.price.last, shares = F.shares, mcap = price * shares, sharesFd = 103.22;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = 170.9, eps26 = A.eps[b];
const trailPb = price / bvps26, fwdPbNow = price / F.bvps[1], fwdPeNow = price / F.eps[1];

// Own forward P/B: exact, share-issue-neutral (base), plus the unadjusted series and the house function as checks
const SER = MU.pbSeries(M);
const PBN = MU.stats(SER, 'neutral', '2021-04-01'), PBR = MU.stats(SER, 'raw', '2021-04-01');
const PBpost = MU.stats(SER, 'neutral', '2025-03-21'), PBpre = MU.stats(SER, 'neutral', '2021-04-01', '2025-03-19');
const PB23 = MU.stats(SER, 'neutral', '2023-04-01'), PB16 = MU.stats(SER, 'neutral', '2016-04-01');
const fmPb = forwardMedianPb('MANAPPURAM', M), fmPe = forwardMedian('MANAPPURAM', M);
const fwdPbChart = SER.filter((_, i) => i % 2 === 0 || i === SER.length - 1).map(x => [x.d, Math.round(x.neutral * 100) / 100]);
const fwdPe = forwardSeries('MANAPPURAM', M, 'eps').filter(x => x[0] >= '2016-04-01');

// Lender peers at the 30-Sep-2026 close (Muthoot's method: Screener trailing P/B and P/E vs medians since 30-Sep-2021)
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const at = (s, d) => { const f = (s || []).filter(([x, v]) => x <= d && v != null); return f.length ? f[f.length - 1][1] : null; };
const numOf = s => Number(String(s).replace(/[^0-9.]/g, ''));
function peer(sym) {
  const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
  const wk = at(S.charts.price.Price, ASOF), c = closes[sym] ?? wk, k = c / wk;
  const series = (ch, nm) => (S.charts[ch]?.[nm] || []);
  const med = (s, from = '2021-09-30') => { const v = s.filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]).sort((a, z) => a - z); return v.length > 20 ? v[Math.floor(v.length / 2)] : null; };
  const pbS = series('pb', 'Price to book value'), peS = series('pe', 'Price to Earning');
  const pb = at(pbS, ASOF), pe = at(peS, ASOF);
  const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], i = pl.periods.indexOf('Mar 2026'), j = bs.periods.indexOf('Mar 2026'), j0 = bs.periods.indexOf('Mar 2025');
  const nw = jj => (bs.rows['Equity Capital']?.[jj] || 0) + (bs.rows['Reserves']?.[jj] || 0), ta = jj => bs.rows['Total Assets']?.[jj];
  const pat = pl.rows['Net Profit']?.[i], rev = pl.rows['Revenue']?.[i], rev0 = pl.rows['Revenue']?.[i - 1];
  return { symbol: sym, name: S.name, price: c, mcapCr: Math.round(numOf(S.topRatios['Market Cap']) / numOf(S.topRatios['Current Price']) * c),
    pb: pb ? pb * k : null, pbMed: med(pbS), pbMedPost: med(pbS, '2025-03-21'), pe: pe ? pe * k : null, peMed: med(peS),
    roe: j0 >= 0 ? pat / ((nw(j) + nw(j0)) / 2) * 100 : null, roa: j0 >= 0 ? pat / ((ta(j) + ta(j0)) / 2) * 100 : null, revG: rev && rev0 ? (rev / rev0 - 1) * 100 : null, pat };
}
const PEER_SYMS = ['MANAPPURAM', 'MUTHOOTFIN', 'BAJFINANCE', 'CHOLAFIN', 'SHRIRAMFIN', 'SBICARD', 'LTF', 'M&MFIN', 'POONAWALLA', 'ABCAPITAL', 'CGCL', 'HDBFS', 'BAJAJHFL'];
const PEERS = PEER_SYMS.map(peer), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
PEERS.forEach(p => { p.pbVs = p.pb && p.pbMed ? (p.pb / p.pbMed - 1) * 100 : null; p.peVs = p.pe && p.peMed ? (p.pe / p.peMed - 1) * 100 : null; p.pbVsPost = p.pb && p.pbMedPost ? (p.pb / p.pbMedPost - 1) * 100 : null; });
const DR_SYMS = ['MUTHOOTFIN', 'BAJFINANCE', 'CHOLAFIN', 'SHRIRAMFIN', 'SBICARD', 'LTF', 'M&MFIN', 'POONAWALLA', 'ABCAPITAL'];
const medOf = a => { const s = a.filter(x => x != null).sort((x, y) => x - y), m = s.length / 2; return s.length % 2 ? s[Math.floor(m)] : (s[m - 1] + s[m]) / 2; };
const sectorPbDr = medOf(DR_SYMS.map(s => P[s].pbVs)), sectorPeDr = medOf(DR_SYMS.map(s => P[s].peVs));
const sectorPbPost = medOf(DR_SYMS.map(s => P[s].pbVsPost));
const shortName = s => ({ MUTHOOTFIN: 'Muthoot Finance', MANAPPURAM: 'Manappuram Finance', BAJFINANCE: 'Bajaj Finance', CHOLAFIN: 'Cholamandalam Inv.', SHRIRAMFIN: 'Shriram Finance', SBICARD: 'SBI Cards', LTF: 'L&T Finance', 'M&MFIN': 'M&M Financial', POONAWALLA: 'Poonawalla Fincorp', ABCAPITAL: 'Aditya Birla Capital', CGCL: 'Capri Global', HDBFS: 'HDB Financial', BAJAJHFL: 'Bajaj Housing Finance' }[s] || s);

// Multiple derivation (P/B primary, P/E cross-check): own median × sector move, nearest 0.05x / 0.5x
const r05 = v => Math.round(v * 20) / 20, r5 = v => Math.round(v * 2) / 2;
const pbRaw = PBN.med * (1 + sectorPbDr / 100), peRaw = fmPe.median * (1 + sectorPeDr / 100);
const pbDerived = r05(pbRaw), peDerived = r5(peRaw);
const sens = {
  unadj: r05(PBR.med * (1 + sectorPbDr / 100)), post: r05(PBpost.med * (1 + sectorPbPost / 100)), noSector: r05(PBN.med),
  house: r05(fmPb.median * (1 + sectorPbDr / 100)), muthootSet: null,
};
const tpAt = m => Math.round(m * bvSep28 / 10) * 10;
if (Math.abs(pbDerived - pbMult) > 0.01) console.warn(`MANAPPURAM: derived P/B ${pbDerived}x (raw ${pbRaw.toFixed(3)}) differs from assumptions ${pbMult}x`);
if (Math.abs(peDerived - peMult) > 0.01) console.warn(`MANAPPURAM: derived P/E ${peDerived}x (raw ${peRaw.toFixed(3)}) differs from assumptions ${peMult}x`);

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;

// Street as it stood on 30-Sep-2026
const ST = D.street.brokers, tps = ST.map(s => s.tp).filter(x => x), tpHi = Math.max(...tps), tpLo = Math.min(...tps), tpMed = medOf(tps);
const mosl = ST.find(s => s.broker === 'Motilal Oswal'), jef = ST.find(s => s.broker === 'Jefferies');

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, fin, fi, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, shortDate, b, Q1, F26, G, BN, AV, kp, MU, SER,
  price, shares, sharesFd, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26, trailPb, fwdPbNow, fwdPeNow,
  PBN, PBR, PBpost, PBpre, PB23, PB16, fmPb, fmPe, fwdPbChart, fwdPe, PEERS, P, DR_SYMS, sectorPbDr, sectorPeDr, sectorPbPost, shortName,
  pbRaw, peRaw, pbDerived, peDerived, sens, tpAt, rating, buyBelow, sellAbove, ST, tpHi, tpLo, tpMed, mosl, jef, medOf };
