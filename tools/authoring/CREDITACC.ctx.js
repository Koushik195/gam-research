// CreditAccess Grameen initiation: shared context for the Part B files (research.js, part2-6). Loads the research JSONs
// and the built model and computes the valuation inputs once. As of 30-Sep-2026 (Q1FY27 basis).
// PEER SET AND METHOD (P/B on Sep-28E book, PLAYBOOK §4/§7b, LENDER-NOTES):
// - Microfinance set: Bandhan Bank (published; ex-Bandhan-Financial MFI, still ~half micro-loans) and Five-Star (small-business
//   lender, listed Nov-2022: no five-year median, sensitivity only). Fusion Finance and Spandana Sphoorty have no Screener
//   files in our data. Fewer than three usable names, so the set is widened under the thin-peer rule to Cholamandalam,
//   Poonawalla and Bajaj Finance (the closest retail NBFCs brokers compare it with; lead's instruction). Base set =
//   BANDHANBNK, CHOLAFIN, POONAWALLA, BAJFINANCE; CreditAccess excluded (itself).
// - Set move = median of each name's P/B at the 30-Sep-2026 close vs its five-year median (from 30-Sep-2021), on EXACT book
//   (price ÷ Screener book value per share at each date), not Screener's P/B chart rounded to 0.1x (§7c power-set note).
// - Own multiple: house forwardMedianPb (no trough years for P/B). Stock-specific de-rating since the stress cycle began
//   (Oct-2024, HAVELLS/BANDHANBNK pattern): publish on the rule; post-break window × same-window set move shown and put on
//   the cover as the value we would underwrite.
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian, forwardMedianPb } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CREDITACC', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CREDITACC.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'CREDITACC', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1; // FY26
const Q1 = C.q1fy27, G = C.guidance, QK = C.quarterlyKpis, AK = Object.fromEntries(C.annualKpis.map(k => [k.fy, k]));
const med = a => { const s = a.filter(x => x != null).slice().sort((x, y) => x - y), m = s.length / 2; return !s.length ? null : s.length % 2 ? s[Math.floor(m)] : (s[m - 1] + s[m]) / 2; };
const houseMed = (s, f = () => true) => { const v = s.filter(f).map(x => x[1]).sort((x, y) => x - y); return v.length ? v[Math.floor(v.length / 2)] : null; };

// Price and model outputs
const price = M.price.last, shares = F.shares, mcap = price * shares;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.bvps[b], eps26 = A.eps[b], bvpsJun26 = Q1.equity / shares;
const trailPbNow = price / bvps26, fwdPbNow = price / F.bvps[1], fwdPeNow = price / F.eps[1], pbSep28Now = price / bvSep28;

// Own forward P/B and P/E (house tools) and windows
const fmPb = forwardMedianPb('CREDITACC', M), fmPe = forwardMedian('CREDITACC', M);
const pbAll = fmPb.median;
const pbPre = houseMed(fmPb.series, ([d]) => d >= '2021-04-01' && d < '2024-10-01');
const pbPost = houseMed(fmPb.series, ([d]) => d >= '2024-10-01'), pbLast12 = houseMed(fmPb.series, ([d]) => d >= '2025-10-01');
const pbPostMin = Math.min(...fmPb.series.filter(([d]) => d >= '2024-10-01').map(x => x[1]));
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const bookBy = {}; A.labels.forEach((l, i) => (bookBy[2000 + +l.slice(2, 4)] = A.bvps[i])); F.years.forEach((y, i) => (bookBy[2000 + +y.slice(2, 4)] = F.bvps[i]));
const exact = S.charts.price.Price.filter(([d]) => d >= '2021-04-01' && d <= ASOF).map(([d, p]) => [d, p / bookBy[fyOf(d)]]);
const exactAll = med(exact.map(x => x[1]));
const fwdPb = forwardSeries('CREDITACC', M, 'bvps').filter(x => x[0] >= '2019-04-01');
const fwdPbChart = fwdPb.at(-1)[0] < ASOF ? [...fwdPb, [ASOF, Math.round(fwdPbNow * 10) / 10]] : fwdPb;
const peSer = forwardSeries('CREDITACC', M, 'eps').filter(x => x[0] >= '2021-04-01');
const pePostMin = Math.min(...peSer.filter(([d]) => d >= '2024-10-01').map(x => x[1]));

// Peers at the 30-Sep-2026 close: exact trailing P/B vs own median over a window; Screener P/E vs five-year median; ROE/ROA FY26
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const at = (s, d) => { const f = (s || []).filter(([x, v]) => x <= d && v != null); return f.length ? f[f.length - 1][1] : null; };
const numOf = s => Number(String(s).replace(/[^0-9.]/g, ''));
const PJ = {}; const pj = s => (PJ[s] ||= JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8')));
function pbMove(sym, from = '2021-09-30') {
  const P = pj(sym), bv = P.charts.pb['Book value'], px = P.charts.price.Price.filter(([d]) => d <= ASOF);
  const bookAt = d => at(bv, d), ser = px.filter(([d]) => d >= from).map(([d, p]) => p / bookAt(d)).filter(x => x > 0);
  const now = (closes[sym] ?? px.at(-1)[1]) / bookAt(ASOF), m = houseMed(ser.map(x => [0, x]));
  return { now, med: m, move: (now / m - 1) * 100 };
}
function peer(sym) {
  const P = pj(sym), wk = at(P.charts.price.Price, ASOF), c = closes[sym] ?? wk, k = c / wk;
  const ser = nm => P.charts.pe?.[nm] || [];
  const pe = at(ser('Price to Earning'), ASOF), peV = ser('Price to Earning').filter(([d, x]) => d >= '2021-09-30' && d <= ASOF && x > 0).map(x => x[1]).sort((a, z) => a - z);
  const T = P.tables['profit-loss'], bs = P.tables['balance-sheet'], i = T.periods.indexOf('Mar 2026'), j = bs.periods.indexOf('Mar 2026'), j0 = bs.periods.indexOf('Mar 2025');
  const nw = jj => (bs.rows['Equity Capital']?.[jj] || 0) + (bs.rows.Reserves?.[jj] || 0), ta = jj => bs.rows['Total Assets']?.[jj];
  const pat = T.rows['Net Profit']?.[i], ok = j >= 0 && j0 >= 0;
  const pb5 = pbMove(sym), peMed = peV.length > 50 ? peV[Math.floor(peV.length / 2)] : null;
  return { symbol: sym, basis: P.basis, price: c, mcapCr: Math.round(numOf(P.topRatios['Market Cap']) / numOf(P.topRatios['Current Price']) * c),
    pb: pb5.now, pbMed: pb5.med, pbVs: pb5.move, pe: pe > 0 ? pe * k : null, peMed, peVs: pe > 0 && peMed ? (pe * k / peMed - 1) * 100 : null,
    roe: ok ? pat / ((nw(j) + nw(j0)) / 2) * 100 : null, roa: ok ? pat / ((ta(j) + ta(j0)) / 2) * 100 : null };
}
const SET = ['BANDHANBNK', 'CHOLAFIN', 'POONAWALLA', 'BAJFINANCE'];
const WIDE = ['BAJFINANCE', 'CHOLAFIN', 'SHRIRAMFIN', 'MUTHOOTFIN', 'SBICARD', 'MANAPPURAM', 'LTF', 'M&MFIN', 'ABCAPITAL', 'POONAWALLA'];
const PEER_SYMS = ['CREDITACC', 'BANDHANBNK', 'FIVESTAR', 'CHOLAFIN', 'POONAWALLA', 'BAJFINANCE', 'SHRIRAMFIN', 'MUTHOOTFIN', 'SBICARD', 'MANAPPURAM', 'LTF', 'M&MFIN', 'ABCAPITAL'];
const PEERS = PEER_SYMS.map(peer), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const setMove = med(SET.map(s => P[s].pbVs)), setPeMove = med(SET.map(s => P[s].peVs));
const winMove = (from, syms = SET) => med(syms.map(s => pbMove(s, from).move));
const movePost = winMove('2024-10-01'), moveLast12 = winMove('2025-10-01');
const wideMove = med(WIDE.map(s => P[s].pbVs)), fiveMove = med([...SET, 'FIVESTAR'].map(s => P[s].pbVs)), mfiMove = P.BANDHANBNK.pbVs;
const selfMove = P.CREDITACC.pbVs;
const nameOf = s => ({ CREDITACC: 'CreditAccess Grameen', BANDHANBNK: 'Bandhan Bank', FIVESTAR: 'Five-Star Business Finance', CHOLAFIN: 'Cholamandalam Inv. & Fin.', POONAWALLA: 'Poonawalla Fincorp', BAJFINANCE: 'Bajaj Finance', SHRIRAMFIN: 'Shriram Finance', MUTHOOTFIN: 'Muthoot Finance', SBICARD: 'SBI Cards', MANAPPURAM: 'Manappuram Finance', LTF: 'L&T Finance', 'M&MFIN': 'M&M Financial', ABCAPITAL: 'Aditya Birla Capital' }[s] || s);

// Multiple derivation and sensitivity rows (₹ per share on Sep-28E book)
const r01 = x => Math.round(x * 10) / 10;
const pbDerived = r01(pbAll * (1 + setMove / 100)), peDerived = Math.round(fmPe.median * (1 + setPeMove / 100) * 2) / 2;
if (Math.abs(pbDerived - pbMult) > 0.05) console.warn(`CREDITACC: derived P/B ${pbDerived}x differs from assumptions ${pbMult}x`);
if (Math.abs(peDerived - peMult) > 0.25) console.warn(`CREDITACC: derived P/E ${peDerived}x differs from assumptions ${peMult}x`);
const pbM = AS.valuation.blend.methods[0].multiple;
if (pbM.bull !== pbPre || pbM.bear !== pbPostMin) console.warn(`CREDITACC: bull/bear P/B should be ${pbPre}x / ${pbPostMin}x`);
const tpAt = x => Math.round(x * bvSep28 / 10) * 10;
const sens = [
  ['Exact weekly series, all dates', exactAll, setMove],
  ['Ten listed lenders as the set (Poonawalla report\'s set)', pbAll, wideMove],
  ['Base set plus Five-Star (listed Nov-2022)', pbAll, fiveMove],
  ['Microfinance only (Bandhan Bank)', pbAll, mfiMove],
  ['No sector factor', pbAll, 0],
  ['Post-break window since Oct-2024 × same-window set move', pbPost, movePost],
  ['Last 12 months × same-window set move', pbLast12, moveLast12],
  ['Pre-stress median (Apr-2021 to Sep-2024), no factor', pbPre, 0],
  ['CreditAccess\'s own move applied (not the rule; §7c)', pbAll, selfMove],
].map(([k, base, mvv]) => { const x = r01(base * (1 + mvv / 100)); return { k, base, move: mvv, mult: x, tp: tpAt(x), up: (tpAt(x) / price - 1) * 100 }; });
const underwrite = sens[5]; // post-break window × same-window move: the value we would underwrite

// Sensitivities used in the text
const cc10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100; // 10bp of credit cost, % of FY28E PAT
const rest27 = (F.pat[0] - Q1.pat) / 3; // FY27E PAT still needed per quarter after Q1

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
// Street as it stood on 30-Sep-2026
const ST = D.street.brokers, CONS = D.street.consensus, SE = D.street.estimates;
const tps = ST.map(s => s.tp), tpHi = Math.max(...tps), tpLo = Math.min(...tps), tpMed = med(tps);
const onSep28 = x => x * F.bvps[1] / bvSep28; // a multiple of FY28E book restated on Sep-28E book
const streetOnOurs = tpAt(onSep28(2.5));

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, fin, fi, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, shortDate, b, Q1, G, QK, AK, med,
  price, shares, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26, bvpsJun26, trailPbNow, fwdPbNow, fwdPeNow, pbSep28Now,
  fmPb, fmPe, pbAll, pbPre, pbPost, pbLast12, pbPostMin, exactAll, fwdPb, fwdPbChart, peSer, pePostMin,
  PEERS, P, SET, WIDE, setMove, setPeMove, movePost, moveLast12, wideMove, fiveMove, mfiMove, selfMove, nameOf, pbDerived, peDerived, tpAt, sens, underwrite,
  cc10, rest27, rating, buyBelow, sellAbove, ST, CONS, SE, tpHi, tpLo, tpMed, onSep28, streetOnOurs };
