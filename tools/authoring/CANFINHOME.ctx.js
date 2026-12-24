// Can Fin Homes initiation: shared context for the Part B files (research.js, part2-6). Loads the research JSONs, the
// built model and the multiple derivation (CANFINHOME.mult.js) and computes peers, street and rating inputs once.
// As of 30-Sep-2026 (Q1FY27 basis).
// HOUSING-FINANCE SET (eighth batch guide): LICHSGFIN, PNBHOUSING, CANFINHOME, AAVAS, HOMEFIRST, APTUS, AADHARHFC, BAJAJHFL.
//   P/B factor (base) = five-year window on exact book, excluding self: LICHSGFIN, PNBHOUSING, AAVAS, HOMEFIRST, APTUS.
//   AADHARHFC (listed May-2024) and BAJAJHFL (Sep-2024): no five-year history -> 12-month sensitivity row only.
//   SAMMAANCAP: legacy-book losses and a ~39% book cut in FY26 distort its P/B history -> sensitivity row only.
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const MU = require('./CANFINHOME.mult');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CANFINHOME', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CANFINHOME.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const SRC = 'Can Fin Homes presentations, calls and annual reports (FY24-Q1FY27), Screener.in (standalone), GAM Research';
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1; // FY26
const Q1 = C.q1fy27, G27 = C.fy27Guidance, F26 = C.fy26, GV = C.governance, FR = GV.fraud2023;

// Price and model outputs
const price = M.price.last, shares = F.shares, mcap = price * shares;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.netWorth[b] / shares, eps26 = A.eps[b], eps26x = F26.oneOffs.patExOneOffs / shares;
const bvJun26 = Q1.netWorth / shares;
const trailPb = price / bvps26, trailPbJun = price / bvJun26, fwdPbNow = price / F.bvps[1], fwdPeNow = price / F.eps[1], trailPe = price / eps26, trailPeX = price / eps26x;
const HPB = MU.HPB, PB5 = MU.PB5, PE5 = MU.PE5;
if (Math.abs(MU.MULT.pb.base - pbMult) > 0.001) console.warn(`CANFINHOME: derived P/B ${MU.MULT.pb.base}x differs from assumptions ${pbMult}x`);
if (Math.abs(MU.MULT.pe.base - peMult) > 0.001) console.warn(`CANFINHOME: derived P/E ${MU.MULT.pe.base}x differs from assumptions ${peMult}x`);
const tpAt = x => Math.round(x * bvSep28);
const sens12 = MU.SENS[1], tp12 = tpAt(sens12.m);

// Peers at the 30-Sep-2026 close: exact-book P/B (mult rows), Screener P/E scaled to the close, FY26 ROE / ROA
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const at = (s, d) => { const f = (s || []).filter(([x, v]) => x <= d && v != null); return f.length ? f[f.length - 1][1] : null; };
const numOf = s => Number(String(s).replace(/[^0-9.]/g, ''));
const pb12 = Object.fromEntries(MU.PB12.rows.map(r => [r.s, r]));
const pb5 = Object.fromEntries([...MU.PBS.rows, MU.OWN5].map(r => [r.s, r]));
function peer(sym) {
  const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
  const wk = at(S.charts.price.Price, ASOF), c = closes[sym] ?? wk, k = c / wk;
  const pe = at(S.charts.pe?.['Price to Earning'], ASOF);
  const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], i = pl.periods.indexOf('Mar 2026'), j = bs.periods.indexOf('Mar 2026'), j0 = bs.periods.indexOf('Mar 2025');
  const nw = jj => (bs.rows['Equity Capital']?.[jj] || 0) + (bs.rows.Reserves?.[jj] || 0), ta = jj => bs.rows['Total Assets']?.[jj];
  const pat = pl.rows['Net Profit']?.[i];
  return { symbol: sym, price: c, mcapCr: Math.round(numOf(S.topRatios['Market Cap']) / numOf(S.topRatios['Current Price']) * c), assetsCr: ta(j),
    pb: pb12[sym]?.cur ?? pb5[sym]?.cur, pbMed5: pb5[sym]?.med, pbVs5: pb5[sym]?.move, pbMed12: pb12[sym]?.med, pe: pe ? pe * k : null,
    roe: pat / ((nw(j) + nw(j0)) / 2) * 100, roa: pat / ((ta(j) + ta(j0)) / 2) * 100 };
}
const HFC = ['LICHSGFIN', 'PNBHOUSING', 'AAVAS', 'HOMEFIRST', 'APTUS', 'AADHARHFC', 'BAJAJHFL'];
const PEERS = [...HFC, 'SAMMAANCAP', 'CANFINHOME'].map(peer), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const shortName = s => ({ BAJAJHFL: 'Bajaj Housing Finance', LICHSGFIN: 'LIC Housing Finance', PNBHOUSING: 'PNB Housing Finance', CANFINHOME: 'Can Fin Homes', AAVAS: 'Aavas Financiers', APTUS: 'Aptus Value Housing', HOMEFIRST: 'Home First Finance', AADHARHFC: 'Aadhar Housing Finance', SAMMAANCAP: 'Sammaan Capital' }[s] || s);
const medOf = a => { const s = a.filter(x => x != null).sort((x, y) => x - y), m = s.length / 2; return s.length ? (s.length % 2 ? s[Math.floor(m)] : (s[m - 1] + s[m]) / 2) : null; };

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));

// Street as it stood on 30-Sep-2026
const ST = D.street.brokers, cur = ST.filter(s => !s.stale), CONS = D.street.consensus;
const tps = cur.map(s => s.tp), tpHi = Math.max(...tps), tpLo = Math.min(...tps), tpMed = medOf(tps);
const streetPbSep28 = tpMed / bvSep28;

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, fin, fi, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, SRC, shortDate, b, Q1, G27, F26, GV, FR, MU,
  price, shares, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26, eps26x, bvJun26, trailPb, trailPbJun, fwdPbNow, fwdPeNow, trailPe, trailPeX,
  HPB, PB5, PE5, tpAt, sens12, tp12, PEERS, P, HFC, shortName, medOf, rating, buyBelow, sellAbove, ST, cur, CONS, tpHi, tpLo, tpMed, streetPbSep28 };

if (require.main === module) {
  console.log({ price, trailPb: n2(trailPb), trailPbJun: n2(trailPbJun), fwdPbNow: n2(fwdPbNow), trailPe: n2(trailPe), trailPeX: n2(trailPeX), tp: V.tp, up: n1(V.upside), rating, buyBelow, sellAbove, tp12, tpMed, streetPbSep28: n2(streetPbSep28) });
  PEERS.forEach(p => console.log(p.symbol, n2(p.pb), p.pbMed5 && n2(p.pbMed5), p.pbVs5 != null ? n1(p.pbVs5) : '-', p.pe && n1(p.pe), n1(p.roe), n2(p.roa), p.mcapCr));
}
