// City Union Bank: P/B multiple derivation inputs (as of 30-Sep-2026), computed once and shared by CUB.ctx.js.
// House rule (PLAYBOOK §4/§7b, bank-set note at the top of FEDERALBNK.ctx.js): own one-year-forward P/B median since
// Apr-2021 (forwardMedianPb) × the bank set's P/B move (FEDERALBNK, AUBANK, KARURVYSYA; CUB excludes itself), on Sep-28E
// book. Bull = own 75th percentile × the move; bear = own median, no move (FEDERALBNK convention). Sensitivities: exact
// (every weekly close) series; five-year window; since Apr-2025 (CUB's own re-rating) × the set's move over the same
// window; large four; all nine members; no sector factor. Prices and book are bonus-adjusted (1:3, Jun-2026), so the
// bonus is neutral; no equity was issued for cash inside the window. Read-only use of FEDERALBNK.bankset.js.
const fs = require('fs');
const path = require('path');
const { forwardMedianPb, forwardMedian } = require('./valuation-blend');
const BS = require('./FEDERALBNK.bankset');
const ROOT = path.join(__dirname, '..', '..');
const ASOF = '2026-09-30';
const med = BS.med;
const r05 = v => Math.round(v * 20) / 20;
const pct = (a, q) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * q)]; };

function compute(M) {
  const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'CUB', 'screener.json'), 'utf8'));
  const by = {};
  M.annual.labels.forEach((l, i) => (by[2000 + +l.slice(2, 4)] = M.annual.bvps[i]));
  M.forecast.F.years.forEach((y, i) => (by[2000 + +y.slice(2, 4)] = M.forecast.F.bvps[i]));
  const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
  const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
  const close = closes.CUB;
  let px = S.charts.price.Price.filter(([d, v]) => d >= '2016-04-01' && d <= ASOF && v > 0);
  if (px.at(-1)[0] < ASOF) px = [...px, [ASOF, close]];
  const exact = px.map(([d, p]) => (by[fyOf(d)] > 0 ? [d, p / by[fyOf(d)]] : null)).filter(Boolean);
  const win = (from, to = ASOF) => exact.filter(([d]) => d >= from && d <= to).map(x => x[1]);
  const house = forwardMedianPb('CUB', M); // rule as written (house series)
  const hv = house.series.map(x => x[1]);
  const moveFrom = (syms, from) => med(syms.map(s => { const b = BS.bank(s); const m = med(b.trail.filter(([d]) => d >= from).map(x => x[1])); return (b.pbNow / m - 1) * 100; }));
  const SETM = BS.setMove('CUB'), SET = SETM.syms;
  const r = {
    close, fwdNow: close / by[fyOf(ASOF)], house: house.median, houseMin: house.min, houseMax: house.max, houseP75: pct(hv, 0.75), houseSeries: house.series,
    exact, exact21: med(win('2021-04-01')), exact5: med(win('2021-09-30')), exact25: med(win('2025-04-01')), exact16: med(win('2016-04-01')),
    min21: Math.min(...win('2021-04-01')), max21: Math.max(...win('2021-04-01')),
    SET, rows: SETM.rows, set21: SETM.move, set5: BS.setMove('CUB', { five: true }).move, set25: moveFrom(SET, '2025-04-01'),
    large4: BS.setMove('CUB', { syms: BS.LARGE }).move, all9: BS.setMove('CUB', { syms: BS.MEMBERS }).move, self: BS.bank('CUB'),
  };
  // P/E cross-check: own forward P/E median (forwardMedian, trough rule) × the same three banks' trailing P/E move
  const peMove = (syms, from) => med(syms.map(sym => { const P = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
    const pe = P.charts.pe['Price to Earning'].filter(([d, v]) => d >= from && d <= ASOF && v > 0), wk = P.charts.price.Price.filter(([d]) => d <= ASOF).at(-1)[1];
    const now = pe.at(-1)[1] * (closes[sym] ?? wk) / wk; return (now / med(pe.map(x => x[1])) - 1) * 100; }));
  const fpe = forwardMedian('CUB', M);
  r.pe21 = fpe.median; r.peTrough = fpe.troughYears; r.peP75 = pct(fpe.series.map(x => x[1]), 0.75);
  r.peSet21 = peMove(SET, '2021-04-01');
  r.peDerived = Math.round(r.pe21 * (1 + r.peSet21 / 100) * 2) / 2; r.peBull = Math.round(r.peP75 * (1 + r.peSet21 / 100) * 2) / 2; r.peBear = Math.round(r.pe21 * 2) / 2;
  r.derived = r05(r.house * (1 + r.set21 / 100)); r.bull = r05(r.houseP75 * (1 + r.set21 / 100)); r.bear = r05(r.house);
  r.sens = [
    ['Rule as written: house median × set move (FED, AU, KVB), since Apr-2021', r.house, r.set21],
    ['Exact weekly forward series, since Apr-2021', r.exact21, r.set21],
    ['Five-year window (since 30-Sep-2021)', r.exact5, r.set5],
    ['Since Apr-2025 (CUB\'s own re-rating) × set move over the same window', r.exact25, r.set25],
    ['Large four banks as the set (HDFC, ICICI, Axis, Kotak)', r.house, r.large4],
    ['All nine mid-size members, distorted names included', r.house, r.all9],
    ['No sector factor', r.house, 0],
  ].map(([name, m, f]) => ({ name, own: m, factor: f, mult: r05(m * (1 + f / 100)) }));
  return r;
}
module.exports = { compute };

if (require.main === module) {
  const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CUB.json'), 'utf8'));
  const r = compute(M);
  console.log('close', r.close, 'fwd now', r.fwdNow.toFixed(2), 'house', r.house, 'p75', r.houseP75, 'min/max', r.houseMin, r.houseMax, 'exact21', r.exact21.toFixed(3), 'exact5', r.exact5.toFixed(3), 'exact25', r.exact25.toFixed(3), 'exact16', r.exact16.toFixed(3));
  console.log('set', r.SET.join(','), 'set21', r.set21.toFixed(2), 'set5', r.set5.toFixed(2), 'set25', r.set25.toFixed(2), 'large4', r.large4.toFixed(2), 'all9', r.all9.toFixed(2), 'self', r.self.moveTrail.toFixed(1), 'derived', r.derived, 'bull', r.bull, 'bear', r.bear);
  r.sens.forEach(s => console.log(s.name, s.own.toFixed(3), s.factor.toFixed(1), s.mult));
  console.log('PE', r.pe21, r.peTrough, r.peP75, r.peSet21.toFixed(1), r.peDerived, r.peBull, r.peBear);
}
