// REC Ltd initiation: shared context for the Part B files (research.js, part2-6). Loads the research JSONs and the
// built model and computes the valuation inputs once: forward P/B and P/E on every weekly close since Apr-2021
// (plus the 30-Sep-2026 close), the ten-lender sector factor (HDBFS.ctx.js peer() logic, copied, not edited),
// the government-financier set (sensitivity), the post-break window (sensitivity), the multiple derivation, the
// opex build check and the street table. Written as of 30-Sep-2026 (Q1FY27 basis).
const fs = require('fs');
const path = require('path');
const { forwardMedianPb, forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'RECLTD', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'RECLTD.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', BREAK = '2023-09-01', R12 = '2025-10-01', F5 = '2021-09-30';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const SRC = 'REC presentations and annual reports (FY24-Q1FY27), Screener.in (consolidated), GAM Research';
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1; // FY26
const Q1 = C.q1fy27, F26 = C.fy26, GD = C.guidance, MG = D.merger;

const price = M.price.last, shares = F.shares, mcap = price * shares;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.netWorth[b] / shares, eps26 = A.eps[b], bvJun26 = Q1.bvps;

// Forward P/B and P/E on every weekly close since Apr-2021 (+ the 30-Sep close): price ÷ next full fiscal year's
// book / EPS (Apr-Dec of year Y → FY(Y+2); Jan-Mar → FY(Y+1)), all on the post-bonus 263.32 cr share basis.
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'RECLTD', 'screener.json'), 'utf8'));
const byB = {}, byE = {}, byEx = {};
const XI = { FY21: -330, FY22: -800, FY23: -1110, FY24: 1188, FY25: 138, FY26: -1235, FY27E: -248 - 360, FY28E: -480, FY29E: -480 }; // pre-tax FX/fair-value/write-back items
const taxOf = l => (l.endsWith('E') ? AS.taxRate[F.years.indexOf(l)] : 21) / 100;
A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2, 4); byB[y] = A.bvps[i]; byE[y] = A.eps[i]; byEx[y] = A.eps[i] - (XI[l] || 0) * (1 - taxOf(l)) / shares; });
F.years.forEach((l, i) => { const y = 2000 + +l.slice(2, 4); byB[y] = F.bvps[i]; byE[y] = F.eps[i]; byEx[y] = F.eps[i] - (XI[l] || 0) * (1 - taxOf(l)) / shares; });
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const px = S.charts.price.Price.filter(([d]) => d >= FROM && d <= ASOF);
if (px.at(-1)[0] < ASOF) px.push([ASOF, price]);
const fwdPb = px.map(([d, p]) => [d, Math.round(p / byB[fyOf(d)] * 1000) / 1000]), fwdPe = px.map(([d, p]) => [d, Math.round(p / byE[fyOf(d)] * 100) / 100]);
const fwdPeX = px.map(([d, p]) => [d, p / byEx[fyOf(d)]]);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const PBF = stat(fwdPb, FROM), PBpost = stat(fwdPb, BREAK), PBpre = stat(fwdPb, FROM, '2023-08-31'), PB12 = stat(fwdPb, R12);
const PEF = stat(fwdPe, FROM), PEpost = stat(fwdPe, BREAK), PEX = stat(fwdPeX, FROM);
const fmPb = forwardMedianPb('RECLTD', M, { from: FROM }), fmPe = forwardMedian('RECLTD', M, { from: FROM });
const fwdPbNow = price / F.bvps[1], fwdPeNow = price / F.eps[1], trailPb = price / bvps26, trailPbJun = price / bvJun26;

// Peers at the 30-Sep-2026 close: trailing P/B and P/E vs their own medians (five years from 30-Sep-2021, and the
// post-break window from 1-Sep-2023). Copied from HDBFS.ctx.js peer().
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
  const o = { symbol: sym, basis: P0.basis, price: c, mcapCr: Math.round(numOf(P0.topRatios['Market Cap']) / numOf(P0.topRatios['Current Price']) * c), assetsCr: ta(j),
    pb: pb ? pb * k : null, pbMed5: med(pbS, F5, 200), pbMedP: med(pbS, BREAK, 40), pe: pe ? pe * k : null, peMed5: med(peS, F5, 200), peMedP: med(peS, BREAK, 40),
    roe: j0 >= 0 && i >= 0 ? pat / ((nw(j) + nw(j0)) / 2) * 100 : null, roa: j0 >= 0 && i >= 0 ? pat / ((ta(j) + ta(j0)) / 2) * 100 : null, pat };
  const vs = (x, m) => (x && m ? (x / m - 1) * 100 : null);
  Object.assign(o, { pbVs5: vs(o.pb, o.pbMed5), pbVsP: vs(o.pb, o.pbMedP), peVs5: vs(o.pe, o.peMed5), peVsP: vs(o.pe, o.peMedP) });
  return o;
}
const DR_SYMS = ['BAJFINANCE', 'CHOLAFIN', 'SHRIRAMFIN', 'MUTHOOTFIN', 'SBICARD', 'MANAPPURAM', 'LTF', 'M&MFIN', 'POONAWALLA', 'ABCAPITAL'];
const GF_SYMS = ['PFC', 'IRFC', 'HUDCO'];
const PEERS = [...DR_SYMS, ...GF_SYMS, 'RECLTD'].map(peer), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const medOf = a => { const s = a.filter(x => x != null).sort((x, y) => x - y), m = s.length / 2; return s.length ? (s.length % 2 ? s[Math.floor(m)] : (s[m - 1] + s[m]) / 2) : null; };
const sec = (set, k) => medOf(set.map(s => P[s][k]));
const secPb5 = sec(DR_SYMS, 'pbVs5'), secPe5 = sec(DR_SYMS, 'peVs5'), secPbP = sec(DR_SYMS, 'pbVsP'), secPeP = sec(DR_SYMS, 'peVsP');
const govPb5 = sec(GF_SYMS, 'pbVs5'), govPe5 = sec(GF_SYMS, 'peVs5'), govPbP = sec(GF_SYMS, 'pbVsP');
const shortName = s => ({ BAJFINANCE: 'Bajaj Finance', CHOLAFIN: 'Cholamandalam', SHRIRAMFIN: 'Shriram Finance', MUTHOOTFIN: 'Muthoot Finance', SBICARD: 'SBI Cards', MANAPPURAM: 'Manappuram', LTF: 'L&T Finance', 'M&MFIN': 'M&M Financial', POONAWALLA: 'Poonawalla Fincorp', ABCAPITAL: 'Aditya Birla Capital', PFC: 'Power Finance Corp', IRFC: 'IRFC', HUDCO: 'HUDCO', RECLTD: 'REC' }[s] || s);

// Multiple derivation: own forward median since Apr-2021 × the ten lenders' move vs their five-year medians.
const r05 = x => Math.round(x * 20) / 20, r5 = x => Math.round(x * 2) / 2;
const kPb = 1 + secPb5 / 100, kPe = 1 + secPe5 / 100;
const pbDerived = { base: r05(PBF.med * kPb), bull: r05(PBF.p75 * kPb), bear: r05(PBF.p25 * kPb) };
const peDerived = { base: r5(PEF.med * kPe), bull: r5(PEF.p75 * kPe), bear: r5(PEF.p25 * kPe) };
const MU = AS.valuation.blend.methods.find(m => m.key === 'pb').multiple, MUE = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple;
for (const s of ['base', 'bull', 'bear']) {
  if (Math.abs(pbDerived[s] - MU[s]) > 0.001) console.warn(`RECLTD: derived P/B ${s} ${pbDerived[s]}x differs from assumptions ${MU[s]}x`);
  if (Math.abs(peDerived[s] - MUE[s]) > 0.001) console.warn(`RECLTD: derived P/E ${s} ${peDerived[s]}x differs from assumptions ${MUE[s]}x`);
}
const tpAt = x => Math.round(x * bvSep28 / 5) * 5; // rounded to ₹5, as the engine rounds the target
const sens = {
  gov: r05(PBF.med * (1 + govPb5 / 100)), post: r05(PBpost.med * (1 + secPbP / 100)), postGov: r05(PBpost.med * (1 + govPbP / 100)),
  house: r05(fmPb.median * kPb), noFactor: r05(PBF.med), oci: Math.round(pbMult * (bvSep28 + Q1.ociImplied / shares) / 5) * 5,
  peX: r5(PEX.med * kPe), epsXSep28: (byEx[2028] + byEx[2029]) / 2,
};
sens.peXtp = Math.round(sens.peX * sens.epsXSep28 / 5) * 5;
const swap = { ratio: MG.swapAt30Sep.ratio, recAtPfc: MG.swapAt30Sep.swapValue, impliedPfc: V.tp / MG.swapAt30Sep.ratio, prem: (price / MG.swapAt30Sep.swapValue - 1) * 100 };

// Opex build check: opexPct must equal (running costs + FX/fair-value losses) on the model's average loan book
const OB = AS.opexBuild;
F.years.forEach((y, i) => { const o = (OB.coreOpex[i] + OB.fxFvLoss[i]) / F.avgAum[i] * 100; if (Math.abs(o - AS.opexPct[i]) > 0.002) console.warn(`RECLTD: opex build ${y} ${o.toFixed(3)} vs ${AS.opexPct[i]}`); });

const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, mosl = ST.find(s => s.broker === 'Motilal Oswal'), emkay = ST.find(s => s.broker === 'Emkay');
const onSep28 = x => x * F.bvps[1] / bvSep28; // a multiple of FY28E book restated on Sep-28E book

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, fin, fi, ASOF, ASOF_TXT, FROM, BREAK, n0, n1, n2, pc, pc1, SRC, shortDate, b, Q1, F26, GD, MG,
  price, shares, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26, bvJun26, fwdPb, fwdPe, PBF, PBpost, PBpre, PB12, PEF, PEpost, PEX, fmPb, fmPe, fwdPbNow, fwdPeNow, trailPb, trailPbJun,
  PEERS, P, DR_SYMS, GF_SYMS, secPb5, secPe5, secPbP, secPeP, govPb5, govPe5, govPbP, shortName, medOf, pbDerived, peDerived, MU, MUE, tpAt, sens, swap, OB, XI,
  rating, buyBelow, sellAbove, ST, mosl, emkay, onSep28 };

if (require.main === module) {
  const f = v => (v == null ? '-' : (+v).toFixed(3));
  console.log('PBF', PBF, 'PBpost', PBpost, 'PBpre', PBpre, 'PB12', PB12); console.log('PEF', PEF, 'PEX', PEX, 'house', fmPb.median, fmPe.median);
  console.log('sec', f(secPb5), f(secPe5), f(secPbP), f(secPeP), 'gov', f(govPb5), f(govPe5), f(govPbP));
  console.log('derived', pbDerived, peDerived, 'sens', sens, 'swap', swap, 'tp', V.tp, 'rating', rating, 'bvSep28', f(bvSep28), 'epsSep28', f(epsSep28));
}
