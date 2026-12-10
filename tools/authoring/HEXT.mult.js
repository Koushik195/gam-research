// HEXT: own one-year-forward P/E and EV/EBITDA history since the 2025 relisting, the trough test, the IT sector factor over
// the SAME window, the derived target multiples and the sensitivity set (PLAYBOOK §4 and §7c: recent listing; regime break
// as a sensitivity). Done here because valuation-blend.js forwardMedian/forwardSeries read only "Mar YYYY" EPS columns.
//   Two listings: Hexaware was listed until 9-Nov-2020 (delisted by Baring PE; old Rs2 shares) and relisted on 19-Feb-2025
//        after Carlyle's Rs8,750 cr offer for sale (no new shares). Screener's price series joins both. The old listing is
//        excluded: a different owner, ~40% smaller company, a 4-year gap and Rs2 shares (shown as an information row only).
//   Window: from 19-Aug-2025 (first weekly close 22-Aug-2025), six months after the relisting: the IPO months (Rs632-870,
//        a 38% range driven by listing flows and index inclusion) are skipped and the six-month lock-in on pre-IPO
//        non-promoter shares had expired. Other starts are sensitivity rows.
//   P/E: every weekly close + the 30-Sep close: price / the next full calendar year's EPS (PLAYBOOK 7c, non-March year-ends:
//        2025 dates use CY26E, 2026 dates CY27E, both GAM). Base EPS is before one-offs: CY26E less the Rs26.4 cr earn-out
//        reversal booked in Q1CY26 (fair-value gains on contingent consideration; treated as untaxed). Reported EPS is a row.
//        The Labour Codes charge (CY25) is never a forward year inside the window.
//   Trough rule (EPS): forward EPS a loss or below half the highest EPS of the previous three years (restated to Rs1 shares):
//        none.
//   Regime break: the Feb-2026 IT/AI sell-off and weak Q4CY25 results (Rs706 on 1-Feb to Rs411 on 13-Mar-2026). Per the
//        1-Dec decision the base keeps the rule as written; the post-break window (from 13-Feb-2026) with its own factor is a row.
//   EV/EBITDA (cross-check): EV = price x 61.0 cr shares + borrowings (leases) + earn-outs - cash - investments at the latest
//        December balance sheet public by then (mid-February), over the next calendar year's EBITDA (ours).
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HEXT.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'HEXT', 'screener.json'), 'utf8')); // unpatched; cut at ASOF
const A = M.annual, F = M.forecast.F, ASOF = '2026-09-30', FROM = '2025-08-19', RELIST = '2025-02-19', ALT = '2025-10-01', BREAK = '2026-02-13';
const SET = ['TCS', 'INFY', 'HCLTECH', 'WIPRO', 'LTM', 'PERSISTENT', 'COFORGE', 'MPHASIS', 'LTTS'];
const half = x => Math.round(x * 2) / 2, r1 = x => Math.round(x * 10) / 10, k = f => 1 + f / 100;
const medOf = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: medOf(v), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const yr = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const fyOf = d => +d.slice(0, 4) + 1;

// ---- EPS bases (calendar year). Actuals: patched Screener (Rs1 shares); forecasts: ours.
const EARNOUT_Q1 = 26.4; // Rs cr, Q1CY26 reversal of SMC Squared earn-out (Q2CY26 presentation)
const rep = {}, EBITDA = {}, ND = {};
A.labels.forEach((l, i) => { rep[yr(l)] = A.eps[i]; EBITDA[yr(l)] = A.ebitda[i]; ND[yr(l)] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); });
F.years.forEach((y, i) => { rep[yr(y)] = F.eps[i]; EBITDA[yr(y)] = F.ebitda[i]; });
const adj = { ...rep, 2026: rep[2026] - EARNOUT_Q1 / F.shares };
const EARNOUT_BS = { 2024: 412.3, 2025: 635.4 }; // Rs cr, AR CY25 note 29 (movement of contingent consideration)
const trough = (by, y) => { const prev = [by[y - 1], by[y - 2], by[y - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[y] > 0) || (pk > 0 && by[y] < 0.5 * pk); };
const pk3 = y => Math.max(...[rep[y - 1], rep[y - 2], rep[y - 3]]);
const TROUGH_ROWS = [2026, 2027, 2028].map(y => ({ y: `CY${String(y).slice(2)}E`, eps: adj[y], peak: pk3(y), ratio: adj[y] / pk3(y), trough: trough(adj, y) }));

// ---- P/E and EV/EBITDA series (every weekly close + the as-of close)
const PX = S.charts.price.Price.filter(([d]) => d <= ASOF); if (PX.at(-1)[0] < ASOF) PX.push([ASOF, M.price.last]);
const ser = (from, by, to = ASOF) => PX.filter(([d]) => d >= from && d <= to && !trough(by, fyOf(d))).map(([d, p]) => [d, r1(p / by[fyOf(d)])]);
const bsYear = d => (d.slice(5) >= '02-15' ? +d.slice(0, 4) - 1 : +d.slice(0, 4) - 2);
const evSer = from => PX.filter(([d]) => d >= from).map(([d, p]) => { const b = bsYear(d); return [d, r1((p * 61.0 + ND[b] + (EARNOUT_BS[b] || 0)) / EBITDA[fyOf(d)])]; });
const sBase = ser(FROM, adj), sRep = ser(FROM, rep), sAlt = ser(ALT, adj), sBreak = ser(BREAK, adj), sList = ser(RELIST, adj);
const HB = stat(sBase), HR = stat(sRep), HALT = stat(sAlt), HBRK = stat(sBreak), HLIST = stat(sList), HEV = stat(evSer(FROM));
const byYear = y => stat(sBase.filter(([d]) => d.startsWith(String(y))));
// Old listing (information only): Rs2-share prices / 2 over the next calendar year's restated EPS, Apr-2016 to delisting
const OLD = stat(PX.filter(([d]) => d >= '2016-04-01' && d <= '2020-11-06').map(([d, p]) => [d, r1(p / 2 / rep[fyOf(d)])]));

// ---- IT sector factor, same window (sector-factor.js method: trailing multiple at the 30-Sep close vs own median since start)
const PEERS = peersAsOf(SET, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const RAW = Object.fromEntries(SET.map(s => [s, raw(s)]));
const medFrom = (s, ch, key, from) => medI((RAW[s].charts?.[ch]?.[key] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const factorOver = from => {
  const rows = SET.map(s => { const m = medFrom(s, 'pe', 'Price to Earning', from), me = medFrom(s, 'evEbitda', 'EV Multiple', from);
    return { s, cur: P[s].pe, med: m, move: r1((P[s].pe / m - 1) * 100), curEv: P[s].evEbitda, medEv: me, moveEv: r1((P[s].evEbitda / me - 1) * 100) }; });
  return { rows, pe: medI(rows.map(r => r.move)), ev: medI(rows.map(r => r.moveEv)) };
};
const FW = factorOver(FROM), FALT = factorOver(ALT), FBRK = factorOver(BREAK), F5 = factorOver('2021-09-30'), FLIST = factorOver(RELIST);
const REF = { w: { pe: -16.6, ev: -15.5 }, alt: { pe: -13.6, ev: -13.1 }, f5: { pe: -31.3, ev: -34.6 } }; // sector-factor.js runs / brief
[['window', FW, REF.w], ['1-Oct-2025', FALT, REF.alt], ['five-year', F5, REF.f5]].forEach(([n, f, r]) => { if (Math.abs(f.pe - r.pe) > 0.05 || Math.abs(f.ev - r.ev) > 0.05) console.warn(`WARNING: HEXT ${n} factor ${f.pe.toFixed(2)}% / ${f.ev.toFixed(2)}% vs ${r.pe}% / ${r.ev}%`); });

// ---- Derived multiples: own median x (1 + same-window factor), nearest half-turn; bull/bear = p75/p25 x the same factor
const MULT = { pe: { base: half(HB.med * k(FW.pe)), bull: half(HB.p75 * k(FW.pe)), bear: half(HB.p25 * k(FW.pe)) },
  ev: { base: half(HEV.med * k(FW.ev)), bull: half(HEV.p75 * k(FW.ev)), bear: half(HEV.p25 * k(FW.ev)) } };
const SENS = [
  ['Base: own median since 19-Aug-2025 (EPS before one-offs) × same-window factor', HB.med, FW.pe],
  ['Reported EPS (CY26E incl. the Q1CY26 earn-out reversal)', HR.med, FW.pe],
  ['Five-year sector factor instead (full nine-name set, from 30-Sep-2021)', HB.med, F5.pe],
  ['Window from 1-Oct-2025 (last 12 months), its own factor', HALT.med, FALT.pe],
  ['Post-break window from 13-Feb-2026 (after the Feb-2026 AI sell-off), its own factor', HBRK.med, FBRK.pe],
  ['IPO months included (from the 19-Feb-2025 relisting), its own factor', HLIST.med, FLIST.pe],
  ['No sector factor (own median only; not the rule)', HB.med, 0],
].map(([k0, med, f]) => ({ k: k0, med, f, m: half(med * k(f)) }));
const chart = sBase.map(([d, x]) => [d, x]), chartEv = evSer(FROM);
module.exports = { FROM, RELIST, ALT, BREAK, SET, P, PEERS, FW, FALT, FBRK, F5, FLIST, REF, HB, HR, HALT, HBRK, HLIST, HEV, OLD, MULT, SENS, TROUGH_ROWS, byYear, chart, chartEv, rep, adj, EBITDA, ND, EARNOUT_Q1, half, medOf, r1, k };
if (require.main === module) {
  console.log('EPS adj', JSON.stringify(adj), '\nEBITDA', JSON.stringify(EBITDA));
  console.log('HB', HB, '\nHR', HR.med, 'HALT', HALT.med, HALT.n, 'HBRK', HBRK.med, HBRK.n, 'HLIST', HLIST.med, 'HEV', HEV, 'OLD', OLD);
  console.log('factors', FW.pe, FW.ev, FALT.pe, FBRK.pe, F5.pe, FLIST.pe, 'MULT', JSON.stringify(MULT));
  SENS.forEach(s => console.log(' ', s.k, r1(s.med), s.f, '->', s.m));
  console.log('trough', JSON.stringify(TROUGH_ROWS), '2025', byYear(2025).med, '2026', byYear(2026).med, 'last', sBase.at(-1));
}
