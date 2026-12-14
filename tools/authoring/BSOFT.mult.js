// BSOFT: own one-year-forward P/E and EV/EBITDA since Apr-2021 (house forwardMedian points), the trough test, the regime-break
// check, the IT sector factor (Birlasoft is outside the nine-name set, so the full set's five-year median applies), the
// derived target multiples and the sensitivity rows (PLAYBOOK §4 and §7c; 1-Dec decision on regime breaks).
//   Window: Apr-2021 onward is wholly post-restructuring (the KPIT IT-services merger and engineering demerger took effect in
//        Jan-2019; equity capital Rs55-56 cr in every year since FY19, one buyback of 7.8 m shares in Aug-2022), so the price
//        and EPS series are clean over it. No turnaround rule (no loss or near-zero EPS in the window).
//   P/E: price / the next full fiscal year's EPS (house mapping). Base EPS is before one-offs: FY23 adds back the Rs151 cr
//        Invacare provision after 25% tax (company PAT Rs331.6 cr -> Rs444.9 cr); FY26 is the company's adjusted EPS Rs22.14
//        (before the Labour Codes charge and the one-time US federal tax provision). FY27E-29E are ours. Reported EPS is a row.
//   Trough rule (on that EPS): none - see TROUGH_ROWS.
//   EV/EBITDA (cross-check): EV = price x that year's shares + borrowings (incl. leases) - cash - investments at the latest
//        March balance sheet public by end-May, over the next full year's EBITDA (FY23 before the Invacare provision).
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BSOFT.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'BSOFT', 'screener.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'BSOFT', 'research', 'company.json'), 'utf8'));
const A = M.annual, F = M.forecast.F, ASOF = '2026-09-30', FROM = '2021-04-01', W5 = '2021-09-30', BREAK = '2025-04-01', L6 = '2026-04-01';
const SET = ['TCS', 'INFY', 'HCLTECH', 'WIPRO', 'LTM', 'PERSISTENT', 'COFORGE', 'MPHASIS', 'LTTS'], MID4 = ['COFORGE', 'PERSISTENT', 'MPHASIS', 'LTTS'];
const half = x => Math.round(x * 2) / 2, r1 = x => Math.round(x * 10) / 10, k = f => 1 + f / 100;
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: pctl(v, 0.5), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const yr = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 2 : +d.slice(0, 4) + 1);

// ---- EPS bases. rep = what forwardSeries uses (Screener's EPS for actuals, ours for forecasts)
const SR = S.tables['profit-loss'], rep = {}, EBITDA = {}, ND = {}, SH = {};
SR.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) rep[+p.slice(4)] = SR.rows['EPS in Rs'][i]; });
A.labels.forEach((l, i) => { EBITDA[yr(l)] = A.ebitda[i]; SH[yr(l)] = A.eps[i] ? A.pat[i] / A.eps[i] : null; ND[yr(l)] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); });
F.years.forEach((y, i) => { rep[yr(y)] = F.eps[i]; EBITDA[yr(y)] = F.ebitda[i]; });
EBITDA[2023] += C.fy23.invacareProvisionCr; // before the one-time Invacare provision
const adj = { ...rep, 2023: rep[2023] * C.fy23.patPreProvCr / C.fy23.patCr, 2026: C.fy26.epsAdj };
const trough = (by, y) => { const prev = [by[y - 1], by[y - 2], by[y - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[y] > 0) || (pk > 0 && by[y] < 0.5 * pk); };
const TROUGH_ROWS = [2023, 2024, 2025, 2026, 2027, 2028].map(y => { const pk = Math.max(...[adj[y - 1], adj[y - 2], adj[y - 3]]); return { y: `FY${String(y).slice(2)}${y > 2026 ? 'E' : ''}`, eps: adj[y], epsRep: rep[y], peak: pk, ratio: adj[y] / pk, ratioRep: rep[y] / Math.max(rep[y - 1], rep[y - 2], rep[y - 3]), trough: trough(adj, y) }; });

// ---- Forward P/E: house points, restated to EPS before one-offs
const toAdj = ser => ser.map(([d, pe]) => { const y = fyOf(d); return [d, adj[y] !== rep[y] ? r1(pe * rep[y] / adj[y]) : pe]; });
const FM5 = forwardMedian('BSOFT', M, { from: FROM }), FMB = forwardMedian('BSOFT', M, { from: BREAK }), FML6 = forwardMedian('BSOFT', M, { from: L6 });
const sBase = toAdj(FM5.series), sRep = FM5.series, sBreak = toAdj(FMB.series);
const HB = stat(sBase), HR = stat(sRep), HBRK = stat(sBreak), HL6 = stat(toAdj(FML6.series)), HPRE = stat(sBase.filter(([d]) => d < BREAK));
const sLong = toAdj(forwardSeries('BSOFT', M, 'eps').filter(([d]) => d >= '2019-04-01' && d <= ASOF));
const byFy = Object.entries(sLong.reduce((o, [d, v]) => { const key = `FY${String(fyOf(d) - 1).slice(2)}`; (o[key] ||= []).push([d, v]); return o; }, {})).map(([key, s]) => [key, stat(s).med, s.length, stat(s).min, stat(s).max]);

// ---- EV/EBITDA on the same points
const pxAll = S.charts.price.Price.filter(([d]) => d <= ASOF); if (pxAll.at(-1)[0] < ASOF) pxAll.push([ASOF, M.price.last]);
const pts = new Set(forwardSeries('BSOFT', M, 'eps').map(x => x[0])), px5 = pxAll.filter(([d]) => pts.has(d));
const bsYear = d => (d.slice(5) >= '05-31' ? +d.slice(0, 4) : +d.slice(0, 4) - 1);
const evSer = from => px5.filter(([d]) => d >= from).map(([d, p]) => { const y = bsYear(d); return [d, r1((p * (SH[y] || SH[2026]) + ND[y]) / EBITDA[fyOf(d)])]; });
const HEV = stat(evSer(FROM)), HEVB = stat(evSer(BREAK));

// ---- Sector factor (sector-factor.js method: trailing multiple at the 30-Sep close vs own median since the window start)
const P = Object.fromEntries(peersAsOf([...SET, 'BSOFT', 'ZENSARTECH', 'CYIENT', 'KPITTECH', 'TATAELXSI', 'HEXT'], ASOF).map(p => [p.symbol, p]));
const RAW = {}; const raw = s => (RAW[s] ||= JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8')));
const medFrom = (s, ch, key, from) => medI((raw(s).charts?.[ch]?.[key] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const rowOf = (s, from) => { const m = medFrom(s, 'pe', 'Price to Earning', from), me = medFrom(s, 'evEbitda', 'EV Multiple', from);
  return { s, from, cur: P[s].pe, med: m, move: r1((P[s].pe / m - 1) * 100), curEv: P[s].evEbitda, medEv: me, moveEv: r1((P[s].evEbitda / me - 1) * 100) }; };
const factorOver = (from, set = SET) => { const rows = set.map(s => rowOf(s, from)); return { rows, pe: medI(rows.map(r => r.move)), ev: medI(rows.map(r => r.moveEv)) }; };
const F5 = factorOver(W5), FMID = factorOver(W5, MID4), FBRK = factorOver(BREAK), FL6 = factorOver(L6), OWN = rowOf('BSOFT', W5);
const REF = { f5: { pe: -31.3, ev: -34.6 } }; // brief / sector-factor.js run (full nine-name set, from 30-Sep-2021)
if (Math.abs(F5.pe - REF.f5.pe) > 0.05 || Math.abs(F5.ev - REF.f5.ev) > 0.05) console.warn(`WARNING: BSOFT five-year factor ${F5.pe.toFixed(2)}% / ${F5.ev.toFixed(2)}% vs ${REF.f5.pe}% / ${REF.f5.ev}%`);
const K5 = k(REF.f5.pe), K5EV = k(REF.f5.ev);

// ---- Derived multiples: own five-year median x five-year factor, nearest half-turn; bull/bear = p75/p25 x the same factor
const MULT = { pe: { base: half(HB.med * K5), bull: half(HB.p75 * K5), bear: half(HB.p25 * K5) },
  ev: { base: half(HEV.med * K5EV), bull: half(HEV.p75 * K5EV), bear: half(HEV.p25 * K5EV) } };
const SENS = [
  ['Base: own median since Apr-2021 (EPS before the Invacare provision and the FY26 one-offs) × five-year sector factor', HB.med, REF.f5.pe],
  ['Reported EPS (FY23 after the Invacare provision, FY26 after the Labour Codes charge and US tax provision)', HR.med, REF.f5.pe],
  ['Mid-cap factor instead (Coforge, Persistent, Mphasis, LTTS; same five-year window)', HB.med, FMID.pe],
  ['Post-break window from 1-Apr-2025 (revenue decline years), its own same-window factor — FLAG', HBRK.med, FBRK.pe],
  ['Last six months only (from 1-Apr-2026), its own same-window factor (not the rule)', HL6.med, FL6.pe],
  ['Birlasoft\'s own five-year move instead of the sector\'s (not the rule)', HB.med, OWN.move],
].map(([k0, med, f]) => ({ k: k0, med, f, m: half(med * k(f)) }));
module.exports = { FROM, W5, BREAK, L6, SET, MID4, P, F5, FMID, FBRK, FL6, OWN, REF, K5, K5EV, HB, HR, HBRK, HL6, HPRE, HEV, HEVB, MULT, SENS, TROUGH_ROWS, byFy,
  chart: sBase, chartRep: sRep, chartLong: sLong, chartEv: evSer(FROM), rep, adj, EBITDA, ND, SH, fyOf, half, medI, r1, k, stat, pctl, FM5 };
if (require.main === module) {
  console.log('HB', JSON.stringify(HB), '\nHR', JSON.stringify(HR), '\nHBRK', JSON.stringify(HBRK), 'HPRE', HPRE.med, '\nHEV', JSON.stringify(HEV), 'HEVB', HEVB.med, 'HL6', JSON.stringify(HL6));
  console.log('byFy', JSON.stringify(byFy.map(x => [x[0], r1(x[1]), x[2], x[3], x[4]])));
  console.log('F5', F5.pe, F5.ev, 'FMID', FMID.pe, FMID.ev, JSON.stringify(FMID.rows.map(r => [r.s, r.move, r.moveEv])), 'FBRK', FBRK.pe, 'FL6', FL6.pe, 'OWN', JSON.stringify(OWN));
  console.log('MULT', JSON.stringify(MULT)); SENS.forEach(s => console.log(' ', s.k, r1(s.med), s.f, '->', s.m));
  console.log('trough', JSON.stringify(TROUGH_ROWS.map(t => [t.y, r1(t.eps), r1(t.peak), r1(t.ratio * 100), r1(t.ratioRep * 100), t.trough])), 'n', sBase.length, 'first', sBase[0], 'last', sBase.at(-1), 'FM5 troughs', FM5.troughYears);
}
