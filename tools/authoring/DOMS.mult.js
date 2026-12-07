// DOMS: own one-year-forward P/E and EV/EBITDA history, the trough test, the sector factor over the SAME window (stationery
// set tested first; thin-peer rule -> FMCG set), the derived target multiples and the sensitivity set (PLAYBOOK §4, §7c).
//   Window: from 1-Apr-2024. DOMS listed on 20-Dec-2023 at an issue price of Rs790 (listing open Rs1,400, +77%; first weekly
//        close Rs1,307). The listing move worked through in a three-month range (Rs1,250-1,570) while the 30- and 90-day anchor
//        lock-ins expired (mid-Jan and mid-Mar 2024); on 15-Mar-2024 the stock closed at Rs1,400, its listing price. 1-Apr-2024 is
//        also the first day of FY25, so every point has a listed full year's results (Q4FY24, May-2024) behind it. The listing
//        months traded at 38-47x forward (FY25) EPS, BELOW the later history, so skipping them raises the median (sensitivity row).
//   P/E: every weekly close from the window start to 30-Sep-2026 (plus the as-of close): price / next full April-March year's EPS
//        (attributable): Apr-24..Mar-25 FY26 Rs37.93, Apr-25..Mar-26 our FY27E, from Apr-26 our FY28E. Exceptional items are
//        immaterial (FY25 -Rs0.3 cr, FY26 +Rs0.2 cr), so the base is reported EPS.
//   Trough rule (on EPS): forward year out if a loss or below half the highest EPS of the previous three years. None removed:
//        FY27E dips (~85% of FY26) but stays well above half. Because the dip comes from the West Asia cost shock (from Mar-2026),
//        the forward-FY27 weeks look expensive (64-89x); a sensitivity prices them on the street's pre-war FY27 EPS (ICICI
//        Securities 16-Mar-2026: 44.9x FY27E at Rs2,083 = Rs46.4).
//   EV/EBITDA (cross-check): EV = price x 6.069 cr shares + net debt incl. leases at the latest March balance sheet (switch
//        mid-May), over the next full year's EBITDA (company; then ours).
// Factor: each peer's trailing multiple at the 30-Sep close vs its own median over the same window (sector-factor.js method).
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { forwardMedian } = require('./valuation-blend');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'DOMS.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'DOMS', 'screener.json'), 'utf8')); // prices only; cut at ASOF
const F = M.forecast.F, ASOF = '2026-09-30', FROM = '2024-04-01', LISTED = '2023-12-20', L12 = '2025-10-01', POST = '2026-04-01';
const FMCG = ['HINDUNILVR', 'ITC', 'BRITANNIA', 'DABUR', 'MARICO', 'GODREJCP', 'COLPAL', 'TATACONSUM', 'EMAMILTD', 'PGHH', 'GILLETTE'];
const STAT = ['KOKUYOCMLN', 'LINC', 'NAVNETEDUL', 'FLAIR'], STAT_OK = ['LINC', 'FLAIR'];
const STAT_WHY = { KOKUYOCMLN: 'Excluded: earnings collapse inside the window (FY25 EPS Rs0.58 vs Rs4.37; loss quarters Sep-24 and Dec-24; trailing P/E 90-220x, then negative Aug-Oct 2025)', NAVNETEDUL: 'Excluded: FY25-26 EPS dominated by exceptional gains (Rs693 cr and Rs255 cr, K12 Techno stake sale); 43% of sales is education publishing', LINC: 'Usable (P/E series starts 3-May-2024: four April weeks missing)', FLAIR: 'Usable (listed Dec-2023; full window)' };
const half = x => Math.round(x * 2) / 2, r1 = x => Math.round(x * 10) / 10, k = f => 1 + f / 100;
const medOf = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: medOf(v), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const fyOf = d => { const t = new Date(d); return t.getMonth() >= 3 ? t.getFullYear() + 2 : t.getFullYear() + 1; };

// ---- EPS bases (number = FY end year; attributable EPS, Screener / AR)
const rep = { 2022: 2.55, 2023: 17.03, 2024: 25.23, 2025: 33.34, 2026: 37.93 };
F.years.forEach((y, i) => { rep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const PREWAR27 = 2083 / 44.9; // ICICI Securities 16-Mar-2026: CMP Rs2,083, P/E 44.9x FY27E
const pre = { ...rep, 2027: PREWAR27 };
const trough = (by, fy) => { const prev = [by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[fy] > 0) || (pk > 0 && by[fy] < 0.5 * pk); };
const troughYears = [2025, 2026, 2027, 2028].filter(fy => trough(rep, fy));
const pk3 = fy => Math.max(...[rep[fy - 1], rep[fy - 2], rep[fy - 3]].filter(v => v != null));
const TROUGH_ROWS = [2025, 2026, 2027, 2028].map(fy => ({ fy: `FY${String(fy).slice(2)}${fy > 2026 ? 'E' : ''}`, eps: rep[fy], peak: pk3(fy), ratio: rep[fy] / pk3(fy), trough: trough(rep, fy), inWindow: fy >= fyOf(FROM) }));

// ---- P/E series (every weekly close + the as-of close)
const PX = S.charts.price.Price.filter(([d]) => d <= ASOF); if (PX.at(-1)[0] < ASOF) PX.push([ASOF, M.price.last]);
const ser = (from, by, to = ASOF) => PX.filter(([d]) => d >= from && d <= to && !trough(by, fyOf(d))).map(([d, p]) => [d, r1(p / by[fyOf(d)])]);
const sBase = ser(FROM, rep), sList = ser(LISTED, rep), s12 = ser(L12, rep), sPost = ser(POST, rep), sPre = ser(FROM, pre), sIpo = ser(LISTED, rep, '2024-03-31');
const HB = stat(sBase), HLIST = stat(sList), H12 = stat(s12), HPOST = stat(sPost), HPRE = stat(sPre), HIPO = stat(sIpo);
const byFy = {}; sBase.forEach(([d, x]) => (byFy[fyOf(d)] ||= []).push(x));
const FWDFY = Object.keys(byFy).sort().map(fy => ({ fy: `FY${String(fy).slice(2)}${+fy > 2026 ? 'E' : ''}`, med: medOf(byFy[fy]), min: Math.min(...byFy[fy]), max: Math.max(...byFy[fy]), n: byFy[fy].length, eps: rep[fy] }));
const FM = forwardMedian('DOMS', M, { from: FROM }); // house function: Screener EPS, every 5th weekly close

// ---- EV/EBITDA series (forward). Net debt incl. leases (Rs cr) at each March: Screener borrowings - cash & bank - investments.
const SH = 6.0688;
const BSH = [['2024-03-31', 'Mar-24', 172 - 305.8 - 1.5], ['2025-05-15', 'Mar-25', 212 - 225.4 - 1.5], ['2026-05-19', 'Mar-26', 141.2 - 61.8 - 1.5]];
const bsAt = d => BSH.filter(b => b[0] <= d || b === BSH[0]).at(-1);
const EB = { 2025: 348.4, 2026: 402.6 }; F.years.forEach((y, i) => (EB[2000 + +y.slice(2, 4)] = F.ebitda[i]));
const evSer = from => PX.filter(([d]) => d >= from).map(([d, p]) => [d, r1((p * SH + bsAt(d)[2]) / EB[fyOf(d)])]);
const evS = evSer(FROM), HEV = stat(evS), HEV12 = stat(evSer(L12));

// ---- sector factor over a window (sector-factor.js method: move from the unrounded median, rounded to 0.1; then the median of the moves)
const rawOf = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const P = Object.fromEntries(peersAsOf([...FMCG, ...STAT, 'DOMS'], ASOF).map(p => [p.symbol, p]));
const SER = { pe: ['pe', 'Price to Earning', 'pe'], ev: ['evEbitda', 'EV Multiple', 'evEbitda'] };
function factorRows(set, from, metric) {
  const [c, sub, key] = SER[metric];
  return set.map(s => { const all = (rawOf(s).charts?.[c]?.[sub] || []).filter(([d]) => d >= from && d <= ASOF), pts = all.filter(([, x]) => x > 0).map(x => x[1]); const mu = medI(pts), m = +mu.toFixed(1), cur = P[s][key]; return { s, cur, med: m, move: +((cur / mu - 1) * 100).toFixed(1), n: pts.length, gaps: all.length - pts.length }; });
}
const factorOf = (rows, use) => +medI(rows.filter(r => use.includes(r.s)).map(r => r.move)).toFixed(2);
const ALL = [...FMCG, ...STAT, 'DOMS'];
const ROWS = { pe: factorRows(ALL, FROM, 'pe'), ev: factorRows(ALL, FROM, 'ev') };
const FACTOR = { pe: factorOf(ROWS.pe, FMCG), ev: factorOf(ROWS.ev, FMCG), statPe: factorOf(ROWS.pe, STAT_OK), statEv: factorOf(ROWS.ev, STAT_OK), stat4Pe: factorOf(ROWS.pe, STAT), stat4Ev: factorOf(ROWS.ev, STAT),
  listPe: factorOf(factorRows(FMCG, LISTED, 'pe'), FMCG), l12Pe: factorOf(factorRows(FMCG, L12, 'pe'), FMCG), l12Ev: factorOf(factorRows(FMCG, L12, 'ev'), FMCG), postPe: factorOf(factorRows(FMCG, POST, 'pe'), FMCG),
  fiveYrPe: -28.3, ownPe: ROWS.pe.find(r => r.s === 'DOMS').move };

// ---- derived multiples (base on the rule as written; everything else is a sensitivity)
const MULT = {
  pe: { base: half(HB.med * k(FACTOR.pe)), bull: half(HB.p75 * k(FACTOR.pe)), bear: half(HB.p25 * k(FACTOR.pe)) },
  ev: { base: half(HEV.med * k(FACTOR.ev)), bull: half(HEV.p75 * k(FACTOR.ev)), bear: half(HEV.p25 * k(FACTOR.ev)) },
};
const SENS = { stationery: half(HB.med * k(FACTOR.statPe)), stat4: half(HB.med * k(FACTOR.stat4Pe)), noFactor: half(HB.med), fiveYr: half(HB.med * k(FACTOR.fiveYrPe)), listing: half(HLIST.med * k(FACTOR.listPe)),
  last12m: half(H12.med * k(FACTOR.l12Pe)), post: half(HPOST.med * k(FACTOR.postPe)), preWar: half(HPRE.med * k(FACTOR.pe)), own: half(HB.med * k(FACTOR.ownPe)), house: half(FM.median * k(FACTOR.pe)) };
module.exports = { FACTOR, ROWS, P, FMCG, STAT, STAT_OK, STAT_WHY, FROM, LISTED, L12, POST, ASOF, rep, pre, PREWAR27, troughYears, TROUGH_ROWS, FM, HB, HLIST, H12, HPOST, HPRE, HIPO, HEV, HEV12, MULT, SENS, FWDFY,
  sBase, chart: sBase, evS, BSH, EB, SH, half, medOf, medI, pctl, stat, fyOf, k };

if (require.main === module) {
  console.log('troughs', troughYears, TROUGH_ROWS.map(t => `${t.fy} ${t.eps.toFixed(2)}/${t.peak.toFixed(2)}=${t.ratio.toFixed(2)}`).join(' '), '| house FM', FM.median, FM.medianAll, FM.troughYears);
  console.log('HB', JSON.stringify(HB), '\nlisting', HLIST.med, 'IPO months', JSON.stringify(HIPO), '| 12m', H12.med, '| post', HPOST.med, '| prewar', JSON.stringify(HPRE));
  console.log('by fwd FY', FWDFY.map(f => `${f.fy} ${r1(f.med)}x (${f.min}-${f.max}) n${f.n} eps ${f.eps.toFixed(2)}`).join(', '));
  console.log('EV', JSON.stringify(HEV), '12m EV', HEV12.med, '\nFACTOR', JSON.stringify(FACTOR), '\nMULT', JSON.stringify(MULT), '\nSENS', JSON.stringify(SENS));
  console.log('PE rows', ROWS.pe.map(r => `${r.s} ${r.cur}/${r.med}=${r.move} n${r.n} g${r.gaps}`).join('; '));
  console.log('EV rows', ROWS.ev.map(r => `${r.s} ${r.cur}/${r.med}=${r.move}`).join('; '));
}
