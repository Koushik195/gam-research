// KEC International initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
// PEER SET: the capital-goods set written at the top of BHEL.ctx.js (CGPOWER, THERMAX, LT, CUMMINSIND, KPIL, TRITURBINE). KEC is
// not in that set (BHEL excluded it as trough-distorted: FY23 EPS Rs6.85 vs Rs21.5-22.0 in FY20-21), so all six names are used
// and the factor is the all-six median, -2.45% on P/E and -4.15% on EV/EBITDA (five-year window from 30-Sep-2021).
// T&D / EPC sub-set (KPIL, LT; fewer than three usable names) = sensitivity row only.
// OWN MULTIPLE (PLAYBOOK section 4 / 7c, rule as written): median one-year-forward P/E from Apr-2021 to 30-Sep-2026 on realised EPS,
// trough years left out. Year by year: FY23 EPS Rs6.85 is below half of the Rs22.0 high of FY20-22, so the FY22 dates
// (forward year FY23, P/E 59-77x) are left out; FY24 EPS Rs13.49 is above half of Rs21.5, so it stays. EPS was never a loss or
// near zero (Rs6.85 low on a Rs2 share; ROE 5%), so the 24-Nov turnaround rule does NOT apply (HBLENGINE / KIRLOSBROS precedents).
// STOCK-SPECIFIC DE-RATING FLAG (1-Dec rule; HAVELLS / CLEAN / RHIM pattern): the stock fell from Rs938 (52-week high) to Rs377 and
// its forward P/E from 30-39x to 13-18x after Apr-2026. We publish on the rule and show the post-break windows as flagged rows.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const EE_SET = ['CGPOWER', 'THERMAX', 'LT', 'CUMMINSIND', 'KPIL', 'TRITURBINE']; // = EE_SET at the top of BHEL.ctx.js (not required here: that file loads BHEL's whole model)
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'KEC', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'KEC.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'KEC', 'screener.json'), 'utf8'));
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

// 1) Business build must sum to model revenue; finance cost must equal the stated rate on the model's average net debt
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'], LINES = ['td', 'sae', 'civil', 'transport', 'cables', 'renew', 'oilGas', 'inter'];
const blSum = y => LINES.reduce((s, k) => s + BL[y][k], 0);
YRS.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.003) throw new Error(`KEC businessLines ${y} ${blSum(y)} vs ${F.sales[i]}`); });
if (Math.abs(blSum('FY26') - A.sales[b]) > 2) throw new Error('KEC FY26 business lines');
const ND0 = (A.borrowings[b] || 0) - (A.cash[b] || 0) - (AS.otherTreasury?.base || 0); // engine net debt incl. acceptances and leases, Mar-2026
const ND = [ND0, ...F.treasury.map(t => -t)], avgND = YRS.map((_, i) => (ND[i] + ND[i + 1]) / 2);
const intBuild = avgND.map(v => Math.round(v * AS._interestRate / 100 / 5) * 5);

// 2) Own one-year-forward P/E (house grid: every 5th weekly close; realised EPS, our FY27-29E for the latest dates)
const FM = forwardMedian('KEC', M); // rule as written: since Apr-2021, trough years left out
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
if (Math.abs(OWN.med - FM.median) > 0.01) throw new Error(`KEC own median ${OWN.med} vs forwardMedian ${FM.median}`);
const OWNW = stat(fwdW, FROM), OWNX = stat(fwdEx, FROM), OWN23 = stat(fwd, W23), OWN24 = stat(fwd, W24), OWN12 = stat(fwdW, R12), OWN26 = stat(fwdW, W26);
const byFY = fy => stat(fwdAll, `${fy - 2}-04-01`, `${fy - 1}-03-31`); // dates whose forward year is fy (trough year shown too)
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), fwd27 = price / F.eps[0];
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E at the 30-Sep close vs their own medians (sector-factor.js method)
const SET = EE_SET, EPC = ['KPIL', 'LT'];
const PEERS = peersAsOf(['KEC', ...SET], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, key, name) => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[key]?.[name] || []);
const medFrom = (sym, from, ev) => { const v = ser(sym, ev ? 'evEbitda' : 'pe', ev ? 'EV Multiple' : 'Price to Earning').filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = (from, ev) => Object.fromEntries(['KEC', ...SET].map(s => { const m = medFrom(s, from, ev), cur = ev ? P[s]?.evEbitda : P[s]?.pe; return [s, cur && m ? Math.round((cur / m - 1) * 1000) / 10 : null]; })); // moves rounded to 0.1pp, as sector-factor.js prints them (six-name median -2.45%)
const dr5 = mvF(FIVE), dr23 = mvF(W23), dr24 = mvF(W24), dr12 = mvF(R12), dr26 = mvF(W26), ev5 = mvF(FIVE, true);
const med5 = Object.fromEntries(['KEC', ...SET].map(s => [s, medFrom(s, FIVE)]));
const setMed = (dr, set = SET) => qmed(set.map(s => dr[s]));
const sector5 = setMed(dr5), sectorEv = setMed(ev5);
const subsets = { epc: setMed(dr5, EPC), kpil: dr5.KPIL, exTop: setMed(dr5, SET.filter(s => s !== 'CUMMINSIND' && s !== 'CGPOWER')), w23: setMed(dr23), w24: setMed(dr24), r12: setMed(dr12), w26: setMed(dr26) };
const k5 = 1 + sector5 / 100, kEv = 1 + sectorEv / 100;
const shortName = s => ({ KEC: 'KEC International', CGPOWER: 'CG Power', THERMAX: 'Thermax', LT: 'Larsen & Toubro', CUMMINSIND: 'Cummins India', KPIL: 'Kalpataru Projects', TRITURBINE: 'Triveni Turbine' }[s] || s);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, W23, W24, R12, W26, n0, n1, n2, pc, pc1, rup, half, medOf, qmed, sd, SA, SQ, QL, yr, qq, A26, A25, Q1, FY26, b, price, shares, mcap, sep,
  BL, YRS, LINES, blSum, ND, avgND, intBuild, FM, fyOf, epsRep, epsEx, weekly, grid, fwd, fwdAll, fwdW, fwdEx, stat, OWN, OWNW, OWNX, OWN23, OWN24, OWN12, OWN26, byFY, fwdNow, sepNow, fwd27, trailEps, trailPe,
  SET, EPC, PEERS, P, dr5, dr23, dr24, dr12, dr26, ev5, med5, sector5, sectorEv, subsets, k5, kEv, shortName };
Object.assign(module.exports, require('./KEC.ctx2')(module.exports));
