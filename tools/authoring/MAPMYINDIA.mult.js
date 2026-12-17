// MAPMYINDIA: own one-year-forward P/E and EV/EBITDA history since listing, the trough test, the IT sector factor over the
// SAME window, the derived target multiples and the sensitivity set (PLAYBOOK §4 and §7c: a name outside the IT set -> the
// full nine-name IT set's median, as NEWGEN / SONATSOFTW / INDGN; an own window shorter than five years pairs with the
// peers' move over that same window; regime breaks are rows, not the base (1-Dec rule)). Computed on every weekly close.
//   Listing: 21-Dec-2021 at Rs1,033 (offer for sale only, Rs1,039.6 cr; opened Rs1,581 on BSE, +53%).
//   Window: from 21-Jun-2022, six months after listing (INDGN / IKS / SAGILITY precedent): the IPO months carried listing
//        flows on a 154x-subscribed issue and the six-month lock-in of pre-IPO holders. Other starts are rows.
//   P/E: price / the next full fiscal year's reported EPS (Apr-Mar dates -> the following FY: FY24 actual for Jun-2022 to
//        Mar-2023, ... FY26 actual for Apr-2024 to Mar-2025, our FY27E for Apr-2025 to Mar-2026, FY28E from Apr-2026).
//   Regime break (flagged): growth stalled in FY26 (revenue +2%, EPS -9%); the Q3FY26 result (13-Feb-2026) took the forward
//        P/E from ~55x to ~30x. Rows: from 1-Apr-2025, the last 12 months, and from 13-Feb-2026, each with its own factor.
//   EV/EBITDA (cross-check): EV = price x 5.476 cr shares + Screener-basis net debt (borrowings - cash - investments) at
//        the latest March balance sheet public by then (mid-May), over the next fiscal year's Screener-basis EBITDA.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MAPMYINDIA.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'MAPMYINDIA', 'screener.json'), 'utf8')); // unpatched; cut at ASOF
const { SHARES_MAR26 } = require('./MAPMYINDIA.patch');
const A = M.annual, F = M.forecast.F, ASOF = '2026-09-30', FROM = '2022-06-21', LIST = '2021-12-21', APR25 = '2025-04-01', BREAK = '2026-02-13', Y12 = '2025-09-30';
const SET = ['TCS', 'INFY', 'HCLTECH', 'WIPRO', 'LTM', 'PERSISTENT', 'COFORGE', 'MPHASIS', 'LTTS'];
const PROD = ['KPITTECH', 'TATAELXSI', 'INTELLECT', 'NEWGEN']; // auto-tech and software products: sensitivity set
const half = x => Math.round(x * 2) / 2, r1 = x => Math.round(x * 10) / 10, k = f => 1 + f / 100;
const medOf = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: medOf(v), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const yr = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 1 : +d.slice(0, 4)) + 1; // next full fiscal year (FY ends March)

// ---- EPS / EBITDA bases by fiscal year (actuals: Screener; forecasts: ours)
const rep = {}, EB = {}, OI = {}, TX = {};
A.labels.forEach((l, i) => { rep[yr(l)] = A.eps[i]; EB[yr(l)] = A.ebitda[i]; OI[yr(l)] = A.otherIncome[i]; TX[yr(l)] = A.taxPct[i]; });
F.years.forEach((y, i) => { rep[yr(y)] = F.eps[i]; EB[yr(y)] = F.ebitda[i]; OI[yr(y)] = F.otherIncome[i]; TX[yr(y)] = M.forecast.assumptions.taxRate[i]; });
// EPS before other income (treasury income is ~27% of profit): EPS - other income x (1 - tax rate) / shares
const sh = y => { const i = A.labels.indexOf(`FY${String(y).slice(2)}`); return i >= 0 ? A.pat[i] / A.eps[i] : F.shares; };
const core = {}; Object.keys(rep).forEach(y => { core[y] = rep[y] - OI[y] * (1 - TX[y] / 100) / sh(+y); });
const trough = (by, y) => { const prev = [by[y - 1], by[y - 2], by[y - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[y] > 0) || (pk > 0 && by[y] < 0.5 * pk); };
const pk3 = y => Math.max(...[rep[y - 1], rep[y - 2], rep[y - 3]].filter(v => v != null));
const TROUGH_ROWS = [['FY24', 2024], ['FY25', 2025], ['FY26', 2026], ['FY27E', 2027], ['FY28E', 2028]]
  .map(([y, n]) => ({ y, eps: rep[n], peak: pk3(n), ratio: rep[n] / pk3(n), trough: trough(rep, n) }));

// ---- Series: every weekly close + the 30-Sep close
const PX = S.charts.price.Price.filter(([d]) => d <= ASOF); if (PX.at(-1)[0] < ASOF) PX.push([ASOF, M.price.last]);
const ser = (from, by = rep, to = ASOF) => PX.filter(([d]) => d >= from && d <= to && !trough(rep, fyOf(d))).map(([d, p]) => [d, r1(p / by[fyOf(d)])]);
const ndAt = d => { const y = d.slice(5) >= '05-15' ? +d.slice(0, 4) : +d.slice(0, 4) - 1; const i = A.labels.indexOf(`FY${String(y).slice(2)}`);
  return i < 0 ? null : (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); };
const evSer = from => PX.filter(([d]) => d >= from).map(([d, p]) => [d, r1((p * SHARES_MAR26 + ndAt(d)) / EB[fyOf(d)])]);
const sBase = ser(FROM), sCore = ser(FROM, core), sApr = ser(APR25), sBreak = ser(BREAK), sY12 = ser(Y12), sList = ser(LIST);
const HB = stat(sBase), HCORE = stat(sCore), HAPR = stat(sApr), HBRK = stat(sBreak), HY12 = stat(sY12), HLIST = stat(sList), HEV = stat(evSer(FROM));
const IPO = stat(PX.filter(([d]) => d < FROM).map(([d, p]) => [d, r1(p / rep[fyOf(d)])]));
const BYFY = [2024, 2025, 2026, 2027, 2028].map(y => ({ y: `FY${String(y).slice(2)}${y > 2026 ? 'E' : ''}`, eps: rep[y], ...stat(sBase.filter(([d]) => fyOf(d) === y)) }));

// ---- Sector factor, same window (sector-factor.js method: trailing multiple at the 30-Sep close vs own median since start)
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const ALL = [...SET, ...PROD];
const RAW = Object.fromEntries(ALL.map(s => [s, raw(s)]));
const PEERS = peersAsOf(SET, ASOF), PRODP = peersAsOf(PROD, ASOF);
const P = Object.fromEntries([...PEERS, ...PRODP].map(p => [p.symbol, p]));
const medFrom = (s, ch, key, from) => medI((RAW[s].charts?.[ch]?.[key] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const factorOver = (from, set = SET) => {
  const rows = set.map(s => { const m = medFrom(s, 'pe', 'Price to Earning', from), me = medFrom(s, 'evEbitda', 'EV Multiple', from);
    return { s, cur: P[s].pe, med: m, move: r1((P[s].pe / m - 1) * 100), curEv: P[s].evEbitda, medEv: me, moveEv: r1((P[s].evEbitda / me - 1) * 100) }; });
  return { rows, pe: medI(rows.map(r => r.move)), ev: medI(rows.map(r => r.moveEv)) };
};
const FW = factorOver(FROM), FAPR = factorOver(APR25), FBRK = factorOver(BREAK), FY12 = factorOver(Y12), F5 = factorOver('2021-09-30'), FLIST = factorOver(LIST), FPROD = factorOver(FROM, PROD);
// own de-rating at the as-of close vs own median (shown, never blended)
const ownNow = sBase.at(-1)[1], OWN_MOVE = (ownNow / HB.med - 1) * 100;

// ---- Derived multiples: own median x (1 + same-window factor), nearest half-turn; bull/bear = p75/p25 x the same factor
const MULT = { pe: { base: half(HB.med * k(FW.pe)), bull: half(HB.p75 * k(FW.pe)), bear: half(HB.p25 * k(FW.pe)) },
  ev: { base: half(HEV.med * k(FW.ev)), bull: half(HEV.p75 * k(FW.ev)), bear: half(HEV.p25 * k(FW.ev)) } };
const repSep28 = (rep[2028] + rep[2029]) / 2, coreSep28 = (core[2028] + core[2029]) / 2;
const SENS = [
  ['Base: own median since 21-Jun-2022 (reported EPS) x same-window IT factor (nine names)', HB.med, FW.pe],
  ['Five-year IT factor instead (nine-name set, from 30-Sep-2021)', HB.med, F5.pe],
  ['Auto-tech and software-product factor instead (KPIT, Tata Elxsi, Intellect, Newgen; same window)', HB.med, FPROD.pe],
  ['IPO months included (from the 21-Dec-2021 listing), its own factor', HLIST.med, FLIST.pe],
  ['No sector factor (own median only; not the rule)', HB.med, 0],
  ['FLAGGED, after the growth break: window from 1-Apr-2025, its own factor', HAPR.med, FAPR.pe],
  ['FLAGGED, after the growth break: last 12 months (from 30-Sep-2025), its own factor', HY12.med, FY12.pe],
  ['FLAGGED, after the growth break: from the Q3FY26 result (13-Feb-2026), its own factor', HBRK.med, FBRK.pe],
].map(([k0, med, f]) => { const m = half(med * k(f)); return { k: k0, med, f, m, eps: repSep28, tp: Math.round(m * repSep28) }; });
const chart = sBase, chartEv = evSer(FROM);
module.exports = { ASOF, FROM, LIST, APR25, BREAK, Y12, SET, PROD, P, PEERS, PRODP, FW, FAPR, FBRK, FY12, F5, FLIST, FPROD, HB, HCORE, HAPR, HBRK, HY12, HLIST, HEV, IPO, BYFY,
  MULT, SENS, TROUGH_ROWS, chart, chartEv, rep, core, OI, repSep28, coreSep28, EB, half, medOf, medI, r1, k, fyOf, PX, ownNow, OWN_MOVE };
if (require.main === module) {
  console.log('HB', HB, '\nHCORE', HCORE.med, 'HAPR', HAPR.med, HAPR.n, 'HBRK', HBRK.med, HBRK.n, 'HY12', HY12.med, HY12.n, 'HLIST', HLIST.med, HLIST.n, '\nHEV', HEV, '\nIPO', IPO, '\nBYFY', JSON.stringify(BYFY));
  console.log('factors W', FW.pe, FW.ev, 'APR', FAPR.pe, 'BRK', FBRK.pe, 'Y12', FY12.pe, 'F5', F5.pe, F5.ev, 'LIST', FLIST.pe, 'PROD', FPROD.pe, FPROD.ev, '\nMULT', JSON.stringify(MULT), 'ownNow', ownNow, r1(OWN_MOVE));
  FW.rows.forEach(r => console.log('  ', r.s, r.cur, r1(r.med), r.move, '|', r.curEv, r1(r.medEv), r.moveEv));
  FPROD.rows.forEach(r => console.log('  PROD', r.s, r.cur, r1(r.med), r.move, '|', r.curEv, r1(r.medEv), r.moveEv));
  SENS.forEach(s => console.log(' ', s.k.slice(0, 70), r1(s.med), r1(s.f), '->', s.m, 'x', s.eps.toFixed(2), '=', s.tp));
  console.log('trough', JSON.stringify(TROUGH_ROWS), '\nfirst', sBase[0], 'last', sBase.at(-1), 'evlast', chartEv.at(-1), chartEv[0], 'core', JSON.stringify(core));
}
