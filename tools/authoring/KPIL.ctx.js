// Kalpataru Projects International (KPIL) initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
// BASIS: CONSOLIDATED (data/raw/KPIL/screener.json is left consolidated: KPIL is a peer in the BHEL and NCC sets). Four of the
// five brokers that disclose a method (PL, Emkay, Motilal Oswal, Anand Rathi) put a P/E on STANDALONE earnings and add the
// subsidiaries at book (about 5% of value); ICICI Direct puts it on consolidated EPS. We apply the P/E to consolidated earnings:
// (1) the own-multiple history can only be built like for like on the consolidated series (JMC Projects was a 68%-owned
// subsidiary until the Jan-2023 merger, so standalone EPS before FY23 is a different company); (2) management guides on the
// consolidated PBT margin; (3) a basis switch through the patch file would make Excel disagree with the report (GAIL / VAML).
// The street's form (standalone x multiple + subsidiaries at book) is rebuilt in KPIL.ctx2.js as a cross-check row.
// PEER SET: brokers cover KPIL under capital goods with KEC (Emkay "Engineering & Capital Goods"; PL and Motilal Oswal capital-
// goods teams), so the base is the capital-goods set at the top of BHEL.ctx.js, as KEC used: CGPOWER, THERMAX, LT, CUMMINSIND,
// TRITURBINE (KPIL itself left out). Five-year moves: CGPOWER +26.7, THERMAX +4.6, LT -9.5, CUMMINSIND +28.5, TRITURBINE -10.5;
// median +4.6% (all six with KPIL: -2.45%; the set median swings with the excluded name, the TRITURBINE note in WORK-SPLIT).
// Construction set of NCC.ctx.js without KPIL (LT, HGINFRA, AHLUCONT, NCC) = first sensitivity row.
// OWN MULTIPLE (PLAYBOOK section 4 / 7c, rule as written): median one-year-forward P/E from Apr-2021 to 30-Sep-2026 on realised
// consolidated EPS. Forward years in the window: FY23 (Rs27.13), FY24 (31.37), FY25 (34.30), FY26 (60.90), FY27E, FY28E; none is a
// loss or below half the highest of the previous three years (FY23 is 60% of FY21's Rs45.06), so nothing is left out. Exceptional
// gains (transmission-asset sales FY21-23; Vindhyachal FY26) are stripped in a sensitivity row (EPS before exceptional items).
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const CG = ['CGPOWER', 'THERMAX', 'LT', 'CUMMINSIND', 'TRITURBINE'], CONS = ['LT', 'HGINFRA', 'AHLUCONT', 'NCC'], CG6 = [...CG, 'KPIL'];
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'KPIL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'KPIL.json'), 'utf8'));
const S = require('./KPIL.patch').patchRaw(JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'KPIL', 'screener.json'), 'utf8')));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', W23 = '2023-04-01', W24 = '2024-04-01', R12 = '2025-10-01', W26 = '2026-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const half = x => Math.round(x * 2) / 2; // PLAYBOOK 7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const qmed = a => { const s = [...a].filter(x => x != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const sd = d => { const [y, m, dd] = d.split('-'); return `${dd ? +dd + '-' : ''}${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), yr = fy => SA.find(a => a.fy === fy), qq = k => SQ.find(x => x.q === k);
const A26 = yr('FY26'), A25 = yr('FY25'), Q1 = C.q1fy27, FY26 = C.fy26;
const b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = half FY28E + half FY29E

// 1) Business build must sum to model revenue; finance costs are set as a share of revenue (company run-rate), shown against model debt
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'], LINES = ['td', 'bf', 'og', 'water', 'rail', 'urban', 'others'];
const blSum = y => LINES.reduce((s, k) => s + BL[y][k], 0);
YRS.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.003) throw new Error(`KPIL businessLines ${y} ${blSum(y)} vs ${F.sales[i]}`); });
if (Math.abs(blSum('FY26') - A.sales[b]) > 2) throw new Error('KPIL FY26 business lines');
const ND0 = (A.borrowings[b] || 0) - (A.cash[b] || 0) - (AS.otherTreasury?.base || 0); // engine net debt incl. leases, Mar-2026 (= company Rs915 cr + leases Rs236 cr)
const ND = [ND0, ...F.treasury.map(t => -t)];
const intPct = F.interest.map((v, i) => v / F.sales[i] * 100);

// 2) Own one-year-forward P/E (house grid: every 5th weekly close; realised EPS, our FY27-29E for the latest dates)
const FM = forwardMedian('KPIL', M); // rule as written: since Apr-2021, trough years left out (none)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const pl = S.tables['profit-loss'], epsRep = {}, epsEx = {};
const exAT = S.schedules['profit-loss']['Net Profit']['Exceptional items AT'];
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) { const y = +p.slice(-4), e = pl.rows['EPS in Rs'][i], np = pl.rows['Net Profit'][i]; epsRep[y] = e; epsEx[y] = np ? e * (np - (exAT[p] || 0)) / np : e; } });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; epsEx[2000 + +y.slice(2, 4)] = F.eps[i]; });
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF), grid = weekly.filter((_, i) => i % 5 === 0);
const isTrough = (by, fy) => { const prev = [by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null), pk = prev.length ? Math.max(...prev) : null; return !(by[fy] > 0) || (pk > 0 && by[fy] < 0.5 * pk); };
const series = (pts, by, keepTrough) => pts.map(([d, p]) => [d, by[fyOf(d)] > 0 && (keepTrough || !isTrough(by, fyOf(d))) ? Math.round(p / by[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null && x[0] >= FROM);
const fwd = series(grid, epsRep, false), fwdAll = series(grid, epsRep, true), fwdW = series(weekly, epsRep, false), fwdEx = series(grid, epsEx, false);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, FROM); // base
if (Math.abs(OWN.med - FM.median) > 0.01) throw new Error(`KPIL own median ${OWN.med} vs forwardMedian ${FM.median}`);
if (fwd.length !== fwdAll.length) throw new Error('KPIL: a trough year appeared; rewrite the derivation text');
const OWNW = stat(fwdW, FROM), OWNX = stat(fwdEx, FROM), OWN23 = stat(fwd, W23), OWN24 = stat(fwd, W24), OWN12 = stat(fwdW, R12), OWN26 = stat(fwdW, W26), OWNPRE = stat(fwd, FROM, '2023-03-31');
const byFY = fy => stat(fwdAll, `${fy - 2}-04-01`, `${fy - 1}-03-31`); // dates whose forward year is fy
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), fwd27 = price / F.eps[0];
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E at the 30-Sep close vs their own medians (sector-factor.js method)
const ALLP = [...new Set(['KPIL', ...CG, ...CONS, 'KEC'])];
const PEERS = peersAsOf(ALLP, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, key, name) => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[key]?.[name] || []);
const medFrom = (sym, from, ev) => { const v = ser(sym, ev ? 'evEbitda' : 'pe', ev ? 'EV Multiple' : 'Price to Earning').filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = (from, ev) => Object.fromEntries(ALLP.map(s => { const m = medFrom(s, from, ev), cur = ev ? P[s]?.evEbitda : P[s]?.pe; return [s, cur && m ? Math.round((cur / m - 1) * 1000) / 10 : null]; })); // rounded to 0.1pp, as sector-factor.js prints
const dr5 = mvF(FIVE), dr23 = mvF(W23), dr24 = mvF(W24), dr12 = mvF(R12), ev5 = mvF(FIVE, true);
const med5 = Object.fromEntries(ALLP.map(s => [s, medFrom(s, FIVE)]));
const setMed = (dr, set = CG) => qmed(set.map(s => dr[s]));
const sector5 = setMed(dr5), sectorEv = setMed(ev5);
const subsets = { cons: setMed(dr5, CONS), cg6: setMed(dr5, CG6), epc: setMed(dr5, ['LT', 'KEC']), lt: dr5.LT, own: dr5.KPIL, w23: setMed(dr23), w24: setMed(dr24), r12: setMed(dr12), consEv: setMed(ev5, CONS) };
const k5 = 1 + sector5 / 100, kEv = 1 + sectorEv / 100;
const shortName = s => ({ KPIL: 'Kalpataru Projects', KEC: 'KEC International', CGPOWER: 'CG Power', THERMAX: 'Thermax', LT: 'Larsen & Toubro', CUMMINSIND: 'Cummins India', TRITURBINE: 'Triveni Turbine', HGINFRA: 'H.G. Infra Engineering', AHLUCONT: 'Ahluwalia Contracts', NCC: 'NCC (standalone)' }[s] || s);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, W23, W24, R12, W26, n0, n1, n2, pc, pc1, rup, half, medOf, qmed, sd, SA, SQ, QL, yr, qq, A26, A25, Q1, FY26, b, price, shares, mcap, sep,
  BL, YRS, LINES, blSum, ND, intPct, FM, fyOf, epsRep, epsEx, weekly, grid, fwd, fwdAll, fwdW, fwdEx, stat, OWN, OWNW, OWNX, OWN23, OWN24, OWN12, OWN26, OWNPRE, byFY, fwdNow, sepNow, fwd27, trailEps, trailPe,
  CG, CONS, CG6, PEERS, P, dr5, dr23, dr24, dr12, ev5, med5, sector5, sectorEv, subsets, k5, kEv, shortName };
Object.assign(module.exports, require('./KPIL.ctx2')(module.exports));
