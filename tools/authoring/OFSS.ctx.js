// OFSS (Oracle Financial Services Software) initiation: shared context for the Part B files. Loads the research JSONs
// and the built model, checks the revenue-stream build and the other-income build against the model, and computes the
// valuation inputs once: forward P/E since Apr-2021 on reported EPS and on EPS before one-offs (interest on income-tax
// refunds FY24-FY26, the FY26 Labour Codes charge, the Q1FY27 perpetual-licence deal and severance), forward
// EV/EBITDA on the same basis. Sector factor, multiples, sensitivities and street aggregates are in OFSS.ctx2.js.
// As of 30-Sep-2026 (Q1FY27 basis).
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'OFSS', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), ASJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'OFSS.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'OFSS', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', W5 = '2021-09-30';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2;
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const r1 = x => Math.round(x * 10) / 10;
const SRC = 'OFSS annual reports and quarterly press releases; GAM Research';
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };

// Operating data and company facts
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), yr = fy => SA.find(a => a.fy === fy);
const A26 = yr('FY26'), A25 = yr('FY25'), Q1 = C.q1fy27, FY26 = C.fy26, OO = C.oneOffs, cr = m => m / 10;
const OIP = FY26.otherIncomeParts;

// Model outputs
const price = M.price.last, b = A.labels.length - 1, mcap = price * F.shares;
const eps = F.pat.map(p => p / F.shares), sep = a => (a[1] + a[2]) / 2;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), BMV = BM.map(m => m.value);
const epsSep28 = mv('pe').metric, peMult = mv('pe').mult, evMult = mv('ev').mult, ebitdaSep28 = mv('ev').metric;
const netCash0 = (A.cash[b] || 0) + (A.investments[b] || 0) + (AS.otherTreasury?.base || 0) - (A.borrowings[b] || 0);

// One-offs (pre-tax Rs cr) -> after tax at 25.17%; per fiscal year (2024 = FY24)
const TX = 1 - OO.taxRate / 100;
const ooPre = fy => { const o = OO[`FY${String(fy).slice(2)}`] || {}; return Object.entries(o).filter(([k]) => !k.startsWith('_')).reduce((s, [, v]) => s + v, 0); };
const ooEbitda = fy => { const o = OO[`FY${String(fy).slice(2)}`] || {}; return (o.labourCode || 0) + (o.dealLicence || 0) + (o.severance || 0); };
const pl = S.tables['profit-loss'], epsBy = {}, npBy = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) { epsBy[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; npBy[+p.slice(-4)] = pl.rows['Net Profit'][i]; } });
F.years.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); epsBy[fy] = F.eps[i]; npBy[fy] = F.pat[i]; });
const adjEps = fy => { const sh = npBy[fy] / epsBy[fy]; return (npBy[fy] - ooPre(fy) * TX) / sh; };
const EPS26 = A.eps[b], EPS26ADJ = adjEps(2026), EPS27ADJ = adjEps(2027), EPS25ADJ = adjEps(2025), EPS21 = epsBy[2021];
const PAT27ADJ = F.pat[0] - ooPre(2027) * TX, deal27PerSh = ooPre(2027) * TX / F.shares;
const epsCagrFwd = (Math.pow(eps[2] / EPS26ADJ, 1 / 3) - 1) * 100, epsCagr5 = (Math.pow(EPS26ADJ / EPS21, 1 / 5) - 1) * 100;
const ebitM = F.sales.map((s, i) => (F.ebitda[i] - F.dep[i]) / s * 100);
const ebitda27Adj = F.ebitda[0] - ooEbitda(2027), sales27Adj = F.sales[0] - OO.FY27.dealLicence;

// Revenue build: streams must equal model revenue
const RB = ASJ.revenueBuild, sum = a => a.reduce((s, x) => s + x, 0);
const RBY = ['FY27E', 'FY28E', 'FY29E'].map(y => RB[y]);
RBY.forEach((v, i) => { const gap = Math.abs(sum(v) / F.sales[i] - 1); if (gap > 0.002) throw new Error(`OFSS revenue build ${F.years[i]}: Rs${Math.round(sum(v))} cr vs model Rs${F.sales[i]} cr`); });
const q24 = RB.Q1FY27.map((q, k) => RB.FY27E[k] - q);
RB.FY27E.forEach((v, k) => { const want = RB.Q1FY27[k] + RB.Q2toQ4FY26[k] * (1 + RB.q2toQ4GrowthPct[k] / 100) - RB.bankLoss.FY27E[k]; if (Math.abs(want - v) > 0.2) throw new Error(`OFSS FY27E stream ${k}: ${v} vs ${want}`); });
const op27q24 = F.ebitda[0] - 1876, m27q24 = op27q24 / (F.sales[0] - 3125) * 100; // Screener Q1FY27: sales Rs3,125 cr, OP Rs1,876 cr
if (Math.abs(m27q24 - 48.5) > 0.05) throw new Error(`OFSS FY27E Q2-Q4 margin ${m27q24.toFixed(2)} vs 48.5`);

// Other-income build (sourced parts; see assumptions.json _otherIncomeWhy). Must sum to the model.
const TY = AS.treasuryYield;
const OI_PARTS = { deal: [19.1, 0, 0], misc: [9, 9, 9], fx: [0, 0, 0], refund: [0, 0, 0] };
const OI_BUILD = [0, 1, 2].map(i => { const open = i ? F.treasury[i - 1] : netCash0, tre = TY[i] / 100 * Math.max(open, 0); const nonT = OI_PARTS.deal[i] + OI_PARTS.misc[i] + OI_PARTS.fx[i] + OI_PARTS.refund[i]; return { open, tre, nonT, total: tre + nonT }; });
OI_BUILD.forEach((o, i) => {
  if (Math.abs(o.nonT - AS.otherIncome[i]) > 0.15) throw new Error(`OFSS non-treasury other income ${F.years[i]}: parts ${o.nonT} vs assumptions ${AS.otherIncome[i]}`);
  if (Math.abs(o.total - F.otherIncome[i]) > 1) throw new Error(`OFSS other income ${F.years[i]}: build ${n1(o.total)} vs model ${F.otherIncome[i]}`);
});
const oiQ1 = 77.6, oiQ2Q4 = F.otherIncome[0] - oiQ1; // Q1FY27 interest and other income Rs776 m (release)
const intFy26 = cr(OIP.bankInterestRsM + OIP.mmfInterestRsM + OIP.depositInterestRsM), intFy25 = cr(C.fy26.otherIncomePartsFy25.bankInterestRsM + C.fy26.otherIncomePartsFy25.mmfInterestRsM + C.fy26.otherIncomePartsFy25.depositInterestRsM);
const fxFy26 = cr(OIP.fxGainRsM + OIP.derivativesRsM);

// Forward P/E: house forwardMedian since Apr-2021 (reported EPS; sensitivity) and our base on EPS before one-offs
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const FM5 = forwardMedian('OFSS', M);
const adj = ser => ser.map(([d, pe]) => { const fy = fyOf(d); return [d, Math.round(pe * epsBy[fy] / adjEps(fy) * 10) / 10]; });
const stat = v => ({ med: pct(v, 0.5), p25: pct(v, 0.25), p75: pct(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length });
const F5A = stat(adj(FM5.series).map(x => x[1])), F5R = stat(FM5.series.map(x => x[1]));
const fwdAdj = adj(forwardSeries('OFSS', M, 'eps').filter(x => x[0] >= '2016-04-01'));
const byFy = Object.entries(adj(FM5.series).reduce((o, [d, v]) => { const k = `FY${String(fyOf(d) - 1).slice(2)}`; (o[k] ||= []).push(v); return o; }, {})).map(([k, v]) => [k, pct(v, 0.5), v.length]);
const fwdNow = price / eps[1], peFY27 = price / eps[0], peFY27Adj = price / EPS27ADJ, peSep = price / epsSep28;
const ttmEps = 62.82 + 70.06 + 96.71 + 162.57, trail = price / ttmEps, trailAdj = price / (ttmEps - ooPre(2027) * TX / F.shares + (EPS26ADJ - EPS26) * 0.75); // TTM to Jun-26 (Screener quarterly EPS); adjusted strips the Q1 deal and the Q3FY26 Labour Codes charge (refund interest spread)

// Forward EV/EBITDA (EV at the weekly close with net cash at the latest March published by end-May / next FY EBITDA before one-offs)
const sh = F.shares, ebBy = {}, ndBy = {};
A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2, 4); ebBy[y] = A.ebitda[i] - ooEbitda(y); ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); });
F.years.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); ebBy[fy] = F.ebitda[i] - ooEbitda(fy); });
const ndAt = d => { let y = +d.slice(0, 4); if (d < `${y}-05-31`) y -= 1; return ndBy[y]; };
const pxAll = S.charts.price.Price.filter(([d]) => d <= ASOF); if (pxAll.at(-1)[0] < ASOF) pxAll.push([ASOF, price]);
const s5dates = new Set(forwardSeries('OFSS', M, 'eps').map(x => x[0])), px5 = pxAll.filter(([d]) => s5dates.has(d));
const evSer = from => px5.filter(([d]) => d >= from).map(([d, p]) => [d, Math.round((p * sh + ndAt(d)) / ebBy[fyOf(d)] * 10) / 10]);
const FEV5 = { ...stat(evSer('2021-04-01').map(x => x[1])), now: (mcap + ndBy[2026]) / F.ebitda[1] };

module.exports = { fs, path, ROOT, RD, C, D, SG, ASJ, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, W5, n0, n1, pc, pc1, half, pct, medI, r1, SRC, shortDate,
  SA, SQ, QL, yr, A26, A25, Q1, FY26, OO, OIP, cr, price, b, mcap, eps, sep, BM, mv, BMV, epsSep28, peMult, evMult, ebitdaSep28, netCash0,
  TX, ooPre, ooEbitda, epsBy, adjEps, EPS26, EPS26ADJ, EPS27ADJ, EPS25ADJ, PAT27ADJ, deal27PerSh, epsCagrFwd, epsCagr5, ebitM, ebitda27Adj, sales27Adj,
  RB, RBY, q24, op27q24, m27q24, OI_PARTS, OI_BUILD, oiQ1, oiQ2Q4, intFy26, intFy25, fxFy26,
  fyOf, FM5, F5A, F5R, fwdAdj, byFy, fwdNow, peFY27, peFY27Adj, peSep, ttmEps, trail, trailAdj, FEV5, evSer, peersAsOf, buyAt, sellAt, ratingFor };
