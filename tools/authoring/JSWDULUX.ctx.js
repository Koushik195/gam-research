// JSW Dulux initiation: shared context for the Part B files (research.js, part2-4). Loads the research JSONs and the built
// model, and computes the valuation inputs once. Written as of 30-Sep-2026 (Q1FY27 basis).
// Per-share figures are on the 4.554 cr shares that traded on 30-Sep-2026 (the 1:10 split's record date was not fixed on 30-Sep-2026 and falls after
// the as-of date). valuation-blend.js forwardSeries/forwardMedian and asof-peers.js read the unpatched, split-adjusted
// screener.json, so JSW Dulux's own forward P/E series and its peer row are built here from JSWDULUX.patch.js output
// (CONCORDBIO precedent). The forward median uses the house sampling (every 5th weekly close, Apr-2021 on, trough test) on EPS
// before one-offs (FY26: before the slump-sale exceptional items and the property gain; KANSAINER precedent).
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');
const { patchRaw } = require('./JSWDULUX.patch');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'JSWDULUX', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'JSWDULUX.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const rup = s => String(s || '').replace(/Rs ?(?=[0-9])/g, '₹');
const cagr = (a, b, y) => (Math.pow(b / a, 1 / y) - 1) * 100;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { if (!d) return 'undated'; const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const medOf = a => { const s = a.slice().sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
const pct = (a, p) => { const s = a.slice().sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SRC = 'JSW Dulux (Akzo Nobel India) presentations, calls and annual reports; GAM Research';

// Model outputs and price
const b = A.labels.length - 1; // FY26
const ai = y => A.labels.indexOf(y);
const price = M.price.last, shares = F.shares, mcap = price * shares;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const epsSep28 = mv('pe').metric, peMult = mv('pe').mult, evMult = mv('ev').mult, ebitdaSep28 = mv('ev').metric;
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), Q1 = C.q1fy27, FY = C.fy26, UE = C.underlyingEps;
const netCashMar26 = FY.cashCr - FY.leaseLiabilitiesCr;
const peFY27 = price / F.eps[0], peFY28 = price / F.eps[1], divYield = 50 / price * 100;
const epsCagrFwd = cagr(UE.FY26, F.eps[2], 3);

// Business-line build (assumptions.json) must sum to model revenue
const BL = AS.businessLines; const lines = { deco: [], ind: [] };
{ let d = BL.base.decorative, x = BL.base.industrial; for (let i = 0; i < 3; i++) { d *= 1 + BL.decorativeGrowth[i] / 100; x *= 1 + BL.industrialGrowth[i] / 100; lines.deco.push(d); lines.ind.push(x); } }
lines.deco.forEach((x, i) => { const gap = (x + lines.ind[i]) / F.sales[i] - 1; if (Math.abs(gap) > 0.005) throw new Error(`Business-line build off model revenue by ${(gap * 100).toFixed(2)}% in ${F.years[i]}`); });
const l2lBase = BL.base.decorative + BL.base.industrial, l2lGrowth27 = (F.sales[0] / l2lBase - 1) * 100;

// Own one-year-forward P/E on EPS before one-offs (patched, pre-split prices; exact 30-Sep close appended)
const S = patchRaw(JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'JSWDULUX', 'screener.json'), 'utf8')));
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const pl = S.tables['profit-loss'];
const epsRep = {}; pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
const epsAdj = { ...epsRep, 2026: UE.FY26 }; F.years.forEach((y, i) => { epsAdj[2000 + +y.slice(2, 4)] = F.eps[i]; epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const epsCo = { ...epsAdj, 2026: UE.FY26exExceptionalOnly };
const px = S.charts.price.Price.filter(([d]) => d < ASOF).concat([[ASOF, price]]);
const series = (E, every = 5) => px.filter((_, i) => i % every === 0 || i === px.length - 1).map(([d, p]) => [d, E[fyOf(d)] > 0 ? Math.round(p / E[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null);
const trough = E => { const t = []; for (let y = 2023; y <= 2028; y++) { const prev = [E[y - 1], E[y - 2], E[y - 3]].filter(v => v != null); if (E[y] != null && (E[y] <= 0 || E[y] < 0.5 * Math.max(...prev))) t.push(`FY${String(y).slice(2)}`); } return t; };
const fwdAll = series(epsAdj), fwd5 = fwdAll.filter(x => x[0] >= '2021-04-01');
const fwdWeekly = series(epsAdj, 1).filter(x => x[0] >= '2021-04-01');
const vals = (s, from = '2021-04-01', to = '9999') => s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]);
const FM = { median: medOf(vals(fwdAll)), troughYears: trough(epsAdj), p25: pct(vals(fwdAll), 0.25), p75: pct(vals(fwdAll), 0.75), min: Math.min(...vals(fwdAll)), max: Math.max(...vals(fwdAll)) };
const BREAK = '2025-07-01', CONTROL = '2025-12-10';
const H = {
  break: medOf(vals(fwdWeekly, BREAK)), control: medOf(vals(fwdWeekly, CONTROL)), pre: medOf(vals(fwdAll, '2021-04-01', '2025-06-30')),
  co: medOf(vals(series(epsCo))), rep: medOf(vals(series(epsRep))), y16: medOf(vals(fwdAll, '2016-04-01')), last12: medOf(vals(fwdWeekly, '2025-10-01')),
};
const fwdByFy = {}; fwd5.forEach(([d, x]) => (fwdByFy[fyOf(d)] ||= []).push(x));

// Trailing EV/EBITDA history (Screener: ratio unaffected by the split), same window
const evHist = (S.charts.evEbitda['EV Multiple'] || []).filter(([d, x]) => d >= '2021-04-01' && d <= ASOF && x > 0).map(x => x[1]);
const evMed = medOf(evHist), ttmEbitda = M.quarterly.ebitda.slice(-4).reduce((s, x) => s + x, 0);

// Peers at the 30-Sep-2026 close (published Berger/Kansai paint set); moves vs five-year medians and vs the post-break window
const PEER_SYMS = ['ASIANPAINT', 'BERGEPAINT', 'KANSAINER', 'INDIGOPNTS', 'PIDILITIND'];
const PEERS = peersAsOf(PEER_SYMS, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ld = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const ser = (sym, k1, k2) => (ld(sym).charts?.[k1]?.[k2] || []).filter(([d, x]) => d <= ASOF && x > 0);
const moveFrom = (from, k1 = 'pe', k2 = 'Price to Earning', key = 'pe') => Object.fromEntries(PEER_SYMS.map(s => [s, (P[s][key] / medOf(ser(s, k1, k2).filter(([d]) => d >= from).map(x => x[1])) - 1) * 100]));
const derate = moveFrom('2021-09-30'), derateBreak = moveFrom(BREAK), derateControl = moveFrom(CONTROL);
const evDerate = moveFrom('2021-09-30', 'evEbitda', 'EV Multiple', 'evEbitda');
const PAINT4 = ['ASIANPAINT', 'BERGEPAINT', 'KANSAINER', 'INDIGOPNTS'];
const med5 = o => medOf(PEER_SYMS.map(s => o[s])), med4 = o => { const v = PAINT4.map(s => o[s]).sort((a, c) => a - c); return (v[1] + v[2]) / 2; };
const sectorDr = med5(derate), sectorDr4 = med4(derate), breakDr = med5(derateBreak), controlDr = med5(derateControl), evDr = med5(evDerate);
const worstDr = Math.min(...PEER_SYMS.map(s => derate[s]));
const afterSector = FM.median * (1 + sectorDr / 100);
const half = x => Math.round(x * 2) / 2;
const at = m => Math.round(m * epsSep28 / 10) * 10;
const SENS = {
  base: { m: half(afterSector), tp: at(half(afterSector)) },
  paint4: { m: half(FM.median * (1 + sectorDr4 / 100)), tp: at(half(FM.median * (1 + sectorDr4 / 100))) },
  brk: { m: half(H.break * (1 + breakDr / 100)), tp: at(half(H.break * (1 + breakDr / 100))) },
  ctl: { m: half(H.control * (1 + controlDr / 100)), tp: at(half(H.control * (1 + controlDr / 100))) },
  co: { m: half(H.co * (1 + sectorDr / 100)), tp: at(half(H.co * (1 + sectorDr / 100))) },
  rep: { m: half(H.rep * (1 + sectorDr / 100)), tp: at(half(H.rep * (1 + sectorDr / 100))) },
  noMove: { m: half(FM.median), tp: at(half(FM.median)) },
  pre: { m: half(H.pre * (1 + sectorDr / 100)), tp: at(half(H.pre * (1 + sectorDr / 100))) },
};
const evTrail = evMed * (1 + evDr / 100), evUplift = ebitdaSep28 / ttmEbitda, evDerived = half(evTrail / evUplift);
if (Math.abs(evDerived - evMult) > 0.01) throw new Error(`assumptions EV/EBITDA ${evMult}x differs from the derived ${evDerived}x`);
if (Math.abs(SENS.base.m - peMult) > 0.01) throw new Error(`assumptions P/E ${peMult}x differs from the derived ${SENS.base.m}x`);
const shortName = s => ({ ASIANPAINT: 'Asian Paints', BERGEPAINT: 'Berger Paints', KANSAINER: 'Kansai Nerolac', INDIGOPNTS: 'Indigo Paints', PIDILITIND: 'Pidilite', JSWDULUX: 'JSW Dulux' }[s] || s);

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const ST = D.street.brokers;

module.exports = { fs, path, ROOT, RD, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, n0, n1, pc, pc1, rup, cagr, shortDate, medOf, SRC, b, ai, price, shares, mcap, BM, mv,
  epsSep28, peMult, evMult, ebitdaSep28, SA, SQ, QL, Q1, FY, UE, netCashMar26, peFY27, peFY28, divYield, epsCagrFwd, BL, lines, l2lBase, l2lGrowth27,
  S, epsAdj, epsRep, fwdAll, fwd5, FM, H, BREAK, CONTROL, fwdByFy, fyOf, evMed, ttmEbitda, evTrail, evUplift, evDerived, PEER_SYMS, PEERS, P, derate, derateBreak, derateControl, evDerate, PAINT4,
  sectorDr, sectorDr4, breakDr, controlDr, evDr, worstDr, afterSector, SENS, shortName, rating, ruleText, buyBelow, sellAbove, ST };

if (require.main === module) {
  console.log('FM', FM, 'H', H, 'sector', sectorDr.toFixed(2), sectorDr4.toFixed(2), 'break', breakDr.toFixed(2), 'control', controlDr.toFixed(2), 'ev', evDr.toFixed(2), 'worst', worstDr.toFixed(1));
  console.log('SENS', JSON.stringify(SENS), 'evMed', evMed, 'ttmEbitda', ttmEbitda, 'ev', evTrail.toFixed(2), evUplift.toFixed(3), evDerived, 'rating', rating, V.tp, V.upside.toFixed(1), 'l2l27', l2lGrowth27.toFixed(1));
  console.log('byFy', Object.entries(fwdByFy).map(([k, v]) => `${k}:${medOf(v)}`).join(' '));
}
