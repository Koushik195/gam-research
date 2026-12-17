// Prime Focus initiation: shared context for the Part B files (research.js, part2-6). Loads the research JSONs and the built
// model and computes the valuation inputs once. As of 30-Sep-2026 (Q1FY27 basis).
//
// PEER SET (written here first, as the playbook asks). The natural set, listed Indian VFX companies, is empty: DIGIKORE,
// PHANTOMFX and BASILIC are SME listings from 2022-23 with no five-year record and no data file. Thin-peer rule: widen, and
// use the whole widened set.
//   MEDIA (as SUNTV.ctx.js): SAREGAMA, TIPSMUSIC, DBCORP, JAGRAN, HATHWAY. DEN is dropped for EV/EBITDA (negative EV) but kept
//     for P/E, as in that report. Excluded there and here: ZEEL, TVTODAY (trough-distorted), NETWORK18, PVRINOX (losses), NAZARA.
//   IT SERVICES (house set, playbook 7c): TCS, INFY, HCLTECH, WIPRO, LTM, PERSISTENT, COFORGE, MPHASIS, LTTS. TECHM excluded.
// Why both: Prime Focus is a Nifty Media stock paid from film and streaming budgets, and its work is people-based services
// delivered largely from India for overseas clients. Media-only and IT-only moves are sensitivity rows.
//
// OWN HISTORY. No broker covers the stock, so the method is ours: EV/EBITDA, because debt and outside holders of DNEG sit
// between the enterprise and the shareholder. For each weekly close since 1-Apr-2021:
//   EV = price x shares then in issue, grossed up for outside holders of DNEG (market value x (1 - stake) / stake)
//        + net debt at the last published March balance sheet (Screener: borrowings incl. leases - cash - investments)
//   multiple = EV / EBITDA of the next full fiscal year (actual to FY26, ours for FY27E and FY28E).
// Stake in DNEG by published year: 87.15% (FY21-FY23), 58.76% (FY24), 58.70% (FY25), 92.21% from the share swap of 23-Sep-2025
// (80% between the two allotments). Shares: 30.0 cr to Jun-2025, then ESOP and the preferential allotments of 17 and 23-Sep-2025;
// the Rs390 cr of cash raised is taken off net debt from 17-Sep-2025 until the Mar-2026 balance sheet.
// TROUGH RULE: forward year FY24 (EBITDA Rs253 cr, under half of FY23's Rs975 cr; the Hollywood strikes) is left out.
// WINDOW: the rule as written (since 1-Apr-2021). The turnaround rule does not apply: EBITDA was never near zero outside the
// strike year, FY26 EPS is below FY23's and Q1FY27 was a loss. The stock re-rated after the Sep-2025 swap; that window is a
// flagged sensitivity (1-Dec rule: publish on the rule, show the re-rating window).
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', 'PFOCUS', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PFOCUS.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', WIN21 = '2021-04-01', WIN5 = '2021-09-30', WIN12 = '2025-10-01', WIN26 = '2026-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN'), n1 = v => (Math.round(v * 10) / 10).toFixed(1), n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`, pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const SA = SG.annual, SQ = SG.quarterly, Q1 = C.q1fy27, FY26 = C.fy26, BAL = C.balance, ann = fy => SA.find(a => a.fy === fy);
const b = A.labels.length - 1, YRS = F.years, SEG = F.seg, ai = fy => A.labels.indexOf(fy);
const sep28 = a => (a[YRS.indexOf('FY28E')] + a[YRS.indexOf('FY29E')]) / 2;
const median = a => { const v = a.slice().sort((x, y) => x - y), k = v.length; return k % 2 ? v[(k - 1) / 2] : (v[k / 2 - 1] + v[k / 2]) / 2; };
const stat = arr => { const v = arr.slice().sort((a, c) => a - c); return { med: median(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const half = v => Math.round(v * 2) / 2;
YRS.forEach((y, i) => { if (Math.abs(SEG.grp.adjEbitda[i] / F.ebitda[i] - 1) > 0.001) throw new Error(`PFOCUS EBITDA ${y} does not tie to the segment`); });

// Price and model outputs
const price = M.price.last, sh = F.shares, mcap = price * sh;
if (Math.abs(sh - C.shares.asOf) > 0.01) throw new Error(`PFOCUS shares ${sh} != ${C.shares.asOf}`);
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const P = V.sotp.parts, VP = AS.valuation.parts, part = re => P[VP.findIndex(p => re.test(p.name))], vpart = re => VP.find(p => re.test(p.name));
const E28 = sep28(F.ebitda), nd28 = -part(/net debt/).value, SETTLE = -part(/settlement/).value, MINPCT = 1 - C.structure.dnegStakePct / 100; // 11.7%: UASG 7.5% and DNEG options 4.3% (rounded figures in the deck)

// Own forward EV/EBITDA
const ebBy = {}; A.labels.forEach((l, i) => { if (/^FY\d\d$/.test(l)) ebBy[2000 + +l.slice(2)] = A.ebitda[i]; }); YRS.forEach((l, i) => { ebBy[2000 + +l.slice(2, 4)] = F.ebitda[i]; });
const ndFy = fy => { const i = ai('FY' + String(fy).slice(2)); return A.borrowings[i] - (A.cash[i] || 0) - (A.investments[i] || 0); };
const pubFy = d => { const y = +d.slice(0, 4); return d < `${y}-06-01` ? y - 1 : y; }; // March results come out at the end of May
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; }; // next full fiscal year (house convention)
const S0 = C.shares, sharesOn = d => (d < '2025-06-13' ? S0.fy25 : d < '2025-09-17' ? 30.994 : d < '2025-09-23' ? 58.756 : d < '2026-06-25' ? S0.mar26 : d < '2026-08-06' ? S0.jun26 : S0.asOf);
const OWN = C.structure.ownHistoryPct, ownOn = d => (d >= '2025-09-23' ? OWN.FY26 : d >= '2025-09-17' ? 80 : (OWN['FY' + String(pubFy(d)).slice(2)] ?? OWN.FY21)) / 100; // Apr-May 2021 (before the FY21 accounts): the Mar-2021 stake
const ndOn = d => ndFy(pubFy(d)) - (d >= '2025-09-17' && pubFy(d) <= 2025 ? C.capital.preferential.cashNet : 0);
const troughFy = y => ebBy[y] < 0.5 * Math.max(...[y - 1, y - 2, y - 3].map(k => ebBy[k] || 0));
const TROUGH = [2023, 2024, 2025, 2026, 2027, 2028].filter(troughFy);
const series = M.price.series.filter(([d, p]) => d >= WIN21 && d <= ASOF && p > 0);
const rows = series.map(([d, p]) => { const fy = fyOf(d), m = p * sharesOn(d), o = ownOn(d), nci = m * (1 - o) / o, nd = ndOn(d), ev = m + nci + nd;
  return { d, p, fy, m, nci, nd, ev, x: ev / ebBy[fy], xb: (m + nd) / ebBy[fy], trough: troughFy(fy) }; }).filter(r => Number.isFinite(r.x));
const keep = rows.filter(r => !r.trough), from = (w, k = 'x', set = keep) => set.filter(r => r.d >= w).map(r => r[k]);
const HEV = stat(from(WIN21)), HEVall = stat(from(WIN21, 'x', rows)), HEVnoNci = stat(from(WIN21, 'xb')), HEV12 = stat(from(WIN12)), HEV26 = stat(from(WIN26));
const byFy = y => stat(rows.filter(r => r.fy === y).map(r => r.x)), evNow = rows.at(-1);
const fwdEvChart = rows.map(r => [r.d, Math.round(r.x * 10) / 10]);

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, WIN21, WIN5, WIN12, WIN26, n0, n1, n2, pc, pc1, shortDate, SA, SQ, Q1, FY26, BAL, ann, b, ai, YRS, SEG, sep28, median, stat, half,
  price, sh, mcap, mv, P, VP, part, vpart, E28, nd28, SETTLE, MINPCT, ebBy, ndFy, rows, keep, HEV, HEVall, HEVnoNci, HEV12, HEV26, byFy, evNow, fwdEvChart, TROUGH, troughFy };
Object.assign(module.exports, require('./PFOCUS.ctx2')(module.exports, { peersAsOf, buyAt, sellAt, ratingFor, ruleText }));
