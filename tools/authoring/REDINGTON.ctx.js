// REDINGTON (Redington Ltd) initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// ===================== PEER SET (no settled set for technology distribution; set here) =====================================
// Natural set: listed Indian technology distributors. Only Rashi Peripherals (RPTECH) is listed, since Feb-2024: no five-year
//   P/E history, so it is a same-window sensitivity row (own and peer window from 1-Jun-2024, IPO months skipped). Savex and
//   Supertron are unlisted; Ingram Micro / TD Synnex are not in our data.
// Thin-peer rule (BRIEF, 18-Dec): widen to the closest group brokers use. MNCL (the broker with the longest coverage) files
//   Redington under 'IT' / 'IT Products', so the BASE is the PLAYBOOK §7c IT set: TCS, INFY, HCLTECH, WIPRO, LTM, PERSISTENT,
//   COFORGE, MPHASIS, LTTS (TECHM excluded as trough-distorted). Redington is outside the set, so the full set's five-year move
//   applies: P/E -31.30%, EV/EBITDA -34.60% (the same factor as SONATSOFTW, ZENSARTECH, BSOFT, CYIENT).
// Sensitivity rows: retail set as used by MANYAVAR.ctx.js (DMART, TRENT, METROBRAND, BATAINDIA, PAGEIND; five-year move
//   -30.1%); the widened electronics/appliances set of DIXON.ctx.js (PGEL, HAVELLS, BLUESTARCO, WHIRLPOOL, POLYCAB; -8.1%);
//   Rashi Peripherals' same-window move; Redington's own move; no move. Every settled set gives SELL; only Redington's own
//   re-rating (or Rashi's) would not. Flagged in the report: the IT set's de-rating is driven by fears for IT services, which
//   is not Redington's business; we say which value we would underwrite.
// OWN WINDOW: since Apr-2021 (house forwardMedian points), EPS before exceptional items (FY25 Paynet gain, FY26 Arena
//   impairment; REDINGTON.mult.js). No trough years; not a turnaround. Re-rating since FY24 (8-9x to ~11x, ~13x at the as-of
//   close): 1-Dec rule, published on the rule, the window from 1-Apr-2024 is a flagged row.
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const X = require('./REDINGTON.mult');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'REDINGTON', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'REDINGTON.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'REDINGTON', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const SA = SG.annual, SQ = SG.quarterly, sa = fy => SA.find(r => r.fy === fy), sq = q => SQ.find(r => r.q === q);
const b = A.labels.length - 1, price = M.price.last, shares = F.shares, mcap = price * X.SH_CR;
const sep = a => (a[1] + a[2]) / 2;
const Q1 = C.q1fy27, FY26 = C.fy26, FY25 = C.fy25, BS = C.balanceMar26, CF = C.cashflow, OI = C.otherIncomeFY26, AR = C.arena, G = C.guidance;

// 1) Geography build reproduces model revenue growth
const BL = AJ.build, BG = BL.growth;
const build = (() => { let s = BL.base.sisa, r = BL.base.row, a = BL.base.arena, prev = s + r + a;
  return F.years.map((y, i) => { s *= 1 + BG.sisa[i] / 100; r *= 1 + BG.row[i] / 100; a *= 1 + BG.arena[i] / 100; const tot = s + r + a, g = (tot / prev - 1) * 100; prev = tot; return { y, sisa: s, row: r, arena: a, tot, g }; }); })();
build.forEach((r, i) => { if (Math.abs(r.g - F.salesGrowth[i]) > 0.05) throw new Error(`REDINGTON build ${r.y}: growth ${r.g.toFixed(2)}% vs model ${F.salesGrowth[i]}%`); });
if (Math.abs(shares - X.SH_CR) > 0.05) throw new Error(`REDINGTON shares ${shares} vs ${X.SH_CR}`);

// 2) Valuation outputs
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const MULT = X.MULT.pe, EVM = X.MULT.ev, epsSep = mv('pe').metric, ebSep = mv('ev').metric;
const tpAt = m => Math.round(m * epsSep / 5) * 5;
const sepNow = price / epsSep, fwdNow = price / F.eps[1], fwd27 = price / F.eps[0];
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const epsCagr = (Math.pow(F.eps[2] / X.ADJ[2026], 1 / 3) - 1) * 100;

// 3) Street on 30-Sep-2026
const ST = D.street.brokers.filter(s => s.date <= ASOF), current = ST.filter(s => !s.pre && s.tp);
const medTp = X.medI(current.map(s => s.tp)), MN = current.find(s => /MNCL/.test(s.broker)), IC = current.find(s => /ICICI/.test(s.broker));
const px = S.charts.price.Price.filter(([d]) => d <= ASOF), pxYr = px.filter(([d]) => d >= '2025-09-30').map(x => x[1]);
const hi52 = Math.max(...pxYr, price), lo52 = Math.min(...pxYr);
const pxOn = d => (px.filter(([x]) => x <= d).at(-1) || [])[1];
const SENSV = X.SENS.map(s => { const v = tpAt(s.m); return { ...s, v, up: (v / price - 1) * 100, r: ratingFor((v / price - 1) * 100) }; });
const peName = s => ({ TCS: 'TCS', INFY: 'Infosys', HCLTECH: 'HCLTech', WIPRO: 'Wipro', LTM: 'LTIMindtree', PERSISTENT: 'Persistent', COFORGE: 'Coforge', MPHASIS: 'Mphasis', LTTS: 'L&T Technology Services', DMART: 'DMart', TRENT: 'Trent', METROBRAND: 'Metro Brands', BATAINDIA: 'Bata India', PAGEIND: 'Page Industries', PGEL: 'PG Electroplast', HAVELLS: 'Havells', BLUESTARCO: 'Blue Star', WHIRLPOOL: 'Whirlpool India', POLYCAB: 'Polycab', RPTECH: 'Rashi Peripherals', REDINGTON: 'Redington' }[s] || s);
const netDebt26 = BS.borrowings + BS.leaseLiabilities - BS.cash - BS.otherBank;
const CAGR5 = (Math.pow(A.sales[b] / A.sales[b - 5], 1 / 5) - 1) * 100;
const wcDays = (BS.inventories + BS.receivables - BS.tradePayables) / FY26.revenue * 365;

module.exports = { ...X, ROOT, RD, C, D, SG, AJ, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, rs, shortDate, SA, SQ, sa, sq, b, price, shares, mcap, sep,
  Q1, FY26, FY25, BS, CF, OI, AR, G, BL, BG, build, BM, mv, MULT, EVM, epsSep, ebSep, tpAt, sepNow, fwdNow, fwd27, trailEps, trailPe, rating, buyBelow, sellAbove, epsCagr,
  ST, current, medTp, MN, IC, px, hi52, lo52, pxOn, SENSV, peName, netDebt26, wcDays, ratingFor, CAGR5 };

if (require.main === module) {
  console.log('build', build.map(r => `${r.y} ${n0(r.sisa)}/${n0(r.row)}/${n0(r.arena)} ${r.g.toFixed(2)}`).join(' | '), 'model', F.salesGrowth);
  console.log('eps', F.eps.map(n2), 'sep', n2(epsSep), 'mult', MULT, EVM, 'tp', V.tp, n1(V.upside), rating, 'buy<', buyBelow, 'sell>', sellAbove, 'methods', BM.map(m => [m.key, Math.round(m.value)]));
  console.log('sepNow', n1(sepNow), 'fwd', n1(fwd27), n1(fwdNow), 'trail', n1(trailPe), n2(trailEps), 'medTp', medTp, 'hi/lo', hi52, lo52, 'px16jul', pxOn('2026-07-16'), 'px29jul', pxOn('2026-07-29'), 'cagr', n1(epsCagr), 'nd', n0(netDebt26), 'wc', n1(wcDays));
  SENSV.forEach(s => console.log(' ', s.m, s.v, n1(s.up), s.r, s.k));
  console.log('scen', SC.bull.tp, n1(SC.bull.upside), SC.bear.tp, n1(SC.bear.upside), 'dcf', V.ke, V.tvShare);
}
