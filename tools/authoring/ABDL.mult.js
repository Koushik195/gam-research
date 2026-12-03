// ABDL: own one-year-forward P/E and EV/EBITDA history, the derived target multiples and the sensitivity set
// (PLAYBOOK §4 and §7c: recent listing + turnaround; natural three-name alcobev set; same-window factor).
//   Window: from 1-Nov-2024, the first weekly close after the Q2FY25 results (29-Oct-2024). ABD listed on 2-Jul-2024; the
//        four post-listing months are skipped (IPO price discovery: issue Rs281, first close Rs344, Rs300 by late October),
//        and Q2FY25 was the first quarter on the post-IPO balance sheet: profit Rs48 cr against Rs11 cr in Q1FY25 and
//        ~Rs2 cr a YEAR in FY22-FY24, i.e. the break to sustained profits (Rs57 cr, Rs79 cr, Rs56 cr, Rs63 cr... since).
//        It is also where Screener's positive trailing P/E series begins. Other starts are sensitivity rows.
//   P/E: every weekly close from the window start to 30-Sep-2026 (plus the 30-Sep close): price / the next full
//        April-March year's EPS. Nov-2024 to Mar-2025 use FY26 EPS, Apr-2025 to Mar-2026 our FY27E, from Apr-2026 our FY28E.
//        FY26 EPS is taken BEFORE the Rs45.45 cr earlier-year tax and interest charge and the Rs2.85 cr labour-code item
//        (20% of attributable profit: material, so the A18 practice applies): (228.32 + 45.45 + 2.13) / 27.971 = Rs9.86.
//        The reported-EPS median (Rs8.16) is a sensitivity. Median = interpolated median of all points; bull / bear =
//        75th / 25th percentile (sorted[floor(n x p)]), as EMCURE/HDBFS do for short windows.
//   Trough rule (on EPS, the metric the multiple uses): a forward year is left out if its EPS is a loss or below half the
//        highest EPS of the previous three years. FY26 (Rs9.86; prior peak Rs6.97), FY27E and FY28E all pass: none excluded.
//        The near-zero EPS of FY22-FY24 never enters a forward series that starts after listing.
//   EV/EBITDA (cross-check): EV = price x 27.971 cr shares + net debt at the latest March balance sheet (Mar-25 Rs766 cr,
//        company figure, used for all dates before 15-May-2026 because the Mar-24 balance sheet pre-dates the IPO; Mar-26
//        Rs986 cr after) over the next full year's EBITDA before other income (Screener FY26, then ours).
// Factor: the natural alcobev set excluding ABD is UNITDSPR, UBL and RADICO: three names, the minimum, so it governs
//   (HINDALCO precedent): each peer's trailing multiple at the 30-Sep close vs its own median over the SAME window
//   (sector-factor.js --set UNITDSPR,UBL,RADICO --from 2024-11-01): P/E -12.6%, EV/EBITDA -8.0%. FMCG set, same window:
//   -27.3% / -29.1% (sensitivity).
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ABDL.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'ABDL', 'screener.json'), 'utf8')); // unpatched; cut at ASOF
const F = M.forecast.F, ASOF = '2026-09-30', FROM = '2024-11-01', LISTED = '2024-07-02', SHARES = 27.971;
const FACTOR = { pe: -12.6, ev: -8.0, fmcgPe: -27.3, fmcgEv: -29.1, ownScrPe: 28.5, ownScrEv: 19.9,
  byStart: { '2024-07-02': [-13.9, -10.8], '2025-01-01': [-11.1, -6.7], '2025-02-01': [-10.9, -6.5], '2025-05-16': [-10.0, -5.1], '2025-10-01': [-4.7, -3.5] } };
const half = x => Math.round(x * 2) / 2, r1 = x => Math.round(x * 10) / 10, k = f => 1 + f / 100;
const medOf = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: medOf(v), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; };

// ---- EPS bases (number = FY end year)
const ONEOFF = { taxAndInterest: 45.45, labourCodeAfterTax: 2.85 * (1 - 0.2517), patOwners: 228.32 };
const EPS26_BASE = (ONEOFF.patOwners + ONEOFF.taxAndInterest + ONEOFF.labourCodeAfterTax) / SHARES, EPS26_REP = 8.16;
const hist = { 2023: 0.07, 2024: 0.07, 2025: 6.97 };
const base = { ...hist, 2026: EPS26_BASE }, rep = { ...hist, 2026: EPS26_REP };
F.years.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); base[fy] = rep[fy] = F.eps[i]; });
const trough = (by, fy) => { const prev = [by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[fy] > 0) || (pk > 0 && by[fy] < 0.5 * pk); };
const troughYears = [2026, 2027, 2028].filter(fy => trough(base, fy));

// ---- P/E series (all weekly closes + the as-of close)
const PX = S.charts.price.Price.filter(([d]) => d <= ASOF); if (PX.at(-1)[0] < ASOF) PX.push([ASOF, M.price.last]);
const ser = (from, by) => PX.filter(([d]) => d >= from && !trough(by, fyOf(d))).map(([d, p]) => [d, r1(p / by[fyOf(d)])]);
const sBase = ser(FROM, base), sRep = ser(FROM, rep), sList = ser(LISTED, base), sJan = ser('2025-01-01', base), sFeb = ser('2025-02-01', base), sMay = ser('2025-05-16', base), s12 = ser('2025-10-01', base);
const HB = stat(sBase), HR = stat(sRep), HLIST = stat(sList), HJAN = stat(sJan), HFEB = stat(sFeb), HMAY = stat(sMay), H12 = stat(s12), HIPO = stat(sList.filter(([d]) => d < FROM));
const byFy = {}; sBase.forEach(([d, x]) => (byFy[fyOf(d)] ||= []).push(x));
const FWDFY = Object.keys(byFy).sort().map(fy => ({ fy: `FY${String(fy).slice(2)}${+fy > 2026 ? 'E' : ''}`, med: medOf(byFy[fy]), n: byFy[fy].length, eps: base[fy] }));
const FM = forwardMedian('ABDL', M, { from: FROM }); // house function: reported EPS, every 5th weekly close

// ---- EV/EBITDA series (forward)
const ND = { 2025: 766, 2026: 986 }, ndAt = d => (d >= '2026-05-15' ? ND[2026] : ND[2025]);
const EB = { 2026: 542 }; F.years.forEach((y, i) => (EB[2000 + +y.slice(2, 4)] = F.ebitda[i]));
const evS = PX.filter(([d]) => d >= FROM).map(([d, p]) => [d, r1((p * SHARES + ndAt(d)) / EB[fyOf(d)])]);
const HEV = stat(evS);
const scrEv = (S.charts.evEbitda?.['EV Multiple'] || []).filter(([d, x]) => d >= FROM && d <= ASOF && x > 0), HEVS = stat(scrEv);

// ---- derived multiples (base on the rule as written; everything else is a sensitivity)
const MULT = {
  pe: { base: half(HB.med * k(FACTOR.pe)), bull: half(HB.p75 * k(FACTOR.pe)), bear: half(HB.p25 * k(FACTOR.pe)) },
  ev: { base: half(HEV.med * k(FACTOR.ev)), bull: half(HEV.p75 * k(FACTOR.ev)), bear: half(HEV.p25 * k(FACTOR.ev)) },
};
const SENS = { fmcg: half(HB.med * k(FACTOR.fmcgPe)), noFactor: half(HB.med), reported: half(HR.med * k(FACTOR.pe)), own: half(HB.med * k(FACTOR.ownScrPe)),
  mid: half(HB.med * k((FACTOR.pe + FACTOR.ownScrPe) / 2)), listing: half(HLIST.med * k(FACTOR.byStart['2024-07-02'][0])), jan25: half(HJAN.med * k(FACTOR.byStart['2025-01-01'][0])),
  feb25: half(HFEB.med * k(FACTOR.byStart['2025-02-01'][0])), may25: half(HMAY.med * k(FACTOR.byStart['2025-05-16'][0])), last12m: half(H12.med * k(FACTOR.byStart['2025-10-01'][0])), house: half(FM.median * k(FACTOR.pe)) };
module.exports = { FACTOR, SHARES, FROM, LISTED, ASOF, ONEOFF, EPS26_BASE, EPS26_REP, base, rep, troughYears, FM, HB, HR, HLIST, HJAN, HFEB, HMAY, H12, HIPO, HEV, HEVS, MULT, SENS, FWDFY, sBase, sRep, sList, chart: sBase, evS, ND, EB, half, medOf, pctl, stat, fyOf, k };

if (require.main === module) {
  console.log('EPS26 base', EPS26_BASE.toFixed(2), 'rep', EPS26_REP, 'F.eps', F.eps.map(x => +x.toFixed(2)), 'troughs', troughYears, '| house FM', FM.median, FM.medianAll, FM.troughYears);
  console.log('HB', JSON.stringify(HB), '\nreported', HR.med, '| listing', HLIST.med, 'n', HLIST.n, '| IPO months', JSON.stringify(HIPO), '| Jan25', HJAN.med, 'Feb25', HFEB.med, 'May25', HMAY.med, '12m', H12.med);
  console.log('by fwd FY', FWDFY.map(f => `${f.fy} ${r1(f.med)}x n${f.n} eps ${f.eps.toFixed(2)}`).join(', '));
  console.log('EV', JSON.stringify(HEV), 'Screener trailing EV', HEVS.med, '\nMULT', JSON.stringify(MULT), '\nSENS', JSON.stringify(SENS));
  console.log('last pts', sBase.slice(-5).map(x => x.join(':')).join(' '), '| now FY28E', (M.price.last / F.eps[1]).toFixed(1), 'Sep-28E', (M.price.last / ((F.eps[1] + F.eps[2]) / 2)).toFixed(1));
}
