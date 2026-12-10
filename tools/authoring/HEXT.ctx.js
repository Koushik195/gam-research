// Hexaware initiation: shared context for the Part B files (research.js, part2-4b). Loads the research JSONs, the built model
// and HEXT.mult.js (own forward multiples, CY year mapping, IT factor), checks the US$ vertical build and the other-income
// build against the engine, and computes peers, street and rating once. As of 30-Sep-2026; results basis Q2CY26 (Apr-Jun 2026).
// Hexaware reports January-December: the engine labels actual years Dec14...Dec25 and quarters in Indian-FY terms (Jun-2026 =
// "Q1FY27"); report text and our own exhibits use CY14...CY25 and Hexaware's own quarter names (Q2CY26).
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'HEXT', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), ASJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HEXT.json'), 'utf8'));
const MX = require('./HEXT.mult');
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, Q = M.quarterly;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const cy = l => String(l).replace(/^Dec(\d\d)$/, 'CY$1');
const qcy = l => { const m = String(l).match(/^Q(\d)FY(\d\d)$/); if (!m) return l; const q = +m[1], y = +m[2]; return q === 4 ? `Q1CY${y}` : `Q${q + 1}CY${y - 1}`; };
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const L = M.fin.labels.map(cy), b = A.labels.length - 1, YRS = F.years, AL = A.labels.map(cy), ai = l => AL.indexOf(l);
const fin = (k, from = 'CY19', to) => { const i0 = L.indexOf(from), i1 = to ? L.indexOf(to) + 1 : L.length; return { x: L.slice(i0, i1), v: M.fin[k].slice(i0, i1) }; };
const price = M.price.last, shares = F.shares, mcap = price * C.shares.jun26Cr;
const Q2 = C.q2cy26, Q1 = C.q1cy26, H1 = C.h1cy26, Y25 = C.cy25;

// 1) US$ build by vertical (CY26E = reported H1 + 2 x Q2 level x (1 + H2 uplift); then growth) = engine revenue
const UB = ASJ.usdBuild, VK = Object.keys(UB.names);
const usd = (() => { const h2 = Object.fromEntries(VK.map(k => [k, 2 * UB.q2Cy26UsdM[k] * (1 + UB.h2VsQ2Pct[k] / 100)]));
  const y26 = Object.fromEntries(VK.map(k => [k, UB.h1Cy26UsdM[k] + h2[k]])), y27 = Object.fromEntries(VK.map(k => [k, y26[k] * (1 + UB.growthPct[k][1] / 100)])), y28 = Object.fromEntries(VK.map(k => [k, y27[k] * (1 + UB.growthPct[k][2] / 100)]));
  const tot = o => VK.reduce((s, k) => s + o[k], 0), fx = UB.inrPerUsd;
  return [{ ...y26, tot: tot(y26), h2: tot(h2), inr: UB.h1InrCr + tot(h2) * fx.h2Cy26 / 10 }, { ...y27, tot: tot(y27), inr: tot(y27) * fx.cy27 / 10 }, { ...y28, tot: tot(y28), inr: tot(y28) * fx.cy28 / 10 }]; })();
const usdGrowth = usd.map((u, i) => (u.tot / (i ? usd[i - 1].tot : UB.cy25UsdM) - 1) * 100);
usd.forEach((u, i) => { const gap = Math.abs(u.inr / F.sales[i] - 1); if (gap > 0.002) throw new Error(`HEXT US$ build ${YRS[i]}: Rs${Math.round(u.inr)} cr vs model Rs${Math.round(F.sales[i])} cr`); });
const fxPath = [UB.inrPerUsd.cy25, (F.sales[0] / usd[0].tot) * 10, UB.inrPerUsd.cy27, UB.inrPerUsd.cy28];
const ebitM = F.ebit.map((e, i) => e / F.sales[i] * 100);

// 2) Other-income build (sourced parts; assumptions _otherIncomeWhy). Must equal the engine.
const TY = AS.treasuryYield, T0 = (A.cash[b] || 0) + (A.investments[b] || 0) + ASJ.otherTreasury.base - (A.borrowings[b] || 0);
const OI = [
  { h1: Q1.otherIncomeCr + Q1.earnoutReversalCr + Q2.otherIncomeCr, h2Interest: 1600 * TY[0] / 100 / 2, misc: 2.5, fx: -8 * UB.inrPerUsd.h2Cy26 / 10, grossUp: 0 },
  { h1: 0, h2Interest: 0, misc: 5, fx: -4 * UB.inrPerUsd.cy27 / 10, grossUp: TY[1] / 100 * (681 + 250) },
  { h1: 0, h2Interest: 0, misc: 5, fx: 0, grossUp: TY[2] / 100 * 681 },
].map((o, i) => { const open = i ? F.treasury[i - 1] : T0, eng = TY[i] / 100 * Math.max(open, 0);
  const total = i ? eng + o.grossUp + o.misc + o.fx : o.h1 + o.h2Interest + o.misc + o.fx; return { ...o, open, eng, total, nonT: total - eng }; });
OI.forEach((o, i) => {
  if (Math.abs(o.nonT - AS.otherIncome[i]) > 0.6) throw new Error(`HEXT non-treasury other income ${YRS[i]}: parts ${o.nonT.toFixed(1)} vs assumptions ${AS.otherIncome[i]}`);
  if (Math.abs(o.total - F.otherIncome[i]) > 0.6) throw new Error(`HEXT other income ${YRS[i]}: build ${o.total.toFixed(1)} vs model ${F.otherIncome[i]}`);
});
const H2E = { rev: F.sales[0] - H1.revenueCr, ebit: F.ebit[0] - H1.ebitCr, pat: F.pat[0] - H1.patCr };

// 3) Peers at the 30-Sep-2026 close (from HEXT.mult.js) + growth; Hexaware's own row (asof-peers reads March years)
const P = MX.P, PEERS = MX.PEERS, SET = MX.SET;
const shortName = s => ({ HEXT: 'Hexaware', TCS: 'TCS', INFY: 'Infosys', HCLTECH: 'HCLTech', WIPRO: 'Wipro', LTM: 'LTM (LTIMindtree)', PERSISTENT: 'Persistent', COFORGE: 'Coforge', MPHASIS: 'Mphasis', LTTS: 'L&T Technology Services' }[s] || s);
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const PG = Object.fromEntries(SET.map(s => { const R = raw(s), q = R.tables.quarters, i = q.periods.indexOf('Jun 2026'); return [s, { yoy: (q.rows.Sales[i] / q.rows.Sales[i - 4] - 1) * 100 }]; }));
PG.HEXT = { yoy: (Q.sales.at(-1) / Q.sales.at(-5) - 1) * 100 };
const trailEps = Q.eps.slice(-4).reduce((s, x) => s + x, 0);
const OWN = { mcapCr: Math.round(mcap), revenue: A.sales[b], ebitdaMargin: Math.round(A.ebitdaMargin[b] * 10) / 10, pe: price / trailEps, evEbitda: (mcap + A.borrowings[b] + 635 - A.cash[b] - A.investments[b]) / Q.ebitda.slice(-4).reduce((s, x) => s + x, 0), roe: Math.round(A.roe[b] * 10) / 10 };

// 4) Valuation outputs and rating (house rule, never typed)
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), idx = k => BM.findIndex(m => m.key === k);
const sep = a => a[1] * 0.25 + a[2] * 0.75; // Sep-28E = 1/4 CY27E + 3/4 CY28E
const epsSep28 = mv('pe').metric, peMult = mv('pe').mult, evMult = mv('ev').mult, ebitdaSep28 = mv('ev').metric, netCashSep28 = sep(F.treasury);
const fwdNow = price / F.eps[1], peSepNow = price / epsSep28, at = m => Math.round(m * epsSep28 / 10) * 10;
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const ST = D.street.brokers.filter(s => s.date <= ASOF), tps = ST.map(s => s.tp).sort((a, c) => a - c), medTp = MX.medOf(tps);
const nPos = ST.filter(s => /Buy|Add|Positive|Outperform/i.test(s.rating || '')).length, mosl = ST.find(s => /Motilal/.test(s.broker)), isec = ST.find(s => /ICICI/.test(s.broker));
const epsCagrHist = (Math.pow(A.eps[b] / A.eps[b - 3], 1 / 3) - 1) * 100; // CY22-25
const epsCagrFwd = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100; // CY25-28E

module.exports = { fs, path, ROOT, RD, C, D, SG, ASJ, M, MX, F, V, A, AS, SC, Q, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, cy, qcy, sd, L, b, YRS, AL, ai, fin, price, shares, mcap,
  Q2, Q1, H1, Y25, UB, VK, usd, usdGrowth, fxPath, ebitM, TY, T0, OI, H2E, P, PEERS, SET, shortName, PG, OWN, BM, mv, idx, sep, epsSep28, peMult, evMult, ebitdaSep28, netCashSep28,
  fwdNow, peSepNow, at, rating, buyBelow, sellAbove, ST, tps, medTp, nPos, mosl, isec, epsCagrHist, epsCagrFwd };

if (require.main === module) {
  console.log('usd', usd.map(u => `${n1(u.tot)} (Rs${n0(u.inr)} cr)`).join(' | '), 'growth', usdGrowth.map(n1).join('/'), 'fx', fxPath.map(n2).join('/'), 'ebit', ebitM.map(n1).join('/'));
  console.log('OI', OI.map(o => `${n1(o.total)} eng ${n1(o.eng)} nonT ${n1(o.nonT)}`).join(' | '), 'T0', T0, 'H2E', JSON.stringify(H2E));
  console.log('tp', V.tp, n1(V.upside), rating, 'buy<', buyBelow, 'sell>', sellAbove, 'eps', F.eps.map(n2), 'sep28', n2(epsSep28), 'methods', BM.map(m => [m.key, Math.round(m.value)]), 'scen', SC.bull.tp, SC.bear.tp);
  console.log('street median', medTp, 'n', tps.length, 'pos', nPos, 'fwdNow', n1(fwdNow), 'peSep', n1(peSepNow), 'netCashSep28', n0(netCashSep28), 'dcf', V.intrinsicTp, V.ke, 'own', JSON.stringify(OWN), 'PG', JSON.stringify(Object.fromEntries(Object.entries(PG).map(([k, v]) => [k, +v.yoy.toFixed(1)]))));
}
