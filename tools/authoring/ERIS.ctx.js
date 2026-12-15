// Eris Lifesciences initiation: shared context for the Part B files (research.js, part2-6). Loads the research JSONs and the
// built model and computes, once: the business-line build (revenue and EBITDA, checked against the model), our net-debt and
// interest paths (interest = 8.1% on average gross debt; written to assumptions by ERIS.mult.js), EPS to shareholders (the
// engine has no minority line: ~₹6-8 cr a year for the 30% outside holders of Eris M.J. Biopharm is deducted here), EPS before
// one-off items (FY26: the ₹150 cr deferred-tax credit and the ₹17 cr labour-code charge; the base, PLAYBOOK §4 / §7c A18) and
// before brand amortisation (sensitivity), the one-year-forward P/E history since Apr-2021 on each basis (every fifth weekly
// close, as the house forwardSeries), the trough test, the pharma sector factor (§7c A21: +8.2% P/E, +7.5% EV/EBITDA for names
// outside the nine-peer set; reproduced per peer), the target multiples and their translation into the engine's multiple on
// its (pre-minority) EPS, the EV/EBITDA cross-check, peers and the street. As of 30-Sep-2026.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ERIS', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ERIS.json'), 'utf8'));
const RAW = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'ERIS', 'screener.json'), 'utf8')); // unpatched; rows after Jun-2026 are never read
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { if (!d) return 'undated'; const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pctl = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const statOf = arr => ({ med: pctl(arr, 0.5), p25: pctl(arr, 0.25), p75: pctl(arr, 0.75), min: Math.min(...arr), max: Math.max(...arr), n: arr.length });
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), Q1 = C.q1fy27, FY26 = C.fy26;
const b = A.labels.length - 1; // FY26 index
const ix = fy => A.labels.indexOf(fy);
const YRS = F.years, sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const price = M.price.last, SHARES = F.shares, mcap = price * SHARES;
if (Math.abs(SHARES - FY26.shares) / FY26.shares > 0.003) throw new Error(`ERIS implied shares ${SHARES} vs actual ${FY26.shares}`);

// 1) Business-line build: revenue and EBITDA must match the model
const BL = AS.businessLines, LM = AS.lineMargins, LINES = ['dbf', 'intl', 'other'];
const LBL = { dbf: 'Domestic branded formulations (DBF)', intl: 'International (Swiss Parenterals)', other: 'Other (trade generics)' };
const build = Object.fromEntries(LINES.map(k => { let v = BL.base[k]; return [k, YRS.map((_, i) => (v *= 1 + BL.growth[k][i] / 100))]; }));
const buildTot = YRS.map((_, i) => LINES.reduce((s, k) => s + build[k][i], 0));
const baseTot = LINES.reduce((s, k) => s + BL.base[k], 0);
if (Math.abs(baseTot - A.sales[b]) > 0.5) throw new Error(`ERIS base lines ${baseTot} != FY26 ${A.sales[b]}`);
const growthFromBuild = YRS.map((_, i) => Math.round(((buildTot[i] / (i ? buildTot[i - 1] : baseTot)) - 1) * 1000) / 10);
const lineEbitda = Object.fromEntries(LINES.map(k => [k, YRS.map((_, i) => build[k][i] * LM[k][i] / 100)]));
const marginFromBuild = YRS.map((_, i) => Math.round(LINES.reduce((s, k) => s + lineEbitda[k][i], 0) / buildTot[i] * 1000) / 10);
const buildOk = YRS.every((y, i) => Math.abs(buildTot[i] / F.sales[i] - 1) < 0.002) && YRS.every((_, i) => Math.abs(marginFromBuild[i] - AS.ebitdaMargin[i]) < 0.051);
const mixPct = k => YRS.map((_, i) => build[k][i] / buildTot[i] * 100);

// 2) Net debt (engine: borrowings incl. leases − cash − investments incl. the ₹52 cr Levim JV stake) and company basis
const nd0 = A.borrowings[b] - (A.cash[b] || 0) - (A.investments[b] || 0); // Mar-26 engine basis
const ndEngine = YRS.map((_, i) => -F.treasury[i]);
const ND_CO0 = FY26.netDebtCompany, DIFF = ND_CO0 - nd0;
const ndCo = [ND_CO0, ...ndEngine.map(x => x + DIFF)];
const lev = [ND_CO0 / A.ebitda[b], ...ndCo.slice(1).map((x, i) => x / F.ebitda[i])];
const ND_HIST = { 'Mar-24': 3000, 'Mar-25': 2222, 'Sep-25': 2278, 'Mar-26': 2255 }; // company (Q2FY26 deck p15, Q4FY26 deck p16)

// 3) Interest build: 8.1% (FY26 finance cost ÷ average borrowings) on average gross debt = average engine net debt + ₹70 cr cash
const KD = 8.1, CASH = 70;
const ndOpen = YRS.map((_, i) => (i ? ndEngine[i - 1] : nd0));
const intBuild = YRS.map((_, i) => Math.round(KD / 100 * ((ndOpen[i] + ndEngine[i]) / 2 + CASH) * 10) / 10);
const intOk = YRS.every((y, i) => Math.abs(intBuild[i] - AS.interest[i]) <= 1.5);
const KD26 = FY26.financeCost / ((2421.66 + FY26.borrowings.total) / 2) * 100;
const OIQ = RAW.schedules.quarters['Other Income']['Other income normal'];
const ttmOi = ['Sep 2025', 'Dec 2025', 'Mar 2026', 'Jun 2026'].reduce((s, p) => s + (OIQ[p] || 0), 0);

// 4) EPS. Engine EPS includes minorities (no minority line): owners' EPS deducts Eris M.J. Biopharm's 30% outside share
const MIN = [6, 7, 8]; // FY26 NCI share in M.J. Biopharm ₹8.4 cr; Q1FY27 minority share ~₹1 cr (Screener)
const minPs = MIN.map(m => m / SHARES);
const epsU = F.pat.map(p => p / SHARES);
const ownersEps = YRS.map((_, i) => epsU[i] - minPs[i]);
const epsSep = sep(epsU), ownersSep = sep(ownersEps);
const scenOwners = key => sep(SC[key].eps.map((x, i) => x - minPs[i]));
const AMORT_F = [228, 228, 228]; // brand amortisation: Q1FY27 ₹57 cr x 4 (FY26 ₹223 cr + Velbiom brands from Apr-2026)
const TAXF = AS.taxRate;
const amortPsF = YRS.map((_, i) => AMORT_F[i] * (1 - TAXF[i] / 100) / SHARES);
const preAmEps = YRS.map((_, i) => ownersEps[i] + amortPsF[i]);

// 5) History by fiscal year (Screener EPS; one-offs; brand amortisation from the annual reports)
const pl = RAW.tables['profit-loss'], ns = RAW.schedules['profit-loss']['Net Profit'];
const AMORT = { 2021: null, 2022: 44.93, 2023: 82.66, 2024: 126.97, 2025: 224.38, 2026: 223.16 }; // AR FY23, FY25, FY26 note 2
const DTL26 = FY26.dtlCredit; // one-off deferred-tax credit, Q4FY26
const epsRep = {}, EXC_AT = {}, SHR = {}, TAXH = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) { const y = +p.slice(-4), e = pl.rows['EPS in Rs'][i]; epsRep[y] = e; EXC_AT[y] = ns['Exceptional items AT'][p] || 0; SHR[y] = ns['Profit for EPS'][p] / e; TAXH[y] = pl.rows['Tax %'][i]; } });
TAXH[2026] = FY26.bookTaxExDtlPct;
const oneOffPs = y => (EXC_AT[y] || 0) / SHR[y] + (y === 2026 ? DTL26 / SHR[y] : 0);
const byRep = {}, byBase = {}, byPreAm = {};
for (let y = 2015; y <= 2026; y++) if (epsRep[y] != null) { byRep[y] = epsRep[y]; byBase[y] = epsRep[y] - oneOffPs(y); byPreAm[y] = AMORT[y] != null ? byBase[y] + AMORT[y] * (1 - TAXH[y] / 100) / SHR[y] : null; }
YRS.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); byRep[fy] = epsU[i]; byBase[fy] = ownersEps[i]; byPreAm[fy] = preAmEps[i]; });
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; };
const trough = (by, fy) => { const prev = [by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[fy] > 0) || (pk > 0 && by[fy] < 0.5 * pk); };

// 6) One-year-forward P/E since Apr-2021, every fifth weekly close (the house forwardSeries points)
const FM = forwardMedian('ERIS', M); // house: reported EPS (FY26 incl. the DTL credit) — sensitivity
const pxAll = RAW.charts.price.Price.filter(([d]) => d <= ASOF).filter((_, i) => i % 5 === 0).filter(([d]) => d >= FROM);
const seriesOn = by => pxAll.filter(([d]) => by[fyOf(d)] != null && !trough(by, fyOf(d))).map(([d, p]) => [d, Math.round(p / by[fyOf(d)] * 10) / 10]);
const sBase = seriesOn(byBase), sRep = seriesOn(byRep), sPre = seriesOn(byPreAm);
const HB = statOf(sBase.map(x => x[1])), HR = statOf(sRep.map(x => x[1])), HP = statOf(sPre.map(x => x[1]));
const troughBase = [...new Set(pxAll.filter(([d]) => trough(byBase, fyOf(d))).map(([d]) => fyOf(d)))];
const pxWk = RAW.charts.price.Price.filter(([d]) => d >= FROM && d <= ASOF);
const HW = statOf(pxWk.map(([d, p]) => p / byBase[fyOf(d)]));
const byFwdFy = {}; sBase.forEach(([d, x]) => (byFwdFy[fyOf(d)] ||= []).push(x));
const FWDFY = Object.keys(byFwdFy).sort().map(fy => ({ fy: `FY${String(fy).slice(2)}${+fy >= 2027 ? 'E' : ''}`, med: pctl(byFwdFy[fy], 0.5), n: byFwdFy[fy].length, base: byBase[fy], rep: byRep[fy] }));
const post24 = statOf(sBase.filter(([d]) => d >= '2024-04-01').map(x => x[1])); // after the Biocon insulin deal closed
const peFy27 = price / ownersEps[0], peFy28 = price / ownersEps[1], peSep28 = price / ownersSep;
const ttmEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), peTtm = price / ttmEps;
const ttmEpsBase = ttmEps - DTL26 / SHR[2026] - (EXC_AT[2026] || 0) / SHR[2026], peTtmBase = price / ttmEpsBase;

// 7) Sector factor (§7c A21): median of the nine peers' trailing P/E at the 30-Sep close vs their five-year medians
const PEER_SET = D.peers.set, EXCL = Object.keys(D.peers.excluded), CONTEXT = D.peers.context, DOM = D.peers.domesticSubset;
const PEERS = peersAsOf([...PEER_SET, 'ERIS', ...CONTEXT], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, a, k2) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[a]?.[k2] || [];
const med5 = (sym, a, k2) => pctl(ser(sym, a, k2).filter(([d, x]) => d <= ASOF && d >= '2021-09-30' && x > 0).map(x => x[1]), 0.5);
const ALL10 = [...PEER_SET, 'ERIS'];
const MED5 = Object.fromEntries(ALL10.map(s => [s, med5(s, 'pe', 'Price to Earning')]));
const MED5EV = Object.fromEntries(ALL10.map(s => [s, med5(s, 'evEbitda', 'EV Multiple')]));
const derate = Object.fromEntries(ALL10.map(s => [s, (P[s].pe / MED5[s] - 1) * 100]));
const derateEv = Object.fromEntries(ALL10.map(s => [s, (P[s].evEbitda / MED5EV[s] - 1) * 100]));
const sectorCalc = medOf(PEER_SET.map(s => derate[s])), sectorEvCalc = medOf(PEER_SET.map(s => derateEv[s]));
const SECTOR = 8.2, SECTOR_EV = 7.5, k = 1 + SECTOR / 100, kev = 1 + SECTOR_EV / 100; // PLAYBOOK §7c A21 (set)
if (Math.abs(sectorCalc - SECTOR) > 0.06 || Math.abs(sectorEvCalc - SECTOR_EV) > 0.06) throw new Error(`ERIS factor reproduction ${sectorCalc.toFixed(2)} / ${sectorEvCalc.toFixed(2)} differs from PLAYBOOK +8.2% / +7.5%`);
const sectorDom = medOf(DOM.map(s => derate[s]));
const shortName = s => ({ SUNPHARMA: 'Sun Pharma', DIVISLAB: "Divi's Labs", TORNTPHARM: 'Torrent Pharma', ZYDUSLIFE: 'Zydus Lifesciences', CIPLA: 'Cipla', AUROPHARMA: 'Aurobindo Pharma', ALKEM: 'Alkem Labs', IPCALAB: 'Ipca Labs', ABBOTINDIA: 'Abbott India', MANKIND: 'Mankind Pharma', JBCHEPHARM: 'J.B. Chemicals', AJANTPHARM: 'Ajanta Pharma', ERIS: 'Eris Lifesciences' }[s] || s);

module.exports = { fs, path, ROOT, RD, C, D, SG, M, RAW, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, n0, n1, n2, pc, pc1, half, cagr, shortDate, medOf, pctl, statOf, SA, SQ, QL, Q1, FY26, b, ix, YRS, sep, price, SHARES, mcap, buyAt, sellAt, ratingFor, ruleText,
  BL, LM, LINES, LBL, build, buildTot, baseTot, growthFromBuild, lineEbitda, marginFromBuild, buildOk, mixPct, nd0, ndEngine, ND_CO0, DIFF, ndCo, lev, ND_HIST, KD, CASH, ndOpen, intBuild, intOk, KD26, ttmOi,
  MIN, minPs, epsU, ownersEps, epsSep, ownersSep, scenOwners, AMORT_F, amortPsF, preAmEps, AMORT, DTL26, epsRep, EXC_AT, SHR, TAXH, oneOffPs, byRep, byBase, byPreAm, fyOf, trough,
  FM, pxAll, sBase, sRep, sPre, HB, HR, HP, troughBase, HW, FWDFY, post24, peFy27, peFy28, peSep28, ttmEps, peTtm, ttmEpsBase, peTtmBase,
  PEER_SET, EXCL, CONTEXT, DOM, PEERS, P, MED5, MED5EV, derate, derateEv, sectorCalc, sectorEvCalc, SECTOR, SECTOR_EV, k, kev, sectorDom, shortName };
