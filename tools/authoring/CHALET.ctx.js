// Chalet Hotels initiation: shared context for the Part B files (research.js, part2-6). Loads the research JSONs and the built
// model, checks the stream builds, and computes the valuation inputs once. As of 30-Sep-2026 (Q1FY27 basis).
//
// OWN HISTORY. The street values Chalet by parts, so the multiple we need is for the HOTELS. For each weekly close:
//   hotel EV = price x shares then in issue + net debt (last published March balance sheet) - offices (12x next-year office EBITDA)
//   hotel multiple = hotel EV / (next full year's hotel EBITDA - corporate costs).
// Residential EBITDA (one-off flats, FY26-27) is never in the denominator. The Rs1,000 cr placement of 3-Apr-2024 is taken off net
// debt from that date until the Mar-2025 balance sheet is published; before it the share count is 20.5 cr.
//
// WINDOW: turnaround rule (losses in FY21 and FY22 before the break). Settled practice: start 1 April after the first full recovery
// year is complete (FY23) = 1-Apr-2023, with the peers' move over the same window. The published hotel reports (IHCL, EIH, Lemon
// Tree) start on 1-Apr-2022: shown as a sensitivity row, as is the whole period since Apr-2021.
// PEERS: hotel set of INDHOTEL / EIHOTEL / LEMONTREE / ITCHOTELS ctx files, excluding Chalet itself. ITC Hotels (listed 29-Jan-2025)
// is measured from 1-Apr-2025, as in its own report.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', 'CHALET', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CHALET.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', WIN = '2023-04-01', WIN22 = '2022-04-01', WIN21 = '2021-04-01', WIN5 = '2021-09-30', ITC_WIN = '2025-04-01', ITC_LISTED = '2025-01-29';
const n0 = v => Math.round(v).toLocaleString('en-IN'), n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`, pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const SA = SG.annual, SQ = SG.quarterly, Q1 = C.q1fy27, FY26 = C.fy26, ann = fy => SA.find(a => a.fy === fy);
const b = A.labels.length - 1, YRS = F.years, SEG = F.seg;
const sep28 = a => (a[YRS.indexOf('FY28E')] + a[YRS.indexOf('FY29E')]) / 2;
const median = a => { const v = a.slice().sort((x, y) => x - y), k = v.length; return k % 2 ? v[(k - 1) / 2] : (v[k / 2 - 1] + v[k / 2]) / 2; };
const stat = arr => { const v = arr.slice().sort((a, c) => a - c); return { med: median(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const half = v => Math.round(v * 2) / 2;

// Stream builds must equal the model's segments; segments less corporate costs must equal model EBITDA
const BL = AS.businessLines, exist = (() => { let v = BL.hotel.existing.base; return BL.hotel.existing.growth.map(g => (v *= 1 + g / 100)); })();
const hotelBuild = exist.map((v, i) => v + BL.hotel.taj[i]), rentBuild = YRS.map((_, i) => BL.rent.existing[i] + BL.rent.cignus2[i] + BL.rent.koramangala[i]);
YRS.forEach((y, i) => {
  if (Math.abs(hotelBuild[i] / SEG.hotel.revenue[i] - 1) > 0.002 || Math.abs(rentBuild[i] / SEG.rent.revenue[i] - 1) > 0.002) throw new Error(`CHALET build ${y} does not match the model segments`);
  const e = SEG.hotel.adjEbitda[i] + SEG.rent.adjEbitda[i] + SEG.resi.adjEbitda[i] - AS.unallocated[i];
  if (Math.abs(e / F.ebitda[i] - 1) > 0.001) throw new Error(`CHALET EBITDA ${y} does not tie to the segments`);
});

// Price and model outputs
const price = M.price.last, sh = F.shares, mcap = price * sh;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const P = V.sotp.parts, VP = AS.valuation.parts, part = re => P[VP.findIndex(p => re.test(p.name))], vpart = re => VP.find(p => re.test(p.name));
const H28 = sep28(SEG.hotel.adjEbitda), R28 = sep28(SEG.rent.adjEbitda), CO28 = sep28(AS.unallocated), nd28 = -part(/^Net debt/).value, HC28 = H28 - CO28, CORE28 = HC28 + R28;
const CRE = vpart(/^Offices/).multiple.base;

// By fiscal year: hotel EBITDA after corporate costs, office EBITDA, core EBITDA (no residential)
const hotBy = {}, rentBy = {}, coreBy = {};
SA.forEach(x => { const y = 2000 + +x.fy.slice(2); if (x.rentEbitda) { hotBy[y] = x.hotelEbitda - x.corp; rentBy[y] = x.rentEbitda; } if (x.coreEbitda) coreBy[y] = x.coreEbitda; });
YRS.forEach((l, i) => { const y = 2000 + +l.slice(2, 4); hotBy[y] = SEG.hotel.adjEbitda[i] - AS.unallocated[i]; rentBy[y] = SEG.rent.adjEbitda[i]; coreBy[y] = hotBy[y] + rentBy[y]; });
const ndFy = fy => { const i = A.labels.indexOf('FY' + String(fy).slice(2)); return A.borrowings[i] - (A.cash[i] || 0) - (A.investments[i] || 0); };
const pubFy = d => { const y = +d.slice(0, 4); return d < `${y}-05-16` ? y - 1 : y; }; // March results are out by mid-May
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; }; // next full fiscal year (house convention)
const sharesOn = d => (d < '2024-04-03' ? 20.5 : d < '2025-04-01' ? 21.8 : sh);
const ndOn = d => ndFy(pubFy(d)) - (d >= '2024-04-03' && pubFy(d) <= 2024 ? 1000 : 0);
const UC = { 2023: C.debt.underConstruction.FY23, 2024: C.debt.underConstruction.FY24, 2025: C.debt.underConstruction.FY25, 2026: C.debt.underConstruction.FY26 };
const series = M.price.series.filter(([d]) => d >= WIN21 && d <= ASOF);
const rows = series.map(([d, p]) => { const fy = fyOf(d), ev = p * sharesOn(d) + ndOn(d), r = rentBy[fy], h = hotBy[fy];
  return { d, p, fy, ev, core: ev / coreBy[fy], hotel: h ? (ev - CRE * r) / h : null, h10: h ? (ev - 10 * r) / h : null, h14: h ? (ev - 14 * r) / h : null, seg: h ? (ev - CRE * r) / (h + (fy <= 2026 ? ann('FY' + String(fy).slice(2)).corp : AS.unallocated[fy - 2027])) : null, uc: h && UC[pubFy(d)] ? (ev - UC[pubFy(d)] - CRE * r) / h : null }; });
const from = (w, k) => rows.filter(x => x.d >= w && x[k] != null).map(x => x[k]);
const HEV = stat(from(WIN, 'hotel')), HEV22 = stat(from(WIN22, 'hotel')), HCORE = stat(from(WIN, 'core')), HCORE21 = stat(from(WIN21, 'core')), HSEG = stat(from(WIN, 'seg')), HUC = stat(from(WIN, 'uc')), H10 = stat(from(WIN, 'h10')), H14 = stat(from(WIN, 'h14'));
const HEVy = y => stat(rows.filter(x => x.d >= WIN && x.d.startsWith(y)).map(x => x.hotel)), evNow = rows.at(-1);
const fwdEvChart = rows.filter(x => x.d >= WIN22).map(x => [x.d, Math.round(x.hotel * 10) / 10]);
// Trough check on forward core EBITDA (below half the best of the previous three years): none in the window
const troughEv = [2025, 2026, 2027, 2028].filter(y => coreBy[y] < 0.5 * Math.max(...[y - 1, y - 2].map(k => coreBy[k] || 0)));

// Forward P/E on EPS before one-offs: FY25 before the deferred-tax charge, FY26 and FY27E without the flats
const resiEps27 = (SEG.resi.adjEbitda[0] * (1 - AS.taxRate[0] / 100)) / sh, vss = (Q1.vssExceptional * (1 - AS.taxRate[0] / 100)) / sh, coreEps27 = F.eps[0] - resiEps27 + vss;
const epsCore = { 2025: C.epsAdj.FY25.v, 2026: C.epsAdj.FY26.v, 2027: coreEps27, 2028: F.eps[1], 2029: F.eps[2] };
const epsRep = { 2025: A.eps[b - 1], 2026: A.eps[b], 2027: F.eps[0], 2028: F.eps[1] };
const peRows = series.filter(([d]) => d >= WIN).map(([d, p]) => ({ d, core: p / epsCore[fyOf(d)], rep: p / epsRep[fyOf(d)] }));
const HPE = stat(peRows.map(x => x.core)), HPErep = stat(peRows.map(x => x.rep)), FM = forwardMedian('CHALET', M), peNow = price / F.eps[1];

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, WIN, WIN22, WIN21, WIN5, ITC_WIN, ITC_LISTED, n0, n1, pc, pc1, shortDate, SA, SQ, Q1, FY26, ann, b, YRS, SEG, sep28, median, stat, half,
  BL, exist, hotelBuild, rentBuild, price, sh, mcap, mv, P, VP, part, vpart, H28, R28, CO28, HC28, CORE28, nd28, CRE, hotBy, rentBy, coreBy, rows, HEV, HEV22, HCORE, HCORE21, HSEG, HUC, H10, H14, HEVy, evNow, fwdEvChart, troughEv,
  resiEps27, coreEps27, epsCore, HPE, HPErep, FM, peNow };
Object.assign(module.exports, require('./CHALET.ctx2')(module.exports, { peersAsOf, buyAt, sellAt, ratingFor, ruleText }));
