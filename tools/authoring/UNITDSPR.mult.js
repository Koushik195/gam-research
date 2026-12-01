// UNITDSPR: own one-year-forward P/E and EV/EBITDA since Apr-2021 on a CONSISTENT CORE basis, and the derived target
// multiples (PLAYBOOK §4 and §7c). Done in our own file because the house forwardMedian reads Screener's reported EPS, which
// (a) includes exceptional items (FY23 +Rs176 cr: the slump-sale gain on 32 popular brands) and (b) includes RCB, which is
// now being sold and is valued separately. Basis:
//   dates: every 5th weekly close from Screener's price series (house sampling, as forwardSeries), 1-Apr-2021 to 30-Sep-2026;
//   forward year of a date = the next full April-March year (house rule); forward EPS = EPS before exceptional items;
//   RCB: before the sale agreement (24-Mar-2026) the market price held RCB inside the group, so the multiple is price /
//     (core EPS + RCB EPS), i.e. RCB valued at the same multiple as the core (FY27 RCB EPS taken at FY26's as if held);
//     from 24-Mar-2026 the price holds RCB as cash to come, so the multiple is (price - net RCB proceeds per share) / core EPS;
//   core EPS FY23-FY26 from company.json coreEps (AR FY24, AR FY26); FY27E-FY28E = our forecasts (no exceptional, no RCB);
//   trough years = forward EPS a loss or below half the highest EPS of the previous three years (none).
// EV/EBITDA (cross-check): EV = price x 72.735 cr shares - net cash at the latest March public by then (from 15-May) [- net
//   RCB proceeds after 24-Mar-2026] over next full year's EBITDA (group as reported before the deal, core after).
// Factor: names outside the FMCG set take the median of all eleven (PLAYBOOK §7c, 1-Dec-2026): P/E -28.3%, EV/EBITDA -27.9%.
// The natural alcobev set excluding United Spirits is UBL and RADICO only (two names, below three): thin-peer-set rule.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const rd = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const M = rd('data/models/UNITDSPR.json'), S = rd('data/raw/UNITDSPR/screener.json');
const C = rd('data/raw/UNITDSPR/research/company.json'), AS = rd('data/raw/UNITDSPR/research/assumptions.json');
const F = M.forecast.F, ASOF = '2026-09-30', FROM = '2021-04-01', DEAL = '2026-03-24';
const FACTOR = { pe: -28.3, ev: -27.9, alcoPe: -11.2, alcoEv: -12.6, alco3Pe: -14.4, alco3Ev: -12.8, ownScrPe: -14.4, ownScrEv: -12.8 };
const SHARES = AS.rcb.shares, EXC_TAX = 25.17;
const R = AS.rcb, rcbTax = (R.consideration - R.costOfInvestment - R.capitalLossesUsed) * R.ltcgRatePct / 100;
const RCB_NET = R.consideration - rcbTax, RCB_PS = RCB_NET / SHARES;
const half = x => Math.round(x * 2) / 2;
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; }; // house median = s[floor(n/2)]
const stat = a => ({ med: pctl(a, 0.5), p25: pctl(a, 0.25), p75: pctl(a, 0.75), min: Math.min(...a), max: Math.max(...a), n: a.length });
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; };
const y2 = fy => 2000 + +String(fy).replace(/\D/g, '').slice(0, 2);

// ---- EPS bases by fiscal year (number = FY end year)
const core = {}, group = {}, rcbEps = {}, coreRep = {}, groupRep = {}, coreUnd = {};
for (const r of C.coreEps.rows) {
  const y = y2(r.fy);
  if (r.approx) { group[y] = core[y] = r.patBei / SHARES; groupRep[y] = coreRep[y] = r.patReported / SHARES; rcbEps[y] = 0; continue; }
  const excAT = r.exceptional * (1 - EXC_TAX / 100);
  core[y] = (r.patReported - excAT - r.rcbPat) / SHARES; rcbEps[y] = r.rcbPat / SHARES; group[y] = core[y] + rcbEps[y];
  coreRep[y] = (r.patReported - r.rcbPat) / SHARES; groupRep[y] = r.patReported / SHARES;
}
const OO = C.coreEps.oneOffs.FY26, oneOffAT = (OO.taxRefundInterest - OO.litigationInterest - OO.indirectTaxItem - OO.rcbDealFees) * (1 - EXC_TAX / 100) / SHARES;
Object.assign(coreUnd, core); coreUnd[2026] = core[2026] - oneOffAT; // FY26 also before company-flagged one-offs (sensitivity)
F.years.forEach((y, i) => { const fy = y2(y); core[fy] = coreRep[fy] = coreUnd[fy] = F.eps[i]; rcbEps[fy] = rcbEps[2026]; group[fy] = groupRep[fy] = F.eps[i] + rcbEps[2026]; });
const trough = (by, fy) => { const prev = [by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[fy] > 0) || (pk > 0 && by[fy] < 0.5 * pk); };

// ---- prices
const PXF = S.charts.price.Price.filter(([d]) => d <= ASOF);
const px5 = PXF.filter((_, i) => i % 5 === 0).filter(([d]) => d >= FROM);
const PX = PXF.slice(); if (PX.at(-1)[0] < ASOF) PX.push([ASOF, M.price.last]);
const pxAll = PX.filter(([d]) => d >= FROM);
const peAt = ([d, p], o = {}) => { const fy = fyOf(d), c = (o.core || core)[fy], g = (o.group || group)[fy];
  if (o.deductAlways) return (p - RCB_PS) / c;
  return d < DEAL ? p / g : (p - RCB_PS) / c; };
const series = (pts, o = {}) => pts.filter(([d]) => !trough(o.core || core, fyOf(d))).map(([d, p]) => [d, Math.round(peAt([d, p], o) * 10) / 10]);
const sBase = series(px5), sAll = series(pxAll), sRep = series(px5, { core: coreRep, group: groupRep }), sDed = series(px5, { deductAlways: true }), sUnd = series(px5, { core: coreUnd, group: { ...group, 2026: coreUnd[2026] + rcbEps[2026] } });
const sPost24 = sBase.filter(([d]) => d >= '2024-04-01'), s12m = series(pxAll.filter(([d]) => d >= '2025-10-01'));
const HB = stat(sBase.map(x => x[1])), HALL = stat(sAll.map(x => x[1])), HREP = stat(sRep.map(x => x[1])), HDED = stat(sDed.map(x => x[1])), HUND = stat(sUnd.map(x => x[1]));
const HP24 = stat(sPost24.map(x => x[1])), H12 = stat(s12m.map(x => x[1]));
const troughYears = [2023, 2024, 2025, 2026, 2027, 2028].filter(fy => trough(core, fy));
const byFy = {}; sBase.forEach(([d, x]) => (byFy[fyOf(d)] ||= []).push(x));
const FWDFY = Object.keys(byFy).sort().map(fy => ({ fy: `FY${String(fy).slice(2)}${+fy > 2026 ? 'E' : ''}`, med: pctl(byFy[fy], 0.5), n: byFy[fy].length, core: core[fy], group: group[fy] }));

// ---- EV/EBITDA (forward)
const NC = C.netCashHistory, GE = C.groupEbitda;
const ncAt = d => { let v = null; for (const y of Object.keys(NC).filter(k => /^\d+$/.test(k)).map(Number).sort()) if (`${y}-05-15` <= d) v = NC[y]; return v; };
const ebitdaG = {}, ebitdaC = {};
for (const [k, v] of Object.entries(GE)) if (/^FY/.test(k)) ebitdaG[y2(k)] = v;
F.years.forEach((y, i) => { ebitdaC[y2(y)] = F.ebitda[i]; ebitdaG[y2(y)] = F.ebitda[i] + C.rcbEbitda.FY26; });
const evAt = ([d, p]) => { const fy = fyOf(d), nc = ncAt(d); if (nc == null) return null;
  return d < DEAL ? (p * SHARES - nc) / ebitdaG[fy] : (p * SHARES - nc - RCB_NET) / ebitdaC[fy]; };
const evS = px5.map(([d, p]) => [d, evAt([d, p])]).filter(x => x[1] != null).map(([d, x]) => [d, Math.round(x * 10) / 10]);
const HEV = stat(evS.map(x => x[1]));
const scrEv = (S.charts.evEbitda['EV Multiple'] || []).filter(([d, x]) => d >= FROM && d <= ASOF && x > 0), HEVS = stat(scrEv.map(x => x[1]));

// ---- derived multiples
const k = f => 1 + f / 100;
const MULT = {
  pe: { base: half(HB.med * k(FACTOR.pe)), bull: half(HB.p75 * k(FACTOR.pe)), bear: half(HB.p25 * k(FACTOR.pe)) },
  ev: { base: half(HEV.med * k(FACTOR.ev)), bull: half(HEV.p75 * k(FACTOR.ev)), bear: half(HEV.p25 * k(FACTOR.ev)) },
};
const SENS = { alco: half(HB.med * k(FACTOR.alcoPe)), alco3: half(HB.med * k(FACTOR.alco3Pe)), own: half(HB.med * k(FACTOR.ownScrPe)), mid: half(HB.med * k((FACTOR.pe + FACTOR.ownScrPe) / 2)), noFactor: half(HB.med),
  reported: half(HREP.med * k(FACTOR.pe)), deductAlways: half(HDED.med * k(FACTOR.pe)), allWeeks: half(HALL.med * k(FACTOR.pe)), underlying: half(HUND.med * k(FACTOR.pe)), post24: half(HP24.med * k(FACTOR.pe)), last12m: half(H12.med * k(FACTOR.pe)) };
const chart = sAll.filter((_, i, a) => i % 2 === 0 || i === a.length - 1);
module.exports = { FACTOR, SHARES, RCB_NET, RCB_PS, rcbTax, core, group, rcbEps, coreRep, groupRep, coreUnd, oneOffAT, HB, HALL, HREP, HDED, HUND, HP24, H12, HEV, HEVS, MULT, SENS, troughYears, FWDFY, sBase, sAll, chart, evS, ebitdaG, ebitdaC, trough, fyOf, DEAL, FROM, ASOF, half, pctl, stat };

if (require.main === module) {
  const r2 = o => Object.fromEntries(Object.entries(o).map(([a, b]) => [a, Math.round(b * 100) / 100]));
  console.log('RCB tax', rcbTax.toFixed(0), 'net', RCB_NET.toFixed(0), 'per share', RCB_PS.toFixed(1));
  console.log('core', JSON.stringify(r2(core)), '\ngroup', JSON.stringify(r2(group)), '\nrep', JSON.stringify(r2(coreRep)), 'oneOffAT/sh', oneOffAT.toFixed(2));
  console.log('HB', JSON.stringify(HB), '\nall', HALL.med, 'rep', HREP.med, 'deduct', HDED.med, 'und', HUND.med, 'post24', HP24.med, '12m', H12.med, 'troughs', troughYears);
  console.log('by fwd FY', FWDFY.map(f => `${f.fy} ${f.med}x n${f.n}`).join(', '));
  console.log('EV', JSON.stringify(HEV), 'scr', HEVS.med, 'MULT', JSON.stringify(MULT), '\nSENS', JSON.stringify(SENS));
  console.log('last pts', sBase.slice(-6).map(x => x.join(':')).join(' '), '| now', peAt([ASOF, M.price.last]).toFixed(1));
}
