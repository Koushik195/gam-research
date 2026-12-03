// Zydus Wellness (ZYDUSWELL) initiation: shared context, part 1 (part 2 = ZYDUSWELL.ctx2.js, which re-exports this).
// Loads the research JSONs and the built model and computes, once: the two-line build (core business + Comfort Click;
// checked against model revenue and EBITDA), the other-income and finance-cost builds (checked against the engine), the
// net-debt path, and the one-year-forward P/E history since Apr-2021 on ONE share basis and ONE EPS basis:
//   prices   = Screener's weekly prices, which are already divided by 5 before the 18-Sep-2025 record date of the 1:5
//              sub-division (checked against NSE bhavcopies) + the 30-Sep-2026 NSE close;
//   EPS      = reported EPS before exceptional items on 31.816 cr post-split shares: after amortisation of acquired
//              brands and at the tax rate booked, in history and forecasts alike (the basis of the two P/E brokers).
// Sensitivities: reported EPS incl. exceptional items, 'adjusted EPS' before brand amortisation (company / Motilal Oswal),
// EPS at a normal 25.17% tax rate (history paid ~0%), both together, house forwardMedian, all weekly closes, and the
// window since the Comfort Click acquisition. As of 30-Sep-2026 (Q1FY27 basis); data after the as-of date is never read.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const PATCH = require('./ZYDUSWELL.patch');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ZYDUSWELL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ZYDUSWELL.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'ZYDUSWELL', 'screener.json'), 'utf8')); // unpatched; always cut at ASOF
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01';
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
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const pctl = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; }; // house median (forwardMedian)
const statOf = arr => ({ med: pctl(arr, 0.5), p25: pctl(arr, 0.25), p75: pctl(arr, 0.75), min: Math.min(...arr), max: Math.max(...arr), n: arr.length });
const SRC = 'Zydus Wellness annual report, results presentations and call transcripts; Screener.in; GAM Research';
const b = A.labels.length - 1; // FY26 index
const SA = SG.annual, SQ = SG.quarterly, FY26 = C.fy26, FY25 = C.fy25, Q1 = C.q1fy27, BS = C.balanceMar26, ACQ = C.acquisitions;
const YRS = F.years, sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const price = M.price.last, SHARES = PATCH.SHARES, mcap = price * SHARES;
if (Math.abs(F.shares / SHARES - 1) > 0.0005) throw new Error(`ZYDUSWELL share count ${F.shares} != ${SHARES} (patch not applied?)`);
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; };

// ---------------------------------------------------------------- 1) Two-line build = model revenue and EBITDA
const BL = AS.businessLines, LINES = ['core', 'comfortClick'], LBL = { core: 'Core business (India and older international)', comfortClick: 'Comfort Click (UK and Europe supplements)' };
const build = Object.fromEntries(LINES.map(k => { let v = BL.base[k]; return [k, YRS.map((_, i) => (v *= 1 + BL.growth[k][i] / 100))]; }));
const buildE = Object.fromEntries(LINES.map(k => [k, YRS.map((_, i) => build[k][i] * BL.marginPct[k][i] / 100)]));
const buildTot = YRS.map((_, i) => LINES.reduce((s, k) => s + build[k][i], 0)), buildETot = YRS.map((_, i) => LINES.reduce((s, k) => s + buildE[k][i], 0));
const baseTot = LINES.reduce((s, k) => s + BL.base[k], 0);
if (Math.abs(baseTot - A.sales[b]) > 1) throw new Error(`ZYDUSWELL build base ${baseTot} != FY26 revenue ${A.sales[b]}`);
YRS.forEach((y, i) => {
  if (Math.abs(buildTot[i] / F.sales[i] - 1) > 0.002) throw new Error(`ZYDUSWELL build ${y}: revenue ${n0(buildTot[i])} != model ${n0(F.sales[i])}`);
  if (Math.abs(buildETot[i] / F.ebitda[i] - 1) > 0.004) throw new Error(`ZYDUSWELL build ${y}: EBITDA ${n0(buildETot[i])} != model ${n0(F.ebitda[i])}`);
});
const shareOf = (k, i) => build[k][i] / buildTot[i] * 100;
const ccProForma = BL.fy26.comfortClickProForma, ccLfl27 = (build.comfortClick[0] / ccProForma - 1) * 100;

// ---------------------------------------------------------------- 2) Net debt, finance cost and other income (built, checked against the engine)
const netDebt26 = -((A.cash[b] || 0) + (A.investments[b] || 0) + AS.otherTreasury.base - A.borrowings[b]);
if (Math.abs(netDebt26 - (PATCH.COMPANY_NET_DEBT + PATCH.LEASES + PATCH.DEBT_LIKE)) > 2) throw new Error(`ZYDUSWELL opening net debt ${n0(netDebt26)} != company + leases + deferred consideration`);
const netDebt = [netDebt26, ...F.treasury.map(t => -t)]; // Mar-26, FY27E, FY28E, FY29E
const IB = AS.interestBuild, termDebt = netDebt.map(nd => IB.termLoanMar26 - (netDebt26 - nd));
const intTerm = YRS.map((_, i) => IB.termRatePct / 100 * (termDebt[i] + termDebt[i + 1]) / 2);
const intBuild = intTerm.map(t => t + IB.workingCapital + IB.leasesAndOther);
YRS.forEach((y, i) => { if (Math.abs(intBuild[i] - AS.interest[i]) > 1.5) throw new Error(`ZYDUSWELL finance-cost build ${y}: ${n1(intBuild[i])} vs assumptions ${AS.interest[i]}`); });
const OIB = AS.otherIncomeBuild, oiBuild = OIB.grossCash * OIB.yieldPct / 100 + OIB.other;
YRS.forEach((y, i) => { if (Math.abs(oiBuild - F.otherIncome[i]) > 0.6 || Math.abs(AS.otherIncome[i] - F.otherIncome[i]) > 0.01) throw new Error(`ZYDUSWELL other-income build ${y}: ${n1(oiBuild)} vs engine ${n1(F.otherIncome[i])}`); });
const OIN = C.otherIncomeNote, ttmOi = Object.values(OIN.screenerNormal).reduce((s, x) => s + x, 0);
const ndToEbitda = [netDebt26 / A.ebitda[b], ...YRS.map((_, i) => netDebt[i + 1] / F.ebitda[i])];
const ttmEbitda = M.quarterly.ebitda.slice(-4).reduce((s, x) => s + x, 0), intCover = YRS.map((_, i) => (F.ebitda[i] - F.dep[i]) / F.interest[i]);
const AMORT = C.eps.amortRunRate, amortPs = AMORT / SHARES, TAXN = C.eps.normalTaxPct / 100;
const adjEpsF = F.pat.map(p => (p + AMORT) / SHARES); // company / Motilal Oswal 'adjusted EPS': profit + brand amortisation

module.exports = { fs, path, ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, PATCH, ASOF, ASOF_TXT, FROM, n0, n1, n2, pc, pc1, pc2, half, cagr, shortDate, medI, pctl, statOf, SRC, b, SA, SQ, FY26, FY25, Q1, BS, ACQ, YRS, sep, price, SHARES, mcap, BM, mv, fyOf, forwardMedian,
  BL, LINES, LBL, build, buildE, buildTot, buildETot, shareOf, ccProForma, ccLfl27, netDebt26, netDebt, IB, termDebt, intTerm, intBuild, OIB, oiBuild, OIN, ttmOi, ndToEbitda, ttmEbitda, intCover, AMORT, amortPs, TAXN, adjEpsF };
