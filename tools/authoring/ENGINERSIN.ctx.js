// Engineers India initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// MODEL BASIS: CONSOLIDATED (data/raw/ENGINERSIN/screener.json, as fetched for NBCC's peer table; not switched). No minorities
// (CEIL is wholly owned). ENGINERSIN.patch.js only realigns Screener's annual Tax % and Dividend Payout % rows.
// PRIMARY METHOD = SOTP, the street's method in its fullest form (PL Capital, 15-Aug-2026: core P/E + Numaligarh + Ramagundam;
// ICICI Direct, 18-Aug-2026, 22x consolidated FY28E EPS, is the same P/E without separating the stakes):
//   core business on P/E (core EPS = consolidated EPS less the share of Ramagundam's profit and the Numaligarh dividend)
//   + Numaligarh Refinery (4.37%) at EIL's own fair value in its balance sheet + Ramagundam Fertilizers (26%) at its
//   equity-accounted carrying value (unlisted stakes at book, per the batch guidance; PL's 1.5x on Numaligarh is a sensitivity).
//   Carried into the engine as an implied multiple of consolidated Sep-28E EPS by ENGINERSIN.val.js (KIRLOSENG / LT form).
// CORE MULTIPLE: the stock's own one-year-forward core P/E since Apr-2021 on the house grid:
//   (price - stakes per share at the last March year-end) / core EPS of the forward year, before the lumpy items in AR FY26
//   note 48 (FY25 variable consideration Rs112 cr, FY26 turnkey price adjustment Rs214 cr and Rs4 cr; one-offs rule, KANSAINER).
//   x the capital-goods set's five-year P/E move, nearest half-turn. Trough rule: no forward year is a loss or below half the
//   highest of the three before it, on core or reported EPS. Bull / bear = upper / lower quartile x the same move (LT).
// ===================== PEER SET ============================================================================================
// BASE = the capital-goods set at the top of BHEL.ctx.js, all six (EIL is not in it): CGPOWER, THERMAX, LT, CUMMINSIND, KPIL,
// TRITURBINE. Chosen before running the numbers: PL Capital covers EIL in its capital-goods universe with BHEL, Thermax, L&T,
// Cummins, Kalpataru and Triveni Turbine (coverage table, 15-Aug-2026). Sensitivities: construction set of NCC.ctx.js (LT, KPIL,
// HGINFRA, AHLUCONT, NCC; NBCC's base) and government-owned consultants/contractors (RITES, IRCON, RVNL, NBCC; NBCC's row).
// REGIME BREAK (1-Dec rule): PSU re-rating from Jul-2023 (RAILTEL / RVNL / NBCC break date). Not a turnaround (core EPS Rs5.2-5.9
// in FY22-24). Published on the rule; post-break window with the set's same-window move = flagged sensitivity row.
// ===========================================================================================================================
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ENGINERSIN', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ENGINERSIN.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'ENGINERSIN', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FROM5 = '2021-09-30', BREAK = '2023-07-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const half = x => Math.round(x * 2) / 2;
const medOf = arr => { const s = [...arr].filter(x => x != null).sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const sd = d => { const [y, m, dd] = d.split('-'); return `${dd ? +dd + '-' : ''}${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), yr = fy => SA.find(a => a.fy === fy), qq = k => SQ.find(x => x.q === k);
const FY26 = C.fy26, Q1 = C.q1fy27, BAL = FY26.balance;
const b = A.labels.length - 1;
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2;
if (A.labels[b] !== 'FY26' || Math.abs(shares - 56.204) > 0.1) throw new Error(`ENGINERSIN: FY26 / shares ${shares}`);

// 1) Business lines must sum to model revenue; the margin build must give the model EBITDA margin
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'], LINES = BL._lines, MB = AS.marginBuild;
const blSum = y => LINES.reduce((s, k) => s + BL[y][k], 0);
YRS.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.003) throw new Error(`ENGINERSIN businessLines ${y} ${blSum(y)} vs ${F.sales[i]}`); });
const segProfit = YRS.map((y, i) => ({ cons: BL[y].cons * MB.consMargin[i] / 100, turn: BL[y].turn * MB.turnMargin[i] / 100 }));
const buildEbitda = YRS.map((y, i) => segProfit[i].cons + segProfit[i].turn - MB.unallocated[i] + F.dep[i]);
YRS.forEach((y, i) => { if (Math.abs(buildEbitda[i] / F.sales[i] * 100 - F.ebitdaMargin[i]) > 0.15) throw new Error(`ENGINERSIN margin build ${y} ${buildEbitda[i] / F.sales[i] * 100} vs ${F.ebitdaMargin[i]}`); });

// 2) Other income build (treasury part = deposits + Numaligarh dividend + share of Ramagundam) and the stakes
const OB = AS.otherIncomeBuild, TRE0 = A.cash[b] + A.investments[b] + AS.otherTreasury.base - (A.borrowings[b] || 0); // borrowings = lease liabilities (Rs17 cr)
const treStart = [TRE0, F.treasury[0], F.treasury[1]];
const oiTreasury = YRS.map((_, i) => F.otherIncome[i] - AS.otherIncome[i]);
YRS.forEach((y, i) => { const bld = OB.deposits[i] + OB.nrlDividend[i] + OB.rfclShare[i]; if (Math.abs(bld - oiTreasury[i]) > 3) throw new Error(`ENGINERSIN other-income build ${y}: ${bld} vs ${oiTreasury[i]}`); });
const stakeInc = YRS.map((_, i) => OB.nrlDividend[i] + OB.rfclShare[i]);
const STK = { nrl: BAL.nrlFairValue, rfcl: BAL.rfclCarrying }, stakeVal = STK.nrl + STK.rfcl, stakePs = stakeVal / shares;
const stakePsAt = d => { const fyEnd = (+d.slice(0, 4)) - (+d.slice(5, 7) >= 4 ? 0 : 1); const a = yr('FY' + String(fyEnd).slice(2)); return a?.stakesPerShare ?? null; };
const ttm = k => M.quarterly[k].slice(-4).reduce((s, x) => s + x, 0);

// 3) EPS by fiscal year: reported (Screener), core before lumpy items (segments.json; forecasts from the model, no lumpy items)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const pl = S.tables['profit-loss'], epsRep = {}, coreX = {}, coreR = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
SA.forEach(a => { if (a.coreEpsBefore != null) { coreX[2000 + +a.fy.slice(2)] = a.coreEpsBefore; coreR[2000 + +a.fy.slice(2)] = a.coreEps; } });
const epsU = F.pat.map(p => p / shares), coreF = epsU.map((e, i) => e - stakeInc[i] / shares);
F.years.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); epsRep[fy] = F.eps[i]; coreX[fy] = coreR[fy] = coreF[i]; });
const trough = E => fy => { const pv = [E[fy - 1], E[fy - 2], E[fy - 3]].filter(v => v != null), pk = pv.length ? Math.max(...pv) : null; return !(E[fy] > 0) || (pk > 0 && E[fy] < 0.5 * pk); };

// 4) Own forward P/E series on the house grid (every 5th weekly close from the start of the series)
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF);
const gridAt = k => weekly.filter((_, i) => i % 5 === k);
const coreSeries = (E, pts) => pts.filter(([d]) => d >= FROM).map(([d, p]) => [d, Math.round((p - stakePsAt(d)) / E[fyOf(d)] * 10) / 10]).filter(x => !trough(E)(fyOf(x[0])));
const plainSeries = pts => pts.filter(([d]) => d >= FROM && !trough(epsRep)(fyOf(d))).map(([d, p]) => [d, Math.round(p / epsRep[fyOf(d)] * 10) / 10]);
const stat = (s, from = FROM, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const FM = forwardMedian('ENGINERSIN', M);
const plain = plainSeries(gridAt(0)), HA = stat(plain);
if (Math.abs(HA.med - FM.median) > 0.01) throw new Error(`ENGINERSIN plain median ${HA.med} vs forwardMedian ${FM.median}`);
const core = coreSeries(coreX, gridAt(0)), coreRep = coreSeries(coreR, gridAt(0)), coreW = coreSeries(coreX, weekly);
const CO = stat(core), COR = stat(coreRep), COW = stat(coreW), COP = stat(core, BREAK), COPRE = stat(core, FROM, '2023-06-30');
const GRIDS = [1, 2, 3, 4].map(k => stat(coreSeries(coreX, gridAt(k))).med);
const troughYears = [...new Set(gridAt(0).filter(([d]) => d >= FROM).map(([d]) => fyOf(d)).filter(fy => trough(coreX)(fy) || trough(epsRep)(fy)))];
const byFY = fy => stat(core.filter(([d]) => fyOf(d) === fy));
const coreSep = sep(coreF), stakeSepPs = (stakeInc[1] + stakeInc[2]) / 2 / shares;
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), coreNow = (price - stakePs) / coreF[1], coreSepNow = (price - stakePs) / coreSep;
const trailEps = ttm('eps'), trailPe = price / trailEps;

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FROM5, BREAK, n0, n1, n2, pc, pc1, rup, half, medOf, sd, SA, SQ, QL, yr, qq, FY26, Q1, BAL, b, price, shares, mcap, sep,
  BL, YRS, LINES, MB, blSum, segProfit, buildEbitda, OB, TRE0, treStart, oiTreasury, stakeInc, STK, stakeVal, stakePs, stakePsAt, ttm, fyOf, epsRep, coreX, coreR, coreF, epsU, weekly, gridAt,
  FM, plain, HA, core, coreRep, coreW, CO, COR, COW, COP, COPRE, GRIDS, troughYears, byFY, coreSep, stakeSepPs, fwdNow, sepNow, coreNow, coreSepNow, trailEps, trailPe, stat };
Object.assign(module.exports, require('./ENGINERSIN.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('TRE0', n0(TRE0), 'stakes', n0(stakeVal), n2(stakePs), 'coreF', coreF.map(n2), 'coreSep', n2(coreSep), 'troughs', troughYears);
  console.log('plain', FM.median, HA, 'core', CO, 'coreRep', COR.med, 'weekly', COW.med, 'post', COP.med, COP.n, 'pre', COPRE.med, 'grids', GRIDS);
  console.log('byFY', [2023, 2024, 2025, 2026, 2027, 2028].map(y => `${y}:${byFY(y).med}`).join(' '), 'now core', n1(coreNow), n1(coreSepNow), 'fwd', n1(fwdNow), n1(sepNow), 'trail', n1(trailPe));
  console.log('dr5', Object.entries(X.dr5).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)}`).join(', '), '\nsector', X.sector.toFixed(2), 'cons', X.sectorCons.toFixed(2), 'psu', X.sectorPsu.toFixed(2), 'post', X.sectorB.toFixed(2));
  console.log('MULT', X.MULT, 'SOTP', JSON.stringify(X.SOTP), '\nPEC', X.PEC, 'ALT', JSON.stringify(X.ALT), '\naltTp', JSON.stringify(X.altTp));
  console.log('tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'bull', SC.bull.tp, 'bear', SC.bear.tp, 'medTp', X.medTp, 'methods', JSON.stringify(V.blend.methods.map(m => [m.key, m.multiple, Math.round(m.value)])));
}
