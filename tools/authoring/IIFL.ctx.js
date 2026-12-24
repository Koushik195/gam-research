// IIFL Finance initiation: shared context for the Part B files (research.js, part2-6). Loads the research JSONs and the
// built model and computes the valuation inputs once: forward P/B and P/E history (house window from Apr-2021), a
// rights-issue-neutral P/B series (sensitivity), lender peers' P/B / P/E against their five-year medians (IIFL excluded),
// the multiple derivation, the street SOTP restated on our book (cross-check), the equity-raise sensitivity and the rating.
// As of 30-Sep-2026 (Q1FY27 basis).
//
// PEER SET (matches Team A's published lender reports, MUTHOOTFIN.ctx.js / POONAWALLA.ctx.js): BAJFINANCE, CHOLAFIN,
// SHRIRAMFIN, MUTHOOTFIN, SBICARD, MANAPPURAM, LTF, M&MFIN, ABCAPITAL, POONAWALLA. IIFL is in none of their sets, so all ten
// apply here. HDBFS (listed Jul-2025) and BAJAJHFL (Sep-2024) have no five-year median: shown, not used. ABCAPITAL is read from
// data/raw/ABCAPITAL/screener.json (standalone lender fetch), exactly as MUTHOOTFIN and POONAWALLA did. P/E (cross-check only):
// MANAPPURAM (FY26 EPS ~60% below FY24, Asirvad losses) and POONAWALLA (FY25 loss) are left out as trough-distorted.
// Gold sub-set (MUTHOOTFIN, MANAPPURAM) is a sensitivity row only.
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian, forwardMedianPb } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const { lenderHistory, baseOf, projectLender } = require('../../src/forecast-lender');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'IIFL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'IIFL.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'IIFL', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const SRC = 'IIFL Finance presentations (Q4FY26, Q1FY27), RBI, Screener.in (consolidated), GAM Research';
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1; // FY26 in actuals
const Q1 = C.q1fy27, F26 = C.fy26, F25 = C.fy25, G = C.guidance, EN = C.entities;

// Price and model outputs
const price = M.price.last, shares = F.shares, mcap = price * shares;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.bvps[b], eps26 = A.eps[b];
const trailPb = price / bvps26, fwdPbNow = price / F.bvps[1], fwdPeNow = price / F.eps[1];

// Forward P/B and P/E history (price ÷ next full-year book / EPS), house window from Apr-2021
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const fwdPb = forwardSeries('IIFL', M, 'bvps').filter(x => x[0] >= '2016-04-01');
const fwdPe = forwardSeries('IIFL', M, 'eps').filter(x => x[0] >= '2016-04-01');
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const fmPb = forwardMedianPb('IIFL', M), fmPe = forwardMedian('IIFL', M);
const PB21 = stat(fwdPb, '2021-04-01'), PB23 = stat(fwdPb, '2023-04-01'), PB2y = stat(fwdPb, '2024-10-01'), PBpost = stat(fwdPb, '2024-10-01');
const PE21 = { med: fmPe.median, all: fmPe.medianAll, troughs: fmPe.troughYears };
const minDate = (s, from, v) => (s.find(x => x[0] >= from && x[1] === v) || [''])[0];
if (Math.abs(fmPb.median - PB21.med) > 1e-9) console.warn('IIFL: house forward P/B median differs from the window stat');
const fwdPbChart = fwdPb.at(-1)[0] < ASOF ? [...fwdPb, [ASOF, Math.round(fwdPbNow * 10) / 10]] : fwdPb;

// Rights issue (2024): share-issue-neutral forward P/B (GODREJPROP/PRESTIGE method). Before the issue, the next-year book
// (FY25) already contains the proceeds; adding the proceeds to market value puts price and book on the same footing.
const RIGHTS = C.capital.rights; // { date, proceeds (₹ cr), preShares, newShares (crore) }
const bvOfFy = fy => A.bvps[A.labels.indexOf(`FY${String(fy).slice(2)}`)] ?? F.bvps[F.years.indexOf(`FY${String(fy).slice(2)}E`)];
const postShares = RIGHTS.preShares + RIGHTS.newShares;
const fwdPbNeutral = fwdPb.map(([d, x]) => { if (d >= RIGHTS.date || fyOf(d) < 2025) return [d, x]; const bv = bvOfFy(fyOf(d)), px = x * bv; return [d, (px * RIGHTS.preShares + RIGHTS.proceeds) / (bv * postShares)]; });
const PB21N = stat(fwdPbNeutral, '2021-04-01');

// Peers at the 30-Sep-2026 close: trailing P/B and P/E vs their own five-year medians, FY26 ROE / ROA (computed from each
// peer's Screener file: asof-peers.js has no P/B or ROA).
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const at = (s, d) => { const f = (s || []).filter(([x, v]) => x <= d && v != null); return f.length ? f[f.length - 1][1] : null; };
const numOf = s => Number(String(s).replace(/[^0-9.]/g, ''));
function peer(sym) {
  const P = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
  const wk = at(P.charts.price.Price, ASOF), c = closes[sym] ?? wk, k = c / wk;
  const series = (ch, nm) => (P.charts[ch]?.[nm] || []);
  const med = s => { const v = s.filter(([d, x]) => d >= '2021-09-30' && d <= ASOF && x > 0).map(x => x[1]).sort((a, z) => a - z); return v.length > 50 ? v[Math.floor(v.length / 2)] : null; };
  const pb = at(series('pb', 'Price to book value'), ASOF), pe = at(series('pe', 'Price to Earning'), ASOF);
  const T = P.tables['profit-loss'], bs = P.tables['balance-sheet'], i = T.periods.indexOf('Mar 2026'), j = bs.periods.indexOf('Mar 2026'), j0 = bs.periods.indexOf('Mar 2025');
  const nw = jj => (bs.rows['Equity Capital']?.[jj] || 0) + (bs.rows['Reserves']?.[jj] || 0), ta = jj => bs.rows['Total Assets']?.[jj];
  const pat = T.rows['Net Profit']?.[i], rev = T.rows['Revenue']?.[i], rev0 = T.rows['Revenue']?.[i - 1];
  const ok = j >= 0 && j0 >= 0 && nw(j) > 0 && nw(j0) > 0;
  return { symbol: sym, price: c, mcapCr: Math.round(numOf(P.topRatios['Market Cap']) / numOf(P.topRatios['Current Price']) * c),
    pb: pb > 0 ? pb * k : null, pbMed: med(series('pb', 'Price to book value')), pe: pe > 0 ? pe * k : null, peMed: med(series('pe', 'Price to Earning')),
    roe: ok ? pat / ((nw(j) + nw(j0)) / 2) * 100 : null, roa: ok ? pat / ((ta(j) + ta(j0)) / 2) * 100 : null, revG: rev && rev0 ? (rev / rev0 - 1) * 100 : null, pat };
}
const PEER_SYMS = ['IIFL', 'MUTHOOTFIN', 'MANAPPURAM', 'BAJFINANCE', 'CHOLAFIN', 'SHRIRAMFIN', 'SBICARD', 'LTF', 'M&MFIN', 'ABCAPITAL', 'POONAWALLA', 'HDBFS', 'BAJAJHFL'];
const PEERS = PEER_SYMS.map(peer), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
PEERS.forEach(p => { p.pbVs = p.pb && p.pbMed ? (p.pb / p.pbMed - 1) * 100 : null; p.peVs = p.pe && p.peMed ? (p.pe / p.peMed - 1) * 100 : null; });
const DR_SYMS = ['BAJFINANCE', 'CHOLAFIN', 'SHRIRAMFIN', 'MUTHOOTFIN', 'SBICARD', 'MANAPPURAM', 'LTF', 'M&MFIN', 'ABCAPITAL', 'POONAWALLA'];
const DR_PE_SYMS = DR_SYMS.filter(s => !['MANAPPURAM', 'POONAWALLA'].includes(s));
const GOLD_SYMS = ['MUTHOOTFIN', 'MANAPPURAM'];
const medOf = a => { const s = a.filter(x => x != null).sort((x, y) => x - y), m = s.length / 2; return s.length % 2 ? s[Math.floor(m)] : (s[m - 1] + s[m]) / 2; };
const sectorPbDr = medOf(DR_SYMS.map(s => P[s].pbVs)), sectorPeDr = medOf(DR_PE_SYMS.map(s => P[s].peVs)), goldPbDr = medOf(GOLD_SYMS.map(s => P[s].pbVs));
const shortName = s => ({ IIFL: 'IIFL Finance', MUTHOOTFIN: 'Muthoot Finance', MANAPPURAM: 'Manappuram Finance', BAJFINANCE: 'Bajaj Finance', CHOLAFIN: 'Cholamandalam', SHRIRAMFIN: 'Shriram Finance', SBICARD: 'SBI Cards', LTF: 'L&T Finance', 'M&MFIN': 'M&M Financial', ABCAPITAL: 'Aditya Birla Capital', POONAWALLA: 'Poonawalla Fincorp', HDBFS: 'HDB Financial', BAJAJHFL: 'Bajaj Housing Finance' }[s] || s);

// Multiple derivation: own median × sector move (PLAYBOOK §4 / §7c; no regime or growth factor in the base)
const pbRaw = PB21.med * (1 + sectorPbDr / 100), peRaw = PE21.med * (1 + sectorPeDr / 100);
const pbDerived = Math.round(pbRaw * 20) / 20, peDerived = Math.round(peRaw * 2) / 2; // nearest 0.05x / 0.5x
if (Math.abs(pbDerived - pbMult) > 0.001) console.warn(`IIFL: derived P/B ${pbDerived}x (raw ${pbRaw.toFixed(3)}) differs from assumptions ${pbMult}x`);
if (Math.abs(peDerived - peMult) > 0.001) console.warn(`IIFL: derived P/E ${peDerived}x (raw ${peRaw.toFixed(3)}) differs from assumptions ${peMult}x`);
const SENS = { rule: pbDerived, neutral: Math.round(PB21N.med * (1 + sectorPbDr / 100) * 20) / 20, post: Math.round(PBpost.med * (1 + sectorPbDr / 100) * 20) / 20, gold: Math.round(PB21.med * (1 + goldPbDr / 100) * 20) / 20, noSector: Math.round(PB21.med * 20) / 20 };

// Street SOTP (Motilal Oswal, Mar-28E) restated on our Sep-28E book: its parts' share of attributable book and multiples
const MO = D.street.brokers.find(s => s.broker === 'Motilal Oswal'), MOS = MO.sotp; // [name, stake%, value ₹bn, ₹/sh, multiple]
const moBook = MOS.map(r => r[2] / r[4]), moBookTot = moBook.reduce((s, x) => s + x, 0);
const SOTP = MOS.map((r, i) => ({ name: r[0], stake: r[1], mult: r[4], share: moBook[i] / moBookTot, value: moBook[i] / moBookTot * bvSep28 * r[4] }));
const sotpPs = SOTP.reduce((s, p) => s + p.value, 0), sotpMult = sotpPs / bvSep28, moConsMult = MO.tp / MO.estimates.bvFY28;

// Equity raise sensitivity: ₹3,000 cr at the 30-Sep close in FY27E, same engine
const RAISE = 3000, asR = JSON.parse(JSON.stringify(AS));
asR.capitalRaise = [RAISE, 0, 0]; asR.newShares = [RAISE / price, 0, 0];
const FR = projectLender(M, asR, baseOf(M, asR, lenderHistory(M, asR)));
const RAISED = { bvSep28: (FR.bvps[1] + FR.bvps[2]) / 2, epsSep28: (FR.eps[1] + FR.eps[2]) / 2, roe28: FR.roe[1], newShares: RAISE / price };
RAISED.tp = Math.round(RAISED.bvSep28 * pbMult / 10) * 10;

// Sensitivities used in the text
const cc10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100; // 10bp of credit cost, % of FY28E PAT
const rest27 = (F.patAttrib[0] - Q1.patAttrib) / 3;

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;

// Street as it stood on 30-Sep-2026
const ST = D.street.brokers, tps = ST.map(s => s.tp).filter(x => x), tpHi = Math.max(...tps), tpLo = Math.min(...tps), tpMed = medOf(tps);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, fin, fi, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, SRC, shortDate, b, Q1, F26, F25, G, EN,
  price, shares, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26, trailPb, fwdPbNow, fwdPeNow, fyOf,
  fwdPb, fwdPbChart, fwdPe, PB21, PB23, PB2y, PBpost, PB21N, PE21, fmPb, fmPe, minDate, RIGHTS,
  PEERS, P, DR_SYMS, DR_PE_SYMS, GOLD_SYMS, sectorPbDr, sectorPeDr, goldPbDr, shortName, pbRaw, peRaw, pbDerived, peDerived, SENS,
  MO, SOTP, sotpPs, sotpMult, moConsMult, RAISE, RAISED, cc10, rest27, rating, buyBelow, sellAbove, ST, tpHi, tpLo, tpMed, medOf };
