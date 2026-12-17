// Sapphire Foods India initiation: shared context for the Part B files. Loads the research JSONs and the built model, checks
// the India build (KFC stores x revenue per store + Pizza Hut), the capex and rent builds, and derives the EV/EBITDA multiple
// (primary, SOTP of India and Sri Lanka at one group multiple) once (PLAYBOOK §4 and §7c). As of 30-Sep-2026.
//
// QSR PEER SET (matches JUBLFOOD.ctx.js and DEVYANI.ctx.js): JUBLFOOD, WESTLIFE, DEVYANI, RBA on EV/EBITDA (Screener, trailing,
// leases in EV) at the 30-Sep-2026 close. Used: JUBLFOOD, WESTLIFE, DEVYANI. Excluded: SAPPHIRE itself; RBA (EBITDA negative
// until May-2022; sensitivity row, as in JUBLFOOD and DEVYANI). Sapphire listed on 18-Nov-2021, so its own window starts on
// 1-Apr-2022 (IPO months skipped) and the peers' move is measured against their medians over the SAME window (§7c), not five
// years. DEVYANI is kept in the base for consistency, but the two prices have been tied by the 177:100 swap ratio since
// 1-Jan-2026, so an ex-Devyani row is shown. P/E is not usable for Sapphire (EPS near zero or negative).
// MERGER: the scheme was announced on 1-Jan-2026 and still needed CCI and NCLT approval on 30-Sep-2026. ACC / Ambuja precedent
// (tools/WORK-SPLIT.md, 03-Dec): the target is on the house rule; the swap value is a cross-check (SAPPHIRE.ctx2.js).
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SAPPHIRE', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SAPPHIRE.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'SAPPHIRE', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', WIN = '2022-04-01', LISTED = '2021-11-18', ANNOUNCED = '2026-01-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const stat = arr => { const v = [...arr].sort((a, c) => a - c); return { med: medOf(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const SA = SG.annual, SQ = SG.quarterly, sa = fy => SA.find(r => r.fy === fy), b = A.labels.length - 1, YRS = F.years, yi = y => YRS.indexOf(y);
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26, CO = FY26.consolidated, f26 = sa('FY26'), f25 = sa('FY25');

// 1) Segment and India builds: India + Sri Lanka = model revenue and EBITDA; KFC stores x revenue per store + Pizza Hut + other = India
const SEG = F.seg, segM = k => YRS.map((_, i) => SEG[k].adjEbitda[i] / SEG[k].revenue[i] * 100);
YRS.forEach((y, i) => { if (Math.abs(SEG.india.revenue[i] + SEG.intl.revenue[i] - F.sales[i]) > 1) throw new Error(`SAPPHIRE segment revenue ${y}`);
  if (Math.abs(SEG.india.adjEbitda[i] + SEG.intl.adjEbitda[i] - F.ebitda[i]) > 1) throw new Error(`SAPPHIRE segment EBITDA ${y}`); });
const BL = AS.businessLines, rps26 = BL.kfcRevFY26 / ((BL.kfcStoresMar25 + BL.kfcStoresMar26) / 2);
const indiaRows = (() => { let st = BL.kfcStoresMar26, rps = rps26, ph = BL.phRevFY26, ot = BL.otherRevFY26;
  return YRS.map((y, i) => { const open = st; st += BL.netAdds[i]; rps *= 1 + BL.revPerStoreGrowth[i] / 100; ph *= 1 + BL.phGrowth[i] / 100; ot *= 1 + BL.otherGrowth[i] / 100;
    const kfc = (open + st) / 2 * rps, rev = kfc + ph + ot, g = (rev / (i ? SEG.india.revenue[i - 1] : f26.indiaRev) - 1) * 100;
    if (Math.abs(g - AS.segments[0].growth[i]) > 0.3) throw new Error(`SAPPHIRE India build ${y}: ${g.toFixed(2)}% vs ${AS.segments[0].growth[i]}%`);
    return { y, stores: st, adds: BL.netAdds[i], rps, kfc, ph, ot, rev, g }; }); })();
indiaRows.forEach((r, i) => { r.kfcG = (r.kfc / (i ? indiaRows[i - 1].kfc : BL.kfcRevFY26) - 1) * 100; r.phG = BL.phGrowth[i]; });
const CB = AS.capexBuild; YRS.forEach((y, i) => { if (Math.abs(CB.cash[i] + CB.leasePrincipal[i] - F.capex[i]) > 0.5) throw new Error(`SAPPHIRE capex build ${y}`);
  if (CB.leasePrincipal[i] !== AS.rentBuild.leasePrincipal[i]) throw new Error('SAPPHIRE lease principal mismatch'); });
const ttmOI = M.quarterly.otherIncome.slice(-4).reduce((s, x) => s + x, 0);

// 2) Rent: the street's basis is pre-Ind AS EBITDA (after rent) and EV without lease liabilities. Rent in the P&L sense =
//    95.2% of cash lease payments (principal + interest), the FY26 ratio (see rentBuild._why).
const RB = AS.rentBuild, leaseCash = YRS.map((_, i) => RB.leasePrincipal[i] + RB.leaseInterest[i]), rent = leaseCash.map(x => x * RB.pnlShare), rent26 = f26.ebitda - f26.preIndAsEbitda;
const preEbitda = F.ebitda.map((e, i) => e - rent[i]), preEbitda26 = f26.preIndAsEbitda, preSep28 = sep(preEbitda);
const leases = FY26.balance.leaseLiabilitiesTotal, liquid26 = FY26.balance.cash + FY26.balance.mutualFunds + FY26.balance.termDeposits, bankNetCash26 = liquid26 - FY26.balance.borrowings;

// 3) Own one-year-forward EV/EBITDA from 1-Apr-2022 (IPO months skipped): EV = price x shares (split-adjusted: 31.77 cr at
//    Mar-22/23, 31.85 cr Mar-24, 32.12 cr Mar-25, 32.14 cr Mar-26; ESOP allotments only) + net debt incl. leases from the
//    latest March balance sheet public by then (Screener borrowings less cash and investments; term deposits inside other
//    financial assets added for Mar-25 and Mar-26, AR FY26 note 6; Mar-2022 used for the eight weeks before its results);
//    forward EBITDA = the next full fiscal year's, realised on Screener's basis, then ours for FY27E-FY28E.
const ebBy = {}; SA.forEach(r => (ebBy[2000 + +r.fy.slice(2)] = r.ebitda)); YRS.forEach((y, i) => (ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]));
const SH = { 2022: 31.77, 2023: 31.77, 2024: 31.85, 2025: FY26.shares.mar25, 2026: FY26.shares.mar26 }, DEP = { 2025: 15.9, 2026: FY26.balance.termDeposits };
const ndFy = fy => { const i = A.labels.indexOf('FY' + String(fy).slice(2)); return A.borrowings[i] - (A.cash[i] || 0) - (A.investments[i] || 0) - (DEP[fy] || 0); };
const pubFy = d => { let fy = +d.slice(0, 4); if (d < `${fy}-05-30`) fy -= 1; return Math.max(fy, 2022); };
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; };
const troughFy = fy => { const pk = Math.max(...[ebBy[fy - 1], ebBy[fy - 2], ebBy[fy - 3]].filter(Boolean)); return !(ebBy[fy] > 0) || ebBy[fy] < 0.5 * pk; };
const allPx = M.price.series.filter(([d]) => d <= ASOF), series = allPx.filter(([d]) => d >= WIN);
const evRow = ([d, p]) => { const fy = fyOf(d), pf = pubFy(d); return { d, fy, p, ev: (p * SH[pf] + ndFy(pf)) / ebBy[fy] }; };
const evAll = series.map(evRow), evListing = allPx.filter(([d]) => d < WIN).map(evRow), troughEv = [...new Set(evAll.filter(x => troughFy(x.fy)).map(x => x.fy))];
const kept = evAll.filter(x => !troughFy(x.fy));
const HEV = stat(kept.map(x => x.ev)), HEVL = stat([...evListing, ...kept].map(x => x.ev)), HEV24 = stat(kept.filter(x => x.d >= '2024-04-01').map(x => x.ev)), HEVM = stat(kept.filter(x => x.d >= ANNOUNCED).map(x => x.ev));
const HEVy = y => stat(evAll.filter(x => x.d.startsWith(y)).map(x => x.ev)), evNow = evAll.at(-1).ev;
const fwdEvChart = evAll.filter((_, i, a) => i % 2 === 0 || i === a.length - 1).map(x => [x.d, Math.round(x.ev * 10) / 10]);
const evSepNow = (mcap - sep(F.treasury)) / sep(F.ebitda); // EV at the 30-Sep close (net debt at Sep-28E) on Sep-28E EBITDA

// 4) P/E: the house forward-P/E function on reported EPS (shown, not used: EPS near zero or negative in FY25-FY27E)
const FM = forwardMedian('SAPPHIRE', M), peNow = price / F.eps[1], peSep = price / sep(F.eps);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, WIN, LISTED, ANNOUNCED, n0, n1, n2, pc, pc1, half, medOf, stat, SA, SQ, sa, b, YRS, yi, price, shares, mcap, sep, Q1, FY26, CO, f26, f25,
  SEG, segM, BL, rps26, indiaRows, CB, ttmOI, RB, leaseCash, rent, rent26, preEbitda, preEbitda26, preSep28, leases, liquid26, bankNetCash26,
  ebBy, SH, ndFy, fyOf, evAll, troughEv, HEV, HEVL, HEV24, HEVM, HEVy, evNow, fwdEvChart, evSepNow, FM, peNow, peSep };
Object.assign(module.exports, require('./SAPPHIRE.ctx2')(module.exports, { peersAsOf, buyAt, sellAt, ratingFor }));
