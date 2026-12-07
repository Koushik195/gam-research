// Balrampur Chini Mills (BALRAMCHIN) initiation: shared context, part 1 (part 2 = BALRAMCHIN.ctx2.js, which re-exports this).
// Loads the research JSONs and the built model and computes, once: (1) the operating build (sugar: cane, recovery, sugar sold,
// realisation and cane cost per kg; distillery: litres x realisation x EBITDA per litre; PLA: tonnes x price x margin;
// eliminations) and its check against the model's segments; (2) the other-income build and finance cost on the modelled
// debt path; (3) the one-year-forward EV/EBITDA and P/E history since 1-Apr-2021 on every weekly close plus the 30-Sep-2026
// close. EV = price x shares + net debt (Screener borrowings less cash and investments, Auxilo at book) from the last
// published March balance sheet (new year-end used from 1-May; the ₹450 cr issue cash and 21.127 cr shares from 3-Jun-2026).
// Forward EBITDA = the next full year's (actuals to FY26, GAM FY27E-28E). As of 30-Sep-2026; later data is never read.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BALRAMCHIN', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BALRAMCHIN.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'BALRAMCHIN', 'screener.json'), 'utf8')); // unpatched; cut at ASOF below
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const pc2 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(2)}%`;
const rup = s => String(s ?? '').replace(/Rs\.? ?(?=[0-9])/g, '₹');
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { if (!d) return 'undated'; const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const pctl = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; }; // house median (forwardMedian)
const statOf = arr => ({ med: pctl(arr, 0.5), p25: pctl(arr, 0.25), p75: pctl(arr, 0.75), min: Math.min(...arr), max: Math.max(...arr), n: arr.length });
const SRC = 'Balrampur Chini Mills annual reports, results presentations and call transcripts; Screener.in; GAM Research';
const b = A.labels.length - 1; // FY26 index
const SA = SG.annual, SQ = SG.quarterly, FY26 = C.fy26, FY25 = C.fy25, Q1 = C.q1fy27, KP = C.kpis.rows;
const YRS = F.years, sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const price = M.price.last, SHARES = F.shares, mcap = price * SHARES;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; };
if (price !== 662.85 || M.price.lastDate !== ASOF) throw new Error(`BALRAMCHIN: price ${price} on ${M.price.lastDate}, expected the ₹662.85 NSE close on ${ASOF}`);
const fy26 = SA.find(a => a.fy === 'FY26'), fy25 = SA.find(a => a.fy === 'FY25');

// ---------------------------------------------------------------- 1) Operating build -> segment revenue and EBITDA; model check
const BS = AS.build.sugar, BD = AS.build.distillery, BP = AS.build.pla;
const PLA = YRS.map((_, i) => { const own = BP.tonnes[i] * BP.price[i] / 1e7, rev = own + BP.tradedRev[i]; const e = BP.ebitda[i] != null ? BP.ebitda[i] : rev * BP.marginPct[i] / 100; return { t: BP.tonnes[i], own, rev, e, util: BP.tonnes[i] / C.pla.capacityTpa * 100, sugar: BP.tonnes[i] * BP.sugarPerT / 1e4 }; }); // sugar in lac qtl
const SUG = YRS.map((_, i) => {
  const net = BS.grossRec[i] - BS.sacrificePct[i], prod = BS.crush[i] * net / 100, vol = BS.externalSales[i] + PLA[i].sugar;
  const cost = BS.caneW[i] / BS.grossRec[i] + BS.k[i], perKg = BS.realisation[i] - cost;
  const rev = vol * BS.realisation[i] + BS.bypPerQtl * BS.crush[i] + BS.interSegDist[i];
  return { net, prod, vol, ext: BS.externalSales[i], cost, perKg, rev, e: vol * perKg, plaTransfer: PLA[i].sugar * BS.realisation[i] };
});
const DIS = YRS.map((_, i) => { const rev = BD.volume[i] * (BD.realisation[i] + BD.otherPerBl), e = BD.volume[i] * BD.ebitdaPerBl[i]; return { vol: BD.volume[i], rev, e, perBl: BD.ebitdaPerBl[i] }; });
const ELIM = YRS.map((_, i) => ({ rev: -(BS.interSegDist[i] + SUG[i].plaTransfer + 7) }));
const BUILD = { sugar: SUG, dist: DIS, pla: PLA, elim: ELIM };
const perKg26 = fy26.sugarEbitdaM / fy26.sugarSales, perKg25 = fy25.sugarEbitdaM / fy25.sugarSales; // EBITDA per kg incl. Others
let inv = C.workingCapital.sugarStock.find(r => r[0] === 'Mar-26')[1]; const INV = SUG.map(s => (inv += s.prod - s.vol)); // closing sugar stock (lac qtl)
const SEGS = AS.segments, SK = SEGS.map(s => s.key), SEGF = F.seg;
const SNAME = { sugar: 'Sugar (incl. co-gen)', dist: 'Distillery', pla: 'PLA', elim: 'Eliminations' };
if (!process.env.TP_NOCHECK) {
  YRS.forEach((y, i) => {
    for (const kk of SK) {
      const B = BUILD[kk][i], r = SEGF[kk].revenue[i], e = SEGF[kk].adjEbitda[i];
      if (Math.abs(B.rev - r) > Math.max(1, Math.abs(r) * 0.001) || (kk !== 'elim' && Math.abs(B.e - e) > Math.max(1, Math.abs(e) * 0.002))) throw new Error(`BALRAMCHIN build ${kk} ${y}: ${n0(B.rev)}/${n0(B.e || 0)} vs model ${n0(r)}/${n0(e)}; run node tools/authoring/BALRAMCHIN.mult.js`);
    }
    const r = SK.reduce((t, kk) => t + SEGF[kk].revenue[i], 0), e = SK.reduce((t, kk) => t + SEGF[kk].adjEbitda[i], 0) - AS.unallocated[i];
    if (Math.abs(r / F.sales[i] - 1) > 0.002 || Math.abs(e / F.ebitda[i] - 1) > 0.002) throw new Error(`BALRAMCHIN segment sum ${y}: ${n0(r)}/${n0(e)} vs ${n0(F.sales[i])}/${n0(F.ebitda[i])}`);
  });
  if (Math.abs(fy26.sugarRevM + fy26.distRev + fy26.plaRev + fy26.elim - A.sales[b]) > 1.5 || Math.abs(fy26.segEbitda - fy26.unalloc - A.ebitda[b]) > 1) throw new Error('BALRAMCHIN FY26 segment data do not tie to Screener revenue/EBITDA');
  SEGS.forEach(s => { if (Math.abs(s.base - fy26[s.hist.revenue]) > 0.01) throw new Error(`BALRAMCHIN segment base ${s.key} != segments.json FY26`); });
}

// ---------------------------------------------------------------- 2) Other income = sourced parts; finance cost on the debt path
const OIB = AS.otherIncomeBuild, oiSum = i => Object.values(OIB).reduce((t, a) => t + a[i], 0);
YRS.forEach((y, i) => { if (Math.abs(oiSum(i) - AS.otherIncome[i]) > 0.5 || Math.abs(AS.otherIncome[i] - F.otherIncome[i]) > 1) throw new Error(`BALRAMCHIN other-income build ${y}: ${oiSum(i)} vs ${AS.otherIncome[i]} vs ${F.otherIncome[i]}`); });
const DEBT = { pla: [1650, 1650, 1485], tl: [8.5, 0, 0], pla0: C.debt.mar26.plaTermLoans, tl0: C.debt.mar26.existingTermLoans, rWc: 4.2, rPlaGross: 6.5, subvention: 5, plaMonthsPostCod: [3, 12, 12], other: 2 };
const netDebt0 = -((A.cash[b] || 0) + (A.investments[b] || 0) + AS.otherTreasury.base - A.borrowings[b]); // ₹2,248 cr
function interestOn(treasury) { // treasury = engine year-end net cash path (negative = net debt)
  let prevWc = netDebt0 - DEBT.pla0 - DEBT.tl0;
  return YRS.map((_, i) => {
    const wc = -treasury[i] - DEBT.pla[i] - DEBT.tl[i], wcInt = DEBT.rWc / 100 * (prevWc + wc) / 2; prevWc = wc;
    const plaAvg = (i ? DEBT.pla[i - 1] : 1590) * 0.5 + DEBT.pla[i] * 0.5, plaInt = plaAvg * (DEBT.rPlaGross - DEBT.subvention) / 100 * DEBT.plaMonthsPostCod[i] / 12;
    const tlInt = ((i ? DEBT.tl[i - 1] : DEBT.tl0) + DEBT.tl[i]) / 2 * DEBT.rPlaGross / 100;
    return { wc, wcInt, plaInt, tlInt, other: DEBT.other, total: wcInt + plaInt + tlInt + DEBT.other };
  });
}
const INT = interestOn(F.treasury);
if (!process.env.TP_NOCHECK) YRS.forEach((y, i) => { if (Math.abs(INT[i].total - AS.interest[i]) > 1.5) throw new Error(`BALRAMCHIN interest ${y}: build ${INT[i].total.toFixed(1)} vs assumptions ${AS.interest[i]}; run node tools/authoring/BALRAMCHIN.mult.js`); });
const netDebtSep28 = -(F.treasury[1] + F.treasury[2]) / 2;

// ---------------------------------------------------------------- 3) Forward EV/EBITDA and P/E since 1-Apr-2021 (every weekly close + the as-of close)
const ebH = { 2020: 682, 2021: 714, 2022: 707, 2023: 522, 2024: 786, 2025: 711, 2026: 747 }; // Screener consolidated operating profit
const epsBase = {}, epsRep = {};
C.eps.rows.forEach(r => { const y = 2000 + +r.fy.slice(2); epsBase[y] = r.before; epsRep[y] = r.reported; });
YRS.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); ebH[fy] = F.ebitda[i]; epsBase[fy] = epsRep[fy] = F.eps[i]; });
const ND = Object.fromEntries(C.debt.rows.map(r => [2000 + +r.at.slice(-2), r])), ISSUE = '2026-06-03';
const yAt = d => { const t = new Date(d); return t.getMonth() >= 4 ? t.getFullYear() : t.getFullYear() - 1; };
const ndAt = d => (d >= ISSUE ? ND[2026].netDebt - AS.otherTreasury.base : ND[yAt(d)].netDebt), shAt = d => (d >= ISSUE ? C.shares.postIssueCr : ND[yAt(d)].shares);
const trough = (by, fy) => { const prev = [by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[fy] > 0) || (pk > 0 && by[fy] < 0.5 * pk); };
const pk3 = (by, fy) => Math.max(...[by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null));
const PX = S.charts.price.Price.filter(([d]) => d <= ASOF); if (PX.at(-1)[0] < ASOF) PX.push([ASOF, price]);
const evSeries = (from, pts = PX) => pts.filter(([d]) => d >= from && !trough(ebH, fyOf(d))).map(([d, p]) => [d, Math.round((p * shAt(d) + ndAt(d)) / ebH[fyOf(d)] * 10) / 10]);
const peSeries = (by, from, pts = PX) => pts.filter(([d]) => d >= from && !trough(by, fyOf(d))).map(([d, p]) => [d, Math.round(p / by[fyOf(d)] * 10) / 10]);
const sEv = evSeries(FROM), sEv5 = evSeries(FROM, PX.filter((_, i) => i % 5 === 0)), sPe = peSeries(epsBase, FROM), sPeRep = peSeries(epsRep, FROM);
const HB = statOf(sEv.map(x => x[1])), H5 = statOf(sEv5.map(x => x[1])), HP = statOf(sPe.map(x => x[1])), HPR = statOf(sPeRep.map(x => x[1]));
const FYS = [2022, 2023, 2024, 2025, 2026, 2027, 2028];
const troughRows = FYS.map(fy => ({ fy: `FY${String(fy).slice(2)}${fy > 2026 ? 'E' : ''}`, eb: ebH[fy], ebRatio: ebH[fy] / pk3(ebH, fy), eps: epsBase[fy], epsRatio: epsBase[fy] / pk3(epsBase, fy), epsRep: epsRep[fy], epsRepRatio: epsRep[fy] / pk3(epsRep, fy) }));
const troughEb = FYS.filter(fy => trough(ebH, fy)), troughEps = FYS.filter(fy => trough(epsBase, fy)), troughEpsRep = FYS.filter(fy => trough(epsRep, fy));
const byFwd = {}; sEv.forEach(([d, x]) => (byFwd[fyOf(d)] ||= []).push(x));
const FWDFY = Object.keys(byFwd).sort().map(fy => ({ fy: `FY${String(fy).slice(2)}${+fy > 2026 ? 'E' : ''}`, med: pctl(byFwd[fy], 0.5), n: byFwd[fy].length, eb: ebH[fy] }));
const evNow = mcap + netDebt0, evFY27 = evNow / F.ebitda[0], evFY28 = evNow / F.ebitda[1], evSep28 = evNow / sep(F.ebitda), evFY26 = evNow / A.ebitda[b];
const peFY27 = price / F.eps[0], peFY28 = price / F.eps[1], peSep28 = price / sep(F.eps), peFY26 = price / (FY26.pat / SHARES);
const fwdNowVsMed = (sEv.at(-1)[1] / HB.med - 1) * 100;

module.exports = { fs, path, ROOT, RD, C, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, n0, n1, n2, pc, pc1, pc2, rup, half, cagr, shortDate, medI, pctl, statOf, SRC, b, SA, SQ, FY26, FY25, Q1, KP, YRS, sep, price, SHARES, mcap, BM, mv, fyOf,
  fy26, fy25, perKg26, perKg25, BS, BD, BP, SUG, DIS, PLA, ELIM, BUILD, INV, SEGS, SK, SEGF, SNAME, OIB, DEBT, netDebt0, interestOn, INT, netDebtSep28,
  ebH, epsBase, epsRep, ND, ndAt, shAt, trough, pk3, PX, evSeries, peSeries, sEv, sEv5, sPe, sPeRep, HB, H5, HP, HPR, troughRows, troughEb, troughEps, troughEpsRep, FWDFY, evNow, evFY26, evFY27, evFY28, evSep28, peFY26, peFY27, peFY28, peSep28, fwdNowVsMed };
