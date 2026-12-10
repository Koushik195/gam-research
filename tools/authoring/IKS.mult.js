// IKS: own one-year-forward P/E and EV/EBITDA history since listing, the trough test, the IT sector factor over the SAME window,
// the derived target multiples and the sensitivity set (PLAYBOOK §4 and §7c: recent listing; outside-the-set name -> full
// nine-name IT set; regime breaks as rows). Computed here on every weekly close (short history; HEXT / HDBFS pattern).
//   Listing: 19-Dec-2024 at Rs1,329 (100% offer for sale; no new shares). Screener's weekly prices start 20-Dec-2024.
//   Window: from 19-Jun-2025 (first weekly close 20-Jun-2025), six months after listing: the IPO months traded at 76-93x
//        trailing earnings on listing flows (listing-day close ~Rs1,961, +48% on the issue price), and the six-month lock-in on
//        pre-IPO non-promoter shares ended on 18-Jun-2025, cleared the next day by a ~Rs500 cr block (1.75% of the company)
//        at a floor of Rs1,650. Other starts are rows.
//   P/E: price / the next full fiscal year's EPS (Apr-Mar dates -> the following FY). Dates before 23-Apr-2026 (TruBridge
//        announced after market that day) use IKS standalone EPS before acquisition costs (assumptions.standalone: FY27E
//        Rs51.2, FY28E Rs62.9), which is what the market was pricing; later dates use our consolidated FY28E (incl. TruBridge,
//        no acquisition costs left in FY28). Reported basis (model EPS for all dates) is a row. No trough years.
//   EV/EBITDA (cross-check): EV = price x 17.157 cr shares + Screener-basis net debt (borrowings incl. leases - cash - investments)
//        at the latest March balance sheet public by then (mid-May), + TruBridge's US$557 m enterprise value from 23-Apr-2026,
//        over the same next-year EBITDA basis (standalone before / consolidated after the deal).
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'IKS.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'IKS', 'screener.json'), 'utf8')); // unpatched; cut at ASOF
const ASJ = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'IKS', 'research', 'assumptions.json'), 'utf8'));
const { SHARES_MAR26 } = require('./IKS.patch');
const A = M.annual, F = M.forecast.F, ASOF = '2026-09-30', FROM = '2025-06-19', LIST = '2024-12-19', ALT = '2025-07-01', BREAK = '2026-02-13', DEAL = '2026-04-23';
const SET = ['TCS', 'INFY', 'HCLTECH', 'WIPRO', 'LTM', 'PERSISTENT', 'COFORGE', 'MPHASIS', 'LTTS'], HC = ['FSL', 'ECLERX', 'SAGILITY'];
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
const SA = ASJ.standalone, saEps = { 2027: SA.eps.FY27E, 2028: SA.eps.FY28E }, saEb = { 2027: SA.parts.FY27E.ebitda, 2028: SA.parts.FY28E.ebitda };
const epsAt = (d, basis = 'base') => { const y = fyOf(d); if (basis === 'reported') return rep[y]; return d < DEAL && saEps[y] ? saEps[y] : rep[y]; };
const ebAt = d => { const y = fyOf(d); return d < DEAL && saEb[y] ? saEb[y] : EB[y]; };
const trough = (by, y) => { const prev = [by[y - 1], by[y - 2], by[y - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[y] > 0) || (pk > 0 && by[y] < 0.5 * pk); };
const pk3 = y => Math.max(...[rep[y - 1], rep[y - 2], rep[y - 3]]);
const TROUGH_ROWS = [['FY26', rep[2026]], ['FY27E (standalone)', saEps[2027]], ['FY28E (standalone)', saEps[2028]], ['FY28E (consolidated)', rep[2028]]]
  .map(([y, eps]) => { const n = yr(y); return { y, eps, peak: pk3(n), ratio: eps / pk3(n), trough: !(eps > 0) || eps < 0.5 * pk3(n) }; });

// ---- Series: every weekly close + the 30-Sep close
const PX = S.charts.price.Price.filter(([d]) => d <= ASOF); if (PX.at(-1)[0] < ASOF) PX.push([ASOF, M.price.last]);
const ser = (from, basis = 'base', to = ASOF) => PX.filter(([d]) => d >= from && d <= to && !trough(rep, fyOf(d))).map(([d, p]) => [d, r1(p / epsAt(d, basis))]);
const ndAt = d => { const y = d.slice(5) >= '05-15' ? +d.slice(0, 4) : +d.slice(0, 4) - 1; const i = A.labels.indexOf(`FY${String(y).slice(2)}`);
  return (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0) + (d >= DEAL ? ASJ.usdBuild.truBridgeEvUsdM * ASJ.interestBuild.inrPerUsdAtClose / 10 : 0); };
const evSer = from => PX.filter(([d]) => d >= from).map(([d, p]) => [d, r1((p * SHARES_MAR26 + ndAt(d)) / ebAt(d))]);
const sBase = ser(FROM), sRep = ser(FROM, 'reported'), sAlt = ser(ALT), sBreak = ser(BREAK), sDeal = ser(DEAL), sList = ser(LIST);
const HB = stat(sBase), HR = stat(sRep), HALT = stat(sAlt), HBRK = stat(sBreak), HDEAL = stat(sDeal), HLIST = stat(sList), HEV = stat(evSer(FROM));
const preDeal = stat(sBase.filter(([d]) => d < DEAL)), postDeal = HDEAL;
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
const FW = factorOver(FROM), FALT = factorOver(ALT), FBRK = factorOver(BREAK), FDEAL = factorOver('2026-04-24'), F5 = factorOver('2021-09-30'), FLIST = factorOver(LIST), FHC = factorOver(FROM, HC);
const REF = { w: { pe: -22.3, ev: -22.6 }, alt: { pe: -18.9, ev: -18.1 }, f5: { pe: -31.3, ev: -34.6 }, hc: { pe: -22.3, ev: -20.5 } };
[['window', FW, REF.w], ['1-Jul-2025', FALT, REF.alt], ['five-year', F5, REF.f5], ['healthcare/BPM', FHC, REF.hc]].forEach(([n, f, r]) => { if (Math.abs(f.pe - r.pe) > 0.05 || Math.abs(f.ev - r.ev) > 0.05) console.warn(`WARNING: IKS ${n} factor ${f.pe.toFixed(2)}% / ${f.ev.toFixed(2)}% vs ${r.pe}% / ${r.ev}%`); });

// ---- Derived multiples: own median x (1 + same-window factor), nearest half-turn; bull/bear = p75/p25 x the same factor
const MULT = { pe: { base: half(HB.med * k(FW.pe)), bull: half(HB.p75 * k(FW.pe)), bear: half(HB.p25 * k(FW.pe)) },
  ev: { base: half(HEV.med * k(FW.ev)), bull: half(HEV.p75 * k(FW.ev)), bear: half(HEV.p25 * k(FW.ev)) } };
const SENS = [
  ['Base: own median since 19-Jun-2025 (standalone EPS before the deal, consolidated after) x same-window IT factor', HB.med, FW.pe],
  ['Reported basis: our consolidated EPS for every date (TruBridge and acquisition costs in FY27E)', HR.med, FW.pe],
  ['Five-year IT factor instead (nine-name set, from 30-Sep-2021)', HB.med, F5.pe],
  ['Window from 1-Jul-2025, its own factor', HALT.med, FALT.pe],
  ['Post-break window from 13-Feb-2026 (after the Feb-2026 AI sell-off), its own factor', HBRK.med, FBRK.pe],
  ['Post-deal window from 24-Apr-2026 (TruBridge priced in), its own factor', HDEAL.med, FDEAL.pe],
  ['Healthcare/BPM set factor instead (Firstsource, eClerx, Sagility; same window)', HB.med, FHC.pe],
  ['IPO months included (from the 19-Dec-2024 listing), its own factor', HLIST.med, FLIST.pe],
  ['No sector factor (own median only; not the rule)', HB.med, 0],
].map(([k0, med, f]) => ({ k: k0, med, f, m: half(med * k(f)) }));
const chart = sBase, chartEv = evSer(FROM);
module.exports = { ASOF, FROM, LIST, ALT, BREAK, DEAL, SET, HC, P, PEERS, HCP, FW, FALT, FBRK, FDEAL, F5, FLIST, FHC, REF, HB, HR, HALT, HBRK, HDEAL, HLIST, HEV, IPO, preDeal, postDeal,
  MULT, SENS, TROUGH_ROWS, chart, chartEv, rep, saEps, EB, half, medOf, r1, k, fyOf, epsAt };
if (require.main === module) {
  console.log('HB', HB, '\nHR', HR.med, 'HALT', HALT.med, HALT.n, 'HBRK', HBRK.med, HBRK.n, 'HDEAL', HDEAL.med, HDEAL.n, 'HLIST', HLIST.med, HLIST.n, '\nHEV', HEV, '\nIPO', IPO, 'pre', preDeal.med, preDeal.n, 'post', postDeal.med);
  console.log('factors W', FW.pe, FW.ev, 'ALT', FALT.pe, 'BRK', FBRK.pe, 'DEAL', FDEAL.pe, 'F5', F5.pe, 'LIST', FLIST.pe, 'HC', FHC.pe, FHC.ev, '\nMULT', JSON.stringify(MULT));
  SENS.forEach(s => console.log(' ', s.k, r1(s.med), s.f, '->', s.m));
  console.log('trough', JSON.stringify(TROUGH_ROWS), '\nfirst', sBase[0], 'last', sBase.at(-1), 'evlast', chartEv.at(-1), chartEv[0]);
}
