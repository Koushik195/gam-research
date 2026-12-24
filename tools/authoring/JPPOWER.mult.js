// Jaiprakash Power Ventures: own one-year-forward multiples and the sector moves (PLAYBOOK §4, §7c).
//   EV/EBITDA (primary): EV = price × 685.35 cr shares + borrowings (incl. leases) + the ₹3,805.53 cr CCCPs (a fixed-rupee
//     claim; outstanding since the 2019 restructuring) − cash − investments, at the latest published March balance sheet
//     (results public by ~30-May); EBITDA = the next full year's operating EBITDA before other income (Screener; our
//     FY27E/FY28E for recent dates). Every weekly close.
//   Window: turnaround rule (24-Nov decision; ADANIPOWER precedent): EPS near zero in FY22-FY23 (₹0.16, ₹0.08) → ₹1.49
//     reported / ₹2.05 before exceptional items in FY24; FY24 is the first full year at the new level, so the own window
//     starts 1-Apr-2024, paired with the ten Power names' EV/EBITDA move over the same window (JPPOWER is outside the
//     set). Since-Apr-2021 × five-year move is a sensitivity row. Trough rule checked on EBITDA: none in either window.
//   P/E (cross-check): forward EPS before exceptional items (Screener 'Profit excl Excep' ÷ 685.35 cr), same window and
//     the peers' same-window P/E move. FY23 (₹0.09) and FY26 (₹0.66 < half of FY24's ₹2.05) are trough years on EPS.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const rawS = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'JPPOWER.json'), 'utf8'));
const S = rawS('JPPOWER'), A = M.annual, F = M.forecast.F;
const ASOF = '2026-09-30', FROM = '2024-04-01', W21 = '2021-04-01', W5 = '2021-09-30';
const SET = ['NTPC', 'POWERGRID', 'TATAPOWER', 'JSWENERGY', 'NHPC', 'TORNTPOWER', 'NLCINDIA', 'SJVN', 'CESC', 'NAVA'];
const SH = 685.3458827, CCCP = 3805.53;
const half = x => Math.round(x * 2) / 2;
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stats = v => ({ med: pct(v, 0.5), p25: pct(v, 0.25), p75: pct(v, 0.75), n: v.length, min: Math.min(...v), max: Math.max(...v) });
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 2 : +d.slice(0, 4) + 1);
const yrL = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2);
const price = M.price.last, shares = F.shares;

// Forward EBITDA and EPS before exceptional items, by fiscal year
const OP = {}, EPSX = {};
A.labels.forEach((l, i) => { OP[yrL(l)] = A.ebitda[i]; });
F.years.forEach((y, i) => { OP[yrL(y)] = F.ebitda[i]; EPSX[yrL(y)] = F.eps[i]; });
const pxl = S.schedules['profit-loss']['Net Profit']['Profit excl Excep'];
Object.entries(pxl).forEach(([p, v]) => { if (/^Mar \d{4}$/.test(p)) EPSX[+p.slice(4)] = v / SH; });
const best3 = (X, fy) => Math.max(...[1, 2, 3].map(k => X[fy - k] ?? -Infinity));
const trough = (X, fy) => !(X[fy] > 0) || X[fy] < 0.5 * best3(X, fy);

// Balance sheet at the latest published March
const bs = S.tables['balance-sheet'], cashS = S.schedules['balance-sheet']['Other Assets']['Cash Equivalents'];
const BS = {};
bs.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) BS[+p.slice(4)] = { debt: bs.rows.Borrowings[i], inv: bs.rows.Investments[i], cash: cashS[p] }; });
const bsAt = d => BS[d.slice(5) >= '05-30' ? +d.slice(0, 4) : +d.slice(0, 4) - 1];
const evOf = (d, p) => { const q = bsAt(d); return p * SH + q.debt + CCCP - q.cash - q.inv; };
const priceW = S.charts.price.Price.filter(([d]) => d >= W21 && d <= ASOF);
const rowsFrom = from => priceW.filter(([d]) => d >= from).map(([d, p]) => { const fy = fyOf(d), ev = evOf(d, p); return { d, fy, p, ev, m: ev / OP[fy], t: trough(OP, fy), pe: p / EPSX[fy], tPe: trough(EPSX, fy) }; });
const evRows21 = rowsFrom(W21), evRows = rowsFrom(FROM);
if (evRows21.some(r => r.t)) throw new Error('JPPOWER.mult: EBITDA trough inside the window: re-check');
const OWN = stats(evRows.map(r => r.m)), OWN21 = stats(evRows21.map(r => r.m));
const PEOWN = stats(evRows.filter(r => !r.tPe).map(r => r.pe)), PEOWN21 = stats(evRows21.filter(r => !r.tPe).map(r => r.pe));
const peTroughs = [...new Set(evRows21.filter(r => r.tPe).map(r => `FY${String(r.fy).slice(2)}`))];
const evByFy = Object.fromEntries([...new Set(evRows21.map(r => r.fy))].map(fy => { const rr = evRows21.filter(r => r.fy === fy); return [`FY${String(fy).slice(2)}`, { med: medI(rr.map(r => r.m)), eb: OP[fy], eps: EPSX[fy], peMed: medI(rr.map(r => r.pe)), n: rr.length, tPe: trough(EPSX, fy) }]; }));

// Peers: current (30-Sep-2026) vs their own median over the window
const PEERS = peersAsOf(SET, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, k) => rawS(sym).charts?.[ch]?.[k] || [];
const medFrom = (sym, ch, k, from) => medI(ser(sym, ch, k).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
const moveOf = (metric, from) => Object.fromEntries(SET.map(s => { const cur = metric === 'ev' ? P[s]?.evEbitda : P[s]?.pe, md = metric === 'ev' ? medFrom(s, 'evEbitda', 'EV Multiple', from) : medFrom(s, 'pe', 'Price to Earning', from); return [s, cur && md ? { cur, md, mv: (cur / md - 1) * 100 } : null]; }));
const mvMed = o => medI(Object.values(o).filter(Boolean).map(x => x.mv));
const EVMV = moveOf('ev', FROM), PEMV = moveOf('pe', FROM), EVMV5 = moveOf('ev', W5), PEMV5 = moveOf('pe', W5);
const FAC = { ev: mvMed(EVMV), pe: mvMed(PEMV), ev5: mvMed(EVMV5), pe5: mvMed(PEMV5) };
const k = 1 + FAC.ev / 100;
const MULT = { base: half(OWN.med * k), bull: half(OWN.p75 * k), bear: half(OWN.p25 * k) };
const kPe = 1 + FAC.pe / 100;
const PEMULT = { base: half(PEOWN.med * kPe), bull: half(PEOWN.p75 * kPe), bear: half(PEOWN.p25 * kPe) };
const MULT21 = half(OWN21.med * (1 + FAC.ev5 / 100));

module.exports = { M, S, A, F, ASOF, FROM, W21, SET, SH, CCCP, half, medI, pct, price, shares, OP, EPSX, BS, evOf, evRows, evRows21, OWN, OWN21, PEOWN, PEOWN21, peTroughs, evByFy,
  PEERS, P, EVMV, PEMV, EVMV5, PEMV5, FAC, k, MULT, PEMULT, MULT21 };

if (require.main === module) {
  const n2 = v => (v == null ? '-' : (Math.round(v * 100) / 100).toFixed(2));
  console.log('OWN from Apr-24', n2(OWN.med), n2(OWN.p25), n2(OWN.p75), OWN.n, '| since Apr-21', n2(OWN21.med), OWN21.n);
  console.log('FAC', JSON.stringify(Object.fromEntries(Object.entries(FAC).map(([a, b]) => [a, n2(b)]))), 'MULT', JSON.stringify(MULT), 'MULT21', MULT21);
  console.log('PE own', n2(PEOWN.med), n2(PEOWN.p25), n2(PEOWN.p75), PEOWN.n, 'PEMULT', JSON.stringify(PEMULT), 'PE21', n2(PEOWN21.med), 'troughs', peTroughs);
  Object.entries(evByFy).forEach(([fy, o]) => console.log(fy, n2(o.med), o.eb, n2(o.eps), n2(o.peMed), o.n, o.tPe));
  const last = evRows[evRows.length - 1]; console.log('last', last.d, last.p, Math.round(last.ev), n2(last.m));
}
