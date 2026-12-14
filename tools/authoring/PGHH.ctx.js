// P&G Hygiene and Health Care (PGHH) initiation, shared context part 1 (part 2 = PGHH.ctx2.js, merged at the bottom). Loads the
// research JSONs and the built model and computes, once: the product-line build (checked against model revenue), the other-income
// build (checked against the engine), comparable 12-month April-March years rebuilt from quarters, and PGHH's own
// one-year-forward P/E history since Apr-2021. FINANCIAL-YEAR CHANGE (July-June -> April-March, board approval 23-Jan-2025):
// the shared forwardSeries/forwardMedian read only "Mar" EPS columns, so they would miss every June year and use the
// nine-month FY25. Here each date is mapped to the next FULL reporting year that applied on that date: the next July-June
// year before 23-Jan-2025 (the June-2025 and June-2026 years, which were never reported as years, are rebuilt from the four
// reported quarters), the next April-March year after it (FY26 actual, then our FY27E-28E). Screener series are cut at the
// as-of date (30-Sep-2026); the Sep-2026 quarter is never read.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PGHH', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PGHH.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'PGHH', 'screener.json'), 'utf8')); // raw, unpatched: always cut at ASOF below
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', LASTQ = '2026-06-30', CHANGE = C.fyChange.boardApproval, BREAK = D.peers.breakFrom;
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
const pctl = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; }; // house median (forwardMedian)
const statOf = arr => ({ med: pctl(arr, 0.5), p25: pctl(arr, 0.25), p75: pctl(arr, 0.75), min: Math.min(...arr), max: Math.max(...arr), n: arr.length });
const SRC = 'P&G Hygiene and Health Care annual reports, quarterly results, analyst call and AGM; Screener.in; GAM Research';
const b = A.labels.length - 1, ix = l => A.labels.indexOf(l);
const YRS = F.years, sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const price = M.price.last, SHARES = C.profile.shares, mcap = price * SHARES;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), Q1 = C.q1fy27, FY26 = C.fy26, FY25 = C.fy25, TR = C.treasury;
if (A.labels[b] !== 'FY26' || A.labels[b - 1] !== 'FY25' || Math.abs(A.eps[b - 1] - FY25.eps) > 0.05) throw new Error('PGHH: model is not on the patched 12-month FY25 (check PGHH.patch.js)');
if (Math.abs(F.shares / SHARES - 1) > 0.001) throw new Error(`PGHH engine shares ${F.shares} vs ${SHARES} cr in issue`);

// 1) Segment build (assumptions.businessLines) = model revenue
const BL = AS.businessLines, LINES = ['hygiene', 'healthcare'], LBL = { hygiene: 'Hygiene', healthcare: 'Health care' };
const build = Object.fromEntries(LINES.map(k => { let v = BL.base[k]; return [k, YRS.map((_, i) => (v *= 1 + BL.growth[k][i] / 100))]; }));
const buildTot = YRS.map((_, i) => LINES.reduce((s, k) => s + build[k][i], 0));
if (Math.abs(BL.base.hygiene + BL.base.healthcare - A.sales[b]) > 1) throw new Error('PGHH segment base != FY26 revenue');
YRS.forEach((y, i) => { if (Math.abs(buildTot[i] / F.sales[i] - 1) > 0.002) throw new Error(`PGHH build ${y}: ${n0(buildTot[i])} != model ${n0(F.sales[i])}`); });
const shareOf = (k, i) => build[k][i] / buildTot[i] * 100;

// 2) Other income = yield x opening (March) cash + interest on the intra-year cash build + recurring items
const netCash26 = (A.cash[b] || 0) + (A.investments[b] || 0) + AS.otherTreasury.base - (A.borrowings[b] || 0);
if (Math.abs(netCash26 - TR.mar26.cashEq) > 2) throw new Error(`PGHH opening net cash ${n1(netCash26)} != company ${TR.mar26.cashEq}`);
const openCash = YRS.map((_, i) => (i ? F.treasury[i - 1] : netCash26));
const oiTreas = YRS.map((_, i) => AS.treasuryYield[i] / 100 * openCash[i]);
YRS.forEach((y, i) => { if (Math.abs(oiTreas[i] + AS.otherIncome[i] - F.otherIncome[i]) > 1) throw new Error(`PGHH other-income build ${y}`); });
const OIN = C.otherIncomeNote, ttmOi = ['Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'].reduce((s, q) => s + OIN.quarters[q], 0);
const oiBuildUp = (TR.avgFy27E - TR.mar26.cashEq) * AS.treasuryYield[0] / 100, oiRecurring = OIN.fy26.otherFinancialAssets + OIN.fy26.misc;

// 3) Comparable 12-month April-March years, rebuilt from Screener's quarterly sales and margins (quarters to Jun-2026 only)
const mg = k => Object.fromEntries(S.charts.margins[k].filter(([d]) => d <= LASTQ).map(x => [x[0], x[1]]));
const QS = mg('Quarter Sales'), OPM = mg('OPM'), NPM = mg('NPM');
const fyQ = fy => [`${fy - 1}-06-30`, `${fy - 1}-09-30`, `${fy - 1}-12-31`, `${fy}-03-31`];
const COMP = {};
for (let fy = 2017; fy <= 2026; fy++) { const q = fyQ(fy); if (q.some(d => QS[d] == null)) continue;
  const revenue = q.reduce((s, d) => s + QS[d], 0), ebitda = q.reduce((s, d) => s + QS[d] * OPM[d] / 100, 0), pat = q.reduce((s, d) => s + QS[d] * NPM[d] / 100, 0);
  COMP[fy] = { fy: `FY${String(fy).slice(2)}`, revenue, ebitda, margin: ebitda / revenue * 100, pat, eps: pat / SHARES }; }
Object.assign(COMP[2024], { eps: C.fy24Comparable.eps }); Object.assign(COMP[2025], { eps: FY25.eps }); Object.assign(COMP[2026], { eps: FY26.eps });
if (Math.abs(COMP[2025].revenue - FY25.revenue) > 1 || Math.abs(COMP[2025].pat - FY25.pat) > 2) throw new Error('PGHH comparable FY25 from quarters does not match the filings');
const compYears = Object.keys(COMP).map(Number), compCagr = (k, a, z) => cagr(COMP[a][k], COMP[z][k], z - a);

// 4) One-year-forward P/E since Apr-2021 on the reporting year that applied on each date
const pl = S.tables['profit-loss'], JUN = {}, MAR = { 2026: FY26.eps, 2027: F.eps[0], 2028: F.eps[1], 2029: F.eps[2] };
pl.periods.forEach((p, i) => { if (/^Jun \d{4}$/.test(p)) JUN[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
const qEps = Object.fromEntries(SQ.map(q => [q.q, q.eps])), sumEps = qs => Math.round(qs.reduce((s, q) => s + qEps[q], 0) * 100) / 100;
JUN[2025] = sumEps(['Q2FY25', 'Q3FY25', 'Q4FY25', 'Q1FY26']); JUN[2026] = sumEps(['Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27']); // rebuilt July-June years
const T = 1 - C.oneOffs.taxRate / 100, OO = C.oneOffs, vrsPs = { J2024: (OO.impairmentJun24Q * T + OO.apaTaxJun24 + OO.apaInterestJun24 * T) / SHARES, J2025: OO.vrs['FY25 (9m)'] * T / SHARES, J2026: OO.vrs.FY26 * T / SHARES, M2026: OO.vrs.FY26 * T / SHARES }; // one-offs per share after tax (impairment, 2010-19 transfer-pricing settlement, voluntary retirement)
const fwdKey = d => { const t = new Date(d), y = t.getUTCFullYear(), m = t.getUTCMonth(); if (d < CHANGE) return `J${(m >= 6 ? y + 1 : y) + 1}`; return `M${(m >= 3 ? y + 1 : y) + 1}`; };
const epsOf = k => (k[0] === 'J' ? JUN : MAR)[+k.slice(1)], epsBefore = k => epsOf(k) + (vrsPs[k] || 0);
const fyOf = d => { const t = new Date(d); return t.getUTCMonth() >= 3 ? t.getUTCFullYear() + 2 : t.getUTCFullYear() + 1; }; // April-March mapping (sensitivity)
const epsAM = fy => (fy >= 2027 ? MAR[fy] : COMP[fy].eps);
const PXF = S.charts.price.Price.filter(([d]) => d <= ASOF), px5 = PXF.filter((_, i) => i % 5 === 0).filter(([d]) => d >= FROM); // house sampling (forwardSeries)
const PX = PXF.slice(); if (PX.at(-1)[0] < ASOF) PX.push([ASOF, price]);
const pxWk = PX.filter(([d]) => d >= FROM), r1 = v => Math.round(v * 10) / 10;
const sBase = px5.map(([d, p]) => [d, r1(p / epsOf(fwdKey(d)))]), sWk = pxWk.map(([d, p]) => [d, r1(p / epsOf(fwdKey(d)))]);
const sVrs = px5.map(([d, p]) => [d, r1(p / epsBefore(fwdKey(d)))]), sAM = px5.map(([d, p]) => [d, r1(p / epsAM(fyOf(d)))]);
const vals = s => s.map(x => x[1]), since = (s, from) => s.filter(([d]) => d >= from);
const HB = statOf(vals(sBase)), HW = statOf(vals(sWk)), HV = statOf(vals(sVrs)), HAM = statOf(vals(sAM)), HBRK = statOf(vals(since(sWk, BREAK))), HA24 = statOf(vals(since(sWk, '2024-04-01'))), H12 = statOf(vals(since(sWk, '2025-10-01')));
const KEYS = [...new Set(sWk.map(([d]) => fwdKey(d)))], keyName = k => (k[0] === 'J' ? `Year to Jun-${k.slice(3)}` : `FY${k.slice(3)}${+k.slice(1) > 2026 ? 'E' : ''}`);
const FWDFY = KEYS.map(k => { const v = vals(sWk.filter(([d]) => fwdKey(d) === k)); return { key: k, name: keyName(k), eps: epsOf(k), rebuilt: k === 'J2025' || k === 'J2026', med: pctl(v, 0.5), n: v.length }; });
// Trough rule on the forward EPS actually used: vs the highest of the three previous years on the same basis
const prev3 = k => { const y = +k.slice(1); return k[0] === 'J' ? [JUN[y - 1], JUN[y - 2], JUN[y - 3]] : [epsAM(y - 1), epsAM(y - 2), epsAM(y - 3)]; };
const troughRows = KEYS.map(k => { const pk = Math.max(...prev3(k)); return { key: k, name: keyName(k), eps: epsOf(k), peak3: pk, ratio: epsOf(k) / pk }; });
const troughKeys = troughRows.filter(t => !(t.eps > 0) || t.ratio < 0.5).map(t => t.name);
if (troughKeys.length) throw new Error(`PGHH trough years found: ${troughKeys}; revisit the derivation`);
const peFY27 = price / F.eps[0], peFY28 = price / F.eps[1], peSep28 = price / sep(F.eps);
const ttmEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), peTtm = price / ttmEps, fwdNowVsMed = (peFY28 / HB.med - 1) * 100;

module.exports = { fs, path, ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, LASTQ, CHANGE, BREAK, n0, n1, n2, pc, pc1, pc2, half, cagr, shortDate, medOf, pctl, statOf, SRC, b, ix, YRS, sep, price, SHARES, mcap, BM, mv, SA, SQ, QL, Q1, FY26, FY25, TR,
  BL, LINES, LBL, build, buildTot, shareOf, netCash26, openCash, oiTreas, OIN, ttmOi, oiBuildUp, oiRecurring, QS, OPM, NPM, COMP, compYears, compCagr,
  JUN, MAR, vrsPs, fwdKey, epsOf, epsAM, fyOf, PX, sBase, sWk, sVrs, sAM, HB, HW, HV, HAM, HBRK, HA24, H12, KEYS, keyName, FWDFY, troughRows, peFY27, peFY28, peSep28, ttmEps, peTtm, fwdNowVsMed };
Object.assign(module.exports, require('./PGHH.ctx2')(module.exports));
