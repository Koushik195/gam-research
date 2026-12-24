// FSL: own one-year-forward P/E and EV/EBITDA since Apr-2021 (house forwardMedian points), the trough test, the regime-break
// check, the sector factor and the sensitivity rows (PLAYBOOK §4 and §7c; 1-Dec decision on regime breaks).
//   Peer set (read INDGN.ctx.js / INDGN.mult.js, whose treatment we match): brokers file Firstsource under IT services
//   (Emkay 'Information Technology'; Nomura 'small cap IT/BPO'; the company benchmarks itself against large and mid-cap IT and
//   'select BPO' peers). Firstsource is outside the nine-name IT set (§7c: TCS, INFY, HCLTECH, WIPRO, LTM, PERSISTENT, COFORGE,
//   MPHASIS, LTTS; TECHM excluded), so the base factor is the full set's five-year median (P/E -31.30%, EV/EBITDA -34.60%; the
//   sector-factor.js run used by SONATSOFTW, ZENSARTECH, BSOFT, CYIENT). INDGN's healthcare-services/BPM set (IKS, SAGILITY, ECLERX,
//   INDGN; FSL itself out) cannot be the five-year base: only eClerx has five years of history (IKS listed Dec-2024, Sagility
//   Nov-2024, Indegene May-2024). It is a sensitivity row, each name measured from 30-Sep-2021 or its listing (INDGN practice).
//   P/E: price / the next full fiscal year's EPS (house mapping). Base EPS is before exceptional items where they are material:
//        FY26 Rs10.68 = reported diluted Rs9.54 (Screener) x Rs754.3 cr normalised PAT / Rs674.4 cr reported (Q4FY26
//        presentation: 'adjusted for exceptional items, which include one-time Labour Codes impact'; exceptional items net
//        Rs98.2 cr pre-tax: Labour Codes Rs91.4 cr, associate impairment Rs8.8 cr, intangible impairment Rs22.5 cr less a
//        Rs24.4 cr earn-out fair-value gain; AR FY26 note 33). FY25's net exceptional gain (Rs8.8 cr pre-tax, 1.5% of profit) is
//        immaterial and left in. FY27E-29E are ours and carry none. Reported EPS is a sensitivity row.
//   Trough rule: none (lowest forward EPS in the window, FY24 Rs7.31, is 95% of the prior three-year peak FY22 Rs7.69).
//   Regime break (1-Dec decision): the stock re-rated from 13-19x (FY23) to 23-35x (FY24-FY25 dates) as growth returned with
//        acquisitions, then fell back to 13-19x in 2026 with the AI sell-off in IT and BPO stocks. Base = the five-year rule; the
//        window from 1-Apr-2024 (re-rated period plus the fall) and the last 12 months, each with its own same-window factor,
//        are flagged rows.
//   EV/EBITDA (cross-check): EV = price x that year's diluted shares + Screener net debt (borrowings incl. leases - cash -
//        investments) at the latest March balance sheet public by end-May, over the next full year's EBITDA (Screener basis).
//        Earn-outs payable are small (not compiled) and left out.
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'FSL.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'FSL', 'screener.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'FSL', 'research', 'company.json'), 'utf8'));
const A = M.annual, F = M.forecast.F, ASOF = '2026-09-30', FROM = '2021-04-01', W5 = '2021-09-30', BREAK = '2024-04-01', Y12 = '2025-09-30';
const SET = ['TCS', 'INFY', 'HCLTECH', 'WIPRO', 'LTM', 'PERSISTENT', 'COFORGE', 'MPHASIS', 'LTTS'], HC = ['IKS', 'SAGILITY', 'ECLERX', 'INDGN'];
const MID = ['PERSISTENT', 'COFORGE', 'MPHASIS', 'LTTS', 'KPITTECH', 'CYIENT', 'ZENSARTECH', 'BSOFT'];
const half = x => Math.round(x * 2) / 2, r1 = x => Math.round(x * 10) / 10, k = f => 1 + f / 100;
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: pctl(v, 0.5), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const yr = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 2 : +d.slice(0, 4) + 1);

// ---- EPS bases (March years). Actuals: Screener (diluted); forecasts: ours
const b = A.labels.length - 1, EPS26 = A.eps[b], SH26 = A.pat[b] / A.eps[b];
const PAT26N = C.fy26.patNormalisedMn / 10, EPS26ADJ = Math.round(EPS26 * PAT26N / A.pat[b] * 100) / 100;
const rep = {}, EBITDA = {}, ND = {}, SH = {};
A.labels.forEach((l, i) => { if (A.eps[i] != null) rep[yr(l)] = A.eps[i]; EBITDA[yr(l)] = A.ebitda[i]; SH[yr(l)] = A.eps[i] ? A.pat[i] / A.eps[i] : null; ND[yr(l)] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); });
F.years.forEach((y, i) => { rep[yr(y)] = F.eps[i]; EBITDA[yr(y)] = F.ebitda[i]; });
const adj = { ...rep, 2026: EPS26ADJ };
const TROUGH_ROWS = [2022, 2023, 2024, 2025, 2026, 2027, 2028].map(y => { const pk = Math.max(adj[y - 1], adj[y - 2], adj[y - 3]); return { y: `FY${String(y).slice(2)}${y > 2026 ? 'E' : ''}`, eps: adj[y], epsRep: rep[y], peak: pk, ratio: adj[y] / pk, trough: !(adj[y] > 0) || adj[y] < 0.5 * pk }; });

// ---- Forward P/E: house points (forwardMedian, reported EPS) restated to EPS before exceptional items
const toAdj = ser => ser.map(([d, pe]) => { const y = fyOf(d); return [d, adj[y] !== rep[y] ? r1(pe * rep[y] / adj[y]) : pe]; });
const FM5 = forwardMedian('FSL', M, { from: FROM }), FMB = forwardMedian('FSL', M, { from: BREAK }), FMY = forwardMedian('FSL', M, { from: Y12 });
if (FM5.troughYears && FM5.troughYears.length) console.warn('WARNING: FSL forwardMedian reports trough years', FM5.troughYears);
const sRep = FM5.series, sBase = toAdj(FM5.series), sBreak = toAdj(FMB.series), sY12 = toAdj(FMY.series);
const HB = stat(sBase), HR = stat(sRep), HBRK = stat(sBreak), HY12 = stat(sY12);
const sLong = toAdj(forwardSeries('FSL', M, 'eps').filter(([d]) => d >= '2016-04-01' && d <= ASOF));
const byFy = Object.entries(sLong.reduce((o, [d, v]) => { const key = `FY${String(fyOf(d) - 1).slice(2)}`; (o[key] ||= []).push([d, v]); return o; }, {})).map(([key, s]) => [key, stat(s).med, s.length, stat(s).min, stat(s).max]);
const PRE = stat(sLong.filter(([d]) => d < FROM)), PREBRK = stat(sBase.filter(([d]) => d < BREAK));

// ---- EV/EBITDA on the same points
const pxAll = S.charts.price.Price.filter(([d]) => d <= ASOF); if (pxAll.at(-1)[0] < ASOF) pxAll.push([ASOF, M.price.last]);
const pts = new Set(forwardSeries('FSL', M, 'eps').map(x => x[0])), px5 = pxAll.filter(([d]) => pts.has(d));
const bsYear = d => (d.slice(5) >= '05-31' ? +d.slice(0, 4) : +d.slice(0, 4) - 1);
const evSer = from => px5.filter(([d]) => d >= from).map(([d, p]) => { const y = bsYear(d); return [d, r1((p * (SH[y] || SH26) + ND[y]) / EBITDA[fyOf(d)])]; });
const HEV = stat(evSer(FROM)), HEVB = stat(evSer(BREAK));

// ---- Sector factor (sector-factor.js method: trailing multiple at the 30-Sep close vs own median since the window start)
const P = Object.fromEntries(peersAsOf([...new Set([...SET, ...HC, ...MID, 'FSL'])], ASOF).map(p => [p.symbol, p]));
const RAW = {}; const raw = s => (RAW[s] ||= JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8')));
const medFrom = (s, ch, key, from) => medI((raw(s).charts?.[ch]?.[key] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const rowOf = (s, from) => { const m = medFrom(s, 'pe', 'Price to Earning', from), me = medFrom(s, 'evEbitda', 'EV Multiple', from);
  return { s, from, cur: P[s].pe, med: m, move: r1((P[s].pe / m - 1) * 100), curEv: P[s].evEbitda, medEv: me, moveEv: r1((P[s].evEbitda / me - 1) * 100) }; };
const factorOver = (from, set = SET) => { const rows = set.map(s => rowOf(s, from)); return { rows, pe: medI(rows.map(r => r.move)), ev: medI(rows.map(r => r.moveEv)) }; };
const F5 = factorOver(W5), FBRK = factorOver(BREAK), FY12 = factorOver(Y12), FMID = factorOver(W5, MID), FHC = factorOver(W5, HC), OWN = rowOf('FSL', W5);
const REF = { f5: { pe: -31.3, ev: -34.6 } }; // sector-factor.js run (full nine-name set, from 30-Sep-2021), as SONATSOFTW, ZENSARTECH, BSOFT, CYIENT
if (Math.abs(F5.pe - REF.f5.pe) > 0.05 || Math.abs(F5.ev - REF.f5.ev) > 0.05) console.warn(`WARNING: FSL five-year factor ${F5.pe.toFixed(2)}% / ${F5.ev.toFixed(2)}% vs ${REF.f5.pe}% / ${REF.f5.ev}%`);
const K5 = k(REF.f5.pe), K5EV = k(REF.f5.ev);

// ---- Derived multiples: own five-year median x five-year factor, nearest half-turn; bull/bear = p75/p25 x the same factor
const MULT = { pe: { base: half(HB.med * K5), bull: half(HB.p75 * K5), bear: half(HB.p25 * K5) },
  ev: { base: half(HEV.med * K5EV), bull: half(HEV.p75 * K5EV), bear: half(HEV.p25 * K5EV) } };
const SENS = [
  ['Base: own median since Apr-2021 (FY26 EPS before exceptional items) × five-year IT factor', HB.med, REF.f5.pe],
  ['Reported EPS (FY26 after the Labour Codes and other exceptional items)', HR.med, REF.f5.pe],
  ['Healthcare services/BPM set factor instead (IKS Health, Sagility, eClerx, Indegene; from 30-Sep-2021 or listing)', HB.med, FHC.pe],
  ['Mid-cap IT set factor instead (Persistent, Coforge, Mphasis, LTTS, KPIT, Cyient, Zensar, Birlasoft; five years)', HB.med, FMID.pe],
  ['Window from 1-Apr-2024 (re-rating and fall), its own same-window factor — FLAG', HBRK.med, FBRK.pe],
  ['Last 12 months only (from 30-Sep-2025), its own same-window factor (not the rule)', HY12.med, FY12.pe],
  ['Firstsource\'s own five-year move instead of the sector\'s (not the rule)', HB.med, OWN.move],
  ['No sector factor (own median only; not the rule)', HB.med, 0],
].map(([k0, med, f]) => ({ k: k0, med, f, m: half(med * k(f)) }));
module.exports = { FROM, W5, BREAK, Y12, SET, HC, MID, P, F5, FBRK, FY12, FMID, FHC, OWN, REF, K5, K5EV, HB, HR, HBRK, HY12, HEV, HEVB, PRE, PREBRK, MULT, SENS, TROUGH_ROWS, byFy,
  chart: sBase, chartRep: sRep, chartLong: sLong, chartEv: evSer(FROM), rep, adj, EBITDA, ND, SH26, EPS26, EPS26ADJ, PAT26N, fyOf, half, medI, r1, k, stat, pctl, FM5 };
if (require.main === module) {
  console.log('HB', JSON.stringify(HB), '\nHR', JSON.stringify(HR), '\nHBRK', JSON.stringify(HBRK), '\nHY12', JSON.stringify(HY12), '\nHEV', JSON.stringify(HEV), 'HEVB', HEVB.med, '\nPRE', JSON.stringify(PRE), 'PREBRK', PREBRK.med, 'adj26', EPS26ADJ, 'trYears', JSON.stringify(FM5.troughYears), FM5.median, FM5.medianAll);
  console.log('byFy', JSON.stringify(byFy.map(x => [x[0], r1(x[1]), x[2], x[3], x[4]])));
  console.log('F5', F5.pe, F5.ev, 'FBRK', FBRK.pe, FBRK.ev, 'FY12', FY12.pe, 'FMID', FMID.pe, FMID.ev, 'FHC', FHC.pe, FHC.ev, 'OWN', JSON.stringify(OWN));
  FHC.rows.forEach(r => console.log('  HC', r.s, r.cur, r1(r.med), r.move, '|', r.curEv, r1(r.medEv), r.moveEv));
  console.log('MULT', JSON.stringify(MULT)); SENS.forEach(s => console.log(' ', s.k, r1(s.med), s.f, '->', s.m));
  console.log('trough', JSON.stringify(TROUGH_ROWS.map(t => [t.y, t.eps, r1(t.peak), r1(t.ratio * 100), t.trough])), 'last', sBase.at(-1), 'first', sBase[0], 'n', sBase.length);
}
