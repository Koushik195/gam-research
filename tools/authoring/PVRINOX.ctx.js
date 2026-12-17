// PVR INOX initiation: shared context for the Part B files. Loads the research JSONs and the built model, checks the revenue,
// cost, capex and lease builds, and derives the EV/EBITDA multiple once (PLAYBOOK §4 and §7c). As of 30-Sep-2026.
//
// PEER SET (written here for later media / leisure reports). No cinema chain of comparable size is listed (none is in our data set), so the natural set is
// empty and the thin-peer rule applies: widen to the next-closest groups the market and brokers use.
//   (1) Out-of-home consumer discretionary, the sets already settled in this library (brokers call PVR INOX "one of the proxies
//       of consumption"; it sits in BSE Consumer Discretionary and Nifty India New Age Consumption; like these it is a
//       lease-heavy venue business): QSR = JUBLFOOD, WESTLIFE, DEVYANI, SAPPHIRE (JUBLFOOD.ctx.js; RBA excluded there, EBITDA
//       negative early on); retail = DMART, TRENT, METROBRAND, BATAINDIA, PAGEIND (MANYAVAR.ctx.js); hotels = INDHOTEL, EIHOTEL,
//       CHALET, LEMONTREE (ITCHOTELS listed Jan-2025: no full window).
//   (2) Media and entertainment, its exchange sector (Nifty Media): the EV/EBITDA media set written at the top of SUNTV.ctx.js
//       (SAREGAMA, TIPSMUSIC, DBCORP, JAGRAN, HATHWAY) plus SUNTV itself. Excluded as there: ZEEL and TVTODAY (trough-distorted),
//       DEN (negative enterprise value), NETWORK18 (EBITDA negative for 13 weeks of the window), NAZARA (series stops Jul-2026).
//   Base = the FULL widened set (1) + (2); sub-sets (consumer only, media only, QSR, retail, hotels) are sensitivity rows.
// METRIC: EV/EBITDA (Screener, trailing, leases in EV) at the 30-Sep-2026 close vs each peer's median over the SAME window as
//   the own median (§7c: an own window shorter than five years pairs with the peers' move over that window).
// OWN WINDOW (structural break): INOX Leisure merged into PVR with effect from 6-Feb-2023 (appointed date 1-Jan-2023); FY23 is
//   nine months of PVR plus one merged quarter, FY21-22 were Covid loss years, and the share count went from 6.1 cr to 9.8 cr.
//   FY24 is the first full merged, post-Covid year, so the window starts on 1-Apr-2024 (settled practice: 1 April after the
//   first full year is complete). A window from 1-Apr-2023 (forward year FY25, a slump year) is a sensitivity row.
// BASIS: the street's: EBITDA before Ind AS 116 and other income; net debt without lease liabilities. The reported basis
//   (leases as debt) is derived the same way as a cross-check. P/E is not usable (losses in FY24-25; FY26 has a one-off gain).
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PVRINOX', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PVRINOX.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', WIN = '2024-04-01', WIN23 = '2023-04-01', WIN25 = '2025-04-01', BUYBACK = '2026-09-24';
const n0 = v => Math.round(v).toLocaleString('en-IN').replace('-', '−');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1).replace('-', '−');
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const stat = arr => { const v = [...arr].sort((a, c) => a - c); return { med: medOf(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const SA = SG.annual, SQ = SG.quarterly, sa = fy => SA.find(r => r.fy === fy), b = A.labels.length - 1, YRS = F.years;
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26, f26 = sa('FY26'), f25 = sa('FY25'), f24 = sa('FY24');

// 1) Builds: revenue lines, costs, capex and lease roll must reproduce the model's drivers
const BL = AS.businessLines, CBD = AS.costBuild, pre = F.seg.cinema.adjEbitda, rentAdd = F.unalloc;
const lines = (() => { let { tickets: t, fnb: f, ads: a, convenience: c, otherOperating: o, admitsMn: adm, atp, sph } = BL.fy26, fx = CBD.fixedFy26, ds = CBD.distributionFy26, prev = f26.revenue;
  return YRS.map((y, i) => { const g = k => 1 + BL[k][i] / 100; adm *= g('admitsGrowth'); atp *= g('atpGrowth'); sph *= g('sphGrowth');
    t *= g('admitsGrowth') * g('atpGrowth'); f *= g('admitsGrowth') * g('sphGrowth'); a *= g('adsGrowth'); c *= g('convenienceGrowth'); o *= g('otherOperatingGrowth');
    fx *= 1 + CBD.fixedGrowth[i] / 100; ds *= 1 + CBD.distributionGrowth[i] / 100;
    const rev = t + f + a + c + o, gr = (rev / prev - 1) * 100, variable = CBD.variablePct / 100 * rev, e = rev - variable - fx - ds, m = e / rev * 100; prev = rev;
    if (Math.abs(gr - AS.segments[0].growth[i]) > 0.1) throw new Error(`PVRINOX revenue build ${y}: ${gr.toFixed(2)}% vs ${AS.segments[0].growth[i]}%`);
    if (Math.abs(m - AS.segments[0].marginPct[i]) > 0.1) throw new Error(`PVRINOX cost build ${y}: ${m.toFixed(2)}% vs ${AS.segments[0].marginPct[i]}%`);
    return { y, adm, atp, sph, t, f, a, c, o, rev, gr, variable, fx, ds, e, m }; }); })();
const CB = AS.capexBuild, LB = AS.leaseBuild;
YRS.forEach((y, i) => { if (Math.abs(CB.cash[i] + CB.netNewLeases[i] - F.capex[i]) > 0.5) throw new Error(`PVRINOX capex build ${y}`);
  if (CB.netNewLeases[i] !== LB.netNewLeases[i]) throw new Error('PVRINOX lease additions mismatch'); });
const leaseRoll = (() => { let l = LB.mar26; return YRS.map((y, i) => { const open = l; l = open + LB.netNewLeases[i] + LB.interest[i] - rentAdd[i]; const intr = LB.ratePct / 100 * (open + l) / 2;
  if (Math.abs(intr - LB.interest[i]) > 6) throw new Error(`PVRINOX lease interest ${y}: ${intr.toFixed(1)} vs ${LB.interest[i]}`);
  return { y, open, add: LB.netNewLeases[i], interest: LB.interest[i], rent: rentAdd[i], close: l }; }); })();
const leases = leaseRoll.map(r => r.close), leasesSep28 = sep(leases), otherInt = AS.interest.map((x, i) => x - LB.interest[i]);
const bankNetCash = F.treasury.map((t, i) => t + leases[i]), bankNetCashSep28 = sep(bankNetCash);
const BB = C.buyback, liquid26 = FY26.balance.cash, bankNetCash26 = -FY26.balance.netDebt, bankNetCashPF = bankNetCash26 - BB.amount;
if (Math.abs(A.cash[b] + A.investments[b] + AS.otherTreasury.base - (liquid26 - BB.amount)) > 1) throw new Error('PVRINOX otherTreasury does not reconcile to cash less the buyback');
const ttmOI = M.quarterly.otherIncome.slice(-4).reduce((s, x) => s + x, 0);

// 2) Own one-year-forward EV/EBITDA on every weekly close plus the as-of close. Street basis: EV = price × shares + net debt
//    WITHOUT leases (latest March balance sheet public by then; from the buyback settlement on 24-Sep-2026: 9.613 cr shares and
//    Rs300 cr more net debt); EBITDA = the next full fiscal year's, before Ind AS 116 and other income (company presentations;
//    FY27E-FY29E ours). Reported basis: the same EV + lease liabilities ÷ reported EBITDA (Screener).
const ebPre = { 2024: f24.preEbitda, 2025: f25.preEbitda, 2026: f26.preEbitda }, ebRep = { 2024: f24.ebitda, 2025: f25.ebitda, 2026: f26.ebitda };
YRS.forEach((y, i) => { ebPre[2000 + +y.slice(2, 4)] = pre[i]; ebRep[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
const ND = { 2023: 1430.4, 2024: 1294.0, 2025: 952.2, 2026: 161.9 }, LS = { 2023: 6259.2, 2024: 6585.8, 2025: 6283.8, 2026: 6020.5 }, SH = { 2023: 9.80, 2024: 9.81, 2025: 9.82, 2026: 9.82 };
const RESULTS = { 2024: '2024-05-14', 2025: '2025-05-17', 2026: '2026-05-11' }; // dates of the Q4 presentations
const pubFy = d => { let fy = +d.slice(0, 4); if (d < (RESULTS[fy] || `${fy}-05-15`)) fy -= 1; return Math.max(fy, 2023); };
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; };
const px = [...M.price.series.filter(([d]) => d < ASOF), [ASOF, price]];
const evRow = ([d, p]) => { const fy = fyOf(d), pf = pubFy(d), bb = d >= BUYBACK, sh = bb ? shares : SH[pf], nd = ND[pf] + (bb ? BB.amount : 0); const ev = p * sh + nd;
  return { d, fy, p, ev, pre: ev / ebPre[fy], rep: (ev + LS[pf]) / ebRep[fy] }; };
const evAll = px.filter(([d]) => d >= WIN23).map(evRow), inWin = w => evAll.filter(x => x.d >= w);
const troughFy = fy => ebPre[fy] < 0.5 * Math.max(...[ebPre[fy - 1], ebPre[fy - 2], ebPre[fy - 3]].filter(Boolean));
const troughYears = [...new Set(evAll.map(x => x.fy))].filter(troughFy);
const HEV = stat(inWin(WIN).map(x => x.pre)), HEV23 = stat(inWin(WIN23).map(x => x.pre)), HEV25 = stat(inWin(WIN25).map(x => x.pre)), HREP = stat(inWin(WIN).map(x => x.rep));
const HEVfy = fy => stat(inWin(WIN).filter(x => x.fy === fy).map(x => x.pre)), evNow = evAll.at(-1), weeks = inWin(WIN).length;
const fwdEvChart = inWin(WIN23).filter((_, i, a) => i % 2 === 0 || i === a.length - 1).map(x => [x.d, Math.round(x.pre * 10) / 10]);
const preSep28 = sep(pre), repSep28 = sep(F.ebitda), evPreSepNow = (mcap - bankNetCashSep28) / preSep28, evRepSepNow = (mcap - sep(F.treasury)) / repSep28;

// 3) P/E: the house forward-P/E function on reported EPS (shown, not used)
const FM = forwardMedian('PVRINOX', M), peNow = price / F.eps[1], peSep = price / sep(F.eps);

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, WIN, WIN23, WIN25, n0, n1, n2, pc, pc1, half, medOf, stat, SA, SQ, sa, b, YRS, price, shares, mcap, sep, Q1, FY26, f26, f25, f24,
  BL, CBD, pre, rentAdd, lines, CB, LB, leaseRoll, leases, leasesSep28, otherInt, bankNetCash, bankNetCashSep28, BB, liquid26, bankNetCash26, bankNetCashPF, ttmOI,
  ebPre, ebRep, ND, LS, evAll, troughYears, HEV, HEV23, HEV25, HREP, HEVfy, evNow, weeks, fwdEvChart, preSep28, repSep28, evPreSepNow, evRepSepNow, FM, peNow, peSep };
Object.assign(module.exports, require('./PVRINOX.ctx2')(module.exports, { peersAsOf, buyAt, sellAt, ratingFor }));
