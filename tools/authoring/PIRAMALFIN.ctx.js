// Piramal Finance initiation: shared context for the Part B files (research.js, part2-6). Loads the research JSONs
// and the built model, and computes the valuation inputs once: the stock's own forward P/B and P/E since the
// 7-Nov-2025 listing (all weekly closes), the lender set's P/B and P/E move over the same window and over five years,
// the multiple derivation, the equity-raise effect, the MOSL-style sum of the parts, street inputs and the rating.
// Written as of 30-Sep-2026 (Q1FY27 basis).
//
// PEER SET (lenders; matches CHOLAFIN / LTF / POONAWALLA.ctx.js): BAJFINANCE, CHOLAFIN, SHRIRAMFIN, MUTHOOTFIN, SBICARD,
// LTF, M&MFIN, POONAWALLA, ABCAPITAL (nine names; Piramal is not one of them, so nothing to exclude). Left out of the
// move: BAJAJHFL (listed Sep-2024) and HDBFS (listed Jul-2025) only on the five-year basis; MANAPPURAM is shown as a
// sensitivity row, as LTF did. ABCAPITAL is read from data/raw/ABCAPITAL/screener.json (standalone), as the three
// published lender reports did.
// WINDOW: FY24 was a loss year for Piramal Enterprises, so the turnaround rule (24-Nov) starts the own window on
// 1-Apr-2025. But the PIRAMALFIN price history only begins at the 7-Nov-2025 listing: Screener's earlier prices are
// DHFL's old listing (delisted 2021) and PEL's Apr-Sep 2025 prices are not in our data. The own window is therefore the
// stock's whole listed life (7-Nov-2025 to 30-Sep-2026, ~11 months, every weekly close), paired with the set's move over
// the same window (HYUNDAI / BAJAJHFL / HDBFS practice); the five-year move is a sensitivity row.
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const { lenderHistory, baseOf, projectLender } = require('../../src/forecast-lender');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PIRAMALFIN', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PIRAMALFIN.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2025-11-07';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1; // FY26
const Q1 = C.q1fy27, G = C.guidance, QK = C.quarterlyKpis, F26 = C.fy26, AK = Object.fromEntries(C.annualKpis.map(k => [k.fy, k]));

// Price and model outputs
const price = M.price.last, shares = F.shares;
// Market value as on the cover: Screener's share count (incl. the 31-Aug-2026 QIP shares) at the 30-Sep close
const RAWTOP = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'PIRAMALFIN', 'screener.json'), 'utf8')).topRatios;
const mcap = Number(String(RAWTOP['Market Cap']).replace(/[^0-9.]/g, '')) / Number(String(RAWTOP['Current Price']).replace(/[^0-9.]/g, '')) * price;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.bvps[b], eps26 = A.eps[b];

// Own forward P/B and P/E on every weekly close since the listing (price ÷ next full fiscal year's book / EPS)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const fwdVal = (fy, key) => (fy === 2027 ? F[key][0] : fy === 2028 ? F[key][1] : null);
const series = M.price.series.filter(([d]) => d >= LISTED && d <= ASOF);
const fwdPb = series.map(([d, p]) => [d, Math.round(p / fwdVal(fyOf(d), 'bvps') * 1000) / 1000]);
const fwdPe = series.map(([d, p]) => [d, Math.round(p / fwdVal(fyOf(d), 'eps') * 100) / 100]);
const qt = (v, q) => v[Math.min(v.length - 1, Math.floor(v.length * q))];
const medOf = a => { const s = a.filter(x => x != null).sort((x, y) => x - y), m = s.length / 2; return s.length % 2 ? s[Math.floor(m)] : (s[m - 1] + s[m]) / 2; };
const stat = (s, from = LISTED, to = ASOF) => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: medOf(v), p25: qt(v, 0.25), p75: qt(v, 0.75), min: v[0], max: v.at(-1), n: v.length }; };
const PB = stat(fwdPb), PBdec = stat(fwdPb, '2025-12-01'), PB26 = stat(fwdPb, '2026-04-01'), PE = stat(fwdPe);
const fwdPbNow = price / F.bvps[1], fwdPeNow = price / F.eps[1];

// Peers at the 30-Sep-2026 close: trailing P/B and P/E vs their own medians (since the listing, and five years)
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const at = (s, d) => { const f = (s || []).filter(([x, v]) => x <= d && v != null); return f.length ? f[f.length - 1][1] : null; };
const numOf = s => Number(String(s).replace(/[^0-9.]/g, ''));
function peer(sym) {
  const P = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
  const wk = at(P.charts.price.Price, ASOF), c = closes[sym] ?? wk, k = c / wk;
  const ser = (ch, nm) => (P.charts[ch]?.[nm] || []);
  const med = (s, from) => { const v = s.filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length > 20 ? medOf(v) : null; };
  const pbS = ser('pb', 'Price to book value'), peS = ser('pe', 'Price to Earning');
  const pb = at(pbS, ASOF), pe = at(peS, ASOF);
  const T = P.tables['profit-loss'], bs = P.tables['balance-sheet'], i = T.periods.indexOf('Mar 2026'), j = bs.periods.indexOf('Mar 2026'), j0 = bs.periods.indexOf('Mar 2025');
  const nw = jj => (bs.rows['Equity Capital']?.[jj] || 0) + (bs.rows['Reserves']?.[jj] || 0), ta = jj => bs.rows['Total Assets']?.[jj];
  const pat = T.rows['Net Profit']?.[i], ok = j >= 0 && j0 >= 0 && nw(j) > 0 && nw(j0) > 0;
  const o = { symbol: sym, price: c, mcapCr: Math.round(numOf(P.topRatios['Market Cap']) / numOf(P.topRatios['Current Price']) * c),
    pb: pb > 0 ? pb * k : null, pe: pe > 0 ? pe * k : null, pbMed5: med(pbS, '2021-09-30'), peMed5: med(peS, '2021-09-30'), pbMedL: med(pbS, LISTED), peMedL: med(peS, LISTED),
    roe: ok ? pat / ((nw(j) + nw(j0)) / 2) * 100 : null, roa: ok ? pat / ((ta(j) + ta(j0)) / 2) * 100 : null };
  const vs = (x, m) => (x && m ? (x / m - 1) * 100 : null);
  return { ...o, pbVs5: vs(o.pb, o.pbMed5), peVs5: vs(o.pe, o.peMed5), pbVsL: vs(o.pb, o.pbMedL), peVsL: vs(o.pe, o.peMedL) };
}
const PEER_SYMS = ['BAJFINANCE', 'CHOLAFIN', 'SHRIRAMFIN', 'MUTHOOTFIN', 'SBICARD', 'LTF', 'M&MFIN', 'POONAWALLA', 'ABCAPITAL', 'BAJAJHFL', 'HDBFS', 'MANAPPURAM'];
const PEERS = PEER_SYMS.map(peer), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const DR_SYMS = ['BAJFINANCE', 'CHOLAFIN', 'SHRIRAMFIN', 'MUTHOOTFIN', 'SBICARD', 'LTF', 'M&MFIN', 'POONAWALLA', 'ABCAPITAL'];
const setMove = (key, syms = DR_SYMS) => medOf(syms.map(s => P[s][key]));
const sectorPbL = setMove('pbVsL'), sectorPeL = setMove('peVsL'), sectorPb5 = setMove('pbVs5'), sectorPe5 = setMove('peVs5');
const sectorPbLmp = setMove('pbVsL', [...DR_SYMS, 'MANAPPURAM']), sectorPbL11 = setMove('pbVsL', [...DR_SYMS, 'BAJAJHFL', 'HDBFS']);
const shortName = s => ({ PIRAMALFIN: 'Piramal Finance', BAJFINANCE: 'Bajaj Finance', CHOLAFIN: 'Cholamandalam', SHRIRAMFIN: 'Shriram Finance', MUTHOOTFIN: 'Muthoot Finance', SBICARD: 'SBI Cards', MANAPPURAM: 'Manappuram', LTF: 'L&T Finance', 'M&MFIN': 'M&M Financial', POONAWALLA: 'Poonawalla Fincorp', ABCAPITAL: 'Aditya Birla Capital', BAJAJHFL: 'Bajaj Housing Finance', HDBFS: 'HDB Financial' }[s] || s);

// Multiple derivation: own median since listing × the set's same-window move; rounded to 0.05x (P/B) / half-turn (P/E)
const r05 = x => Math.round(x * 20) / 20, rHalf = x => Math.round(x * 2) / 2;
const pbDerived = r05(PB.med * (1 + sectorPbL / 100)), peDerived = rHalf(PE.med * (1 + sectorPeL / 100));
const pbBull = r05(PB.p75), pbBear = r05(PB.min);
if (Math.abs(pbDerived - pbMult) > 0.001) console.warn(`PIRAMALFIN: derived P/B ${pbDerived}x differs from assumptions ${pbMult}x`);
if (Math.abs(peDerived - peMult) > 0.001) console.warn(`PIRAMALFIN: derived P/E ${peDerived}x differs from assumptions ${peMult}x`);
const pbM = AS.valuation.blend.methods[0].multiple;
if (pbM.bull !== pbBull || pbM.bear !== pbBear) console.warn(`PIRAMALFIN: bull/bear P/B should be ${pbBull}x / ${pbBear}x`);
const tpAt = m => Math.round(m * bvSep28 / 10) * 10;
const SENS = [
  ['House rule: own median since listing × set move since listing (base)', PB.med, sectorPbL],
  ['Five-year set move instead of the same-window move', PB.med, sectorPb5],
  ['No sector factor (own median only)', PB.med, 0],
  ['Set incl. Manappuram (same window)', PB.med, sectorPbLmp],
  ['Set incl. Bajaj Housing Finance and HDB Financial (same window)', PB.med, sectorPbL11],
  ['Own median from 1-Dec-2025 (listing month skipped)', PBdec.med, sectorPbL],
  ['Own median since 1-Apr-2026 (FY28E book only)', PB26.med, sectorPbL],
].map(([label, med, mv_]) => { const m = r05(med * (1 + mv_ / 100)); return { label, med, move: mv_, mult: m, tp: tpAt(m), up: (tpAt(m) / price - 1) * 100 }; });

// Motilal Oswal-style sum of the parts (cross-check): lending on our multiple of the whole Sep-28E book + MOSL's values
// for the Shriram General Insurance stake, the Pramerica Life JV and the alternatives business (₹ a share, 17-Jul-2026)
const STAKES = { shriramGI: 106, life: 34, alternatives: 40 }, stakeSum = STAKES.shriramGI + STAKES.life + STAKES.alternatives;
const SOTP = { lending: pbMult * bvSep28, perShare: pbMult * bvSep28 + stakeSum };
SOTP.tp = Math.round(SOTP.perShare / 10) * 10; SOTP.up = (SOTP.tp / price - 1) * 100;

// The Aug-2026 QIP (₹2,100 cr, FY27E) and the promoter warrants (₹1,750 cr, FY28E): base vs a run of the same engine without either
const asNo = JSON.parse(JSON.stringify(AS)); asNo.capitalRaise = [0, 0, 0]; asNo.newShares = [0, 0, 0];
const Hh = lenderHistory(M, asNo), Bb = baseOf(M, asNo, Hh), FN = projectLender(M, asNo, Bb);
const bvSep28No = (FN.bvps[1] + FN.bvps[2]) / 2;
const NORAISE = { bvSep28: bvSep28No, tp: tpAt(pbMult * bvSep28No / bvSep28), roe28: FN.roe[1], roe29: FN.roe[2], lev29: FN.leverage[2], eps28: FN.eps[1] };
NORAISE.tp = Math.round(pbMult * bvSep28No / 10) * 10;
const CAP = C.capital2026, RAISE = AS.capitalRaise[0] + AS.capitalRaise[1], raisePx = CAP.qipPrice;

// Sensitivities used in the text
const cc10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100; // 10bp of credit cost, % of FY28E PAT
const cof10 = F.avgBorrowings[1] * 0.001 / F.patAttrib[1] * 100;
const taxedRoe28 = F.roe[1] * 0.75; // ROE if a full 25% tax applied (no shield)

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;

// Street as it stood on 30-Sep-2026
const ST = D.street.brokers, SE = D.street.estimates;
const tps = ST.map(s => s.tp), tpHi = Math.max(...tps), tpLo = Math.min(...tps), tpMed = medOf(tps);
const se = (br, fy) => SE.find(e => e.broker === br && e.fy === fy) || {};

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, fin, fi, ASOF, ASOF_TXT, LISTED, n0, n1, n2, pc, pc1, shortDate, b, Q1, G, QK, F26, AK,
  price, shares, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26,
  fwdPb, fwdPe, PB, PBdec, PB26, PE, fwdPbNow, fwdPeNow, PEERS, P, DR_SYMS, sectorPbL, sectorPeL, sectorPb5, sectorPe5, sectorPbLmp, sectorPbL11, shortName,
  pbDerived, peDerived, pbBull, pbBear, SENS, tpAt, STAKES, stakeSum, SOTP, NORAISE, RAISE, raisePx, CAP, FN, cc10, cof10, taxedRoe28,
  rating, buyBelow, sellAbove, ST, SE, se, tpHi, tpLo, tpMed };
