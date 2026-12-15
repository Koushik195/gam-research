// Jubilant Pharmova initiation: shared context for the Part B files. Loads the research JSONs and the built model and computes,
// once: segment checks (FY26 base = reported; model EBITDA = segments − other income inside them = Screener operating profit),
// the CDMO build (Spokane + Montreal), net debt on the engine and company bases, EPS history before one-off items (normalised PAT,
// company / Screener), the one-year-forward P/E history since Apr-2021 (every fifth weekly close, as the house forwardSeries)
// with the trough test, own trailing EV/EBITDA history, the pharma sector factor (§7c A21, reproduced from the nine peers), and
// the sum-of-the-parts multiples: ICICI Direct's segment multiples (Feb-2026, the only published 2026 method) x the sector's
// EV/EBITDA move (+7.5%), with bull / bear from Jubilant's own EV/EBITDA range. As of 30-Sep-2026.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'JUBLPHARMA', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'JUBLPHARMA.json'), 'utf8'));
const RAW = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'JUBLPHARMA', 'screener.json'), 'utf8')); // rows after Jun-2026 never read
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const twenty = x => Math.round(x * 20) / 20; // EV/sales: nearest 0.05x
const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { if (!d) return 'undated'; const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pctl = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const statOf = arr => ({ med: pctl(arr, 0.5), p25: pctl(arr, 0.25), p75: pctl(arr, 0.75), min: Math.min(...arr), max: Math.max(...arr), n: arr.length });
const SA = SG.annual, SQ = SG.quarterly, Q1 = C.q1fy27, FY26 = C.fy26;
const b = A.labels.length - 1; // FY26
const YRS = F.years, sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const t27 = a => (a[0] + a[1]) / 2; // Sep-27E = ½ FY27E + ½ FY28E
const price = M.price.last, SHARES = F.shares, mcap = price * SHARES;
if (Math.abs(SHARES - FY26.shares) / FY26.shares > 0.003) throw new Error(`JUBLPHARMA implied shares ${SHARES} vs actual ${FY26.shares}`);

// 1) Segments: FY26 base = reported; model EBITDA = Σ segments − other income inside them
const S26 = SA.find(r => r.fy === 'FY26') || SA[SA.length - 1];
const SEGS = AS.segments, OPS = ['rpharm', 'rphcy', 'allergy', 'cdmo', 'dds', 'api', 'gen'];
const SEGNAME = Object.fromEntries(SEGS.map(s => [s.key, s.name]));
const baseRev = SEGS.reduce((s, x) => s + x.base * x.revPct[0] / 100 * (x.revPct[0] ? 1 : 0), 0);
if (Math.abs(baseRev - A.sales[b]) > 1) throw new Error(`JUBLPHARMA FY26 segment revenue ${baseRev} vs ${A.sales[b]}`);
const segSum = YRS.map((_, i) => SEGS.reduce((s, x) => s + F.seg[x.key].adjEbitda[i], 0));
const segOk = YRS.every((_, i) => Math.abs(segSum[i] + F.unalloc[i] - F.ebitda[i]) < 0.5 && Math.abs(SEGS.reduce((s, x) => s + F.seg[x.key].revenue[i], 0) - F.sales[i]) < 0.5);
if (!segOk) throw new Error('JUBLPHARMA segment sums do not match the model');
const coEbitda = YRS.map((_, i) => F.ebitda[i] - F.unalloc[i]); // company basis (incl. other income in segments)

// 2) CDMO sterile injectables = Spokane + Montreal (₹ cr)
const SPK = { rev: [2100, 2400, 2650], m: [26, 28, 29] }, MTL = { rev: [10, 25, 60], e: [-220, -130, -90] };
const cdmoRev = YRS.map((_, i) => SPK.rev[i] + MTL.rev[i]), cdmoE = YRS.map((_, i) => SPK.rev[i] * SPK.m[i] / 100 + MTL.e[i]);
const cdmoOk = YRS.every((_, i) => Math.abs(cdmoRev[i] / F.seg.cdmo.revenue[i] - 1) < 0.003 && Math.abs(cdmoE[i] / F.seg.cdmo.adjEbitda[i] - 1) < 0.01);

// 3) Net debt: engine = borrowings incl. leases − cash − investments; company basis (excludes leases) via the Mar-26 gap
const nd0 = A.borrowings[b] - (A.cash[b] || 0) - (A.investments[b] || 0);
const ndEngine = YRS.map((_, i) => -F.treasury[i]);
const ND_CO0 = FY26.netDebtCompany, DIFF = ND_CO0 - nd0;
const ndCo = [ND_CO0, ...ndEngine.map(x => x + DIFF)];
const lev = [ND_CO0 / FY26.ebitdaCompany, ...ndCo.slice(1).map((x, i) => x / coEbitda[i])];
const ndSep27 = -t27(F.treasury);

// 4) EPS. History before one-off items = normalised PAT (company / Screener) ÷ 15.93 cr shares; reported = Screener
const SH = FY26.shares, NORM = { 2022: C.fy22.normalisedPat, 2023: C.fy23.normalisedPat, 2024: C.fy24.normalisedPat, 2025: C.fy25.normalisedPat, 2026: FY26.normalisedPat };
const pl = RAW.tables['profit-loss'], byRep = {}, byBase = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) byRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
Object.entries(NORM).forEach(([y, v]) => (byBase[y] = v / SH));
YRS.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); byRep[fy] = F.eps[i]; byBase[fy] = F.eps[i]; });
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; };
// Trough test on EPS before one-offs. FY21 and earlier are not used: they include Jubilant Ingrevia (demerged Feb-2021).
const trough = (by, fy) => { const prev = [by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[fy] > 0) || (pk > 0 && by[fy] < 0.5 * pk); };
const epsSep = sep(F.eps);

// 5) One-year-forward P/E since Apr-2021 (every fifth weekly close), trough years left out
const FM = forwardMedian('JUBLPHARMA', M); // house: reported EPS (FY25 incl. the ₹672 cr SOFIE gain) — sensitivity
const pxAll = RAW.charts.price.Price.filter(([d]) => d <= ASOF).filter((_, i) => i % 5 === 0).filter(([d]) => d >= FROM);
const seriesOn = by => pxAll.filter(([d]) => by[fyOf(d)] != null && !trough(by, fyOf(d))).map(([d, p]) => [d, Math.round(p / by[fyOf(d)] * 10) / 10]);
const sBase = seriesOn(byBase), HB = statOf(sBase.map(x => x[1]));
const troughBase = [...new Set(pxAll.filter(([d]) => trough(byBase, fyOf(d))).map(([d]) => `FY${String(fyOf(d)).slice(2)}`))];
const byFwdFy = {}; sBase.forEach(([d, x]) => (byFwdFy[fyOf(d)] ||= []).push(x));
const FWDFY = Object.keys(byFwdFy).sort().map(fy => ({ fy: `FY${String(fy).slice(2)}${+fy >= 2027 ? 'E' : ''}`, med: pctl(byFwdFy[fy], 0.5), n: byFwdFy[fy].length, base: byBase[fy] }));
const peFy27 = price / F.eps[0], peFy28 = price / F.eps[1], peSep28 = price / epsSep;

// 6) Own trailing EV/EBITDA since Apr-2021 (Screener, weekly)
const evHist = RAW.charts.evEbitda['EV Multiple'].filter(([d, x]) => d >= FROM && d <= ASOF && x > 0);
const HEV = statOf(evHist.map(x => x[1]));
const UP = HEV.p75 / HEV.med, DN = HEV.p25 / HEV.med;

// 7) Sector factor (§7c A21): median of the nine peers' trailing P/E (EV/EBITDA) at the 30-Sep close vs five-year medians
const PEER_SET = D.peers.set, EXCL = Object.keys(D.peers.excluded), CONTEXT = D.peers.context;
const PEERS = peersAsOf([...PEER_SET, 'JUBLPHARMA', ...CONTEXT], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, a, k2) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[a]?.[k2] || [];
const med5 = (sym, a, k2) => pctl(ser(sym, a, k2).filter(([d, x]) => d <= ASOF && d >= '2021-09-30' && x > 0).map(x => x[1]), 0.5);
const ALL10 = [...PEER_SET, 'JUBLPHARMA'];
const MED5 = Object.fromEntries(ALL10.map(s => [s, med5(s, 'pe', 'Price to Earning')]));
const MED5EV = Object.fromEntries(ALL10.map(s => [s, med5(s, 'evEbitda', 'EV Multiple')]));
const derate = Object.fromEntries(ALL10.map(s => [s, (P[s].pe / MED5[s] - 1) * 100]));
const derateEv = Object.fromEntries(ALL10.map(s => [s, (P[s].evEbitda / MED5EV[s] - 1) * 100]));
const sectorCalc = medOf(PEER_SET.map(s => derate[s])), sectorEvCalc = medOf(PEER_SET.map(s => derateEv[s]));
const SECTOR = 8.2, SECTOR_EV = 7.5, k = 1 + SECTOR / 100, kev = 1 + SECTOR_EV / 100;
if (Math.abs(sectorCalc - SECTOR) > 0.06 || Math.abs(sectorEvCalc - SECTOR_EV) > 0.06) throw new Error(`JUBLPHARMA factor reproduction ${sectorCalc.toFixed(2)} / ${sectorEvCalc.toFixed(2)} differs from +8.2% / +7.5%`);
const shortName = s => ({ SUNPHARMA: 'Sun Pharma', DIVISLAB: "Divi's Labs", TORNTPHARM: 'Torrent Pharma', ZYDUSLIFE: 'Zydus Lifesciences', CIPLA: 'Cipla', AUROPHARMA: 'Aurobindo Pharma', ALKEM: 'Alkem Labs', IPCALAB: 'Ipca Labs', ABBOTINDIA: 'Abbott India', SYNGENE: 'Syngene', GLAND: 'Gland Pharma', SAILIFE: 'Sai Life Sciences', JUBLPHARMA: 'Jubilant Pharmova' }[s] || s);

// 8) SOTP multiples: ICICI Direct (8-Feb-2026) x kev; bull / bear = base x own EV/EBITDA 75th / 25th percentile ÷ median
const ICICI = { rpharm: 15, dds: 14, allergy: 8, cdmo: 12, api: 5, rphcy: 1.0, gen: 1.0 }; // EV/EBITDA; EV/sales for rphcy, gen
const FIELD = { rpharm: 'adjEbitda', dds: 'adjEbitda', allergy: 'adjEbitda', cdmo: 'adjEbitda', api: 'adjEbitda', rphcy: 'revenue', gen: 'revenue' };
const rnd = (key, x) => (FIELD[key] === 'revenue' ? twenty(x) : half(x));
const SM = Object.fromEntries(Object.entries(ICICI).map(([s, m]) => [s, { base: rnd(s, m * kev), bull: rnd(s, m * kev * UP), bear: rnd(s, m * kev * DN) }]));
const SMX = Object.fromEntries(Object.entries(ICICI).map(([s, m]) => [s, { base: rnd(s, m), bull: rnd(s, m * UP), bear: rnd(s, m * DN) }])); // no sector move (sensitivity)
const metricSep = (s, f = FIELD[s]) => sep(F.seg[s][f]);
const opE = Object.keys(ICICI).reduce((t, s) => t + metricSep(s, 'adjEbitda'), 0);
const blendOf = (c, mm = SM) => half(Object.keys(ICICI).reduce((t, s) => t + metricSep(s) * mm[s][c], 0) / opE);
const BLM = { base: blendOf('base'), bull: blendOf('bull'), bear: blendOf('bear') };
// Proprietary Novel Drugs: present value at 11.6% of three more years of losses (base); five at the FY29E level (bear); out-licensed (bull)
const KE = V.wacc, pv = (xs) => xs.reduce((t, x, i) => t + x / Math.pow(1 + KE / 100, i + 0.5), 0);
const PND = { base: -Math.round(pv(F.seg.pnd.driver) / 10) * 10, bull: 0, bear: -Math.round(pv([...F.seg.pnd.driver, F.seg.pnd.driver[2], F.seg.pnd.driver[2]]) / 10) * 10 };

module.exports = { fs, path, ROOT, RD, C, D, SG, M, RAW, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, n0, n1, n2, pc, pc1, half, twenty, cagr, shortDate, medOf, pctl, statOf, SA, SQ, Q1, FY26, S26, b, YRS, sep, t27, price, SHARES, mcap, buyAt, sellAt, ratingFor, ruleText,
  SEGS, OPS, SEGNAME, segSum, coEbitda, SPK, MTL, cdmoRev, cdmoE, cdmoOk, nd0, ndEngine, ND_CO0, DIFF, ndCo, lev, ndSep27, SH, NORM, byRep, byBase, fyOf, trough, epsSep,
  FM, pxAll, sBase, HB, troughBase, FWDFY, peFy27, peFy28, peSep28, evHist, HEV, UP, DN,
  PEER_SET, EXCL, CONTEXT, PEERS, P, MED5, MED5EV, derate, derateEv, sectorCalc, sectorEvCalc, SECTOR, SECTOR_EV, k, kev, shortName,
  ICICI, FIELD, SM, SMX, metricSep, opE, blendOf, BLM, KE, PND };
