// Capri Global Capital initiation: shared context for the Part B files (research.js, part2-6). As of 30-Sep-2026.
// METHOD NOTE (lender engine; templates: Team A's MUTHOOTFIN / POONAWALLA / CHOLAFIN ctx files, read-only):
//  - Primary = the street's method: P/B on Sep-28E book (ICICI Securities: 2.5x FY28E book, 30-Jul-2026).
//  - Own multiple: one-year-forward P/B median since Apr-2021, no trough years for P/B (LENDER-NOTES). Two share issues
//    well above book fall inside the window (Mar-2023 rights ₹1,440 cr; Jun-2025 QIP ₹2,000 cr), so the BASE uses the
//    share-issue-neutral series of CGCL.mult.js (GODREJPROP / MANAPPURAM method); the rule as written is a flagged row.
//  - Sector move: the ten listed lenders with five-year P/B history used by the published lender reports and by IIFL in
//    this batch (Capri is outside the set, nobody excluded for self): trailing P/B at the 30-Sep close vs own median since
//    30-Sep-2021 (Screener charts, as MUTHOOTFIN/POONAWALLA). Gold and small-business sub-sets are sensitivity rows only.
//  - No blend with the stock's own move, no growth uplift (PLAYBOOK §7c). P/E, justified P/B and residual income are
//    cross-checks.
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian, forwardMedianPb } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const MU = require('./CGCL.mult');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CGCL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CGCL.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const SRC = 'Capri Global presentations and calls (Q4FY26-Q1FY27), Annual Reports FY23 and FY26, Screener.in (consolidated), GAM Research';
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1; // FY26 in actuals
const Q1 = C.q1fy27, G = C.guidance, QK = C.quarterlyKpis, AK = Object.fromEntries(C.annualKpis.map(k => [k.fy, k]));

// Price and model outputs
const price = M.price.last, shares = F.shares, mcap = price * shares;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.netWorth[b] / shares, eps26 = A.eps[b];
const trailPb = price / bvps26, fwdPbNow = price / F.bvps[1], fwdPeNow = price / F.eps[1];

// Own forward P/B: share-issue-neutral (base) and raw (rule as written), every weekly close
const SER = MU.pbSeries(M), FROM = '2021-04-01';
const PBN = MU.stats(SER, 'neutral', FROM), PBR = MU.stats(SER, 'raw', FROM);
const PBpost = MU.stats(SER, 'raw', '2025-06-12'), PB23 = MU.stats(SER, 'neutral', '2023-04-01');
const fmPb = forwardMedianPb('CGCL', M), fmPe = forwardMedian('CGCL', M);
const fwdPe = forwardSeries('CGCL', M, 'eps').filter(x => x[0] >= '2016-04-01');
const statArr = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const PE21 = statArr(fwdPe, FROM), PE25 = statArr(fwdPe, '2025-04-01');
const r2 = x => Math.round(x * 100) / 100;
const chartSer = SER.filter(x => x.d >= '2018-04-01' && x.d <= ASOF);
const pbChart = { x: chartSer.map(x => x.d), neutral: chartSer.map(x => r2(x.neutral)), raw: chartSer.map(x => r2(x.raw)) };
if (pbChart.x.at(-1) < ASOF) { pbChart.x.push(ASOF); pbChart.neutral.push(r2(fwdPbNow)); pbChart.raw.push(r2(fwdPbNow)); }

// Lender peers at the 30-Sep-2026 close: trailing P/B and P/E vs their own five-year medians, FY26 ROE / ROA
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const at = (s, d) => { const f = (s || []).filter(([x, v]) => x <= d && v != null); return f.length ? f[f.length - 1][1] : null; };
const numOf = s => Number(String(s).replace(/[^0-9.]/g, ''));
function peer(sym) {
  const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
  const wk = at(S.charts.price.Price, ASOF), c = closes[sym] ?? wk, k = c / wk;
  const series = (ch, nm) => (S.charts[ch]?.[nm] || []);
  const med = s => { const v = s.filter(([d, x]) => d >= '2021-09-30' && d <= ASOF && x > 0).map(x => x[1]).sort((a, z) => a - z); return v.length > 50 ? v[Math.floor(v.length / 2)] : null; };
  const pb = at(series('pb', 'Price to book value'), ASOF), pe = at(series('pe', 'Price to Earning'), ASOF);
  const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], i = pl.periods.indexOf('Mar 2026'), j = bs.periods.indexOf('Mar 2026'), j0 = bs.periods.indexOf('Mar 2025');
  const nw = jj => (bs.rows['Equity Capital']?.[jj] || 0) + (bs.rows['Reserves']?.[jj] || 0), ta = jj => bs.rows['Total Assets']?.[jj];
  const pat = pl.rows['Net Profit']?.[i], ok = j >= 0 && j0 >= 0 && nw(j0) > 0;
  return { symbol: sym, basis: S.basis, price: c, mcapCr: Math.round(numOf(S.topRatios['Market Cap']) / numOf(S.topRatios['Current Price']) * c),
    pb: pb ? pb * k : null, pbMed: med(series('pb', 'Price to book value')), pe: pe ? pe * k : null, peMed: med(series('pe', 'Price to Earning')),
    roe: ok ? pat / ((nw(j) + nw(j0)) / 2) * 100 : null, roa: ok ? pat / ((ta(j) + ta(j0)) / 2) * 100 : null };
}
const DR_SYMS = ['BAJFINANCE', 'CHOLAFIN', 'SHRIRAMFIN', 'MUTHOOTFIN', 'SBICARD', 'MANAPPURAM', 'LTF', 'M&MFIN', 'ABCAPITAL', 'POONAWALLA'];
const DR_PE_SYMS = DR_SYMS.filter(s => !['MANAPPURAM', 'POONAWALLA'].includes(s)); // trough earnings (IIFL / MUTHOOTFIN practice)
const GOLD_SYMS = ['MUTHOOTFIN', 'MANAPPURAM', 'IIFL'], SMALL_SYMS = ['CREDITACC', 'APTUS', 'HOMEFIRST'];
const PEER_SYMS = ['CGCL', ...DR_SYMS, 'IIFL', 'CREDITACC', 'FIVESTAR', 'APTUS', 'HOMEFIRST', 'HDBFS', 'BAJAJHFL'];
const PEERS = PEER_SYMS.map(peer), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
PEERS.forEach(p => { p.pbVs = p.pb && p.pbMed ? (p.pb / p.pbMed - 1) * 100 : null; p.peVs = p.pe && p.peMed ? (p.pe / p.peMed - 1) * 100 : null; });
['FIVESTAR', 'HDBFS', 'BAJAJHFL'].forEach(s => { P[s].pbVs = null; P[s].peVs = null; }); // listed Nov-2022 / Jul-2025 / Sep-2024: no five-year median
const medOf = a => { const s = a.filter(x => x != null).sort((x, y) => x - y), m = s.length / 2; return s.length % 2 ? s[Math.floor(m)] : (s[m - 1] + s[m]) / 2; };
const sectorPbDr = medOf(DR_SYMS.map(s => P[s].pbVs)), sectorPeDr = medOf(DR_PE_SYMS.map(s => P[s].peVs));
const goldPbDr = medOf(GOLD_SYMS.map(s => P[s].pbVs)), smallPbDr = medOf(SMALL_SYMS.map(s => P[s].pbVs));
const shortName = s => ({ CGCL: 'Capri Global', BAJFINANCE: 'Bajaj Finance', CHOLAFIN: 'Cholamandalam', SHRIRAMFIN: 'Shriram Finance', MUTHOOTFIN: 'Muthoot Finance', SBICARD: 'SBI Cards', MANAPPURAM: 'Manappuram', LTF: 'L&T Finance', 'M&MFIN': 'M&M Financial', ABCAPITAL: 'Aditya Birla Capital', POONAWALLA: 'Poonawalla Fincorp', IIFL: 'IIFL Finance', CREDITACC: 'CreditAccess Grameen', FIVESTAR: 'Five-Star Business', APTUS: 'Aptus Value Housing', HOMEFIRST: 'Home First Finance', HDBFS: 'HDB Financial', BAJAJHFL: 'Bajaj Housing Finance' }[s] || s);

// Multiple derivation: own (issue-neutral) median × (1 + sector move), to 0.05x (P/B) / 0.5x (P/E)
const k = f => 1 + f / 100, p05 = x => Math.round(x * 20) / 20, h05 = x => Math.round(x * 2) / 2;
const pbRaw = PBN.med * k(sectorPbDr), pbDerived = p05(pbRaw);
const peRaw = PE21.med * k(sectorPeDr), peDerived = h05(peRaw);
const SENS = { rule: p05(PBR.med * k(sectorPbDr)), noSector: p05(PBN.med), gold: p05(PBN.med * k(goldPbDr)), small: p05(PBN.med * k(smallPbDr)), post: p05(PBpost.med * k(sectorPbDr)), bull: p05(PBN.p75 * k(sectorPbDr)), bear: p05(PBN.p25 * k(sectorPbDr)), pe25: h05(PE25.med * k(sectorPeDr)) };
const tpAt = x => Math.round(x * bvSep28 / 10) * 10;
const mB = AS.valuation.blend.methods[0].multiple, mE = AS.valuation.blend.methods[3].multiple;
if (Math.abs(pbDerived - pbMult) > 0.001) console.warn(`CGCL: derived P/B ${pbDerived}x (raw ${pbRaw.toFixed(3)}) differs from assumptions ${pbMult}x`);
if (Math.abs(peDerived - peMult) > 0.001) console.warn(`CGCL: derived P/E ${peDerived}x (raw ${peRaw.toFixed(3)}) differs from assumptions ${peMult}x`);
if (mB.bull !== SENS.bull || mB.bear !== SENS.bear) console.warn(`CGCL: bull/bear P/B should be ${SENS.bull}x / ${SENS.bear}x`);

// Sensitivities used in the text
const cc10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100; // 10bp of credit cost, % of FY28E PAT
const crarProxy = F.equityToAum.map(x => x); // net worth ÷ on-book loans (%), the engine's capital proxy

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const ST = D.street.brokers, tps = ST.map(s => s.tp), tpMed = medOf(tps), icici = ST[0];
const onSep28 = x => x * F.bvps[1] / bvSep28; // a multiple of FY28E book restated on Sep-28E book

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, fin, fi, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, SRC, shortDate, b, Q1, G, QK, AK,
  price, shares, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26, trailPb, fwdPbNow, fwdPeNow, MU, SER, PBN, PBR, PBpost, PB23, fmPb, fmPe,
  PE21, PE25, pbChart, PEERS, P, DR_SYMS, DR_PE_SYMS, GOLD_SYMS, SMALL_SYMS, sectorPbDr, sectorPeDr, goldPbDr, smallPbDr, shortName,
  pbRaw, pbDerived, peRaw, peDerived, SENS, tpAt, cc10, crarProxy, rating, buyBelow, sellAbove, ST, tpMed, icici, onSep28 };
