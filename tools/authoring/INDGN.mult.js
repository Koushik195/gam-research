// INDGN: own one-year-forward P/E and EV/EBITDA history since listing, the trough test, the IT sector factor over the SAME
// window, the derived target multiples and the sensitivity set (PLAYBOOK §4 and §7c: recent listing; a name outside the IT
// set -> the full nine-name IT set's median, as IKS and SAGILITY; healthcare/BPM and mid-cap IT sub-sets as rows; regime
// breaks as rows). Computed here on every weekly close (short history; IKS / SAGILITY / HEXT pattern).
//   Listing: 13-May-2024 at Rs452 (fresh issue Rs760.5 cr + offer for sale Rs1,081.2 cr; listed at Rs659.70 on BSE, Rs655 on
//        NSE). Screener's weekly prices start 18-May-2024.
//   Window: from 13-Nov-2024 (first weekly close 14-Nov-2024), six months after listing (IKS / SAGILITY precedent): the IPO
//        months carry listing flows and the anchor (30 / 90-day) and pre-IPO shareholder (six-month) lock-ins, after which
//        Carlyle's CA Dawn began selling (4.3% on 3-Dec-2024, the rest on 4-Jun-2025). Other starts are rows.
//   P/E: price / the next full fiscal year's reported EPS (Apr-Mar dates -> the following FY: FY26 actual for Nov-2024 to
//        Mar-2025, FY27E for Apr-2025 to Mar-2026, FY28E from Apr-2026), our forecasts for FY27-28E. Brokers quote reported EPS
//        (Axis FY26 Rs16.6; Motilal 25x FY28E). The company-adjusted FY26 EPS (before the FX mark-to-market charge, one-time
//        acquisition and restructuring costs and the TCPA settlement provision) is a row; forecasts carry no such items.
//   EV/EBITDA (cross-check): EV = price x 24.09 cr shares + Screener-basis net debt (borrowings = leases - cash - investments)
//        at the latest March balance sheet public by then (mid-May), over the next fiscal year's Screener-basis EBITDA.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'INDGN.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'INDGN', 'screener.json'), 'utf8')); // unpatched; cut at ASOF
const { SHARES_MAR26 } = require('./INDGN.patch');
const A = M.annual, F = M.forecast.F, ASOF = '2026-09-30', FROM = '2024-11-13', LIST = '2024-05-13', EXIT = '2025-06-05', BREAK = '2026-02-13', Y12 = '2025-09-30';
const SET = ['TCS', 'INFY', 'HCLTECH', 'WIPRO', 'LTM', 'PERSISTENT', 'COFORGE', 'MPHASIS', 'LTTS'], HC = ['IKS', 'SAGILITY', 'FSL', 'ECLERX'];
const MID = ['PERSISTENT', 'COFORGE', 'MPHASIS', 'LTTS', 'KPITTECH', 'CYIENT', 'ZENSARTECH', 'BSOFT'];
const half = x => Math.round(x * 2) / 2, r1 = x => Math.round(x * 10) / 10, k = f => 1 + f / 100;
const medOf = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: medOf(v), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const yr = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 1 : +d.slice(0, 4)) + 1; // next full fiscal year (FY ends March)

// ---- EPS / EBITDA bases by fiscal year (actuals: Screener; forecasts: ours)
const rep = {}, EB = {};
A.labels.forEach((l, i) => { rep[yr(l)] = A.eps[i]; EB[yr(l)] = A.ebitda[i]; });
F.years.forEach((y, i) => { rep[yr(y)] = F.eps[i]; EB[yr(y)] = F.ebitda[i]; });
// Company-adjusted FY26 PAT Rs458.3 cr (Q4FY26 presentation, slide 15: reported Rs401.1 cr + MTM Rs39.8 cr + one-time Rs14.8 cr
// + exceptional Rs20.3 cr - tax Rs17.7 cr) on Screener's EPS share base. Forecast years carry no such items.
const ADJ = { ...rep }; ADJ[2026] = 458.3 / (A.pat[A.labels.indexOf('FY26')] / A.eps[A.labels.indexOf('FY26')]);
const epsAt = (d, basis = 'base') => { const y = fyOf(d); return basis === 'adjusted' ? ADJ[y] : rep[y]; };
const trough = (by, y) => { const prev = [by[y - 1], by[y - 2], by[y - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[y] > 0) || (pk > 0 && by[y] < 0.5 * pk); };
const pk3 = y => Math.max(...[rep[y - 1], rep[y - 2], rep[y - 3]].filter(v => v != null));
const TROUGH_ROWS = [['FY26', 2026], ['FY27E', 2027], ['FY28E', 2028], ['FY29E', 2029]]
  .map(([y, n]) => ({ y, eps: rep[n], peak: pk3(n), ratio: rep[n] / pk3(n), trough: !(rep[n] > 0) || rep[n] < 0.5 * pk3(n) }));

// ---- Series: every weekly close + the 30-Sep close
const PX = S.charts.price.Price.filter(([d]) => d <= ASOF); if (PX.at(-1)[0] < ASOF) PX.push([ASOF, M.price.last]);
const ser = (from, basis = 'base', to = ASOF) => PX.filter(([d]) => d >= from && d <= to && !trough(rep, fyOf(d))).map(([d, p]) => [d, r1(p / epsAt(d, basis))]);
const ndAt = d => { const y = d.slice(5) >= '05-15' ? +d.slice(0, 4) : +d.slice(0, 4) - 1; const i = A.labels.indexOf(`FY${String(y).slice(2)}`);
  return i < 0 ? null : (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); };
const evSer = from => PX.filter(([d]) => d >= from).map(([d, p]) => [d, r1((p * SHARES_MAR26 + ndAt(d)) / EB[fyOf(d)])]);
const sBase = ser(FROM), sAdj = ser(FROM, 'adjusted'), sExit = ser(EXIT), sBreak = ser(BREAK), sY12 = ser(Y12), sList = ser(LIST);
const HB = stat(sBase), HADJ = stat(sAdj), HEXIT = stat(sExit), HBRK = stat(sBreak), HY12 = stat(sY12), HLIST = stat(sList), HEV = stat(evSer(FROM));
const IPO = stat(PX.filter(([d]) => d < FROM).map(([d, p]) => [d, r1(p / rep[fyOf(d)])]));
const BYFY = [2026, 2027, 2028].map(y => ({ y: `FY${String(y).slice(2)}${y > 2026 ? 'E' : ''}`, eps: rep[y], ...stat(sBase.filter(([d]) => fyOf(d) === y)) }));

// ---- Sector factor, same window (sector-factor.js method: trailing multiple at the 30-Sep close vs own median since start)
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const ALL = [...new Set([...SET, ...HC, ...MID])];
const RAW = Object.fromEntries(ALL.map(s => [s, raw(s)]));
const PEERS = peersAsOf(SET, ASOF), HCP = peersAsOf(HC, ASOF), MIDP = peersAsOf(MID.filter(s => !SET.includes(s)), ASOF);
const P = Object.fromEntries([...PEERS, ...HCP, ...MIDP].map(p => [p.symbol, p]));
const medFrom = (s, ch, key, from) => medI((RAW[s].charts?.[ch]?.[key] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const factorOver = (from, set = SET) => {
  const rows = set.map(s => { const m = medFrom(s, 'pe', 'Price to Earning', from), me = medFrom(s, 'evEbitda', 'EV Multiple', from);
    return { s, cur: P[s].pe, med: m, move: r1((P[s].pe / m - 1) * 100), curEv: P[s].evEbitda, medEv: me, moveEv: r1((P[s].evEbitda / me - 1) * 100) }; });
  return { rows, pe: medI(rows.map(r => r.move)), ev: medI(rows.map(r => r.moveEv)) };
};
const FW = factorOver(FROM), FEXIT = factorOver(EXIT), FBRK = factorOver(BREAK), FY12 = factorOver(Y12), F5 = factorOver('2021-09-30'), FLIST = factorOver(LIST), FHC = factorOver(FROM, HC), FMID = factorOver(FROM, MID);
const REF = { w: { pe: null, ev: null } };

// ---- Derived multiples: own median x (1 + same-window factor), nearest half-turn; bull/bear = p75/p25 x the same factor
const MULT = { pe: { base: half(HB.med * k(FW.pe)), bull: half(HB.p75 * k(FW.pe)), bear: half(HB.p25 * k(FW.pe)) },
  ev: { base: half(HEV.med * k(FW.ev)), bull: half(HEV.p75 * k(FW.ev)), bear: half(HEV.p25 * k(FW.ev)) } };
const repSep28 = (rep[2028] + rep[2029]) / 2;
const SENS = [
  ['Base: own median since 13-Nov-2024 (reported EPS) x same-window IT factor (nine names)', HB.med, FW.pe],
  ['Company-adjusted FY26 EPS for the Nov-2024 to Mar-2025 dates (before FX mark-to-market, one-time costs and the TCPA provision)', HADJ.med, FW.pe],
  ['Five-year IT factor instead (nine-name set, from 30-Sep-2021)', HB.med, F5.pe],
  ['Healthcare services/BPM set factor instead (IKS Health, Sagility, Firstsource, eClerx; same window, from their listings where later)', HB.med, FHC.pe],
  ['Mid-cap IT set factor instead (Persistent, Coforge, Mphasis, LTTS, KPIT, Cyient, Zensar, Birlasoft; same window)', HB.med, FMID.pe],
  ['Window from 5-Jun-2025 (after Carlyle\'s exit block), its own factor', HEXIT.med, FEXIT.pe],
  ['Post-break window from 13-Feb-2026 (after the Feb-2026 AI sell-off in IT services), its own factor', HBRK.med, FBRK.pe],
  ['12-month window from 30-Sep-2025, its own factor', HY12.med, FY12.pe],
  ['IPO months included (from the 13-May-2024 listing), its own factor', HLIST.med, FLIST.pe],
  ['No sector factor (own median only; not the rule)', HB.med, 0],
].map(([k0, med, f]) => { const m = half(med * k(f)); return { k: k0, med, f, m, eps: repSep28, tp: Math.round(m * repSep28) }; });
const chart = sBase, chartEv = evSer(FROM);
module.exports = { ASOF, FROM, LIST, EXIT, BREAK, Y12, SET, HC, MID, P, PEERS, HCP, MIDP, FW, FEXIT, FBRK, FY12, F5, FLIST, FHC, FMID, REF, HB, HADJ, HEXIT, HBRK, HY12, HLIST, HEV, IPO, BYFY,
  MULT, SENS, TROUGH_ROWS, chart, chartEv, rep, ADJ, repSep28, EB, half, medOf, medI, r1, k, fyOf, epsAt, PX };
if (require.main === module) {
  console.log('HB', HB, '\nHADJ', HADJ.med, 'HEXIT', HEXIT.med, HEXIT.n, 'HBRK', HBRK.med, HBRK.n, 'HY12', HY12.med, HY12.n, 'HLIST', HLIST.med, HLIST.n, '\nHEV', HEV, '\nIPO', IPO, '\nBYFY', JSON.stringify(BYFY));
  console.log('factors W', FW.pe, FW.ev, 'EXIT', FEXIT.pe, 'BRK', FBRK.pe, 'Y12', FY12.pe, 'F5', F5.pe, F5.ev, 'LIST', FLIST.pe, 'HC', FHC.pe, FHC.ev, 'MID', FMID.pe, FMID.ev, '\nMULT', JSON.stringify(MULT));
  FW.rows.forEach(r => console.log('  ', r.s, r.cur, r1(r.med), r.move, '|', r.curEv, r1(r.medEv), r.moveEv));
  FHC.rows.forEach(r => console.log('  HC', r.s, r.cur, r1(r.med), r.move, '|', r.curEv, r1(r.medEv), r.moveEv));
  FMID.rows.forEach(r => console.log('  MID', r.s, r.cur, r1(r.med), r.move));
  SENS.forEach(s => console.log(' ', s.k.slice(0, 70), r1(s.med), s.f, '->', s.m, 'x', s.eps.toFixed(2), '=', s.tp));
  console.log('trough', JSON.stringify(TROUGH_ROWS), '\nfirst', sBase[0], 'last', sBase.at(-1), 'evlast', chartEv.at(-1), chartEv[0]);
}
