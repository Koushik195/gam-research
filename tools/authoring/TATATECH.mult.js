// TATATECH: own one-year-forward P/E and EV/EBITDA since the post-listing months, the trough test, the IT sector factor
// over the SAME window (full nine-name set: Tata Technologies is outside it), the derived target multiples and the
// sensitivity set (PLAYBOOK §4 and §7c: recent listing; regime break as a sensitivity). Computed on every weekly close
// (forwardSeries keeps every 5th point, too few for a 28-month window).
//   Listing: IPO 22-24 Nov 2023 at Rs500 (pure offer for sale by Tata Motors, Alpha TC (TPG) and Tata Capital Growth Fund I,
//        Rs3,042.5 cr, ~69x subscribed); listed 30-Nov-2023 at Rs1,200 (+140%). Screener prices start 1-Dec-2023.
//   Window: from 1-Jun-2024 (first weekly close 7-Jun-2024), six months after listing: the IPO months (Rs1,000-1,240,
//        60-75x forward earnings on listing flows) are skipped, and the anchor (30/90-day) and six-month pre-IPO lock-ins
//        had expired. Other starts are sensitivity rows.
//   P/E: price / the next full fiscal year's EPS (house mapping: Apr-Mar dates use the year after the current one). Base EPS
//        is before exceptional items: FY26 Rs633.2 cr (company: Labour Codes Rs83.7 cr and ES-Tec acquisition costs Rs24.0 cr
//        pre-tax, Rs86.6 cr after tax) on the FY26 share base; FY27E-28E are ours and carry none. Reported EPS is a row.
//   Trough rule (on that EPS): forward EPS a loss or below half the highest EPS of the previous three years: none.
//   Regime break: the post-listing de-rating ran to Feb-2025 (forward P/E ~65x in mid-2024, ~40x by Mar-2025). Per the
//        1-Dec decision the base keeps the rule as written; the post-break window (from 1-Mar-2025) is a row.
//   EV/EBITDA (cross-check): EV = price x that year's shares + borrowings - cash - investments (Mar-26 also less net ICDs
//        after the ES-Tec earn-out) at the latest March balance sheet public by end-May, over the next full year's EBITDA.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TATATECH.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'TATATECH', 'screener.json'), 'utf8'));
const A = M.annual, F = M.forecast.F, ASOF = '2026-09-30', FROM = '2024-06-01', LIST = '2023-12-01', ALT = '2025-10-01', BREAK = '2025-03-01', W5 = '2021-09-30';
const SET = ['TCS', 'INFY', 'HCLTECH', 'WIPRO', 'LTM', 'PERSISTENT', 'COFORGE', 'MPHASIS', 'LTTS'], ERD = ['TATAELXSI', 'KPITTECH', 'CYIENT', 'LTTS'];
const half = x => Math.round(x * 2) / 2, r1 = x => Math.round(x * 10) / 10, k = f => 1 + f / 100;
const medOf = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: medOf(v), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const yr = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 2 : +d.slice(0, 4) + 1);

// ---- EPS bases (March years). Actuals: Screener (attributable = Net Profit); forecasts: ours
const PAT26_PRE_EXC = 633.2; // Rs cr, FY26 net income before one-offs (Q4FY26 fact sheet; AR FY26 exceptional-items note)
const b = A.labels.length - 1, SH26 = A.pat[b] / A.eps[b];
const rep = {}, EBITDA = {}, ND = {}, SH = {};
A.labels.forEach((l, i) => { if (A.eps[i] != null) rep[yr(l)] = A.eps[i]; EBITDA[yr(l)] = A.ebitda[i]; SH[yr(l)] = A.eps[i] ? A.pat[i] / A.eps[i] : null; ND[yr(l)] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); });
ND[2026] -= M.forecast.assumptions.otherTreasury.base;
F.years.forEach((y, i) => { rep[yr(y)] = F.eps[i]; EBITDA[yr(y)] = F.ebitda[i]; });
const EPS26ADJ = PAT26_PRE_EXC / SH26, adj = { ...rep, 2026: EPS26ADJ };
const trough = (by, y) => { const prev = [by[y - 1], by[y - 2], by[y - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[y] > 0) || (pk > 0 && by[y] < 0.5 * pk); };
const TROUGH_ROWS = [2025, 2026, 2027, 2028].map(y => { const pk = Math.max(...[adj[y - 1], adj[y - 2], adj[y - 3]].filter(v => v != null)); return { y: `FY${String(y).slice(2)}${y > 2026 ? 'E' : ''}`, eps: adj[y], peak: pk, ratio: adj[y] / pk, trough: trough(adj, y) }; });

// ---- P/E and EV/EBITDA series (every weekly close + the as-of close)
const PX = S.charts.price.Price.filter(([d]) => d <= ASOF); if (PX.at(-1)[0] < ASOF) PX.push([ASOF, M.price.last]);
const ser = (from, by, to = ASOF) => PX.filter(([d]) => d >= from && d <= to && !trough(by, fyOf(d))).map(([d, p]) => [d, r1(p / by[fyOf(d)])]);
const bsYear = d => (d.slice(5) >= '05-31' ? +d.slice(0, 4) : +d.slice(0, 4) - 1);
const evSer = from => PX.filter(([d]) => d >= from).map(([d, p]) => { const y = bsYear(d); return [d, r1((p * (SH[y] || SH26) + ND[y]) / EBITDA[fyOf(d)])]; });
const sBase = ser(FROM, adj), sRep = ser(FROM, rep), sAlt = ser(ALT, adj), sBreak = ser(BREAK, adj), sList = ser(LIST, adj);
const HB = stat(sBase), HR = stat(sRep), HALT = stat(sAlt), HBRK = stat(sBreak), HLIST = stat(sList), HEV = stat(evSer(FROM));
const byFy = [2025, 2026, 2027].map(y => { const s = sBase.filter(([d]) => fyOf(d) === y + 1); return [`FY${String(y).slice(2)}`, s.length ? stat(s).med : null, s.length]; });

// ---- Sector factor, same window (sector-factor.js method: trailing multiple at the 30-Sep close vs own median since start)
const PEERS = peersAsOf([...SET, 'TECHM'], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ERDP = peersAsOf(['TATAELXSI', 'KPITTECH', 'CYIENT', 'TATATECH'], ASOF); ERDP.forEach(p => (P[p.symbol] = p));
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const RAW = Object.fromEntries([...SET, 'TECHM', ...ERD, 'TATATECH'].map(s => [s, raw(s)]));
const medFrom = (s, ch, key, from) => medI((RAW[s].charts?.[ch]?.[key] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const factorOver = (from, set = SET) => {
  const rows = set.map(s => { const m = medFrom(s, 'pe', 'Price to Earning', from), me = medFrom(s, 'evEbitda', 'EV Multiple', from);
    return { s, cur: P[s].pe, med: m, move: r1((P[s].pe / m - 1) * 100), curEv: P[s].evEbitda, medEv: me, moveEv: r1((P[s].evEbitda / me - 1) * 100) }; });
  return { rows, pe: medI(rows.map(r => r.move)), ev: medI(rows.map(r => r.moveEv)) };
};
const FW = factorOver(FROM), FALT = factorOver(ALT), FBRK = factorOver(BREAK), F5 = factorOver(W5), FLIST = factorOver(LIST), FERD = factorOver(FROM, ERD);
const OWN = factorOver(FROM, ['TATATECH']).rows[0];
const REF = { w: { pe: -30.5, ev: -32.3 }, f5: { pe: -31.3, ev: -34.6 }, erd: { pe: -37.1, ev: -39.5 } }; // sector-factor.js runs / brief
[['window', FW, REF.w], ['five-year', F5, REF.f5], ['ER&D', FERD, REF.erd]].forEach(([n, f, r]) => { if (Math.abs(f.pe - r.pe) > 0.05 || Math.abs(f.ev - r.ev) > 0.05) console.warn(`WARNING: TATATECH ${n} factor ${f.pe.toFixed(2)}% / ${f.ev.toFixed(2)}% vs ${r.pe}% / ${r.ev}%`); });

// ---- Derived multiples: own median x (1 + same-window factor), nearest half-turn; bull/bear = p75/p25 x the same factor
const MULT = { pe: { base: half(HB.med * k(FW.pe)), bull: half(HB.p75 * k(FW.pe)), bear: half(HB.p25 * k(FW.pe)) },
  ev: { base: half(HEV.med * k(FW.ev)), bull: half(HEV.p75 * k(FW.ev)), bear: half(HEV.p25 * k(FW.ev)) } };
const SENS = [
  ['Base: own median since 1-Jun-2024 (EPS before exceptional items) × same-window factor', HB.med, FW.pe],
  ['Reported EPS (FY26 after the Labour Codes and ES-Tec charges)', HR.med, FW.pe],
  ['Five-year sector factor instead (full nine-name set, from 30-Sep-2021)', HB.med, F5.pe],
  ['ER&D factor instead (Tata Elxsi, KPIT, Cyient, LTTS; same window)', HB.med, FERD.pe],
  ['Post-break window from 1-Mar-2025 (after the post-listing de-rating), its own factor', HBRK.med, FBRK.pe],
  ['Window from 1-Oct-2025 (last 12 months), its own factor', HALT.med, FALT.pe],
  ['IPO months included (from the 1-Dec-2023 first close), its own factor', HLIST.med, FLIST.pe],
  ['No sector factor (own median only; not the rule)', HB.med, 0],
].map(([k0, med, f]) => ({ k: k0, med, f, m: half(med * k(f)) }));
module.exports = { FROM, LIST, ALT, BREAK, W5, SET, ERD, P, PEERS, ERDP, FW, FALT, FBRK, F5, FLIST, FERD, OWN, REF, HB, HR, HALT, HBRK, HLIST, HEV, MULT, SENS, TROUGH_ROWS, byFy,
  chart: sBase, chartRep: sRep, chartList: sList, chartEv: evSer(FROM), rep, adj, EBITDA, ND, SH26, EPS26ADJ, PAT26_PRE_EXC, fyOf, half, medOf, medI, r1, k, stat, pctl };
if (require.main === module) {
  console.log('EPS adj', JSON.stringify(adj), '\nEBITDA', JSON.stringify(EBITDA), '\nND', JSON.stringify(ND));
  console.log('HB', HB, '\nHR', HR.med, 'HALT', HALT.med, HALT.n, 'HBRK', HBRK.med, HBRK.n, 'HLIST', HLIST.med, HLIST.n, '\nHEV', HEV, '\nbyFy', JSON.stringify(byFy));
  console.log('factors', FW.pe, FW.ev, 'alt', FALT.pe, 'brk', FBRK.pe, 'f5', F5.pe, 'list', FLIST.pe, 'erd', FERD.pe, FERD.ev, 'own', OWN.move, '\nMULT', JSON.stringify(MULT));
  SENS.forEach(s => console.log(' ', s.k, r1(s.med), s.f, '->', s.m));
  console.log('trough', JSON.stringify(TROUGH_ROWS), 'last', sBase.at(-1), 'first', sBase[0]);
}
