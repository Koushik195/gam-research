// COFORGE initiation: shared context for the Part B files. Loads the research JSONs and the built model, checks the
// USD revenue build and the other-income build against the model, and computes the valuation inputs once: forward P/E
// over five years, since Cigniti (2-May-2024) and since Encora (26-Dec-2025), on reported EPS and on EPS before
// one-offs; forward EV/EBITDA on the share count and net debt of each date. Written as of 30-Sep-2026 (Q1FY27 basis).
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'COFORGE', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), ASJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'COFORGE.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'COFORGE', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', W5 = '2021-04-01', W5F = '2021-09-30', CIG = '2024-05-02', ENC = '2025-12-26', ENC_CLOSE = '2026-04-23';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const half = x => Math.round(x * 2) / 2;
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const r1 = x => Math.round(x * 10) / 10;
const SRC = 'Coforge fact sheets, investor decks, earnings calls and annual reports; GAM Research';
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };

// Company facts and model outputs
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), FY26 = C.fy26, Q1 = C.q1fy27, ENCO = C.encora, CIGN = C.cigniti, OIN = C.accounting.otherIncomeFy26;
const price = M.price.last, b = A.labels.length - 1, mcap = price * F.shares;
const eps = F.pat.map(p => p / F.shares), sep = a => (a[1] + a[2]) / 2;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const epsSep28 = mv('pe').metric, peMult = mv('pe').mult, evMult = mv('ev').mult, ebitdaSep28 = mv('ev').metric;
const EPS26ADJ = FY26.epsBeforeOneOffs, EPS26REP = FY26.epsReported, EPS26PF = A.eps[b];
const ebitM = F.sales.map((s, i) => (F.ebitda[i] - F.dep[i]) / s * 100);
const netCash0 = (A.cash[b] || 0) + (A.investments[b] || 0) + (AS.otherTreasury?.base || 0) - (A.borrowings[b] || 0);
const epsCagrFwd = (Math.pow(eps[2] / EPS26ADJ, 1 / 3) - 1) * 100;

// USD build: organic growth + Encora, x INR/USD, must equal model revenue
const UB = ASJ.usdBuild;
const usd = (() => { let o = UB.baseUsdM; return [0, 1, 2].map(i => { o *= 1 + UB.organicGrowthPct[i] / 100; const tot = o + UB.encoraUsdM[i]; return { org: o, enc: UB.encoraUsdM[i], tot, inr: tot * UB.inrPerUsd[i] / 10 }; }); })();
const usdGrowth = usd.map((u, i) => (u.tot / (i ? usd[i - 1].tot : UB.baseUsdM) - 1) * 100);
usd.forEach((u, i) => { const gap = Math.abs(u.inr / F.sales[i] - 1); if (gap > 0.002) throw new Error(`COFORGE USD build ${F.years[i]}: Rs${Math.round(u.inr)} cr vs model Rs${F.sales[i]} cr`); });

// Other-income build (sourced parts; assumptions _otherIncomeWhy). Must sum to the model.
const OI_PARTS = { mortgage: [20, 21, 22], discounting: [40, 45, 50], interest: [35, 39, 48] };
const OI_BUILD = [0, 1, 2].map(i => ({ ...Object.fromEntries(Object.keys(OI_PARTS).map(k => [k, OI_PARTS[k][i]])), total: Object.values(OI_PARTS).reduce((s, a) => s + a[i], 0) }));
OI_BUILD.forEach((o, i) => { if (Math.abs(o.total - F.otherIncome[i]) > 0.5) throw new Error(`COFORGE other income ${F.years[i]}: parts ${o.total} vs model ${F.otherIncome[i]}`); });

// Forward P/E: house series; EPS before one-offs per forward year (Screener exceptional items after 25% tax; FY26 also
// strips the Rs181 cr deferred-tax release and the Rs70 cr discontinued gain, normalised 23% tax)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const pl = S.tables['profit-loss'], RAW = {}; pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) RAW[+p.slice(4)] = (S._gamPatch?.original?.eps || pl.rows['EPS in Rs'])[i]; });
const ADJ = { 2023: 24.03, 2024: 26.46, 2025: 24.42, 2026: EPS26ADJ };
const ADJ_EXC = { ...ADJ, 2026: 49.43 }; // before exceptionals only: +Rs174 cr after tax, less the Rs70 cr discontinued gain
const adj = (ser, T = ADJ) => ser.map(([d, pe]) => [d, T[fyOf(d)] ? pe * RAW[fyOf(d)] / T[fyOf(d)] : pe]);
const stat = v => ({ med: pct(v, 0.5), p25: pct(v, 0.25), p75: pct(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length });
const FM5 = forwardMedian('COFORGE', M), FMC = forwardMedian('COFORGE', M, { from: CIG }), FME = forwardMedian('COFORGE', M, { from: ENC });
const F5A = stat(adj(FM5.series).map(x => x[1])), F5R = stat(FM5.series.map(x => x[1])), F5X = stat(adj(FM5.series, ADJ_EXC).map(x => x[1]));
const FCA = stat(adj(FMC.series).map(x => x[1])), FEA = stat(adj(FME.series).map(x => x[1]));
// Pre-announcement points (Apr-Dec 2025) divide by our FY27E EPS, which includes Encora: restate them to standalone
// FY27 EPS on management's pro forma (Coforge alone US$203 m PAT on 34.77 cr shares at 94.25 = Rs55.1)
const EPS27SA = 203 * 94.25 / 10 / 34.77;
const F5S = stat(adj(FM5.series).map(([d, v]) => (d < ENC && fyOf(d) === 2027 ? v * eps[0] / EPS27SA : v)));
const fwdAdj = adj(forwardSeries('COFORGE', M, 'eps').filter(x => x[0] >= W5));
const byFy = Object.entries(fwdAdj.reduce((o, [d, v]) => { const k = `FY${String(fyOf(d) - 1).slice(2)}`; (o[k] ||= []).push(v); return o; }, {})).map(([k, v]) => [k, pct(v, 0.5), v.length]);
const fwdNow = price / eps[1], peFY27 = price / eps[0], peSep = price / epsSep28;

// Forward EV/EBITDA: price x shares at each date + net debt (latest March, published by end-May; pro forma for Encora
// from the 26-Dec-2025 announcement: 44.25 cr shares, Jun-26 net debt incl. leases Rs3,986 cr) / next-FY EBITDA.
// Pre-announcement FY27 points use FY27E EBITDA x organic share of FY27E USD revenue.
const shBy = {}, ebBy = {}, ndBy = {};
Object.keys(RAW).forEach(y => { const j = pl.periods.indexOf(`Mar ${y}`), np = S.schedules['profit-loss']['Net Profit']['Profit for EPS'][`Mar ${y}`]; shBy[y] = np / RAW[y]; });
A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2, 4); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); });
F.years.forEach((y, i) => (ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]));
const ND_PF = Q1.borrowingsCr + Q1.leaseCr - Q1.cashCr, ORG27 = usd[0].org / usd[0].tot;
const yrAt = d => { let y = +d.slice(0, 4); if (d < `${y}-05-31`) y -= 1; return y; };
const pxAll = S.charts.price.Price.filter(([d]) => d <= ASOF); if (pxAll.at(-1)[0] < ASOF) pxAll.push([ASOF, price]);
const s5dates = new Set(forwardSeries('COFORGE', M, 'eps').map(x => x[0])), px5 = pxAll.filter(([d]) => s5dates.has(d));
const evAt = (d, p) => { const pf = d >= ENC, y = yrAt(d), sh = pf ? F.shares : shBy[Math.min(y + (d >= `${y + 1}-04-01` ? 1 : 0), 2026)] || shBy[y], nd = pf ? ND_PF : ndBy[y], fy = fyOf(d);
  const eb = !pf && fy === 2027 ? ebBy[2027] * ORG27 : ebBy[fy]; return Math.round((p * sh + nd) / eb * 10) / 10; };
const evSer = from => px5.filter(([d]) => d >= from).map(([d, p]) => [d, evAt(d, p)]);
const FEV5 = { ...stat(evSer(W5).map(x => x[1])), now: (mcap + ND_PF) / F.ebitda[1] };

module.exports = { fs, path, ROOT, RD, C, D, SG, ASJ, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, W5, W5F, CIG, ENC, ENC_CLOSE, n0, n1, pc, pc1, rup, half, pct, medI, r1, SRC, shortDate,
  SA, SQ, QL, FY26, Q1, ENCO, CIGN, OIN, price, b, mcap, eps, sep, BM, mv, epsSep28, peMult, evMult, ebitdaSep28, EPS26ADJ, EPS26REP, EPS26PF, ebitM, netCash0, epsCagrFwd,
  UB, usd, usdGrowth, OI_PARTS, OI_BUILD, fyOf, RAW, ADJ, ADJ_EXC, adj, stat, FM5, FMC, FME, F5A, F5R, F5X, FCA, FEA, EPS27SA, F5S, fwdAdj, byFy, fwdNow, peFY27, peSep,
  shBy, ND_PF, ORG27, evSer, FEV5, peersAsOf, buyAt, sellAt, ratingFor };
