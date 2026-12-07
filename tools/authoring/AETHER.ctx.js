// Aether Industries initiation: shared context for the Part B files (research.js, part2-6; valuation extras in AETHER.val.js).
// Loads the research JSONs and the built model and computes, once: the business-model revenue build (checked against model
// revenue), the interest build (7.5% on average net debt on the engine path + lease interest - capitalised interest), the
// one-year-forward P/E history since 1-Oct-2022 on every weekly close plus the 30-Sep close (listed 3-Jun-2022; first four
// months skipped as IPO-premium months; forward EPS before fire-related items for FY24-26, our FY27E/FY28E), the specialty-
// chemicals sector move over the same window (7 peers; AARTIIND and FLUOROCHEM excluded as trough-distorted) and the
// derived P/E multiples (must equal assumptions.json; AETHER.mult.js writes them).
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'AETHER', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'AETHER.json'), 'utf8'));
const RAW = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'AETHER', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2022-06-03', FROM = '2022-10-01', BREAK = '2025-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pctl = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { if (!d) return 'undated'; const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const b = A.labels.length - 1, ai = fy => A.labels.indexOf(fy);
const YRS = F.years, sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const price = M.price.last, SHARES = F.shares, mcap = price * SHARES;
const SA = SG.annual, SQ = SG.quarterly, Q1 = C.q1fy27, FY26 = C.fy26;

// 1) Business-model build (assumptions.businessLines) must sum to model revenue
const BL = AS.businessLines, KEYS = ['cem', 'lsm', 'crams', 'other', 'flop'];
const LBL = { cem: 'Contract / Exclusive Manufacturing (CEM)', lsm: 'Large Scale Manufacturing (LSM)', crams: 'Contract Research & Manufacturing (CRAMS)', other: 'Export incentives & other', flop: 'Loss-of-profit insurance claim' };
const LINES = Object.fromEntries(KEYS.map(k => { if (BL.levels?.[k]) return [k, BL.levels[k].slice()]; let v = BL.base[k]; return [k, YRS.map((_, i) => (v *= 1 + BL.growth[k][i] / 100))]; }));
const buildTot = YRS.map((_, i) => KEYS.reduce((s, k) => s + LINES[k][i], 0));
const baseTot = KEYS.reduce((s, k) => s + BL.base[k], 0);
if (Math.abs(baseTot / A.sales[b] - 1) > 0.002) throw new Error(`AETHER build base ${baseTot} != FY26 ${A.sales[b]}`);
YRS.forEach((y, i) => { if (Math.abs(buildTot[i] / F.sales[i] - 1) > 0.003) throw new Error(`AETHER build ${y}: ${n0(buildTot[i])} != model ${n0(F.sales[i])}`); });
const ccShare = YRS.map((_, i) => (LINES.cem[i] + LINES.crams[i]) / buildTot[i] * 100);

// 2) Net debt path (engine: Screener cash + investments − borrowings incl. leases) and the interest build
const ND0 = (A.cash[b] || 0) + (A.investments[b] || 0) - (A.borrowings[b] || 0);
const cashPath = [ND0, ...F.treasury];
const KD = 7.5, LEASE_INT = 1.5, CAPIT = [10, 8, 6];
const intBuild = YRS.map((_, i) => Math.round((KD / 100 * -(cashPath[i] + cashPath[i + 1]) / 2 + LEASE_INT - CAPIT[i]) * 10) / 10);
const intOk = YRS.every((y, i) => Math.abs(intBuild[i] - AS.interest[i]) <= 0.5);

// 3) Forward P/E since 1-Oct-2022 on every weekly close (+ the 30-Sep close): price ÷ next full fiscal year's EPS
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const pl = RAW.tables['profit-loss'], epsRep = {}, patRep = {};
pl.periods.forEach((p, i) => { const mm = /^Mar (\d{4})/.exec(p); if (mm) { const y = +mm[1]; epsRep[y] = pl.rows['EPS in Rs'][i]; patRep[y] = pl.rows['Net Profit'][i]; } });
// Fire-related items, pre-tax Rs cr (AR FY26 notes 30, 33, 38, 53; AR FY25): FY24 inventory write-off −13.90 and exceptional −13.76;
// FY25 inventory claim +11.25, exceptional −11.87; FY26 loss-of-profit claim +25.82, exceptional −8.98, warehouse inventory loss −7.00
const FIRE = { 2024: -13.90 - 13.76, 2025: 11.25 - 11.87, 2026: 25.82 - 8.98 - 7.00 }, TAXR = 0.2517;
const PAT_PRE = { 2024: 82.49, 2025: 158.42, 2026: 219.46 }; // reported consolidated PAT (AR)
const epsEx = y => FIRE[y] ? epsRep[y] * (PAT_PRE[y] - FIRE[y] * (1 - TAXR)) / PAT_PRE[y] : epsRep[y];
const epsU = F.pat.map(p => p / SHARES);
const byEx = { 2023: epsRep[2023], 2024: epsEx(2024), 2025: epsEx(2025), 2026: epsEx(2026), 2027: epsU[0], 2028: epsU[1], 2029: epsU[2] };
const byRep = { ...byEx, 2024: epsRep[2024], 2025: epsRep[2025], 2026: epsRep[2026] };
const pxAll = RAW.charts.price.Price.filter(([d]) => d <= ASOF); if (pxAll.at(-1)[0] < ASOF) pxAll.push([ASOF, price]);
const px = pxAll.filter(([d]) => d >= FROM);
const seriesOn = (pts, by) => pts.map(([d, p]) => [d, Math.round(p / by[fyOf(d)] * 10) / 10]);
const stat = s => { const v = s.map(x => x[1]); return { med: medOf(v), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const sPe = seriesOn(px, byEx), HB = stat(sPe);                          // base: EPS before fire-related items
const HREP = stat(seriesOn(px, byRep));                                 // reported EPS (sensitivity)
const HALL = stat(seriesOn(pxAll.filter(([d]) => d >= LISTED), byEx));   // incl. the IPO months
const HBRK = stat(sPe.filter(([d]) => d >= BREAK));                     // post-break window (from 1-Apr-2025)
const HFY = Object.fromEntries([2024, 2025, 2026, 2027, 2028].map(fy => [fy, stat(sPe.filter(([d]) => fyOf(d) === fy))]));
const FM = forwardMedian('AETHER', M, { from: FROM }); // house function: every 5th week, reported EPS, trough rule
const troughLine = { fy24: epsRep[2024], line: 0.5 * Math.max(epsRep[2021], epsRep[2022], epsRep[2023]) };
const fwdNow = price / epsU[1], peFY27 = price / epsU[0], peSep = price / sep(epsU);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 4) Sector move (PLAYBOOK §7c, same window): peers' trailing P/E at the 30-Sep close vs their medians since 1-Oct-2022
const PEER_SET = D.peers.set, EXCL = Object.keys(D.peers.excluded).filter(s => s !== 'AETHER'), CS = D.peers.customSynthesis.set;
const ALLS = [...new Set([...PEER_SET, ...EXCL, ...CS, ...D.peers.context, 'AETHER'])];
const PEERS = peersAsOf(ALLS, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const raw = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const medFrom = (sym, ch, key, from) => medOf((raw(sym).charts?.[ch]?.[key] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const moveOf = (syms, metric, from) => Object.fromEntries(syms.map(s => { const m = metric === 'pe' ? medFrom(s, 'pe', 'Price to Earning', from) : medFrom(s, 'evEbitda', 'EV Multiple', from); const cur = metric === 'pe' ? P[s].pe : P[s].evEbitda; return [s, { cur, med: m, mv: (cur / m - 1) * 100 }]; }));
const medMv = (obj, syms) => medOf(syms.map(s => obj[s].mv));
const MW = moveOf([...PEER_SET, ...EXCL, ...CS, 'AETHER'], 'pe', FROM), MWEV = moveOf([...PEER_SET, ...EXCL, 'AETHER'], 'ev', FROM);
const MBRK = moveOf(PEER_SET, 'pe', BREAK), M5 = moveOf([...PEER_SET, ...EXCL], 'pe', '2021-09-30');
const sector = medMv(MW, PEER_SET), sectorEv = medMv(MWEV, PEER_SET), sectorBrk = medMv(MBRK, PEER_SET);
const sector9 = medMv(MW, [...PEER_SET, ...EXCL]), sectorCS = medMv(MW, CS), sector5 = medMv(M5, PEER_SET);
const k = 1 + sector / 100, kev = 1 + sectorEv / 100;
const shortName = s => ({ SRF: 'SRF', NAVINFLUOR: 'Navin Fluorine', PIIND: 'PI Industries', AARTIIND: 'Aarti Industries', DEEPAKNTR: 'Deepak Nitrite', ATUL: 'Atul', VINATIORGA: 'Vinati Organics', CLEAN: 'Clean Science', FLUOROCHEM: 'Gujarat Fluorochem', ANURAS: 'Anupam Rasayan', TATVA: 'Tatva Chintan', ACUTAAS: 'Acutaas', AETHER: 'Aether' }[s] || s);

// 5) Target multiples (derived; base on EPS before fire-related items, which our forecasts do not carry)
const MULT = { base: half(HB.med * k), bull: half(HB.p75 * k), bear: half(HB.p25 * k) };
const PEM = AS.valuation.blend.methods.find(x => x.key === 'pe');
const multOk = ['base', 'bull', 'bear'].every(c => PEM.multiple[c] === MULT[c]);

module.exports = { fs, path, ROOT, RD, C, D, SG, M, RAW, F, V, A, AS, SC, ASOF, ASOF_TXT, LISTED, FROM, BREAK, n0, n1, pc, pc1, half, cagr, medOf, pctl, shortDate, b, ai, YRS, sep, price, SHARES, mcap, SA, SQ, Q1, FY26,
  BL, KEYS, LBL, LINES, buildTot, ccShare, ND0, cashPath, KD, LEASE_INT, CAPIT, intBuild, intOk, fyOf, epsRep, patRep, FIRE, TAXR, epsEx, epsU, byEx, byRep, pxAll, px, seriesOn, stat, sPe, HB, HREP, HALL, HBRK, HFY, FM, troughLine,
  fwdNow, peFY27, peSep, trailEps, trailPe, PEER_SET, EXCL, CS, PEERS, P, medFrom, moveOf, medMv, MW, MWEV, MBRK, M5, sector, sectorEv, sectorBrk, sector9, sectorCS, sector5, k, kev, shortName, MULT, PEM, multOk };
