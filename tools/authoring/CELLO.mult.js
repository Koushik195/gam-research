// CELLO: own one-year-forward P/E and EV/EBITDA history since listing (IPO weeks skipped), the trough test, the sector move over
// the SAME window, the derived target multiples and the sensitivity set (PLAYBOOK §4, §7c; SYRMA / KAYNES / BIKAJI practice).
//   Window: Cello listed on 6-Nov-2023 (issue price Rs648, offer for sale only; NSE open Rs829, first-day close Rs792). Own window
//        from 1-Dec-2023 (the IPO month skipped, Team B practice); 1-Apr-2024 (first day of FY25, DOMS practice) is a sensitivity.
//   P/E: every weekly close plus the as-of close, price / next full April-March year's EPS: Dec-23..Mar-24 -> FY25, Apr-24..Mar-25
//        -> FY26, Apr-25..Mar-26 -> our FY27E, from Apr-26 our FY28E. EPS = company's restated figures on the post-scheme 22.55 cr
//        shares (FY25 Rs16.16, FY26 Rs14.70; the Wim Plast minority is folded in from the appointed date 1-Apr-2025). The FY26
//        labour-code charge (Rs7.4 cr pre-tax, ~Rs0.25 a share) is immaterial, so reported EPS is the base.
//   Trough rule: a forward year is out if a loss or below half the highest EPS of the previous three years. None: FY26 is 91% of
//        FY25. Not a turnaround (24-Nov rule needs loss or near-zero EPS before a break).
//   Regime break (1-Dec decision): the forward P/E fell from 50-70x (Dec-23..Nov-24) to 30-40x (FY26) and ~18-22x (FY27 to date)
//        as growth stalled and EPS fell: a steady de-rating, much steeper than the peers'. Published on the rule; the last 12 months
//        and the window from 1-Apr-2025 are flagged sensitivity rows.
//   EV/EBITDA (cross-check): EV = price x share count of the time on a post-scheme basis (21.69 cr before the Jul-2024 QIP, 22.55 cr
//        after; the 46.5 lakh scheme shares stand in for the Wim Plast minority) + net debt incl. leases at the latest March
//        (switch mid-May; Mar-24 net debt less the Rs737 cr QIP proceeds from Jul-2024), over the next full year's EBITDA (company,
//        excluding other income; then ours).
// Factor: each peer's trailing multiple at the 30-Sep close vs its own median over the same window (sector-factor.js method).
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { forwardMedian } = require('./valuation-blend');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CELLO.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'CELLO', 'screener.json'), 'utf8')); // prices only; cut at ASOF
const F = M.forecast.F, ASOF = '2026-09-30', LISTED = '2023-11-06', FROM = '2023-12-01', A4 = '2024-04-01', L12 = '2025-10-01', BRK = '2025-04-01';
// Peer set (written here, the first housewares report): Cello's three businesses
const HOUSE = ['HAWKINCOOK', 'BOROLTD', 'LAOPALA'], WRITE = ['DOMS', 'FLAIR', 'LINC'], FURN = ['NILKAMAL'];
const USED = [...HOUSE, ...WRITE, ...FURN], EXCL = ['TTKPRESTIG', 'STOVEKRAFT'];
const APPL = ['HAVELLS', 'BLUESTARCO', 'WHIRLPOOL', 'POLYCAB']; // HAVELLS.ctx.js set (VOLTAS, CROMPTON excluded there)
const WHY = {
  HAWKINCOOK: 'Usable: pressure cookers and cookware, kitchen staple brand (standalone; no subsidiaries)', BOROLTD: 'Usable: Borosil Ltd, glass and opal tableware, storage, appliances (the closest product overlap); P/E 34-97x in the window, never above 100x',
  LAOPALA: 'Usable: La Opala RG, opalware and glassware (Cello\'s Falna/Daman rival)', DOMS: 'Usable: pencils, pens, stationery (listed Dec-2023: full window from 22-Dec-2023)', FLAIR: 'Usable: pens (listed Dec-2023: full window)',
  LINC: 'Usable: pens (22 weekly P/E points missing in Screener\'s series; median on the rest)', NILKAMAL: 'Usable: moulded plastic furniture and material handling (Cello\'s furniture rival)',
  TTKPRESTIG: 'Excluded, trough-distorted: FY25 EPS Rs8.21 below half the FY22 peak Rs21.99 (Rs58 cr exceptional charge), so excluded under the house trough rule; shown as a sensitivity row',
  STOVEKRAFT: 'Excluded: Screener\'s annual history lacks FY22-FY25 and trailing earnings collapsed in 2026 (trailing P/E from ~20x to 63-66x), so its P/E move (+149%) says nothing about the sector',
};
const half = x => Math.round(x * 2) / 2, r1 = x => Math.round(x * 10) / 10, k = f => 1 + f / 100;
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: medI(v), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; };

// ---- EPS (number = FY end year): FY24 pre-scheme Rs15.60 (only for the trough test), FY25-26 restated, then ours
const rep = { 2022: 9.61, 2023: 12.54, 2024: 15.60, 2025: 16.16, 2026: 14.70 };
F.years.forEach((y, i) => { rep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const trough = (by, fy) => { const prev = [by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[fy] > 0) || (pk > 0 && by[fy] < 0.5 * pk); };
const pk3 = fy => Math.max(...[rep[fy - 1], rep[fy - 2], rep[fy - 3]].filter(v => v != null));
const TROUGH_ROWS = [2025, 2026, 2027, 2028].map(fy => ({ fy: `FY${String(fy).slice(2)}${fy > 2026 ? 'E' : ''}`, eps: rep[fy], peak: pk3(fy), ratio: rep[fy] / pk3(fy), trough: trough(rep, fy) }));
const troughYears = TROUGH_ROWS.filter(t => t.trough).map(t => t.fy);

// ---- P/E series (every weekly close + the as-of close)
const PX = S.charts.price.Price.filter(([d]) => d <= ASOF); if (PX.at(-1)[0] < ASOF) PX.push([ASOF, M.price.last]);
const ser = (from, to = ASOF) => PX.filter(([d]) => d >= from && d <= to && !trough(rep, fyOf(d))).map(([d, p]) => [d, r1(p / rep[fyOf(d)])]);
const sBase = ser(FROM), sList = ser(LISTED), sA4 = ser(A4), s12 = ser(L12), sBrk = ser(BRK);
const HB = stat(sBase), HLIST = stat(sList), HA4 = stat(sA4), H12 = stat(s12), HBRK = stat(sBrk);
const byFy = {}; sBase.forEach(([d, x]) => (byFy[fyOf(d)] ||= []).push(x));
const FWDFY = Object.keys(byFy).sort().map(fy => ({ fy: `FY${String(fy).slice(2)}${+fy > 2026 ? 'E' : ''}`, med: medI(byFy[fy]), min: Math.min(...byFy[fy]), max: Math.max(...byFy[fy]), n: byFy[fy].length, eps: rep[fy] }));
const FM = forwardMedian('CELLO', M, { from: FROM }); // house function: Screener EPS (pre-scheme count), every 5th weekly close

// ---- EV/EBITDA series (forward), Rs crore
const SH_PRE = 21.2231 + 0.4653, SH_POST = 22.5538; // pre-QIP shares + scheme shares; post-QIP
const BSH = [['2023-12-01', 'Mar-23', 335 - 50 - 177], ['2024-05-25', 'Mar-24', 371 - 65 - 170], ['2024-07-05', 'Mar-24 less QIP', 371 - 65 - 170 - 737.3], ['2025-05-20', 'Mar-25', 5 - 88 - 600], ['2026-05-28', 'Mar-26', 38 - 128 - 620]];
const bsAt = d => BSH.filter(x => x[0] <= d).at(-1) || BSH[0];
const EB = { 2025: 510.0, 2026: 471.4 }; F.years.forEach((y, i) => (EB[2000 + +y.slice(2, 4)] = F.ebitda[i]));
const evSer = from => PX.filter(([d]) => d >= from).map(([d, p]) => [d, r1((p * (d < '2024-07-05' ? SH_PRE : SH_POST) + bsAt(d)[2]) / EB[fyOf(d)])]);
const evS = evSer(FROM), HEV = stat(evS), HEV12 = stat(evSer(L12));

// ---- sector move over a window (sector-factor.js method)
const rawOf = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const ALL = ['CELLO', ...USED, ...EXCL, ...APPL];
const P = Object.fromEntries(peersAsOf(ALL, ASOF).map(p => [p.symbol, p]));
const SER = { pe: ['pe', 'Price to Earning', 'pe'], ev: ['evEbitda', 'EV Multiple', 'evEbitda'] };
function factorRows(set, from, metric) {
  const [c, sub, key] = SER[metric];
  return set.map(s => { const all = (rawOf(s).charts?.[c]?.[sub] || []).filter(([d]) => d >= from && d <= ASOF), pts = all.filter(([, x]) => x > 0).map(x => x[1]); const mu = medI(pts), cur = P[s][key]; return { s, cur, med: +mu.toFixed(1), move: +((cur / mu - 1) * 100).toFixed(1), n: pts.length, gaps: all.length - pts.length }; });
}
const factorOf = (rows, use) => +medI(rows.filter(r => use.includes(r.s)).map(r => r.move)).toFixed(2);
const ROWS = { pe: factorRows(ALL, FROM, 'pe'), ev: factorRows(ALL, FROM, 'ev') };
const R12 = factorRows(ALL, L12, 'pe'), RA4 = factorRows(ALL, A4, 'pe'), RBRK = factorRows(ALL, BRK, 'pe'), R5 = factorRows(ALL, '2021-09-30', 'pe');
const FACTOR = { pe: factorOf(ROWS.pe, USED), ev: factorOf(ROWS.ev, USED), house: factorOf(ROWS.pe, HOUSE), write: factorOf(ROWS.pe, WRITE), withTtk: factorOf(ROWS.pe, [...USED, 'TTKPRESTIG']),
  appl: factorOf(ROWS.pe, APPL), wide: factorOf(ROWS.pe, [...USED, ...APPL]), l12: factorOf(R12, USED), a4: factorOf(RA4, USED), brk: factorOf(RBRK, USED), five: factorOf(R5, [...USED.filter(s => !['DOMS', 'FLAIR'].includes(s))]),
  own: ROWS.pe.find(r => r.s === 'CELLO').move };

// ---- derived multiples (base on the rule as written; everything else is a sensitivity)
const MULT = {
  pe: { base: half(HB.med * k(FACTOR.pe)), bull: half(HB.p75 * k(FACTOR.pe)), bear: half(HB.p25 * k(FACTOR.pe)) },
  ev: { base: half(HEV.med * k(FACTOR.ev)), bull: half(HEV.p75 * k(FACTOR.ev)), bear: half(HEV.p25 * k(FACTOR.ev)) },
};
const SENS = { house: half(HB.med * k(FACTOR.house)), write: half(HB.med * k(FACTOR.write)), withTtk: half(HB.med * k(FACTOR.withTtk)), appl: half(HB.med * k(FACTOR.appl)), wide: half(HB.med * k(FACTOR.wide)),
  noFactor: half(HB.med), listing: half(HLIST.med * k(FACTOR.pe)), fromApr24: half(HA4.med * k(FACTOR.a4)), last12m: half(H12.med * k(FACTOR.l12)), postBreak: half(HBRK.med * k(FACTOR.brk)),
  own: half(HB.med * k(FACTOR.own)), houseFn: half(FM.median * k(FACTOR.pe)) };
module.exports = { FACTOR, ROWS, R12, RBRK, P, HOUSE, WRITE, FURN, USED, EXCL, APPL, WHY, FROM, LISTED, A4, L12, BRK, ASOF, rep, troughYears, TROUGH_ROWS, FM, HB, HLIST, HA4, H12, HBRK, HEV, HEV12, MULT, SENS, FWDFY,
  sBase, evS, BSH, EB, SH_PRE, SH_POST, half, medI, pctl, stat, fyOf, k };

if (require.main === module) {
  console.log('troughs', troughYears, TROUGH_ROWS.map(t => `${t.fy} ${t.eps.toFixed(2)}/${t.peak.toFixed(2)}=${t.ratio.toFixed(2)}`).join(' '), '| house FM', FM.median, FM.medianAll, FM.troughYears);
  console.log('HB', JSON.stringify(HB), '\nlisting', HLIST.med, '| Apr24', HA4.med, '| 12m', JSON.stringify(H12), '| postBrk', HBRK.med);
  console.log('by fwd FY', FWDFY.map(f => `${f.fy} ${r1(f.med)}x (${f.min}-${f.max}) n${f.n} eps ${f.eps.toFixed(2)}`).join(', '));
  console.log('EV', JSON.stringify(HEV), '12m EV', HEV12.med, '\nFACTOR', JSON.stringify(FACTOR), '\nMULT', JSON.stringify(MULT), '\nSENS', JSON.stringify(SENS));
  console.log('PE rows', ROWS.pe.map(r => `${r.s} ${r.cur}/${r.med}=${r.move} n${r.n} g${r.gaps}`).join('; '));
  console.log('EV rows', ROWS.ev.map(r => `${r.s} ${r.cur}/${r.med}=${r.move}`).join('; '));
}
