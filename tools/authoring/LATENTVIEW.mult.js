// LATENTVIEW: own one-year-forward P/E and EV/EBITDA history since listing, the trough test, the IT sector factor over the
// SAME window, the derived target multiples and the sensitivity set (PLAYBOOK §4 and §7c: listed Nov-2021, so the own window
// is shorter than five years and pairs with the peers' move over the same window; a name outside the IT set -> the full
// nine-name set's median, as IKS, SAGILITY and INDGN; regime-break windows as flagged rows, 1-Dec rule).
//   Listing: 23-Nov-2021 at Rs197 (issue 326x subscribed; opened at Rs530). Screener's weekly prices start 26-Nov-2021.
//   Window: from 23-May-2022, six months after listing (IKS / SAGILITY / INDGN precedent). Evidence: the trailing P/E fell
//        from 154x on the first weekly close to 99x in Apr-2022 and 61x in Jun-2022, then held 56-63x to Dec-2022; the
//        six-month lock-in on pre-IPO shares ended in the same month. Other starts are rows.
//   P/E: price / the next full fiscal year's EPS attributable to owners (Apr-Mar dates -> the following FY: FY24 actual for
//        May-2022 to Mar-2023 ... FY26 actual for Apr-2024 to Mar-2025, FY27E for Apr-2025 to Mar-2026, FY28E from Apr-2026;
//        our forecasts for FY27-28E). No exceptional items of size in the window (Decision Point transaction costs
//        Rs5.5 cr in FY25, Rs7.6 cr in FY26 stay in EPS, as the brokers' reported EPS does).
//   EV/EBITDA (cross-check): EV = price x 20.69 cr shares + Screener-basis net debt (borrowings incl. leases - cash -
//        investments) at the latest March balance sheet public by then (mid-May), over the next fiscal year's Screener-basis
//        EBITDA. Screener leaves some bank deposits in other assets (Rs142 cr at Mar-26), so historical EV is a little high.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'LATENTVIEW.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'LATENTVIEW', 'screener.json'), 'utf8')); // unpatched; cut at ASOF
const { SHARES_ASOF } = require('./LATENTVIEW.patch');
const A = M.annual, F = M.forecast.F, ASOF = '2026-09-30', FROM = '2022-05-23', LIST = '2021-11-23', APR25 = '2025-04-01', BREAK = '2026-02-13', Y12 = '2025-09-30', Y3 = '2023-09-30';
const SET = ['TCS', 'INFY', 'HCLTECH', 'WIPRO', 'LTM', 'PERSISTENT', 'COFORGE', 'MPHASIS', 'LTTS'];
const MID = ['PERSISTENT', 'COFORGE', 'MPHASIS', 'LTTS', 'KPITTECH', 'CYIENT', 'ZENSARTECH', 'BSOFT'];
const half = x => Math.round(x * 2) / 2, r1 = x => Math.round(x * 10) / 10, k = f => 1 + f / 100;
const medOf = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: medOf(v), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const yr = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 1 : +d.slice(0, 4)) + 1; // next full fiscal year (FY ends March)

// ---- EPS / EBITDA bases by fiscal year (actuals: Screener, owners' profit; forecasts: ours)
const rep = {}, EB = {};
A.labels.forEach((l, i) => { rep[yr(l)] = A.eps[i]; EB[yr(l)] = A.ebitda[i]; });
F.years.forEach((y, i) => { rep[yr(y)] = F.eps[i]; EB[yr(y)] = F.ebitda[i]; });
const trough = (by, y) => { const prev = [by[y - 1], by[y - 2], by[y - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[y] > 0) || (pk > 0 && by[y] < 0.5 * pk); };
const pk3 = y => Math.max(...[rep[y - 1], rep[y - 2], rep[y - 3]].filter(v => v != null));
const TROUGH_ROWS = [['FY24', 2024], ['FY25', 2025], ['FY26', 2026], ['FY27E', 2027], ['FY28E', 2028]]
  .map(([y, n]) => ({ y, eps: rep[n], peak: pk3(n), ratio: rep[n] / pk3(n), trough: !(rep[n] > 0) || rep[n] < 0.5 * pk3(n) }));

// ---- Series: every weekly close + the 30-Sep close
const PX = S.charts.price.Price.filter(([d]) => d <= ASOF); if (PX.at(-1)[0] < ASOF) PX.push([ASOF, M.price.last]);
const ser = (from, to = ASOF) => PX.filter(([d]) => d >= from && d <= to && !trough(rep, fyOf(d))).map(([d, p]) => [d, r1(p / rep[fyOf(d)])]);
const ndAt = d => { const y = d.slice(5) >= '05-15' ? +d.slice(0, 4) : +d.slice(0, 4) - 1; const i = A.labels.indexOf(`FY${String(y).slice(2)}`);
  return i < 0 ? null : (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); };
const evSer = from => PX.filter(([d]) => d >= from).map(([d, p]) => [d, r1((p * SHARES_ASOF + ndAt(d)) / EB[fyOf(d)])]);
const sBase = ser(FROM), sApr = ser(APR25), sBreak = ser(BREAK), sY12 = ser(Y12), sY3 = ser(Y3), sList = ser(LIST);
const HB = stat(sBase), HAPR = stat(sApr), HBRK = stat(sBreak), HY12 = stat(sY12), HY3 = stat(sY3), HLIST = stat(sList), HEV = stat(evSer(FROM));
const IPO = stat(PX.filter(([d]) => d < FROM).map(([d, p]) => [d, r1(p / rep[fyOf(d)])]));
const BYFY = [2024, 2025, 2026, 2027, 2028].map(y => ({ y: `FY${String(y).slice(2)}${y > 2026 ? 'E' : ''}`, eps: rep[y], ...stat(sBase.filter(([d]) => fyOf(d) === y)) }));

// ---- Sector factor, same window (sector-factor.js method: trailing multiple at the 30-Sep close vs own median since start)
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const ALL = [...new Set([...SET, ...MID])];
const RAW = Object.fromEntries(ALL.map(s => [s, raw(s)]));
const PEERS = peersAsOf(SET, ASOF), MIDP = peersAsOf(MID.filter(s => !SET.includes(s)), ASOF);
const P = Object.fromEntries([...PEERS, ...MIDP].map(p => [p.symbol, p]));
const medFrom = (s, ch, key, from) => medI((RAW[s].charts?.[ch]?.[key] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const factorOver = (from, set = SET) => {
  const rows = set.map(s => { const m = medFrom(s, 'pe', 'Price to Earning', from), me = medFrom(s, 'evEbitda', 'EV Multiple', from);
    return { s, cur: P[s].pe, med: m, move: r1((P[s].pe / m - 1) * 100), curEv: P[s].evEbitda, medEv: me, moveEv: r1((P[s].evEbitda / me - 1) * 100) }; });
  return { rows, pe: medI(rows.map(r => r.move)), ev: medI(rows.map(r => r.moveEv)) };
};
const FW = factorOver(FROM), FAPR = factorOver(APR25), FBRK = factorOver(BREAK), FY12 = factorOver(Y12), FY3 = factorOver(Y3), F5 = factorOver('2021-09-30'), FLIST = factorOver(LIST), FMID = factorOver(FROM, MID);
// Latent View's own trailing P/E at the as-of close against its own median over the window (for the regime-break flag)
const ownPe = (S.charts.pe['Price to Earning'] || []).filter(([d, x]) => d >= FROM && d <= ASOF && x > 0);
const OWN_TRAIL = { med: medI(ownPe.map(x => x[1])), cur: ownPe.at(-1)[1], asOf: ownPe.at(-1)[0] }; OWN_TRAIL.move = (OWN_TRAIL.cur / OWN_TRAIL.med - 1) * 100;

// ---- Derived multiples: own median x (1 + same-window factor), nearest half-turn; bull/bear = p75/p25 x the same factor
const MULT = { pe: { base: half(HB.med * k(FW.pe)), bull: half(HB.p75 * k(FW.pe)), bear: half(HB.p25 * k(FW.pe)) },
  ev: { base: half(HEV.med * k(FW.ev)), bull: half(HEV.p75 * k(FW.ev)), bear: half(HEV.p25 * k(FW.ev)) } };
const repSep28 = (rep[2028] + rep[2029]) / 2;
const SENS = [
  ['Base: own median since 23-May-2022 x same-window IT factor (nine names)', HB.med, FW.pe],
  ['Five-year IT factor instead (nine-name set, from 30-Sep-2021)', HB.med, F5.pe],
  ['Mid-cap IT set factor instead (Persistent, Coforge, Mphasis, LTTS, KPIT, Cyient, Zensar, Birlasoft; same window)', HB.med, FMID.pe],
  ['IPO months included (from the 23-Nov-2021 listing), its own factor', HLIST.med, FLIST.pe],
  ['Three-year window from 30-Sep-2023, its own factor', HY3.med, FY3.pe],
  ['FLAGGED: window from 1-Apr-2025, its own factor', HAPR.med, FAPR.pe],
  ['FLAGGED: last 12 months (from 30-Sep-2025), its own factor', HY12.med, FY12.pe],
  ['FLAGGED: post-break window from 13-Feb-2026, its own factor', HBRK.med, FBRK.pe],
  ['No sector factor (own median only; not the rule)', HB.med, 0],
].map(([k0, med, f]) => { const m = half(med * k(f)); return { k: k0, med, f, m, eps: repSep28, tp: Math.round(m * repSep28) }; });
const chart = sBase, chartEv = evSer(FROM);
module.exports = { ASOF, FROM, LIST, APR25, BREAK, Y12, Y3, SET, MID, P, PEERS, MIDP, FW, FAPR, FBRK, FY12, FY3, F5, FLIST, FMID, HB, HAPR, HBRK, HY12, HY3, HLIST, HEV, IPO, BYFY, OWN_TRAIL,
  MULT, SENS, TROUGH_ROWS, chart, chartEv, rep, repSep28, EB, half, medOf, medI, r1, k, fyOf, PX };
if (require.main === module) {
  console.log('HB', HB, '\nHAPR', HAPR.med, HAPR.n, 'HBRK', HBRK.med, HBRK.n, 'HY12', HY12.med, HY12.n, 'HY3', HY3.med, 'HLIST', HLIST.med, HLIST.n, '\nHEV', HEV, '\nIPO', IPO, '\nBYFY', JSON.stringify(BYFY));
  console.log('factors W', FW.pe, FW.ev, 'APR', FAPR.pe, 'BRK', FBRK.pe, 'Y12', FY12.pe, 'Y3', FY3.pe, 'F5', F5.pe, F5.ev, 'LIST', FLIST.pe, 'MID', FMID.pe, FMID.ev, '\nMULT', JSON.stringify(MULT), 'OWN', JSON.stringify(OWN_TRAIL));
  FW.rows.forEach(r => console.log('  ', r.s, r.cur, r1(r.med), r.move, '|', r.curEv, r1(r.medEv), r.moveEv));
  SENS.forEach(s => console.log(' ', s.k.slice(0, 70), r1(s.med), r1(s.f), '->', s.m, 'x', s.eps.toFixed(2), '=', s.tp));
  console.log('trough', JSON.stringify(TROUGH_ROWS), '\nfirst', sBase[0], 'last', sBase.at(-1), 'evlast', chartEv.at(-1), chartEv[0]);
}
