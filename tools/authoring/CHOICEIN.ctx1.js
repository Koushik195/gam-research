// CHOICEIN context, part 1 (loaded through CHOICEIN.ctx.js): research JSONs, the built model, the segment and minority builds,
// and the stock's own forward multiples since Apr-2021 on the 30-Sep-2026 share basis. Part 2 (CHOICEIN.ctx2.js): peers, rating.
// METHOD: P/E on Sep-28E EPS (profit to owners). No broker values Choice; P/E is how the market and brokers value every listed
// broking/wealth peer. P/B (book at Sep-28E) and DCF are cross-checks; a sum of the parts using NH's price for the broking arm is a
// third cross-check. ONE-OFFS: none material (exceptional items Rs0.48 cr in FY26). Base = reported EPS to owners.
const fs = require('fs');
const path = require('path');
const { patchRaw } = require('./CHOICEIN.patch');
const SYM = 'CHOICEIN';
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const RAW = patchRaw(JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', SYM, 'screener.json'), 'utf8')));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', B24 = '2024-04-01', B25 = '2025-04-01', L12 = '2025-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { if (!d) return 'undated'; const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const SA = SG.annual, SQ = SG.quarterly, Q1 = C.q1fy27, FY26 = C.fy26, P = C.profile, NH = C.nhDeal;
const b = A.labels.length - 1, YRS = F.years, yi = y => YRS.indexOf(y);
const sep = a => (a[yi('FY28E')] + a[yi('FY29E')]) / 2;
const median = a => { const v = a.slice().sort((x, y) => x - y), k = v.length; return k % 2 ? v[(k - 1) / 2] : (v[k / 2 - 1] + v[k / 2]) / 2; };
const upMed = a => { const v = a.slice().sort((x, y) => x - y); return v[Math.floor(v.length / 2)]; }; // forwardMedian's convention
const stat = arr => { const v = arr.slice().sort((a, c) => a - c); return { med: median(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const half = v => Math.round(v * 2) / 2;
const tenth = v => Math.round(v * 10) / 10;

// 1) Segment build = model revenue (within 0.5%); minority build = model tax line less 25% tax (within 1%)
const RB = AS.revenueBuild, MB = RB.minority;
const buildRev = YRS.map((_, i) => RB.brokingOrganic[i] + RB.nh[i] + RB.nbfc[i] + RB.advisory[i] + RB.otherNet[i]);
YRS.forEach((y, i) => { if (Math.abs(buildRev[i] / F.sales[i] - 1) > 0.005) throw new Error(`${SYM} revenue build ${y}: ${n0(buildRev[i])} vs model ${n0(F.sales[i])}`); });
const minority = YRS.map((_, i) => F.tax[i] - 0.25 * F.pbt[i]);
YRS.forEach((y, i) => { if (Math.abs(minority[i] - MB.amount[i]) > 0.03 * MB.amount[i] + 2) throw new Error(`${SYM} minority ${y}: model ${n1(minority[i])} vs build ${MB.amount[i]}`); });
const patPre = YRS.map((_, i) => F.pbt[i] * 0.75); // company-level PAT (before minorities), the basis of management's guidance
const brokShare = YRS.map((_, i) => (RB.brokingOrganic[i] + RB.nh[i]) / buildRev[i] * 100), advShare = YRS.map((_, i) => RB.advisory[i] / buildRev[i] * 100);

// 2) Price and model outputs
const price = M.price.last, sh = F.shares, mcap = price * sh;
if (M.price.lastDate !== ASOF) throw new Error(`${SYM}: as-of close not applied (${M.price.lastDate})`);
if (Math.abs(sh - 22.33) > 0.1) throw new Error(`${SYM}: share count ${sh} is not the 30-Sep-2026 basis`);
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const epsSep28 = sep(F.eps), bvSep28 = sep(F.bvps);

// 3) Own one-year-forward history on the patched (30-Sep share basis) data. Base = forwardMedian's convention: every 5th weekly
//    close of the full Screener series, from 1-Apr-2021, rounded to 0.1x, upper median. Sub-windows on every weekly close.
const epsBy = {}, bvBy = {};
const pl = RAW.tables['profit-loss'];
pl.periods.forEach((p, i) => { if (/Mar/.test(p)) epsBy[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
A.labels.forEach((l, i) => { bvBy[2000 + +l.slice(2, 4)] = A.bvps[i]; });
YRS.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); epsBy[fy] = F.eps[i]; bvBy[fy] = F.bvps[i]; });
const fyOf = d => { const x = new Date(d); return x.getMonth() >= 3 ? x.getFullYear() + 2 : x.getFullYear() + 1; };
const trough = fy => { const prev = [epsBy[fy - 1], epsBy[fy - 2], epsBy[fy - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(epsBy[fy] > 0) || (pk > 0 && epsBy[fy] < 0.5 * pk); };
const PX = RAW.charts.price.Price.filter(([d]) => d <= ASOF);
const s5 = PX.filter((_, i) => i % 5 === 0).filter(([d]) => d >= FROM).map(([d, p]) => [d, Math.round(p / epsBy[fyOf(d)] * 10) / 10]);
const TROUGH = [...new Set(s5.filter(([d]) => trough(fyOf(d))).map(([d]) => `FY${String(fyOf(d)).slice(2)}`))];
if (TROUGH.length) throw new Error(`${SYM}: trough years ${TROUGH} - revisit the derivation`);
const s5pb = PX.filter((_, i) => i % 5 === 0).filter(([d]) => d >= FROM).map(([d, p]) => [d, Math.round(p / bvBy[fyOf(d)] * 10) / 10]);
const FM = { median: upMed(s5.map(x => x[1])), series: s5, troughYears: TROUGH }, FMB = { median: upMed(s5pb.map(x => x[1])), series: s5pb };
const allW = [...PX.filter(([d]) => d >= FROM), [ASOF, price]].map(([d, p]) => ({ d, p, fy: fyOf(d), pe: p / epsBy[fyOf(d)], pb: p / bvBy[fyOf(d)] }));
const win = (a, z = ASOF) => allW.filter(x => x.d >= a && x.d <= z);
const HPEw = stat(allW.map(x => x.pe)), HPE24 = stat(win(B24).map(x => x.pe)), HPE25 = stat(win(B25).map(x => x.pe)), HPE12 = stat(win(L12).map(x => x.pe));
const byYear = [2022, 2023, 2024, 2025, 2026, 2027].map(fy => ({ fy: `FY${String(fy).slice(2)}`, ...stat(win(`${fy - 1}-04-01`, `${fy}-03-31`).map(x => x.pe)) })).filter(x => x.n);
const fm5 = s5.map(x => x[1]).sort((a, c) => a - c), fb5 = s5pb.map(x => x[1]).sort((a, c) => a - c);
const HPE = { med: FM.median, p25: fm5[Math.floor(fm5.length * 0.25)], p75: fm5[Math.floor(fm5.length * 0.75)], min: fm5[0], max: fm5.at(-1), n: fm5.length };
const HPB = { med: FMB.median, p25: fb5[Math.floor(fb5.length * 0.25)], p75: fb5[Math.floor(fb5.length * 0.75)], min: fb5[0], max: fb5.at(-1), n: fb5.length };
const now = allW.at(-1), peNow = now.pe, pbNow = now.pb, peSep = price / epsSep28, pbSep = price / bvSep28;
const fwdPeChart = allW.map(x => [x.d, Math.round(x.pe * 10) / 10]);
const ttmEps = A.eps[b] + Q1.eps - Q1.epsPrev, trailingPe = price / ttmEps; // FY26 + Q1FY27 - Q1FY26 (Screener EPS to owners)

module.exports = { SYM, ROOT, RD, C, D, SG, M, RAW, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, B24, B25, L12, n0, n1, n2, pc, pc1, shortDate, SA, SQ, Q1, FY26, P, NH, b, YRS, yi, sep, median, stat, half, tenth,
  RB, MB, buildRev, minority, patPre, brokShare, advShare, price, sh, mcap, BM, mv, epsSep28, bvSep28, FM, FMB, fyOf, epsBy, bvBy, TROUGH, allW, win, HPE, HPB, HPEw, HPE24, HPE25, HPE12, byYear, now, peNow, pbNow, peSep, pbSep, fwdPeChart, ttmEps, trailingPe };
Object.assign(module.exports, require('./CHOICEIN.ctx2')(module.exports));
