// Aptus Value Housing Finance initiation: shared context for the Part B files (research.js, part2-6). Loads the research
// JSONs and the built model and computes the valuation inputs once. Written as of 30-Sep-2026 (Q1FY27 basis).
//
// HOUSING-FINANCE SET (eighth batch, 22-Dec-2026): LICHSGFIN, PNBHOUSING, CANFINHOME, AAVAS, HOMEFIRST, APTUS, AADHARHFC,
// BAJAJHFL (BAJAJHFL.ctx.js used the same names). Exclude yourself. For a window that starts before May-2024, AADHARHFC
// (listed Nov-2024 on Screener's P/B series; IPO May-2024) and BAJAJHFL (listed Sep-2024) have no history: they enter only
// the 12-month sensitivity row, as in BAJAJHFL.ctx.js (HFC5).
//
// METHOD (PLAYBOOK §4/§7b/§7c; recently-listed rule): Aptus listed on 24-Aug-2021, five months after the Apr-2021 start, at
// ₹333 against a ₹353 issue price (no IPO premium to skip). Own window = every weekly close since listing (+ the 30-Sep
// close), price ÷ book per share at the end of the next full fiscal year (April-March dates use the year after next, as
// in IREDA.mult.js). Sector factor = median of the HFC set's trailing P/B at the 30-Sep close (Screener series scaled to
// the NSE close) vs each name's own median over the SAME window (since 24-Aug-2021). P/B has no trough years. The stock
// de-rated steadily (5.7x → 1.7x forward book): per the 1-Dec rule the base keeps the rule as written; the last-12-months
// and since-Apr-2024 windows are flagged sensitivity rows.
const fs = require('fs');
const path = require('path');
const { forwardMedianPb, forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'APTUS', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'APTUS.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'APTUS', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2021-08-24', R12 = '2025-10-01', A24 = '2024-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const SRC = 'Aptus presentations, calls and annual reports (FY25-Q1FY27), Screener.in (consolidated), GAM Research';
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1;
if (A.labels[b] !== 'FY26') throw new Error(`APTUS: last actual year ${A.labels[b]}`);
const Q1 = C.q1fy27, G27 = C.fy27Guidance, F26 = C.fy26;
const r1 = x => Math.round(x * 10) / 10, half = x => Math.round(x * 2) / 2;
const medOf = a => { const s = a.filter(x => x != null).sort((x, y) => x - y), m = s.length / 2; return s.length ? (s.length % 2 ? s[Math.floor(m)] : (s[m - 1] + s[m]) / 2) : null; };

// Price and model outputs
const price = M.price.last, shares = F.shares, mcap = price * shares;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.netWorth[b] / shares, eps26 = A.eps[b];

// Own forward P/B and P/E on every weekly close since listing (+ the 30-Sep close)
const byB = {}, byE = {};
A.labels.forEach((l, i) => { byB[2000 + +l.slice(2, 4)] = A.bvps[i]; byE[2000 + +l.slice(2, 4)] = A.eps[i]; });
F.years.forEach((y, i) => { byB[2000 + +y.slice(2, 4)] = F.bvps[i]; byE[2000 + +y.slice(2, 4)] = F.eps[i]; });
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const px = S.charts.price.Price.filter(([d, p]) => d <= ASOF && p != null);
if (px.at(-1)[0] < ASOF) px.push([ASOF, price]);
const fwdPb = px.map(([d, p]) => [d, Math.round(p / byB[fyOf(d)] * 100) / 100]);
const fwdPe = px.map(([d, p]) => [d, Math.round(p / byE[fyOf(d)] * 100) / 100]);
const stat = (s, from, to = ASOF) => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const PBL = stat(fwdPb, LISTED), PB12 = stat(fwdPb, R12), PB24 = stat(fwdPb, A24);
const PEL = stat(fwdPe, LISTED), PE12 = stat(fwdPe, R12), PE24 = stat(fwdPe, A24);
const housePb = forwardMedianPb('APTUS', M, { from: LISTED }).median, housePe = forwardMedian('APTUS', M, { from: LISTED }).median;
const fwdPbNow = price / F.bvps[1], fwdPeNow = price / F.eps[1], trailPb = price / bvps26;
const pbYear = y => stat(fwdPb, `${y}-01-01`, `${y}-12-31`).med;

// Peers at the 30-Sep-2026 close: trailing P/B and P/E vs their own medians over the same windows
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const at = (s, d) => { const f = (s || []).filter(([x, v]) => x <= d && v != null); return f.length ? f[f.length - 1][1] : null; };
const numOf = s => Number(String(s).replace(/[^0-9.]/g, ''));
function peer(sym) {
  const P = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
  const wk = at(P.charts.price.Price, ASOF), c = closes[sym] ?? wk, k = c / wk;
  const pbS = P.charts.pb?.['Price to book value'] || [], peS = P.charts.pe?.['Price to Earning'] || [];
  const first = (pbS.find(x => x[1] != null) || [])[0];
  const med = (s, from, minN) => { if (!first || first > from) return null; const v = s.filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]).sort((a, z) => a - z); return v.length >= minN ? v[Math.floor(v.length / 2)] : null; };
  const med12 = s => { const v = s.filter(([d, x]) => d >= R12 && d <= ASOF && x > 0).map(x => x[1]).sort((a, z) => a - z); return v.length >= 40 ? v[Math.floor(v.length / 2)] : null; };
  const pb = at(pbS, ASOF), pe = at(peS, ASOF);
  const pl = P.tables['profit-loss'], bs = P.tables['balance-sheet'], i = pl.periods.indexOf('Mar 2026'), j = bs.periods.indexOf('Mar 2026'), j0 = bs.periods.indexOf('Mar 2025');
  const nw = jj => (bs.rows['Equity Capital']?.[jj] || 0) + (bs.rows.Reserves?.[jj] || 0);
  const pat = pl.rows['Net Profit']?.[i];
  const o = { symbol: sym, name: P.name, basis: P.basis, price: c, first, mcapCr: Math.round(numOf(P.topRatios['Market Cap']) / numOf(P.topRatios['Current Price']) * c),
    pb: pb ? pb * k : null, pbMedL: med(pbS, LISTED, 200), pbMed24: med(pbS, A24, 100), pbMed12: med12(pbS),
    pe: pe ? pe * k : null, peMedL: med(peS, LISTED, 200), peMed24: med(peS, A24, 100), peMed12: med12(peS),
    roe: j0 >= 0 && i >= 0 ? pat / ((nw(j) + nw(j0)) / 2) * 100 : null, pat };
  const vs = (x, m) => (x && m ? (x / m - 1) * 100 : null);
  Object.assign(o, { pbVsL: vs(o.pb, o.pbMedL), pbVs24: vs(o.pb, o.pbMed24), pbVs12: vs(o.pb, o.pbMed12), peVsL: vs(o.pe, o.peMedL), peVs24: vs(o.pe, o.peMed24), peVs12: vs(o.pe, o.peMed12) });
  return o;
}
const HFC = ['LICHSGFIN', 'PNBHOUSING', 'CANFINHOME', 'AAVAS', 'HOMEFIRST', 'AADHARHFC', 'BAJAJHFL'];
const PEERS = [...HFC, 'APTUS'].map(peer), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const HFCL = HFC.filter(s => P[s].pbMedL != null); // full since-listing window: five names
const HFC24 = HFC.filter(s => P[s].pbMed24 != null);
const facL = medOf(HFCL.map(s => P[s].pbVsL)), fac24 = medOf(HFC24.map(s => P[s].pbVs24)), fac12 = medOf(HFC.map(s => P[s].pbVs12));
const facNoPnb = medOf(HFCL.filter(s => s !== 'PNBHOUSING').map(s => P[s].pbVsL));
const peFacL = medOf(HFCL.map(s => P[s].peVsL)), peFac12 = medOf(HFC.map(s => P[s].peVs12));
const shortName = s => ({ BAJAJHFL: 'Bajaj Housing Finance', LICHSGFIN: 'LIC Housing Finance', PNBHOUSING: 'PNB Housing Finance', CANFINHOME: 'Can Fin Homes', AAVAS: 'Aavas Financiers', APTUS: 'Aptus Value Housing', HOMEFIRST: 'Home First Finance', AADHARHFC: 'Aadhar Housing Finance' }[s] || s);

// Multiple derivation (rounded to 0.1x for P/B, 0.5x for P/E: §7c)
const pbRaw = PBL.med * (1 + facL / 100), pbDerived = r1(pbRaw);
const peRaw = PEL.med * (1 + peFacL / 100), peDerived = half(peRaw);
if (Math.abs(pbDerived - pbMult) > 1e-9) console.warn(`APTUS: derived P/B ${pbDerived}x differs from assumptions ${pbMult}x`);
if (Math.abs(peDerived - peMult) > 1e-9) console.warn(`APTUS: derived P/E ${peDerived}x differs from assumptions ${peMult}x`);
if (Math.abs(housePb - r1(PBL.med)) > 0.051) console.warn(`APTUS: forwardMedianPb ${housePb} vs all-weekly ${PBL.med}`);
const tpAt = x => Math.round(x * bvSep28);
const SENS = [
  { k: 'base', label: 'Rule as written (base): since listing × HFC move since listing', own: PBL.med, fac: facL, n: HFCL.length },
  { k: 'r12', label: 'Flagged: last 12 months × HFC move vs 12-month medians (seven names)', own: PB12.med, fac: fac12, n: HFC.length },
  { k: 'a24', label: 'Flagged: since 1-Apr-2024 × HFC move over the same window', own: PB24.med, fac: fac24, n: HFC24.length },
  { k: 'nopnb', label: 'Set without PNB Housing (re-rated from a 2021-22 trough)', own: PBL.med, fac: facNoPnb, n: HFCL.length - 1 },
  { k: 'nofac', label: 'No sector factor', own: PBL.med, fac: 0, n: 0 },
].map(r => ({ ...r, mult: r1(r.own * (1 + r.fac / 100)), tp: tpAt(r1(r.own * (1 + r.fac / 100))) }));

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));

// Street as it stood on 30-Sep-2026
const ST = D.street.brokers, CONS = D.street.consensus, SE = D.street.streetEstimates;
const tps = ST.map(s => s.tp), tpHi = Math.max(...tps), tpLo = Math.min(...tps);
const emkay = ST.find(s => /Emkay/.test(s.broker)), stx = ST.find(s => /Systematix/.test(s.broker));

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, fin, fi, ASOF, ASOF_TXT, LISTED, n0, n1, n2, pc, pc1, SRC, shortDate, b, Q1, G27, F26,
  price, shares, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26, fwdPb, fwdPe, PBL, PB12, PB24, PEL, PE12, PE24, housePb, housePe, fwdPbNow, fwdPeNow, trailPb, pbYear,
  PEERS, P, HFC, HFCL, HFC24, facL, fac24, fac12, facNoPnb, peFacL, peFac12, shortName, medOf, pbRaw, pbDerived, peRaw, peDerived, tpAt, SENS,
  rating, buyBelow, sellAbove, ST, CONS, SE, tpHi, tpLo, emkay, stx };

if (require.main === module) {
  console.log({ PBL, PB12, PB24, PEL, PE12, housePb, housePe, facL, fac12, fac24, facNoPnb, peFacL, peFac12, pbRaw, pbDerived, peRaw, peDerived, fwdPbNow, fwdPeNow, trailPb, tp: V.tp, up: V.upside, rating });
  console.log(SENS.map(r => `${r.k} ${r.own} × ${r.fac.toFixed(1)}% = ${r.mult} → ${r.tp}`).join('\n'));
  console.log(PEERS.map(p => `${p.symbol} pb ${p.pb?.toFixed(2)} L ${p.pbMedL} ${p.pbVsL?.toFixed(1)} 24 ${p.pbMed24} ${p.pbVs24?.toFixed(1)} 12 ${p.pbMed12} ${p.pbVs12?.toFixed(1)} pe ${p.pe?.toFixed(1)} peL ${p.peVsL?.toFixed(1)} roe ${p.roe?.toFixed(1)}`).join('\n'));
}
