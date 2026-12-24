// PNB Housing Finance initiation: shared context for the Part B files (research.js, part2-6). Loads the research JSONs,
// the built model and PNBHOUSING.mult.js (own issue-neutral forward P/B history and the housing-finance factor), and
// computes the peer table, street statistics, rating and the value we would underwrite. As of 30-Sep-2026 (Q1FY27).
//
// HOUSING-FINANCE SET NOTE (for the other HFC reports of the 22-Dec batch): base = LICHSGFIN, CANFINHOME, AAVAS, HOMEFIRST,
// APTUS (five-year P/B history; exact book from Screener's 'Book value' series, not the 0.1x-rounded chart), excluding self.
// AADHARHFC (May-2024) and BAJAJHFL (Sep-2024) listed too recently for a five-year median: shown in the 12-month row only
// (the BAJAJHFL method). SAMMAANCAP not used (Screener fetch rate-limited on 22-Dec; it would be excluded as distorted by
// its legacy wholesale book). Five-year factor excluding PNBHOUSING: −35.4% (P/B), −33.6% (P/E).
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const MU = require('./PNBHOUSING.mult');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PNBHOUSING', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PNBHOUSING.json'), 'utf8'));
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
const Q1 = C.q1fy27, G27 = C.fy27Guidance, QK = C.quarterlyKpis;

// Price and model outputs
const price = M.price.last, shares = F.shares, mcap = price * shares;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.netWorth[b] / shares, eps26 = A.eps[b], bvJun26 = (A.netWorth[b] + Q1.pat) / Q1.sharesCr;
const trailPb = price / bvps26, fwdPbNow = MU.fwdPbNow, fwdPeNow = MU.fwdPeNow;
const r05 = x => Math.round(x * 20) / 20, tpAt = x => Math.round(x * bvSep28 / 5) * 5;
if (Math.abs(MU.MULT.pb.base - pbMult) > 0.001) console.warn(`PNBHOUSING: derived P/B ${MU.MULT.pb.base}x differs from assumptions ${pbMult}x`);
if (Math.abs(MU.MULT.pe.base - peMult) > 0.001) console.warn(`PNBHOUSING: derived P/E ${MU.MULT.pe.base}x differs from assumptions ${peMult}x`);
const SENS = MU.SENS.map(s => ({ ...s, tp: tpAt(s.m), up: (tpAt(s.m) / price - 1) * 100 }));

// Peers at the 30-Sep-2026 close: trailing P/B on exact book (from the mult rows), P/E, ROE FY26
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const shortName = s => ({ LICHSGFIN: 'LIC Housing Finance', PNBHOUSING: 'PNB Housing Finance', CANFINHOME: 'Can Fin Homes', AAVAS: 'Aavas Financiers', APTUS: 'Aptus Value Housing', HOMEFIRST: 'Home First Finance', AADHARHFC: 'Aadhar Housing Finance', BAJAJHFL: 'Bajaj Housing Finance' }[s] || s);
const at = (s, d) => { const f = (s || []).filter(([x, v]) => x <= d && v != null); return f.length ? f[f.length - 1][1] : null; };
function peer(sym) {
  const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
  const r5 = MU.PB5.rows.find(r => r.s === sym) || null, r12 = MU.PB12all.rows.find(r => r.s === sym) || null;
  const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], i = pl.periods.indexOf('Mar 2026'), j = bs.periods.indexOf('Mar 2026'), j0 = bs.periods.indexOf('Mar 2025');
  const nw = k => (bs.rows['Equity Capital']?.[k] || 0) + (bs.rows.Reserves?.[k] || 0);
  const wk = at(S.charts.price.Price, ASOF), pe = at(S.charts.pe?.['Price to Earning'], ASOF);
  const bv = at((S.charts.pb?.['Book value'] || []).filter(([, v]) => v > 0), ASOF);
  return { symbol: sym, price: closes[sym], pb: closes[sym] / bv, pbVs5: r5?.move ?? null, pbVs12: r12?.move ?? null, pe: pe ? pe * closes[sym] / wk : null,
    roe: pl.rows['Net Profit'][i] / ((nw(j) + nw(j0)) / 2) * 100 };
}
const PEER_SYMS = [...MU.SET, ...MU.SHORT];
const P = Object.fromEntries([...PEER_SYMS, 'PNBHOUSING'].map(s => [s, peer(s)]));
const own5 = MU.OWN5.move;

// The value we would underwrite: middle of the no-factor, 12-month, justified P/B and residual-income values
const noFactor = SENS.find(s => /No sector/.test(s.k)), last12 = SENS.find(s => /Last 12 months/.test(s.k)), postRR = SENS.find(s => /Post-rights/.test(s.k));
const uw = [noFactor.tp, last12.tp, mv('jpb').value, mv('ri').value].sort((x, y) => x - y);
const underwrite = Math.round((uw[1] + uw[2]) / 2 / 10) * 10;

// Rating from the house rule (never typed); street as it stood on 30-Sep-2026
const rating = ratingFor(V.upside), uwRating = ratingFor((underwrite / price - 1) * 100);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const ST = D.street.brokers, tps = ST.map(s => s.tp).sort((x, y) => x - y);
const tpMed = MU.medI(tps), tpHi = tps.at(-1), tpLo = tps[0];
const mosl = ST.find(s => /Motilal/.test(s.broker));
const moslOnOurs = mosl.tp / F.bvps[1]; // Motilal ₹1,390 ÷ our FY28E book

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, fin, fi, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, shortDate, b, Q1, G27, QK, MU,
  price, shares, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26, bvJun26, trailPb, fwdPbNow, fwdPeNow, r05, tpAt, SENS,
  P, PEER_SYMS, shortName, own5, noFactor, last12, postRR, underwrite, uwRating, rating, buyBelow, sellAbove, ST, tpMed, tpHi, tpLo, mosl, moslOnOurs };

if (require.main === module) {
  console.log({ price, tp: V.tp, up: V.upside, rating, underwrite, uwRating, tpMed, trailPb, fwdPbNow, bvJun26, moslOnOurs, jpb: mv('jpb').value, ri: mv('ri').value, impliedRoe: V.impliedRoe });
  SENS.forEach(s => console.log(s.m, s.tp, Math.round(s.up), s.k));
  Object.values(P).forEach(p => console.log(p.symbol, n2(p.pb), p.pbVs5 && n1(p.pbVs5), p.pbVs12 && n1(p.pbVs12), p.pe && n1(p.pe), n1(p.roe)));
}
