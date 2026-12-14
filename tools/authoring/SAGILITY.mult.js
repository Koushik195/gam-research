// SAGILITY: own one-year-forward P/E and EV/EBITDA history since listing, the trough test, the IT sector factor over the SAME
// window, the derived target multiples and the sensitivity set (PLAYBOOK §4 and §7c: recent listing; outside-the-set name ->
// full nine-name IT set; regime breaks as rows). Computed here on every weekly close (short history; IKS / HEXT pattern).
//   Listing: 12-Nov-2024 at Rs30 (100% offer for sale by Sagility B.V.; no new shares). Screener's weekly prices start 14-Nov-2024.
//   Window: from 12-May-2025 (first weekly close 16-May-2025), six months after listing (IKS precedent): the IPO months carry
//        listing and anchor-unlock flows, and the promoter's six-month lock-in on shares beyond its minimum contribution ended
//        then, followed by its 15% OFS at Rs38 on 27-28 May 2025. Other starts are rows.
//   P/E: price / the next full fiscal year's reported EPS (Apr-Mar dates -> the following FY: FY27E until Mar-2026, FY28E
//        after), our forecasts throughout. Brokers value reported EPS (Emkay: before exceptional items), as in IKS. The company's
//        adjusted EPS (adding back acquired-intangible amortisation, earn-outs, share-based pay and exceptionals, after tax) is a
//        row, with its own median applied to adjusted Sep-28E EPS. Exceptionals are immaterial (FY27E Rs15 cr, 1.4% of PAT).
//   EV/EBITDA (cross-check): EV = price x 468.13 cr shares + Screener-basis net debt (borrowings incl. leases - cash -
//        investments) at the latest March balance sheet public by then (mid-May), over the next fiscal year's EBITDA.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SAGILITY.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'SAGILITY', 'screener.json'), 'utf8')); // unpatched; cut at ASOF
const ASJ = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'SAGILITY', 'research', 'assumptions.json'), 'utf8'));
const SEG = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'SAGILITY', 'research', 'segments.json'), 'utf8'));
const { SHARES_SEP26 } = require('./SAGILITY.patch');
const A = M.annual, F = M.forecast.F, ASOF = '2026-09-30', FROM = '2025-05-12', LIST = '2024-11-12', ALT = '2025-05-29', SELL = '2025-11-14', BREAK = '2026-02-13', Y12 = '2025-09-30';
const SET = ['TCS', 'INFY', 'HCLTECH', 'WIPRO', 'LTM', 'PERSISTENT', 'COFORGE', 'MPHASIS', 'LTTS'], HC = ['IKS', 'FSL', 'ECLERX'];
const half = x => Math.round(x * 2) / 2, r1 = x => Math.round(x * 10) / 10, k = f => 1 + f / 100;
const medOf = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: medOf(v), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const yr = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 1 : +d.slice(0, 4)) + 1; // next full fiscal year (FY ends March)

// ---- EPS / EBITDA bases by fiscal year (actuals: patched Screener; forecasts: ours)
const rep = {}, EB = {};
A.labels.forEach((l, i) => { rep[yr(l)] = A.eps[i]; EB[yr(l)] = A.ebitda[i]; });
F.years.forEach((y, i) => { rep[yr(y)] = F.eps[i]; EB[yr(y)] = F.ebitda[i]; });
// Company-style adjusted EPS (forecast years): + amortisation of acquired intangibles, earn-outs (after tax), SARs and ESOS
// (not tax-deductible), exceptional items (after tax). Company table (segments.goForward) and our assumptions.
const GF = SEG.goForward, UB = ASJ.usdBuild, OB = ASJ.otherIncomeBuild;
const ADJ = {}, ADJP = {};
F.years.forEach((y, i) => { const t = ASJ.taxRate[i] / 100, j = GF.y.indexOf(y.replace('E', '')), am = (GF.amortCarveOut[j] + GF.amortAcquisitions[j]) / 10;
  const add = am * (1 - t) + UB.earnoutsM[i] / 10 * (1 - t) + (UB.sarM[i] + UB.esosM[i]) / 10 - OB.exceptionalCr[i] * (1 - t);
  ADJP[yr(y)] = { pat: F.pat[i], amort: am, add, adjPat: F.pat[i] + add }; ADJ[yr(y)] = (F.pat[i] + add) / F.shares; });
const preEx = { ...rep }; preEx[2027] = (F.pat[0] - OB.exceptionalCr[0] * (1 - ASJ.taxRate[0] / 100)) / F.shares; // EPS before exceptional items
const epsAt = (d, basis = 'base') => { const y = fyOf(d); return basis === 'adjusted' ? ADJ[y] : basis === 'preEx' ? preEx[y] : rep[y]; };
const trough = (by, y) => { const prev = [by[y - 1], by[y - 2], by[y - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[y] > 0) || (pk > 0 && by[y] < 0.5 * pk); };
const pk3 = y => Math.max(...[rep[y - 1], rep[y - 2], rep[y - 3]].filter(v => v != null));
const TROUGH_ROWS = [['FY26', 2026], ['FY27E', 2027], ['FY28E', 2028], ['FY29E', 2029]]
  .map(([y, n]) => ({ y, eps: rep[n], peak: pk3(n), ratio: rep[n] / pk3(n), trough: !(rep[n] > 0) || rep[n] < 0.5 * pk3(n) }));

// ---- Series: every weekly close + the 30-Sep close
const PX = S.charts.price.Price.filter(([d]) => d <= ASOF); if (PX.at(-1)[0] < ASOF) PX.push([ASOF, M.price.last]);
const ser = (from, basis = 'base', to = ASOF) => PX.filter(([d]) => d >= from && d <= to && !trough(rep, fyOf(d))).map(([d, p]) => [d, r1(p / epsAt(d, basis))]);
const ndAt = d => { const y = d.slice(5) >= '05-15' ? +d.slice(0, 4) : +d.slice(0, 4) - 1; const i = A.labels.indexOf(`FY${String(y).slice(2)}`);
  return i < 0 ? null : (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); };
const evSer = from => PX.filter(([d]) => d >= from).map(([d, p]) => [d, r1((p * SHARES_SEP26 + ndAt(d)) / EB[fyOf(d)])]);
const sBase = ser(FROM), sAdj = ser(FROM, 'adjusted'), sPre = ser(FROM, 'preEx'), sAlt = ser(ALT), sSell = ser(SELL), sBreak = ser(BREAK), sY12 = ser(Y12), sList = ser(LIST);
const HB = stat(sBase), HADJ = stat(sAdj), HPRE = stat(sPre), HALT = stat(sAlt), HSELL = stat(sSell), HBRK = stat(sBreak), HY12 = stat(sY12), HLIST = stat(sList), HEV = stat(evSer(FROM));
const IPO = stat(PX.filter(([d]) => d < FROM).map(([d, p]) => [d, r1(p / rep[fyOf(d)])]));

// ---- Sector factor, same window (sector-factor.js method: trailing multiple at the 30-Sep close vs own median since start)
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const RAW = Object.fromEntries([...SET, ...HC].map(s => [s, raw(s)]));
const PEERS = peersAsOf(SET, ASOF), HCP = peersAsOf(HC, ASOF), P = Object.fromEntries([...PEERS, ...HCP].map(p => [p.symbol, p]));
const medFrom = (s, ch, key, from) => medI((RAW[s].charts?.[ch]?.[key] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const factorOver = (from, set = SET) => {
  const rows = set.map(s => { const m = medFrom(s, 'pe', 'Price to Earning', from), me = medFrom(s, 'evEbitda', 'EV Multiple', from);
    return { s, cur: P[s].pe, med: m, move: r1((P[s].pe / m - 1) * 100), curEv: P[s].evEbitda, medEv: me, moveEv: r1((P[s].evEbitda / me - 1) * 100) }; });
  return { rows, pe: medI(rows.map(r => r.move)), ev: medI(rows.map(r => r.moveEv)) };
};
const FW = factorOver(FROM), FALT = factorOver(ALT), FSELL = factorOver(SELL), FBRK = factorOver(BREAK), FY12 = factorOver(Y12), F5 = factorOver('2021-09-30'), FLIST = factorOver(LIST), FHC = factorOver(FROM, HC);
const REF = { w: { pe: -25.6, ev: -26.8 }, f5: { pe: -31.3, ev: -34.6 }, hc: { pe: -21.0, ev: -20.7 } };
[['window', FW, REF.w], ['five-year', F5, REF.f5], ['healthcare/BPM', FHC, REF.hc]].forEach(([n, f, r]) => { if (Math.abs(f.pe - r.pe) > 0.05 || Math.abs(f.ev - r.ev) > 0.05) console.warn(`WARNING: SAGILITY ${n} factor ${f.pe.toFixed(2)}% / ${f.ev.toFixed(2)}% vs ${r.pe}% / ${r.ev}%`); });

// ---- Derived multiples: own median x (1 + same-window factor), nearest half-turn; bull/bear = p75/p25 x the same factor
const MULT = { pe: { base: half(HB.med * k(FW.pe)), bull: half(HB.p75 * k(FW.pe)), bear: half(HB.p25 * k(FW.pe)) },
  ev: { base: half(HEV.med * k(FW.ev)), bull: half(HEV.p75 * k(FW.ev)), bear: half(HEV.p25 * k(FW.ev)) } };
const adjSep28 = (ADJ[2028] + ADJ[2029]) / 2, repSep28 = (rep[2028] + rep[2029]) / 2;
const SENS = [
  ['Base: own median since 12-May-2025 (reported EPS) x same-window IT factor', HB.med, FW.pe, repSep28],
  ['Adjusted basis: company-style adjusted EPS (amortisation, earn-outs, share-based pay, exceptionals added back), own median on that basis, on adjusted Sep-28E EPS', HADJ.med, FW.pe, adjSep28],
  ['EPS before exceptional items (FY27E Rs15 cr minimum-wage gratuity)', HPRE.med, FW.pe, repSep28],
  ['Five-year IT factor instead (nine-name set, from 30-Sep-2021)', HB.med, F5.pe, repSep28],
  ['Healthcare/BPM set factor instead (IKS Health, Firstsource, eClerx; same window)', HB.med, FHC.pe, repSep28],
  ['Window from 29-May-2025 (after the promoter OFS), its own factor', HALT.med, FALT.pe, repSep28],
  ['Post-selldown window from 14-Nov-2025 (promoter at 50.95%), its own factor', HSELL.med, FSELL.pe, repSep28],
  ['Post-break window from 13-Feb-2026 (after the Feb-2026 AI sell-off in IT), its own factor', HBRK.med, FBRK.pe, repSep28],
  ['12-month window from 30-Sep-2025, its own factor', HY12.med, FY12.pe, repSep28],
  ['IPO months included (from the 12-Nov-2024 listing), its own factor', HLIST.med, FLIST.pe, repSep28],
  ['No sector factor (own median only; not the rule)', HB.med, 0, repSep28],
].map(([k0, med, f, eps]) => { const m = half(med * k(f)); return { k: k0, med, f, m, eps, tp: Math.round(m * eps) }; });
const chart = sBase, chartEv = evSer(FROM);
module.exports = { ASOF, FROM, LIST, ALT, SELL, BREAK, Y12, SET, HC, P, PEERS, HCP, FW, FALT, FSELL, FBRK, FY12, F5, FLIST, FHC, REF, HB, HADJ, HPRE, HALT, HSELL, HBRK, HY12, HLIST, HEV, IPO,
  MULT, SENS, TROUGH_ROWS, chart, chartEv, rep, ADJ, ADJP, adjSep28, repSep28, EB, half, medOf, r1, k, fyOf, epsAt, PX };
if (require.main === module) {
  console.log('HB', HB, '\nHADJ', HADJ.med, 'HPRE', HPRE.med, 'HALT', HALT.med, HALT.n, 'HSELL', HSELL.med, HSELL.n, 'HBRK', HBRK.med, HBRK.n, 'HY12', HY12.med, HY12.n, 'HLIST', HLIST.med, HLIST.n, '\nHEV', HEV, '\nIPO', IPO);
  console.log('factors W', FW.pe, FW.ev, 'ALT', FALT.pe, 'SELL', FSELL.pe, 'BRK', FBRK.pe, 'Y12', FY12.pe, 'F5', F5.pe, F5.ev, 'LIST', FLIST.pe, 'HC', FHC.pe, FHC.ev, '\nMULT', JSON.stringify(MULT));
  SENS.forEach(s => console.log(' ', s.k.slice(0, 60), r1(s.med), s.f, '->', s.m, 'x', s.eps.toFixed(2), '=', s.tp));
  console.log('trough', JSON.stringify(TROUGH_ROWS), '\nADJ', JSON.stringify(ADJ), '\nfirst', sBase[0], 'last', sBase.at(-1), 'evlast', chartEv.at(-1), chartEv[0]);
}
