// HONASA: own one-year-forward P/E and EV/EBITDA history, the trough test, the FMCG factor over the SAME window, the derived
// target multiples and the sensitivity set (PLAYBOOK §4 and §7c: recent listing; regime break shown as a sensitivity).
//   Window: from 1-Apr-2024. Honasa listed on 7-Nov-2023 at an issue price of Rs324 (first weekly close Rs321). The listing
//        rally took it to Rs486 by 25-Jan-2024 (+50%), and it had worked through by late March (Rs370 on 22-Mar-2024, the
//        low since the first weeks of trading). 1-Apr-2024 is also the first day of FY25, so every point in the window has a
//        full listed year's results (Q4FY24, May-2024) or better behind it. The listing months (forward P/E on FY25 EPS of
//        Rs2.24: 143-217x) are left out. Other starts are sensitivity rows.
//   P/E: every weekly close from the window start to 30-Sep-2026 (plus the 30-Sep close): price / the next full April-March
//        year's EPS: Apr-2024 to Mar-2025 use FY26 (Rs6.15), Apr-2025 to Mar-2026 our FY27E, from Apr-2026 our FY28E.
//        Exceptional items are immaterial in the window (none in FY25; FY26 Rs3.6 cr after tax: 2% of profit), so the base is
//        reported EPS; EPS before exceptional items and before share-based pay are sensitivities.
//   Trough rule (on EPS): a forward year is out if its EPS is a loss or below half the highest EPS of the previous three
//        years. FY26 Rs6.15 (prior peak FY24 Rs3.45), FY27E and FY28E pass. The Q2FY25 loss quarter does not make FY25 a
//        trough (Rs2.24 = 65% of FY24's Rs3.45) and FY25 is never a forward year inside the window; FY23 (loss, Rs-4.60)
//        pre-dates the listing. None removed.
//   Regime break: the Q2FY25 results (14-Nov-2024: first loss, Rs63 cr distributor-inventory correction) cut the forward
//        P/E from 60-86x to 34-43x on the same FY26 EPS. Per the 1-Dec decision the base keeps the rule as written; the
//        post-break window (from the first weekly close after the results, 22-Nov-2024) with its own same-window factor is a
//        sensitivity row.
//   EV/EBITDA (cross-check): EV = price x shares - net treasury after leases at the latest March balance sheet (switch
//        mid-May), over the next full year's EBITDA (Screener basis; then ours).
// Factor: each FMCG peer's trailing multiple at the 30-Sep close vs its own median over the same window, median of the 11
//   (sector-factor.js method, reproduced here so every window has its own factor).
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { forwardMedian } = require('./valuation-blend');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HONASA.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'HONASA', 'screener.json'), 'utf8')); // unpatched; cut at ASOF
const F = M.forecast.F, ASOF = '2026-09-30', FROM = '2024-04-01', LISTED = '2023-11-07', BREAK = '2024-11-18', L12 = '2025-10-01', LOCKIN = '2024-05-08';
const SET = ['HINDUNILVR', 'ITC', 'BRITANNIA', 'DABUR', 'MARICO', 'GODREJCP', 'COLPAL', 'TATACONSUM', 'EMAMILTD', 'PGHH', 'GILLETTE'];
const half = x => Math.round(x * 2) / 2, r1 = x => Math.round(x * 10) / 10, k = f => 1 + f / 100;
const medOf = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: medOf(v), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; };

// ---- EPS bases (number = FY end year). Exceptional items after tax: FY26 Rs3.59 cr (Rs4.80 cr labour codes x 0.748); none in FY25.
const SHARES26 = 32.52, ESOP_AT = { 2025: 7.10 * 0.748, 2026: 28.82 * 0.748, fwd: 25 * 0.75 }; // share-based pay (AR FY26 note 27); forecasts: ~Rs25 cr a year (GAM)
const rep = { 2022: 0.51, 2023: -4.6, 2024: 3.45, 2025: 2.24, 2026: 6.15 };
const exc = { ...rep, 2026: 6.15 + 3.59 / SHARES26 }; // FY25: no exceptional item in the AR (Screener shows -2 in its other-income split)
const exEsop = { ...rep, 2025: 2.24 + ESOP_AT[2025] / 32.5, 2026: 6.15 + ESOP_AT[2026] / SHARES26 };
F.years.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); rep[fy] = exc[fy] = F.eps[i]; exEsop[fy] = F.eps[i] + ESOP_AT.fwd / F.shares; });
const trough = (by, fy) => { const prev = [by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[fy] > 0) || (pk > 0 && by[fy] < 0.5 * pk); };
const troughYears = [2025, 2026, 2027, 2028].filter(fy => trough(rep, fy));
const pk3 = fy => Math.max(...[rep[fy - 1], rep[fy - 2], rep[fy - 3]].filter(v => v != null));
const TROUGH_ROWS = [2025, 2026, 2027, 2028].map(fy => ({ fy: `FY${String(fy).slice(2)}${fy > 2026 ? 'E' : ''}`, eps: rep[fy], peak: pk3(fy), ratio: rep[fy] / pk3(fy), trough: trough(rep, fy), inWindow: fy >= fyOf(FROM) }));

// ---- P/E series (every weekly close + the as-of close)
const PX = S.charts.price.Price.filter(([d]) => d <= ASOF); if (PX.at(-1)[0] < ASOF) PX.push([ASOF, M.price.last]);
const ser = (from, by, to = ASOF) => PX.filter(([d]) => d >= from && d <= to && !trough(by, fyOf(d))).map(([d, p]) => [d, r1(p / by[fyOf(d)])]);
const sBase = ser(FROM, rep), sExc = ser(FROM, exc), sEsop = ser(FROM, exEsop), sList = ser(LISTED, rep), sBreak = ser(BREAK, rep), s12 = ser(L12, rep), sLock = ser(LOCKIN, rep);
const sPre = ser(FROM, rep, '2024-11-17'), sIpo = ser(LISTED, rep, '2024-03-31');
const HB = stat(sBase), HX = stat(sExc), HE = stat(sEsop), HLIST = stat(sList), HBRK = stat(sBreak), H12 = stat(s12), HLOCK = stat(sLock), HPRE = stat(sPre), HIPO = stat(sIpo);
const byFy = {}; sBase.forEach(([d, x]) => (byFy[fyOf(d)] ||= []).push(x));
const FWDFY = Object.keys(byFy).sort().map(fy => ({ fy: `FY${String(fy).slice(2)}${+fy > 2026 ? 'E' : ''}`, med: medOf(byFy[fy]), n: byFy[fy].length, eps: rep[fy] }));
const FM = forwardMedian('HONASA', M, { from: FROM }); // house function: reported EPS, every 5th weekly close

// ---- EV/EBITDA series (forward). Net treasury after leases (Rs cr) and shares (cr) at each March balance sheet.
// Mar-24: cash 486 + investments 292 + deposits over 12 months Rs176.7 cr (AR FY24 capital-management note; standalone, the
// subsidiaries hold almost no treasury) - leases 131. Mar-25 / Mar-26: AR FY26 notes 7, 8, 13, 14 and Screener.
const BSH = [['2024-03-31', 'Mar-24', 486 + 292 + 176.7 - 131, 32.42], ['2025-05-15', 'Mar-25', 331 + 305 + 438.0 - 136, 32.52], ['2026-05-15', 'Mar-26', 214 + 272 + 555.4 - 135, 32.54]];
const bsAt = d => BSH.filter(b => b[0] <= d || b === BSH[0]).at(-1);
const EB = { 2025: 70, 2026: 236 }; F.years.forEach((y, i) => (EB[2000 + +y.slice(2, 4)] = F.ebitda[i]));
const evAt = (d, p) => { const b = bsAt(d); return p * (d >= '2026-06-15' ? 32.6024 : b[3]) - b[2]; };
const evSer = from => PX.filter(([d]) => d >= from).map(([d, p]) => [d, r1(evAt(d, p) / EB[fyOf(d)])]);
const evS = evSer(FROM), evBreak = evSer(BREAK), HEV = stat(evS), HEVB = stat(evBreak);

// ---- FMCG factor over a window (sector-factor.js method: medians and moves rounded to 0.1, then the median of the moves)
const rawOf = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const P = Object.fromEntries(peersAsOf([...SET, 'HONASA'], ASOF).map(p => [p.symbol, p]));
const SER = { pe: ['pe', 'Price to Earning', 'pe'], ev: ['evEbitda', 'EV Multiple', 'evEbitda'] };
function factorRows(from, metric) {
  const [c, sub, key] = SER[metric];
  return [...SET, 'HONASA'].map(s => { const pts = (rawOf(s).charts?.[c]?.[sub] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); const m = +medI(pts).toFixed(1), cur = P[s][key]; return { s, cur, med: m, move: +((cur / m - 1) * 100).toFixed(1), n: pts.length }; });
}
const factorOf = rows => +medI(rows.filter(r => r.s !== 'HONASA').map(r => r.move)).toFixed(2);
const ROWS = { pe: factorRows(FROM, 'pe'), ev: factorRows(FROM, 'ev') }, ROWS_BRK = { pe: factorRows(BREAK, 'pe'), ev: factorRows(BREAK, 'ev') };
const FACTOR = { pe: factorOf(ROWS.pe), ev: factorOf(ROWS.ev), brkPe: factorOf(ROWS_BRK.pe), brkEv: factorOf(ROWS_BRK.ev), listPe: factorOf(factorRows(LISTED, 'pe')), lockPe: factorOf(factorRows(LOCKIN, 'pe')), l12Pe: factorOf(factorRows(L12, 'pe')),
  fiveYrPe: -28.3, fiveYrEv: -27.9, ownPe: ROWS.pe.find(r => r.s === 'HONASA').move };

// ---- derived multiples (base on the rule as written; everything else is a sensitivity)
const MULT = {
  pe: { base: half(HB.med * k(FACTOR.pe)), bull: half(HB.p75 * k(FACTOR.pe)), bear: half(HB.p25 * k(FACTOR.pe)) },
  ev: { base: half(HEV.med * k(FACTOR.ev)), bull: half(HEV.p75 * k(FACTOR.ev)), bear: half(HEV.p25 * k(FACTOR.ev)) },
};
const SENS = { postBreak: half(HBRK.med * k(FACTOR.brkPe)), noFactor: half(HB.med), fiveYr: half(HB.med * k(FACTOR.fiveYrPe)), exc: half(HX.med * k(FACTOR.pe)), listing: half(HLIST.med * k(FACTOR.listPe)),
  lockin: half(HLOCK.med * k(FACTOR.lockPe)), last12m: half(H12.med * k(FACTOR.l12Pe)), own: half(HB.med * k(FACTOR.ownPe)), house: half(FM.median * k(FACTOR.pe)), esopMult: half(HE.med * k(FACTOR.pe)) };
module.exports = { FACTOR, ROWS, ROWS_BRK, P, SET, FROM, LISTED, BREAK, L12, LOCKIN, ASOF, rep, exc, exEsop, ESOP_AT, troughYears, TROUGH_ROWS, FM, HB, HX, HE, HLIST, HBRK, H12, HLOCK, HPRE, HIPO, HEV, HEVB, MULT, SENS, FWDFY,
  sBase, sBreak, chart: sBase, evS, BSH, EB, half, medOf, medI, pctl, stat, fyOf, k };

if (require.main === module) {
  console.log('troughs', troughYears, TROUGH_ROWS.map(t => `${t.fy} ${t.eps.toFixed(2)}/${t.peak.toFixed(2)}=${t.ratio.toFixed(2)}`).join(' '), '| house FM', FM.median, FM.medianAll, FM.troughYears);
  console.log('HB', JSON.stringify(HB), '\nexc', HX.med, 'exEsop', HE.med, '| listing', HLIST.med, 'IPO months', JSON.stringify(HIPO), '| pre-break', JSON.stringify(HPRE), '| post-break', JSON.stringify(HBRK), '| lockin', HLOCK.med, '12m', H12.med);
  console.log('by fwd FY', FWDFY.map(f => `${f.fy} ${r1(f.med)}x n${f.n} eps ${f.eps.toFixed(2)}`).join(', '));
  console.log('EV', JSON.stringify(HEV), 'post-break EV', HEVB.med, 'BS', JSON.stringify(BSH));
  console.log('FACTOR', JSON.stringify(FACTOR), '\nMULT', JSON.stringify(MULT), '\nSENS', JSON.stringify(SENS));
  console.log('PE rows', ROWS.pe.map(r => `${r.s} ${r.cur}/${r.med}=${r.move}`).join('; '));
  console.log('EV rows', ROWS.ev.map(r => `${r.s} ${r.cur}/${r.med}=${r.move}`).join('; '));
  console.log('now FY28E', (M.price.last / F.eps[1]).toFixed(1), 'Sep-28E', (M.price.last / ((F.eps[1] + F.eps[2]) / 2)).toFixed(1), 'last pts', sBase.slice(-4).map(x => x.join(':')).join(' '));
}
