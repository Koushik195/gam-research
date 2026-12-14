// NETWEB: own one-year-forward P/E and EV/EBITDA since the post-listing months, the trough test, the IT sector factor over
// the SAME window (full nine-name set: Netweb is outside it), the two hardware sensitivity factors, the derived target
// multiples and the sensitivity set (PLAYBOOK §4 and §7c: recent listing; regime break as a sensitivity). Computed on
// every weekly close (TATATECH.mult.js pattern).
//   Listing: IPO 17-19 Jul 2023 at Rs500 (band Rs475-500; Rs631 cr = Rs206 cr fresh issue of 41.2 lakh shares + Rs425 cr
//        offer for sale; ~90x subscribed); listed 27-Jul-2023 at Rs947 on NSE (+89%). Screener prices start 28-Jul-2023.
//   Window: from 1-Feb-2024 (first weekly close 2-Feb-2024), six months after listing: the listing months (Rs800-1,400)
//        are skipped, and the anchor lock-ins (30/90 days) and the six-month pre-IPO lock-in had ended by late January.
//   P/E: price / the next full fiscal year's EPS (house mapping: Apr-Mar dates use the year after the current one), on the
//        shares outstanding at that date: reported EPS for FY25-26 (pre-QIP shares); for FY27E-28E our profit on 5.694 cr
//        shares before the QIP (less the QIP interest in our other income) and on 5.945 cr after it (~20-Aug-2026).
//        No material exceptional items (Screener exceptional items under Rs1 cr in every year), so no reported-EPS row.
//   Trough rule (on that EPS): forward EPS a loss or below half the highest EPS of the previous three years: none.
//   Regime break: the Sep-2025 IndiaAI Mission order turned Netweb into a large AI-systems supplier; per the 1-Dec
//        decision the base keeps the rule as written and the window from 1-Oct-2025 is a row.
//   EV/EBITDA (cross-check): EV = price x shares + borrowings - cash at the latest March balance sheet public by end-May
//        (less the Rs194 cr IPO proceeds before Mar-24 and the Rs1,185 cr net QIP cash after the QIP), / next year's EBITDA.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NETWEB.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'NETWEB', 'screener.json'), 'utf8')); // unpatched
const F = M.forecast.F, AS = M.forecast.assumptions, ASOF = '2026-09-30', FROM = '2024-02-01', LIST = '2023-07-28', ALT = '2025-10-01', QIP = '2026-08-20';
const SET = ['TCS', 'INFY', 'HCLTECH', 'WIPRO', 'LTM', 'PERSISTENT', 'COFORGE', 'MPHASIS', 'LTTS'];
const EMSW = ['PGEL', 'HAVELLS', 'BLUESTARCO', 'WHIRLPOOL', 'POLYCAB'], ELEC = ['DIXON', 'KAYNES', 'SYRMA', 'PGEL', 'AMBER'], CORE = ['DIXON', 'KAYNES', 'SYRMA'];
const SH_PRE = 5.6940687, SH_POST = F.shares, QIP_NET = 1185, IPO_NET = 194; // crore shares; Rs cr
const QIP_INT = { 2027: 33, 2028: 20, 2029: 3 }; // Rs cr pre-tax, the QIP part of our other income (assumptions.json)
const half = x => Math.round(x * 2) / 2, r1 = x => Math.round(x * 10) / 10, k = f => 1 + f / 100;
const medOf = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: medOf(v), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 2 : +d.slice(0, 4) + 1);
const yrOf = p => +p.slice(-4);

// ---- EPS and EBITDA by fiscal year (March years). Actuals: Screener, unpatched (pre-QIP shares); forecasts: ours
const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'];
const rep = {}, EBITDA = {}, ND = {}, SH = {};
pl.periods.forEach((p, i) => { if (!/^Mar/.test(p)) return; const y = yrOf(p); rep[y] = pl.rows['EPS in Rs'][i]; EBITDA[y] = pl.rows['Operating Profit'][i]; SH[y] = pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]; });
bs.periods.forEach((p, i) => { if (/^Mar/.test(p)) ND[yrOf(p)] = bs.rows.Borrowings[i] - (M.annual.cash[M.annual.labels.indexOf('FY' + p.slice(-2))] || 0) - (bs.rows.Investments[i] || 0); });
const t = y => AS.taxRate[y - 2027] / 100;
F.years.forEach((l, i) => { const y = 2027 + i; EBITDA[y] = F.ebitda[i]; });
const fwdEps = (d, house = false) => { const y = fyOf(d); if (y <= 2026) return rep[y]; const i = y - 2027;
  if (house || d >= QIP) return F.eps[i]; return (F.pat[i] - QIP_INT[y] * (1 - t(y))) / SH_PRE; };
const adj = { ...rep, 2027: fwdEps('2026-01-15'), 2028: fwdEps(ASOF) }; // FY27E as priced in FY26 (pre-QIP), FY28E post-QIP
const trough = (by, y) => { const prev = [by[y - 1], by[y - 2], by[y - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[y] > 0) || (pk > 0 && by[y] < 0.5 * pk); };
const TROUGH_ROWS = [2025, 2026, 2027, 2028].map(y => { const pk = Math.max(...[adj[y - 1], adj[y - 2], adj[y - 3]].filter(v => v != null)); return { y: `FY${String(y).slice(2)}${y > 2026 ? 'E' : ''}`, eps: adj[y], peak: pk, ratio: adj[y] / pk, trough: trough(adj, y) }; });

// ---- P/E and EV/EBITDA series (every weekly close + the as-of close)
const PX = S.charts.price.Price.filter(([d]) => d <= ASOF); if (PX.at(-1)[0] < ASOF) PX.push([ASOF, M.price.last]);
const ser = (from, house = false, to = ASOF) => PX.filter(([d]) => d >= from && d <= to && !trough(adj, fyOf(d))).map(([d, p]) => [d, r1(p / fwdEps(d, house))]);
const bsYear = d => (d.slice(5) >= '05-31' ? +d.slice(0, 4) : +d.slice(0, 4) - 1);
const evAt = (d, p) => { const y = bsYear(d), sh = d >= QIP ? SH_POST : (SH[y] || SH_PRE); const nd = ND[y] - (y === 2023 ? IPO_NET : 0) - (d >= QIP ? QIP_NET : 0); return (p * sh + nd) / EBITDA[fyOf(d)]; };
const evSer = from => PX.filter(([d]) => d >= from).map(([d, p]) => [d, r1(evAt(d, p))]);
const sBase = ser(FROM), sHouse = ser(FROM, true), sAlt = ser(ALT), sList = ser(LIST);
const HB = stat(sBase), HH = stat(sHouse), HALT = stat(sAlt), HLIST = stat(sList), HEV = stat(evSer(FROM));
const byFy = [2025, 2026, 2027, 2028].map(y => { const s = sBase.filter(([d]) => fyOf(d) === y); return [`FY${String(y).slice(2)}${y > 2026 ? 'E' : ''}`, s.length ? stat(s).med : null, s.length]; });

// ---- Sector factors, same window (sector-factor.js method: trailing multiple at the 30-Sep close vs own median since start)
const ALL = [...new Set([...SET, 'TECHM', ...EMSW, ...ELEC, 'NETWEB'])];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const RAW = Object.fromEntries(ALL.map(s => [s, JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'))]));
const medFrom = (s, ch, key, from) => medI((RAW[s].charts?.[ch]?.[key] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const factorOver = (from, set = SET) => {
  const rows = set.map(s => { const m = medFrom(s, 'pe', 'Price to Earning', from), me = medFrom(s, 'evEbitda', 'EV Multiple', from);
    const n = (RAW[s].charts?.pe?.['Price to Earning'] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).length;
    return { s, n, cur: P[s].pe, med: m, move: r1((P[s].pe / m - 1) * 100), curEv: P[s].evEbitda, medEv: me, moveEv: r1((P[s].evEbitda / me - 1) * 100) }; });
  return { rows, pe: medI(rows.map(r => r.move)), ev: medI(rows.map(r => r.moveEv)) };
};
const FW = factorOver(FROM), FALT = factorOver(ALT), FLIST = factorOver(LIST), FEMS = factorOver(FROM, EMSW), FELEC = factorOver(FROM, ELEC), FCORE = factorOver(FROM, CORE);
const OWN = factorOver(FROM, ['NETWEB']).rows[0];
const REF = { it: { pe: -30.9, ev: -33.2 }, ems: { pe: -11.7, ev: -22.6 }, elec: { pe: -2.0, ev: -18.2 } }; // sector-factor.js runs from 2024-02-01
[['IT', FW, REF.it], ['EMS-widened', FEMS, REF.ems], ['electronics', FELEC, REF.elec]].forEach(([n, f, r]) => { if (Math.abs(f.pe - r.pe) > 0.05 || Math.abs(f.ev - r.ev) > 0.05) console.warn(`WARNING: NETWEB ${n} factor ${f.pe.toFixed(2)}% / ${f.ev.toFixed(2)}% vs ${r.pe}% / ${r.ev}%`); });

// ---- Derived multiples: own median x (1 + same-window factor), nearest half-turn; bull/bear = p75/p25 x the same factor
const MULT = { pe: { base: half(HB.med * k(FW.pe)), bull: half(HB.p75 * k(FW.pe)), bear: half(HB.p25 * k(FW.pe)) },
  ev: { base: half(HEV.med * k(FW.ev)), bull: half(HEV.p75 * k(FW.ev)), bear: half(HEV.p25 * k(FW.ev)) } };
const SENS = [
  ['Base: own median since 1-Feb-2024 × IT factor (full nine-name set, same window)', HB.med, FW.pe],
  ['House EPS basis (post-QIP model EPS at every date) × IT factor', HH.med, FW.pe],
  ['Hardware 1: EMS-widened factor instead (PG Electroplast, Havells, Blue Star, Whirlpool, Polycab)', HB.med, FEMS.pe],
  ['Hardware 2: electronics-manufacturing factor instead (Dixon, Kaynes, Syrma SGS, PG Electroplast, Amber)', HB.med, FELEC.pe],
  ['Electronics core three only (Dixon, Kaynes, Syrma SGS)', HB.med, FCORE.pe],
  ['Window from 1-Oct-2025 (last 12 months; after the IndiaAI order), its own IT factor', HALT.med, FALT.pe],
  ['Listing months included (from the 28-Jul-2023 first close), its own IT factor', HLIST.med, FLIST.pe],
  ['No sector factor (own median only; not the rule)', HB.med, 0],
].map(([k0, med, f]) => ({ k: k0, med, f, m: half(med * k(f)) }));
module.exports = { FROM, LIST, ALT, QIP, SET, EMSW, ELEC, CORE, P, PEERS, FW, FALT, FLIST, FEMS, FELEC, FCORE, OWN, REF, HB, HH, HALT, HLIST, HEV, MULT, SENS, TROUGH_ROWS, byFy,
  chart: sBase, chartHouse: sHouse, chartList: sList, chartEv: evSer(FROM), rep, adj, EBITDA, ND, SH_PRE, SH_POST, QIP_NET, QIP_INT, IPO_NET, fwdEps, fyOf, half, medOf, medI, r1, k, stat, pctl };
if (require.main === module) {
  console.log('EPS adj', JSON.stringify(adj), '\nEBITDA', JSON.stringify(EBITDA), '\nND', JSON.stringify(ND), 'SH', JSON.stringify(SH));
  console.log('HB', HB, '\nHH', HH.med, 'HALT', HALT.med, HALT.n, 'HLIST', HLIST.med, HLIST.n, '\nHEV', HEV, '\nbyFy', JSON.stringify(byFy));
  console.log('factors IT', FW.pe, FW.ev, 'alt', FALT.pe, 'list', FLIST.pe, 'ems', FEMS.pe, FEMS.ev, 'elec', FELEC.pe, FELEC.ev, 'core', FCORE.pe, 'own', JSON.stringify(OWN), '\nMULT', JSON.stringify(MULT));
  SENS.forEach(s => console.log(' ', s.k, r1(s.med), s.f, '->', s.m));
  console.log('trough', JSON.stringify(TROUGH_ROWS), 'last', sBase.at(-1), 'first', sBase[0], 'n per peer', FW.rows.map(r => r.n).join(','), FELEC.rows.map(r => r.s + ':' + r.n).join(','));
}
