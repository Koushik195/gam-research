// Leela Palaces (THELEELA) initiation: shared context for the Part B files (research.js, part2-6). Loads the research JSONs and
// the built model, checks the revenue build against the model, and computes the valuation inputs once: own one-year-forward
// EV/EBITDA and P/E since 1-Sep-2025, the hotel sector's move over the same window, the SOTP checks. As of 30-Sep-2026 (Q1FY27).
//
// CHOICES MADE BEFORE COMPUTING ANY RESULT
// PEERS: the hotel set fixed by INDHOTEL.ctx2.js (INDHOTEL, EIHOTEL, CHALET, LEMONTREE, ITCHOTELS). Used: INDHOTEL, EIHOTEL,
// LEMONTREE, ITCHOTELS (four). ITC Hotels was left out of other hotel reports only because it has no five-year history or is the
// company itself; our window starts after its Jan-2025 listing, so the reason does not apply. Excluded: CHALET (Rs439 cr revenue /
// Rs163 cr EBITDA from 95 Vivarea flats in Q1FY26 sit in its trailing EBITDA through most of the window), as in every other hotel
// report; shown as a sensitivity row.
// WINDOW: listed 2-Jun-2025; there is no earlier price. Recently-listed rule (PLAYBOOK 7c): skip the listing months. We start on
// 1-Sep-2025, after the last anchor-investor lock-in (90 days from allotment; RHP p.128) and the first two results as a listed
// company: 13 months to 30-Sep-2026 (the rule accepts 12). The peers' move is measured over the same window.
// LOSS YEARS: FY23-24 (loss) and FY25 (EPS Rs1.73, before the IPO money repaid the debt) are never a forward year in the window
// (the first is FY27E), so no trough exclusion is needed.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'THELEELA', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'THELEELA.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2025-06-02', WIN = '2025-09-01', WIN12 = '2025-10-01', WIN5 = '2021-09-30';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { if (!d) return 'undated'; const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const SA = SG.annual, SQ = SG.quarterly, Q1 = C.q1fy27, FY26 = C.fy26, ann = fy => SA.find(a => a.fy === fy);
const b = A.labels.length - 1, YRS = F.years, yi = y => YRS.indexOf(y);
const SEG = F.seg, mid = a => (a[yi('FY28E')] + a[yi('FY29E')]) / 2;
const median = a => { const v = a.slice().sort((x, y) => x - y), k = v.length; return k % 2 ? v[(k - 1) / 2] : (v[k / 2 - 1] + v[k / 2]) / 2; };
const stat = arr => { const v = arr.slice().sort((a, c) => a - c); return { med: median(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const half = v => Math.round(v * 2) / 2;

// Revenue build (assumptions.businessLines.hotel) must equal the model
const BL = AS.businessLines.hotel, STREAMS = ['room', 'fnb', 'fees', 'others'];
const stream = {}; STREAMS.forEach(k => { let v = BL.base[k]; stream[k] = BL.growth[k].map(g => (v *= 1 + g / 100)); });
const build = YRS.map((_, i) => STREAMS.reduce((t, k) => t + stream[k][i], 0));
YRS.forEach((y, i) => { if (Math.abs(build[i] / F.sales[i] - 1) > 0.002) throw new Error(`THELEELA build ${y}: ${n0(build[i])} != model ${n0(F.sales[i])}`); });
const feeShare = YRS.map((_, i) => stream.fees[i] / F.sales[i] * 100);

// Price, model outputs, and the split of the model's net line into debt and joint-venture stakes at cost
const price = M.price.last, sh = F.shares, mcap = price * sh;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const P = V.sotp.parts, VP = AS.valuation.parts, part = re => P[VP.findIndex(p => re.test(p.name))], vpart = re => VP.find(p => re.test(p.name));
const ebitdaSep28 = mid(F.ebitda), netLineSep28 = part(/^Net debt/).value, NCI = -vpart(/minorities/).adj.base;
const JV = AS.jointVentures, jvBook = []; JV.funding.reduce((v, f, i) => (jvBook[i] = v + f - JV.loss[i]), JV.base);
const netDebtF = YRS.map((_, i) => jvBook[i] - F.treasury[i]); // net debt incl. leases, before counting the stakes
const ND26 = C.netDebt.mar26.netDebt + C.netDebt.mar26.leases, jvSep28 = mid(jvBook), ndSep28 = mid(netDebtF);
if (Math.abs(JV.base - ND26 - (A.cash[b] + A.investments[b] - A.borrowings[b])) > 5) throw new Error('THELEELA: Mar-26 net line does not tie to the filed net debt');

// Own one-year-forward history (next full fiscal year, the house convention). EV = market value + net debt incl. leases + minorities
// - joint-venture stakes at book, from the latest figures published by each date; operating EBITDA FY27E-28E ours.
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; };
const ND = C.netDebt.series, ndAt = d => ND.filter(x => x.from <= d).at(-1), evAdj = x => x.netDebt + x.leases + x.nci - x.jv;
const ebitdaBy = {}, epsBy = {}; YRS.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); ebitdaBy[fy] = F.ebitda[i]; epsBy[fy] = F.eps[i]; });
const series = M.price.series.filter(([d]) => d >= LISTED && d <= ASOF);
const row = ([d, p]) => { const fy = fyOf(d), cap = p * sh; return { d, p, fy, ev: (cap + evAdj(ndAt(d))) / ebitdaBy[fy], pe: p / epsBy[fy] }; };
const all = series.map(row), win = all.filter(x => x.d >= WIN);
const HEV = stat(win.map(x => x.ev)), HEVlist = stat(all.map(x => x.ev)), HEV12 = stat(all.filter(x => x.d >= WIN12).map(x => x.ev)), HPE = stat(win.map(x => x.pe));
const evNow = all.at(-1), HEVy = (a, z) => stat(win.filter(x => x.d >= a && x.d <= z).map(x => x.ev));
const fwdEvChart = all.map(x => [x.d, Math.round(x.ev * 10) / 10]);
const FM = forwardMedian('THELEELA', M, { from: WIN });
const peNow = price / F.eps[1];

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, LISTED, WIN, WIN12, WIN5, n0, n1, pc, pc1, shortDate, SA, SQ, Q1, FY26, ann, b, YRS, yi, SEG, mid, median, stat, half,
  BL, STREAMS, stream, build, feeShare, price, sh, mcap, BM, mv, P, VP, part, vpart, ebitdaSep28, netLineSep28, NCI, JV, jvBook, netDebtF, ND26, jvSep28, ndSep28,
  fyOf, ND, ndAt, evAdj, ebitdaBy, epsBy, all, win, HEV, HEVlist, HEV12, HPE, evNow, HEVy, fwdEvChart, FM, peNow };
Object.assign(module.exports, require('./THELEELA.ctx2')(module.exports, { peersAsOf, buyAt, sellAt, ratingFor, ruleText }));
