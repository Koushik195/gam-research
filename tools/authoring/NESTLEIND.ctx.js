// Nestlé India (NESTLEIND) initiation, shared context part 1 (part 2 = NESTLEIND.ctx2.js, which re-exports this): loads the
// research JSONs and the built model and computes the product-group build (checked against model revenue), the other-income
// build (treasury yield on opening net cash + recurring items, checked against the engine) and Nestlé's own one-year-forward
// P/E history since Apr-2021, REBUILT: Screener's P/E series for Nestlé is empty before Apr-2025, so we use weekly prices
// (Screener, adjusted for the 2024 split and 2025 bonus, checked against NSE closes) ÷ April-March EPS before exceptional
// items on the same 192.83 cr shares (FY23-24 rebuilt from quarters; FY25-26 per AR26 notes; FY27-28E ours). Also trailing
// P/E on the same basis (for Nestlé's own five-year move). As of 30-Sep-2026; data after it is never read.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NESTLEIND', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NESTLEIND.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'NESTLEIND', 'screener.json'), 'utf8')); // unpatched; always cut at ASOF
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FROM5 = '2021-09-30';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const pc2 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(2)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { if (!d) return 'undated'; const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pctl = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const statOf = arr => ({ med: pctl(arr, 0.5), p25: pctl(arr, 0.25), p75: pctl(arr, 0.75), min: Math.min(...arr), max: Math.max(...arr), n: arr.length });
const SRC = 'Nestlé India annual reports, results and analyst meet; Screener.in; GAM Research';
const b = A.labels.length - 1; // FY26 index
const YRS = F.years, sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const price = M.price.last, SHARES = C.epsRebuild.shares, mcap = price * SHARES;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; };
const releasedBy = (qEnd, asOf) => { const dt = new Date(qEnd); dt.setUTCDate(dt.getUTCDate() + (dt.getUTCMonth() === 2 ? 60 : 45)); return dt.toISOString().slice(0, 10) <= asOf; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), Q1 = C.q1fy27, FY26 = C.fy26, TR = C.treasury, PG = SG.productGroups;

// ---------------------------------------------------------------- 1) Product-group build (assumptions.businessLines) = model revenue
const BL = AS.businessLines, LINES = ['milk', 'prepared', 'confectionery', 'beverages', 'other'];
const LBL = { milk: 'Milk Products & Nutrition', prepared: 'Prepared Dishes & Cooking Aids', confectionery: 'Confectionery', beverages: 'Powdered & Liquid Beverages', other: 'Other operating revenue' };
const build = Object.fromEntries(LINES.map(k => { let v = BL.base[k]; return [k, YRS.map((_, i) => (v *= 1 + BL.growth[k][i] / 100))]; }));
const buildTot = YRS.map((_, i) => LINES.reduce((s, k) => s + build[k][i], 0));
const baseTot = LINES.reduce((s, k) => s + BL.base[k], 0);
if (Math.abs(baseTot - A.sales[b]) > 1) throw new Error(`NESTLEIND build base ${baseTot} != FY26 revenue ${A.sales[b]}`);
YRS.forEach((y, i) => { if (Math.abs(buildTot[i] / F.sales[i] - 1) > 0.003) throw new Error(`NESTLEIND build ${y}: ${n0(buildTot[i])} != model ${n0(F.sales[i])}`); });
const shareOf = (k, i) => build[k][i] / buildTot[i] * 100;

// ---------------------------------------------------------------- 2) Other income: treasury yield x opening net cash + recurring items
const netCash26 = (A.cash[b] || 0) + (A.investments[b] || 0) + AS.otherTreasury.base - A.borrowings[b];
if (Math.abs(netCash26 - TR.mar26.netCashExLeases) > 2) throw new Error(`NESTLEIND opening net cash ${n0(netCash26)} != company ${TR.mar26.netCashExLeases}`);
const openCash = YRS.map((_, i) => (i ? F.treasury[i - 1] : netCash26));
const oiTreas = YRS.map((_, i) => AS.treasuryYield[i] / 100 * openCash[i]);
YRS.forEach((y, i) => { if (Math.abs(oiTreas[i] + AS.otherIncome[i] - F.otherIncome[i]) > 1) throw new Error(`NESTLEIND other-income build ${y}`); });
const OIQ = C.treasury.screenerOtherIncomeNormal, ttmOi = Object.values(OIQ).reduce((s, x) => s + x, 0);
const NOP = C.nonOperating, debtLikePs = NOP.net / SHARES, leasePs = TR.mar26.leases / SHARES;

// ---------------------------------------------------------------- 3) EPS before exceptional items, April-March, 192.83 cr shares
const MG = S.charts.margins, mg = k => Object.fromEntries(MG[k].map(x => [x[0], x[1]]));
const NPM = mg('NPM'), OPM = mg('OPM'), QS = mg('Quarter Sales');
const qPat = {}, qEbitda = {};
Object.keys(QS).filter(d => d <= '2026-06-30').forEach(d => { qPat[d] = QS[d] * NPM[d] / 100; qEbitda[d] = QS[d] * OPM[d] / 100; });
const CY23 = ['2023-03-31', '2023-06-30', '2023-09-30', '2023-12-31'], FX = C.epsRebuild.fy15m;
qPat['2024-03-31'] = FX.patBeforeExceptional - CY23.reduce((s, d) => s + qPat[d], 0); // Mar-24 quarter from the 15-month period
qEbitda['2024-03-31'] = FX.ebitda - CY23.reduce((s, d) => s + qEbitda[d], 0);
qPat['2025-12-31'] = SQ.find(q => q.q === 'Q3FY26').patBefore; // excludes the ₹109.7 cr tax write-back (AR26 note 4)
const fyQ = fy => [`${fy - 1}-06-30`, `${fy - 1}-09-30`, `${fy - 1}-12-31`, `${fy}-03-31`];
const EXR = C.exceptional.rows, epsBase = {}, epsRep = {};
[2020, 2021, 2022, 2023, 2024].forEach(fy => { epsBase[fy] = fyQ(fy).reduce((s, d) => s + qPat[d], 0) / SHARES; });
EXR.forEach(r => { const y = 2000 + +r.fy.slice(2); epsBase[y] = r.patBefore / SHARES; epsRep[y] = r.epsReported; });
YRS.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); epsBase[fy] = F.eps[i]; epsRep[fy] = F.eps[i]; });
const excQ = C.exceptional.quarters, repQ = d => qPat[d] + ({ '2023-09-30': 79, '2023-12-31': -79 }[d] || 0); // reported = before + exceptional after tax (Screener)
[2023, 2024].forEach(fy => { epsRep[fy] = fyQ(fy).reduce((s, d) => s + repQ(d), 0) / SHARES + (fy === 2024 ? 8 / SHARES : 0); });
const trough = (by, fy) => { const prev = [by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[fy] > 0) || (pk > 0 && by[fy] < 0.5 * pk); };
const PXF = S.charts.price.Price.filter(([d]) => d <= ASOF);
const px5 = PXF.filter((_, i) => i % 5 === 0).filter(([d]) => d >= FROM); // house sampling (forwardSeries)
const PX = PXF.slice(); if (PX.at(-1)[0] < ASOF) PX.push([ASOF, price]);
const pxWk = PX.filter(([d]) => d >= FROM);
const seriesOn = (by, pts, dropTroughs = true) => pts.filter(([d]) => !dropTroughs || !trough(by, fyOf(d))).map(([d, p]) => [d, Math.round(p / by[fyOf(d)] * 10) / 10]);
const sBase = seriesOn(epsBase, px5), sRep = seriesOn(epsRep, px5), sBaseWk = seriesOn(epsBase, pxWk);
const HB = statOf(sBase.map(x => x[1])), HR = statOf(sRep.map(x => x[1])), HBW = statOf(sBaseWk.map(x => x[1]));
const troughRows = [2023, 2024, 2025, 2026, 2027, 2028].map(fy => { const pk = Math.max(epsBase[fy - 1], epsBase[fy - 2], epsBase[fy - 3]); return { fy: `FY${String(fy).slice(2)}${fy > 2026 ? 'E' : ''}`, eps: epsBase[fy], peak: pk, ratio: epsBase[fy] / pk, trough: trough(epsBase, fy) }; });
const troughFys = troughRows.filter(t => t.trough).map(t => t.fy);
const byFwdFy = {}; sBaseWk.forEach(([d, x]) => (byFwdFy[fyOf(d)] ||= []).push(x));
const FWDFY = Object.keys(byFwdFy).sort().map(fy => ({ fy: `FY${String(fy).slice(2)}${+fy > 2026 ? 'E' : ''}`, med: pctl(byFwdFy[fy], 0.5), n: byFwdFy[fy].length, eps: epsBase[fy] }));
const peFY27 = price / F.eps[0], peFY28 = price / F.eps[1], peSep28 = price / sep(F.eps);
const ttmD = ['2025-09-30', '2025-12-31', '2026-03-31', '2026-06-30'], ttmEpsBefore = ttmD.reduce((s, d) => s + qPat[d], 0) / SHARES;
const ttmEps = A.ttm?.eps, peTtm = price / ttmEps, peTtmBefore = price / ttmEpsBefore;
const fwdNowVsMed = (peFY28 / HB.med - 1) * 100;
// Trailing P/E before exceptional items, weekly, five years to the as-of date (Nestlé's own move on the sector-factor method)
const ttmAt = d => { const rel = Object.keys(qPat).sort().filter(q => releasedBy(q, d)); return rel.length < 4 ? null : rel.slice(-4).reduce((s, q) => s + qPat[q], 0) / SHARES; };
const trail5 = PX.filter(([d]) => d >= FROM5).map(([d, p]) => [d, p / ttmAt(d)]).filter(([, x]) => x > 0);
const ownMed5 = medOf(trail5.map(x => x[1])), ownDr = (peTtmBefore / ownMed5 - 1) * 100, ownFwdDr = fwdNowVsMed;

module.exports = { fs, path, ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FROM5, n0, n1, n2, pc, pc1, pc2, half, cagr, shortDate, medOf, pctl, statOf, SRC, b, YRS, sep, price, SHARES, mcap, BM, mv, fyOf, releasedBy, SA, SQ, QL, Q1, FY26, TR, PG,
  BL, LINES, LBL, build, buildTot, shareOf, netCash26, openCash, oiTreas, OIQ, ttmOi, NOP, debtLikePs, leasePs,
  qPat, qEbitda, EXR, epsBase, epsRep, trough, PXF, PX, sBase, sRep, sBaseWk, HB, HR, HBW, troughRows, troughFys, FWDFY, peFY27, peFY28, peSep28, ttmEps, ttmEpsBefore, peTtm, peTtmBefore, fwdNowVsMed, trail5, ownMed5, ownDr, ownFwdDr };
