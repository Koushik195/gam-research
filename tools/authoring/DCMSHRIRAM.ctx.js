// DCM Shriram (DCMSHRIRAM) initiation: shared context (data, built model, multiple derivation, sensitivities, rating, street).
// As of 30-Sep-2026 (Q1FY27 basis); data after the as-of date is never read.
// Primary method: one group EV/EBITDA multiple on Sep-28E EBITDA (½ FY28E + ½ FY29E), applied segment by segment in the
// engine's SOTP form, less net debt at Sep-27E, plus the MAT credit (PV), less minorities. The multiple = DCM Shriram's own
// median one-year-forward EV/EBITDA since 1-Apr-2021 (every weekly close plus the 30-Sep close; EV = price x 15.594 cr shares
// + Screener net debt from the last March balance sheet, used from 1-May; EBITDA = Screener operating profit of the next full
// year, GAM FY27E-28E; trough years = forward EBITDA a loss or below half the best of the prior three years) x the move of the
// chemicals set used in the published GRASIM report (less DCM Shriram; Chemplast excluded) at the 30-Sep close vs five-year
// medians (as tools/authoring/sector-factor.js), nearest half-turn. Bull/bear = 75th/25th percentile x the same factor.
// P/E cross-check the same way (house trough rule on EPS: FY24 out), on EPS before one-offs (FY26: ₹239 cr DTA credit out).
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'DCMSHRIRAM', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'DCMSHRIRAM.json'), 'utf8'));
const scr = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const S = scr('DCMSHRIRAM'); // unpatched
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const pc2 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(2)}%`;
const half = x => Math.round(x * 2) / 2;
const r5 = v => Math.round(v / 5) * 5, r10 = v => Math.round(v / 10) * 10;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const statOf = arr => ({ med: pctl(arr, 0.5), p25: pctl(arr, 0.25), p75: pctl(arr, 0.75), min: Math.min(...arr), max: Math.max(...arr), n: arr.length });
const SRC = 'DCM Shriram annual reports, results presentations and call transcripts; Screener.in; GAM Research';
const b = A.labels.length - 1, YRS = F.years, sep = a => (a[1] + a[2]) / 2;
const price = M.price.last, SHARES = F.shares, TRUE_SH = C.shares.count, mcap = price * SHARES;
if (price !== 915.6 || M.price.lastDate !== ASOF) throw new Error(`DCMSHRIRAM: price ${price} on ${M.price.lastDate}, expected ₹915.6 on ${ASOF}`);
if (Math.abs(SHARES / TRUE_SH - 1) > 0.001) throw new Error(`DCMSHRIRAM: model shares ${SHARES} vs ${TRUE_SH}`);
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; };
const SA = SG.annual, SQ = SG.quarterly, fy26 = SA.find(a => a.fy === 'FY26'), fy25 = SA.find(a => a.fy === 'FY25');
const SEGS = AS.segments, SK = SEGS.map(s => s.key), SEGF = F.seg;

// ---------------------------------------------------------------- 1) Histories by fiscal year (Screener consolidated)
const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'];
const byFy = (t, row) => Object.fromEntries(t.periods.map((p, i) => [p, t.rows[row]?.[i]]).filter(([p]) => /^Mar \d{4}$/.test(p)).map(([p, v]) => [+p.slice(-4), v]));
const sch = (a, k) => Object.fromEntries(Object.entries(S.schedules['balance-sheet'][a][k] || {}).filter(([p]) => /^Mar \d{4}$/.test(p)).map(([p, v]) => [+p.slice(-4), v]));
const ebH = byFy(pl, 'Operating Profit'), epsRep = byFy(pl, 'EPS in Rs'), bor = byFy(bs, 'Borrowings'), inv = byFy(bs, 'Investments'), cash = sch('Other Assets', 'Cash Equivalents');
const epsBase = { ...epsRep }; C.eps.rows.forEach(r => (epsBase[2000 + +r.fy.slice(2)] = r.before));
YRS.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); ebH[fy] = F.ebitda[i]; epsBase[fy] = epsRep[fy] = F.eps[i]; });
const ndOf = fy => (bor[fy] || 0) - (cash[fy] || 0) - (inv[fy] || 0);
const yAt = d => { const t = new Date(d); return t.getMonth() >= 4 ? t.getFullYear() : t.getFullYear() - 1; }; // last March balance sheet public by 1-May
const pk3 = (by, fy) => Math.max(...[by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null));
const trough = (by, fy) => !(by[fy] > 0) || by[fy] < 0.5 * pk3(by, fy);
const PX = S.charts.price.Price.filter(([d]) => d <= ASOF); if (PX.at(-1)[0] < ASOF) PX.push([ASOF, price]);
const evSeries = (from, pts = PX) => pts.filter(([d]) => d >= from && !trough(ebH, fyOf(d))).map(([d, p]) => [d, Math.round((p * TRUE_SH + ndOf(yAt(d))) / ebH[fyOf(d)] * 100) / 100]);
const evAll = (from, pts = PX) => pts.filter(([d]) => d >= from).map(([d, p]) => [d, Math.round((p * TRUE_SH + ndOf(yAt(d))) / ebH[fyOf(d)] * 100) / 100]);
const peSeries = (by, from, pts = PX) => pts.filter(([d]) => d >= from && !trough(by, fyOf(d))).map(([d, p]) => [d, Math.round(p / by[fyOf(d)] * 100) / 100]);
const sEv = evSeries(FROM), sEvAll = evAll(FROM), sEv5 = evSeries(FROM, PX.filter((_, i) => i % 5 === 0));
const sPe = peSeries(epsBase, FROM), sPeRep = peSeries(epsRep, FROM);
const HB = statOf(sEv.map(x => x[1])), HBall = statOf(sEvAll.map(x => x[1])), H5 = statOf(sEv5.map(x => x[1])), HP = statOf(sPe.map(x => x[1])), HPR = statOf(sPeRep.map(x => x[1]));
const FYS = [2022, 2023, 2024, 2025, 2026, 2027, 2028];
const troughRows = FYS.map(fy => ({ fy: `FY${String(fy).slice(2)}${fy > 2026 ? 'E' : ''}`, eb: ebH[fy], ebPk: pk3(ebH, fy), ebRatio: ebH[fy] / pk3(ebH, fy), eps: epsBase[fy], epsRep: epsRep[fy], epsPk: pk3(epsRep, fy), epsRatio: epsRep[fy] / pk3(epsRep, fy), epsBaseRatio: epsBase[fy] / pk3(epsBase, fy) }));
const troughEb = FYS.filter(fy => trough(ebH, fy)), troughEps = FYS.filter(fy => trough(epsBase, fy)), troughEpsRep = FYS.filter(fy => trough(epsRep, fy));
const byFwd = {}; sEvAll.forEach(([d, x]) => (byFwd[fyOf(d)] ||= []).push(x));
const FWDFY = Object.keys(byFwd).sort().map(fy => ({ fy: `FY${String(fy).slice(2)}${+fy > 2026 ? 'E' : ''}`, med: pctl(byFwd[fy], 0.5), n: byFwd[fy].length, eb: ebH[fy] }));
const FMH = forwardMedian('DCMSHRIRAM', M); // house P/E median (every 5th weekly point, reported Screener EPS)
const nd26 = ndOf(2026), evNow = price * TRUE_SH + nd26;
const evFY26 = evNow / A.ebitda[b], evFY27 = evNow / F.ebitda[0], evFY28 = evNow / F.ebitda[1], evSep28 = evNow / sep(F.ebitda);
const peFY27 = price / F.eps[0], peFY28 = price / F.eps[1], peSep28 = price / sep(F.eps), peFY26u = price / C.eps.rows.find(r => r.fy === 'FY26').before;
const fwdNowVsMed = (sEv.at(-1)[1] / HB.med - 1) * 100;

module.exports = { fs, path, ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, n0, n1, n2, pc1, pc2, half, r5, r10, shortDate, medI, pctl, statOf, SRC, b, YRS, sep, price, SHARES, TRUE_SH, mcap, fyOf,
  SA, SQ, fy26, fy25, SEGS, SK, SEGF, ebH, epsRep, epsBase, bor, inv, cash, ndOf, yAt, pk3, trough, PX, evSeries, evAll, peSeries, sEv, sEvAll, sEv5, sPe, sPeRep, HB, HBall, H5, HP, HPR,
  troughRows, troughEb, troughEps, troughEpsRep, FWDFY, FMH, nd26, evNow, evFY26, evFY27, evFY28, evSep28, peFY27, peFY28, peSep28, peFY26u, fwdNowVsMed, scr, peersAsOf, buyAt, sellAt, ratingFor, ruleText };
