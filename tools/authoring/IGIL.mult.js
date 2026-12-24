// IGIL: own one-year-forward P/E and EV/EBITDA history since listing, the trough test, the sector factor over the SAME window,
// the derived target multiples and the sensitivity set (PLAYBOOK §4 and §7c: recent listing -> skip the IPO months, pair the
// own median with the peers' move over the same window; thin-peer rule). Computed on every weekly close (short history).
//   Listing: 20-Dec-2024 at an issue price of Rs417 (fresh issue Rs1,475 cr + offer for sale Rs2,750 cr). Screener's weekly
//        prices start 20-Dec-2024.
//   Window: from 20-Jun-2025, six months after listing (INDGN / IKS / SAGILITY precedent): the IPO months carry listing flows,
//        the anchor lock-ins (30 / 90 days) and a fall from Rs587 to Rs300-ish. Other starts are rows.
//   P/E: price / the next full fiscal year's EPS (Apr-Mar dates -> the following FY: FY26 actual for Dec-2024 to Mar-2025, FY27E
//        for Apr-2025 to Mar-2026, FY28E from Apr-2026). IGI reported calendar years until Dec-2025, so for 2025 dates the
//        'next full year' is really CY2026; we keep the house April-March convention and use our FY27E (Apr-2026 to Mar-2027),
//        three months later. All forward EPS inside the base window are therefore our forecasts.
//   EV/EBITDA (cross-check): EV = price x 43.22 cr shares - net cash at the latest balance sheet public by then (Dec-2024 until
//        20-May-2026, then Mar-2026), net cash = cash, all bank deposits and (Dec-2024) the IPO money still in escrow, less leases.
//   PEER SET (thin-peer rule; no listed certification lab anywhere in our data). Base = the consumer/jewellery set settled at the
//        top of TITAN.ctx.js for a jewellery-linked name outside it: TITAN, KALYANKJIL, DMART, TRENT, METROBRAND, BATAINDIA,
//        PAGEIND (IGI's volumes are the diamond-jewellery trade; Screener files it under commercial services). Rows: jewellers only
//        (TITAN, KALYANKJIL, SENCO), the capital-market set of 544467.ctx.js (CDSL, BSE, MCX, CAMS, KFINTECH: fee-per-transaction
//        'toll' franchises), credit-rating agencies (CRISIL, ICRA, CARERATING: paid to certify quality). The REDINGTON question
//        (a borrowed set's move reflecting another industry's news) is answered in the report with these rows.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'IGIL.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'IGIL', 'screener.json'), 'utf8')); // unpatched; cut at ASOF
const { SHARES } = require('./IGIL.patch');
const A = M.annual, F = M.forecast.F, ASOF = '2026-09-30', FROM = '2025-06-20', LIST = '2024-12-20', Y12 = '2025-09-30', CY26 = '2026-01-01';
const SET = ['TITAN', 'KALYANKJIL', 'DMART', 'TRENT', 'METROBRAND', 'BATAINDIA', 'PAGEIND'], JEW = ['TITAN', 'KALYANKJIL', 'SENCO'];
const CAP = ['CDSL', 'BSE', 'MCX', 'CAMS', 'KFINTECH'], RAT = ['CRISIL', 'ICRA', 'CARERATING'];
const half = x => Math.round(x * 2) / 2, r1 = x => Math.round(x * 10) / 10, k = f => 1 + f / 100;
const medOf = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: medOf(v), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const yr = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 1 : +d.slice(0, 4)) + 1; // next full fiscal year (FY ends March)

// ---- EPS / EBITDA by fiscal year (FY26 actual = Apr-2025 to Mar-2026 from the patch; forecasts ours)
const rep = {}, EB = {};
A.labels.forEach((l, i) => { if (/^FY/.test(l)) { rep[yr(l)] = A.eps[i]; EB[yr(l)] = A.ebitda[i]; } });
rep[2025] = 4.419e3 / 10 / SHARES; // FY25 (Apr-2024 to Mar-2025) PAT Rs441.9 cr from the four quarters (segments.json) / 43.22 cr shares: trough test only
F.years.forEach((y, i) => { rep[yr(y)] = F.eps[i]; EB[yr(y)] = F.ebitda[i]; });
const trough = y => { const prev = [rep[y - 1], rep[y - 2], rep[y - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(rep[y] > 0) || (pk > 0 && rep[y] < 0.5 * pk); };
const TROUGH_ROWS = [2026, 2027, 2028, 2029].map(n => { const pk = Math.max(...[rep[n - 1], rep[n - 2], rep[n - 3]].filter(v => v != null)); return { y: `FY${String(n).slice(2)}${n > 2026 ? 'E' : ''}`, eps: rep[n], peak: pk, ratio: rep[n] / pk, trough: trough(n) }; });

// ---- Series: every weekly close + the 30-Sep close
const PX = S.charts.price.Price.filter(([d]) => d <= ASOF); if (PX.at(-1)[0] < ASOF) PX.push([ASOF, M.price.last]);
const ser = (from, to = ASOF) => PX.filter(([d]) => d >= from && d <= to && !trough(fyOf(d))).map(([d, p]) => [d, r1(p / rep[fyOf(d)])]);
const NETCASH = { dec24: 388 + 3.5 + 233.0 + 187.0 - 145, mar26: 273 + 527.7 - 143 }; // Rs cr: Screener cash + deposits >12m (+ IPO escrow Dec-24) - leases
const ncAt = d => (d >= '2026-05-20' ? NETCASH.mar26 : NETCASH.dec24);
const evSer = from => PX.filter(([d]) => d >= from).map(([d, p]) => [d, r1((p * SHARES - ncAt(d)) / EB[fyOf(d)])]);
const sBase = ser(FROM), sY12 = ser(Y12), sList = ser(LIST), sCy26 = ser(CY26);
const HB = stat(sBase), HY12 = stat(sY12), HLIST = stat(sList), HCY = stat(sCy26), HEV = stat(evSer(FROM));
const IPO = stat(PX.filter(([d]) => d < FROM).map(([d, p]) => [d, r1(p / rep[fyOf(d)])]));
const BYFY = [2026, 2027, 2028].map(y => ({ y: `FY${String(y).slice(2)}${y > 2026 ? 'E' : ''}`, eps: rep[y], ...(sList.some(([d]) => fyOf(d) === y) ? stat(sList.filter(([d]) => fyOf(d) === y && d >= (y === 2026 ? LIST : FROM))) : {}) }));

// ---- Sector factor, same window (sector-factor.js method: trailing multiple at the 30-Sep close vs own median since start)
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const ALL = [...new Set([...SET, ...JEW, ...CAP, ...RAT])];
const RAW = Object.fromEntries(ALL.map(s => [s, raw(s)]));
const PEERS = peersAsOf(SET, ASOF), OTH = peersAsOf(ALL.filter(s => !SET.includes(s)), ASOF);
const P = Object.fromEntries([...PEERS, ...OTH].map(p => [p.symbol, p]));
const medFrom = (s, ch, key, from) => medOf((RAW[s].charts?.[ch]?.[key] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const factorOver = (from, set = SET) => {
  const rows = set.map(s => { const m = medFrom(s, 'pe', 'Price to Earning', from), me = medFrom(s, 'evEbitda', 'EV Multiple', from);
    return { s, cur: P[s].pe, med: m, move: r1((P[s].pe / m - 1) * 100), curEv: P[s].evEbitda, medEv: me, moveEv: r1((P[s].evEbitda / me - 1) * 100) }; });
  return { rows, pe: medOf(rows.map(r => r.move)), ev: medOf(rows.map(r => r.moveEv)) };
};
const FW = factorOver(FROM), FY12 = factorOver(Y12), FLIST = factorOver(LIST), FCY = factorOver(CY26), FJEW = factorOver(FROM, JEW), FCAP = factorOver(FROM, CAP), FRAT = factorOver(FROM, RAT), F5 = factorOver('2021-09-30');
const OWNMOVE = r1((M.price.last / F.eps[1] / HB.med - 1) * 100); // IGIL's own forward P/E at 30-Sep vs its window median

// ---- Derived multiples: own median x (1 + same-window factor), nearest half-turn; bull/bear = p75/p25 x the same factor
const MULT = { pe: { base: half(HB.med * k(FW.pe)), bull: half(HB.p75 * k(FW.pe)), bear: half(HB.p25 * k(FW.pe)) },
  ev: { base: half(HEV.med * k(FW.ev)), bull: half(HEV.p75 * k(FW.ev)), bear: half(HEV.p25 * k(FW.ev)) } };
const repSep28 = (rep[2028] + rep[2029]) / 2;
const SENS = [
  ['Base: own median since 20-Jun-2025 x same-window move of the consumer/jewellery set (7 names, TITAN.ctx.js)', HB.med, FW.pe],
  ['Jewellers only (Titan, Kalyan, Senco Gold), same window', HB.med, FJEW.pe],
  ['Capital-market "toll" franchises (CDSL, BSE, MCX, CAMS, KFin; 544467.ctx.js set), same window', HB.med, FCAP.pe],
  ['Credit-rating agencies (CRISIL, ICRA, CARE), same window', HB.med, FRAT.pe],
  ['Five-year move of the consumer/jewellery set instead (from 30-Sep-2021)', HB.med, F5.pe],
  ['12-month window from 30-Sep-2025, its own factor', HY12.med, FY12.pe],
  ['Window from 1-Jan-2026 (after the calendar-year EPS base fell away), its own factor', HCY.med, FCY.pe],
  ['IPO months included (from the 20-Dec-2024 listing), its own factor', HLIST.med, FLIST.pe],
  ['No sector factor (own median only; not the rule)', HB.med, 0],
].map(([k0, med, f]) => { const m = half(med * k(f)); return { k: k0, med, f, m, eps: repSep28, tp: Math.round(m * repSep28) }; });
const chart = sList, chartEv = evSer(LIST);
module.exports = { ASOF, FROM, LIST, Y12, CY26, SET, JEW, CAP, RAT, P, PEERS, OTH, FW, FY12, FLIST, FCY, FJEW, FCAP, FRAT, F5, HB, HY12, HLIST, HCY, HEV, IPO, BYFY, OWNMOVE,
  MULT, SENS, TROUGH_ROWS, chart, chartEv, rep, repSep28, EB, NETCASH, half, medOf, r1, k, fyOf, PX };
if (require.main === module) {
  console.log('HB', HB, '\nHY12', HY12.med, HY12.n, 'HLIST', HLIST.med, HLIST.n, 'HCY', HCY.med, HCY.n, '\nHEV', HEV, '\nIPO', IPO, '\nBYFY', JSON.stringify(BYFY), 'ownMove', OWNMOVE);
  console.log('factors W', FW.pe, FW.ev, 'Y12', FY12.pe, 'LIST', FLIST.pe, 'CY', FCY.pe, 'JEW', FJEW.pe, 'CAP', FCAP.pe, FCAP.ev, 'RAT', FRAT.pe, FRAT.ev, 'F5', F5.pe, '\nMULT', JSON.stringify(MULT));
  [FW, FJEW, FCAP, FRAT].forEach(X => X.rows.forEach(r => console.log('  ', r.s, r.cur, r1(r.med), r.move, '|', r.curEv, r1(r.medEv), r.moveEv)));
  SENS.forEach(s => console.log(' ', s.k.slice(0, 70), r1(s.med), s.f, '->', s.m, 'x', s.eps.toFixed(2), '=', s.tp));
  console.log('trough', JSON.stringify(TROUGH_ROWS), '\nfirst', sBase[0], 'last', sBase.at(-1), 'ev', evSer(FROM).at(-1), NETCASH);
}
