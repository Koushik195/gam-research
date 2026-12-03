// AWL Agri Business (AWL) initiation: shared context, part 1 (part 2 = AWL.ctx2.js, which re-exports this). Loads the research
// JSONs and the built model and computes, once: the volume build (edible oils and industry essentials: volume x revenue per
// tonne x EBITDA per tonne) and its check against the model's segments; the other-income build; opening net debt including
// trade credits; and the one-year-forward EV/EBITDA and P/E history since 1-Apr-2023 (recent listing: 8-Feb-2022; the
// listing-rally months are skipped) on every weekly close plus the 30-Sep-2026 close. EV = price x 129.97 cr shares + net
// debt (borrowings, leases, trade credits less cash, deposits, liquid funds and joint ventures at book) from the last
// balance sheet published before each date (new year-end used from 1-May). Forward EBITDA is the company's operational
// EBITDA (hedge result regrouped). As of 30-Sep-2026 (Q1FY27 basis); data after the as-of date is never read.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'AWL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'AWL.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'AWL', 'screener.json'), 'utf8')); // unpatched; cut at ASOF below
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = D.peers.from;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const pc2 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(2)}%`;
const rup = s => String(s ?? '').replace(/Rs ?(?=[0-9])/g, '₹');
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { if (!d) return 'undated'; const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const pctl = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; }; // house median (forwardMedian)
const statOf = arr => ({ med: pctl(arr, 0.5), p25: pctl(arr, 0.25), p75: pctl(arr, 0.75), min: Math.min(...arr), max: Math.max(...arr), n: arr.length });
const SRC = 'AWL Agri Business annual reports, results presentations and call transcripts; Screener.in; GAM Research';
const b = A.labels.length - 1; // FY26 index
const SA = SG.annual, SQ = SG.quarterly, FY26 = C.fy26, FY25 = C.fy25, Q1 = C.q1fy27, NDR = C.netDebt.rows;
const YRS = F.years, sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const price = M.price.last, SHARES = F.shares, SH = C.shares.issuedCr, mcap = price * SHARES;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; };
if (price !== 177.68 || M.price.lastDate !== ASOF) throw new Error(`AWL: price ${price} on ${M.price.lastDate}, expected the ₹177.68 NSE close on ${ASOF}`);

// ---------------------------------------------------------------- 1) Volume build -> segment revenue growth and margin; model check
const SEGS = AS.segments, SK = SEGS.map(s => s.key), SEGF = F.seg, SNAME = { eo: 'Edible oils', food: 'Food & FMCG', ie: 'Industry essentials' };
const fy26 = SA.find(a => a.fy === 'FY26'), fy25 = SA.find(a => a.fy === 'FY25'), fy24 = SA.find(a => a.fy === 'FY24'), fy23 = SA.find(a => a.fy === 'FY23'), fy22 = SA.find(a => a.fy === 'FY22');
const VB = AS.volumeBuild;
function buildSeg(key) { // volume (mn t), revenue per tonne (₹), revenue and EBITDA (₹ cr) for FY27-29E
  const v = VB[key], base = SEGS.find(s => s.key === key).base; let vol = v.baseVol, pr = base / v.baseVol * 10;
  return YRS.map((_, i) => { const rev0 = vol * pr / 10; vol *= 1 + v.volGrowth[i] / 100; pr *= 1 + v.priceGrowth[i] / 100; const rev = vol * pr / 10, e = vol * v.ebitdaPerT[i] / 10; return { vol, pr, rev, e, growth: (rev / rev0 - 1) * 100, margin: e / rev * 100 }; });
}
const BUILD = { eo: buildSeg('eo'), ie: buildSeg('ie') };
const segShare = (k, i) => SEGF[k].revenue[i] / F.sales[i] * 100, segMargin = (k, i) => SEGF[k].adjEbitda[i] / SEGF[k].revenue[i] * 100;
const segEbitdaShare = (k, i) => SEGF[k].adjEbitda[i] / SK.reduce((t, x) => t + SEGF[x].adjEbitda[i], 0) * 100;
const foodPerT = fy26.foodEbitda / fy26.foodVol / 100; // ₹ a kg ≈ ₹000 a tonne ÷ 10
if (!process.env.TP_NOCHECK) {
  YRS.forEach((y, i) => {
    const r = SK.reduce((t, k) => t + SEGF[k].revenue[i], 0), e = SK.reduce((t, k) => t + SEGF[k].adjEbitda[i], 0) - AS.unallocated[i];
    if (Math.abs(r / F.sales[i] - 1) > 0.002 || Math.abs(e / F.ebitda[i] - 1) > 0.002) throw new Error(`AWL segment build ${y}: ${n0(r)}/${n0(e)} vs model ${n0(F.sales[i])}/${n0(F.ebitda[i])}`);
    for (const k of ['eo', 'ie']) if (Math.abs(BUILD[k][i].rev / SEGF[k].revenue[i] - 1) > 0.001 || Math.abs(BUILD[k][i].e / SEGF[k].adjEbitda[i] - 1) > 0.002) throw new Error(`AWL volume build ${k} ${y}: ${n0(BUILD[k][i].rev)}/${n0(BUILD[k][i].e)} vs model ${n0(SEGF[k].revenue[i])}/${n0(SEGF[k].adjEbitda[i])}; run node tools/authoring/AWL.mult.js`);
  });
  if (Math.abs(fy26.totRev - A.sales[b]) > 1 || Math.abs(fy26.segEbitda - A.ebitda[b]) > 1) throw new Error(`AWL FY26 segment data do not tie to revenue/EBITDA (${fy26.totRev}/${fy26.segEbitda} vs ${A.sales[b]}/${A.ebitda[b]})`);
  SEGS.forEach(s => { if (Math.abs(s.base - fy26[s.hist.revenue]) > 0.01) throw new Error(`AWL segment base ${s.key} != segments.json FY26`); });
}

// ---------------------------------------------------------------- 2) Other income = sourced parts; opening net debt incl. trade credits
const OIB = AS.otherIncomeBuild, oiSum = i => Object.values(OIB).reduce((t, a) => t + a[i], 0);
const netCash26 = (A.cash[b] || 0) + (A.investments[b] || 0) + AS.otherTreasury.base - A.borrowings[b];
const nd26 = NDR.find(r => r.at === 'Mar-26');
if (Math.abs(netCash26 + nd26.netDebt) > 3) throw new Error(`AWL opening net cash ${n0(netCash26)} != -${nd26.netDebt}`);
YRS.forEach((y, i) => { if (Math.abs(oiSum(i) - AS.otherIncome[i]) > 0.5 || Math.abs(AS.otherIncome[i] - F.otherIncome[i]) > 1) throw new Error(`AWL other-income build ${y}: ${oiSum(i)} vs ${AS.otherIncome[i]} vs ${F.otherIncome[i]}`); });
const OIN = C.otherIncomeNote, oi26 = OIN.fy26, oi25 = OIN.fy25;
const oiRecurring26 = oi26.depositInterest + oi26.customerInterest + oi26.otherInterest + oi26.fvtplGains + oi26.misc, oiOneOff26 = oi26.leaseTermination + oi26.ppeSale + oi26.writeBacks;
const oiRecurring25 = oi25.depositInterest + oi25.customerInterest + oi25.otherInterest + oi25.fvtplGains + oi25.misc;
const QX = OIN.quarterlyExDerivative, ttmOi = QX.Q2FY26 + QX.Q3FY26 + QX.Q4FY26 + QX.Q1FY27, ttmJv = FY26.jvShare - OIN.jvShareQuarterly.Q1FY26 + OIN.jvShareQuarterly.Q1FY27;
const netDebtSep28 = -(F.treasury[1] + F.treasury[2]) / 2;

// ---------------------------------------------------------------- 3) Forward EV/EBITDA and P/E since 1-Apr-2023 (every weekly close + the as-of close)
const ebOp = { 2020: 1310, 2021: 1325, 2022: 1736, 2023: 1661, 2024: 1135, 2025: fy25.opEbitda, 2026: fy26.opEbitda }, ebRep = { ...ebOp, 2023: 962, 2026: fy26.reportedEbitda };
const epsBase = {}, epsRep = {};
C.eps.rows.forEach(r => { const y = 2000 + +r.fy.slice(2); epsBase[y] = r.before; epsRep[y] = r.reported; });
YRS.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); ebOp[fy] = ebRep[fy] = F.ebitda[i]; epsBase[fy] = epsRep[fy] = F.eps[i]; });
const ND = Object.fromEntries(NDR.map(r => [2000 + +r.at.slice(-2), r.netDebt])), ndFirst = Math.min(...Object.keys(ND).map(Number));
const ndAt = d => { const t = new Date(d), y = t.getMonth() >= 4 ? t.getFullYear() : t.getFullYear() - 1; return ND[Math.max(y, ndFirst)]; }; // new balance sheet from 1-May
const trough = (by, fy) => { const prev = [by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[fy] > 0) || (pk > 0 && by[fy] < 0.5 * pk); };
const pk3 = (by, fy) => Math.max(...[by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null));
const PX = S.charts.price.Price.filter(([d]) => d <= ASOF); if (PX.at(-1)[0] < ASOF) PX.push([ASOF, price]);
const evSeries = (by, from, pts = PX) => pts.filter(([d]) => d >= from && !trough(by, fyOf(d))).map(([d, p]) => [d, Math.round((p * SH + ndAt(d)) / by[fyOf(d)] * 10) / 10]);
const peSeries = (by, from, drop = true, pts = PX) => pts.filter(([d]) => d >= from && (!drop || !trough(by, fyOf(d)))).map(([d, p]) => [d, Math.round(p / by[fyOf(d)] * 10) / 10]);
const sEv = evSeries(ebOp, FROM), sEvRep = evSeries(ebRep, FROM), sEv5 = evSeries(ebOp, FROM, PX.filter((_, i) => i % 5 === 0)), sPe = peSeries(epsBase, FROM), sPeRep = peSeries(epsRep, FROM);
const HB = statOf(sEv.map(x => x[1])), HR = statOf(sEvRep.map(x => x[1])), H5 = statOf(sEv5.map(x => x[1])), HP = statOf(sPe.map(x => x[1])), HPR = statOf(sPeRep.map(x => x[1]));
const FYS = [2024, 2025, 2026, 2027, 2028];
const troughRows = FYS.map(fy => ({ fy: `FY${String(fy).slice(2)}${fy > 2026 ? 'E' : ''}`, eb: ebOp[fy], ebRatio: ebOp[fy] / pk3(ebOp, fy), eps: epsBase[fy], epsRatio: epsBase[fy] / pk3(epsBase, fy), inWindow: fy >= fyOf(FROM) }));
const troughEb = FYS.filter(fy => trough(ebOp, fy)), troughEps = FYS.filter(fy => trough(epsBase, fy));
const byFwd = {}; sEv.forEach(([d, x]) => (byFwd[fyOf(d)] ||= []).push(x));
const FWDFY = Object.keys(byFwd).sort().map(fy => ({ fy: `FY${String(fy).slice(2)}${+fy > 2026 ? 'E' : ''}`, med: pctl(byFwd[fy], 0.5), n: byFwd[fy].length, eb: ebOp[fy] }));
const evNow = mcap - netCash26, evFY27 = evNow / F.ebitda[0], evFY28 = evNow / F.ebitda[1], evSep28 = evNow / sep(F.ebitda), evFY26 = evNow / fy26.opEbitda;
const peFY27 = price / F.eps[0], peFY28 = price / F.eps[1], peSep28 = price / sep(F.eps), peFY26 = price / epsBase[2026];
const fwdNowVsMed = (evFY28 / HB.med - 1) * 100;
const ttmEbitda = M.quarterly.ebitda.slice(-4).reduce((s, x) => s + x, 0), evTtm = evNow / ttmEbitda;

module.exports = { fs, path, ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, n0, n1, n2, pc, pc1, pc2, rup, half, cagr, shortDate, medI, pctl, statOf, SRC, b, SA, SQ, FY26, FY25, Q1, NDR, YRS, sep, price, SHARES, SH, mcap, BM, mv, fyOf,
  SEGS, SK, SEGF, SNAME, fy26, fy25, fy24, fy23, fy22, VB, BUILD, buildSeg, segShare, segMargin, segEbitdaShare, foodPerT, OIB, netCash26, nd26, OIN, oi26, oi25, oiRecurring26, oiRecurring25, oiOneOff26, ttmOi, ttmJv, netDebtSep28,
  ebOp, ebRep, epsBase, epsRep, ND, ndAt, trough, pk3, PX, evSeries, peSeries, sEv, sEvRep, sPe, HB, HR, H5, HP, HPR, troughRows, troughEb, troughEps, FWDFY, evNow, evFY26, evFY27, evFY28, evSep28, peFY26, peFY27, peFY28, peSep28, fwdNowVsMed, ttmEbitda, evTtm };
