// AU Small Finance Bank: P/B multiple derivation inputs (as of 30-Sep-2026), computed once and shared by AUBANK.ctx.js.
// House rule (PLAYBOOK §4/§7b, bank-set note at the top of FEDERALBNK.ctx.js): own one-year-forward P/B median since
// Apr-2021 (forwardMedianPb) × the bank set's P/B move (FEDERALBNK, CUB, KARURVYSYA; AUBANK excludes itself), on Sep-28E
// book. Sensitivities: exact (unrounded, every weekly close) forward series; five-year window; post-break window since
// Apr-2024 (AU de-rated after the Fincare merger and the FY25 MFI stress) paired with the set's move over the same window;
// large four; all nine members; no sector factor. Read-only use of FEDERALBNK.bankset.js.
const fs = require('fs');
const path = require('path');
const { forwardMedianPb } = require('./valuation-blend');
const BS = require('./FEDERALBNK.bankset');
const ROOT = path.join(__dirname, '..', '..');
const ASOF = '2026-09-30';
const med = BS.med;

function compute(M) {
  const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'AUBANK', 'screener.json'), 'utf8'));
  const by = {};
  M.annual.labels.forEach((l, i) => (by[2000 + +l.slice(2, 4)] = M.annual.bvps[i]));
  M.forecast.F.years.forEach((y, i) => (by[2000 + +y.slice(2, 4)] = M.forecast.F.bvps[i]));
  const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
  const close = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes.AUBANK;
  let px = S.charts.price.Price.filter(([d, v]) => d >= '2018-04-01' && d <= ASOF && v > 0);
  if (px.at(-1)[0] < ASOF) px = [...px, [ASOF, close]];
  const exact = px.map(([d, p]) => (by[fyOf(d)] > 0 ? [d, p / by[fyOf(d)]] : null)).filter(Boolean); // every weekly close, unrounded
  const win = (from, to = ASOF) => exact.filter(([d]) => d >= from && d <= to).map(x => x[1]);
  const house = forwardMedianPb('AUBANK', M); // rule as written (every 5th weekly point, 0.1x rounding)
  const fwdNow = close / by[fyOf(ASOF)];
  // Set moves: trailing P/B now vs each member's median over the same window
  const moveFrom = (syms, from) => med(syms.map(s => { const b = BS.bank(s); const m = med(b.trail.filter(([d]) => d >= from).map(x => x[1])); return (b.pbNow / m - 1) * 100; }));
  const SET = ['FEDERALBNK', 'CUB', 'KARURVYSYA'];
  const rows = SET.map(s => BS.bank(s));
  const r = {
    close, fwdNow, house: house.median, houseMin: house.min, houseMax: house.max, houseSeries: house.series,
    exact, exact21: med(win('2021-04-01')), exact5: med(win('2021-09-30')), exact24: med(win('2024-04-01')), exact2123: med(win('2021-04-01', '2024-03-31')),
    min21: Math.min(...win('2021-04-01')), max21: Math.max(...win('2021-04-01')),
    SET, rows, set21: BS.setMove('AUBANK').move, set5: BS.setMove('AUBANK', { five: true }).move, set24: moveFrom(SET, '2024-04-01'),
    large4: BS.setMove('AUBANK', { syms: BS.LARGE }).move, large4_24: moveFrom(BS.LARGE, '2024-04-01'),
    all9: BS.setMove('AUBANK', { syms: BS.MEMBERS }).move, self: BS.bank('AUBANK'),
  };
  // P/E cross-check: own forward P/E median (forwardMedian, no trough years) × the same three banks' trailing P/E move
  // (Screener P/E series, last weekly point scaled to the 30-Sep close), since Apr-2021 and since Apr-2024.
  const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
  const peMove = (syms, from) => med(syms.map(sym => { const P = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
    const pe = P.charts.pe['Price to Earning'].filter(([d, v]) => d >= from && d <= ASOF && v > 0), wk = P.charts.price.Price.filter(([d]) => d <= ASOF).at(-1)[1];
    const now = pe.at(-1)[1] * (closes[sym] ?? wk) / wk; return (now / med(pe.map(x => x[1])) - 1) * 100; }));
  const { forwardMedian } = require('./valuation-blend');
  const fpe = forwardMedian('AUBANK', M);
  r.pe21 = fpe.median; r.peTrough = fpe.troughYears; r.pe24 = med(fpe.series.filter(([d]) => d >= '2024-04-01').map(x => x[1]));
  r.peSet21 = peMove(SET, '2021-04-01'); r.peSet24 = peMove(SET, '2024-04-01');
  r.peDerived = Math.round(r.pe21 * (1 + r.peSet21 / 100) * 2) / 2; r.pePost = Math.round(r.pe24 * (1 + r.peSet24 / 100) * 2) / 2;
  const r05 = v => Math.round(v * 20) / 20;
  r.derived = r05(r.house * (1 + r.set21 / 100));
  r.sens = [
    ['Rule as written: house median × set move (FED, CUB, KVB), since Apr-2021', r.house, r.set21],
    ['Exact weekly forward series (unrounded), since Apr-2021', r.exact21, r.set21],
    ['Five-year window (since 30-Sep-2021)', r.exact5, r.set5],
    ['Post-break window since Apr-2024 (Fincare merger, MFI stress) × set move over the same window', r.exact24, r.set24],
    ['Large four banks as the set (HDFC, ICICI, Axis, Kotak)', r.house, r.large4],
    ['All nine mid-size members, distorted names included', r.house, r.all9],
    ['No sector factor', r.house, 0],
  ].map(([name, m, f]) => ({ name, own: m, factor: f, mult: r05(m * (1 + f / 100)) }));
  return r;
}
module.exports = { compute };

if (require.main === module) {
  const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'AUBANK.json'), 'utf8'));
  const r = compute(M);
  console.log('close', r.close, 'fwd now', r.fwdNow.toFixed(2), 'house', r.house, 'exact21', r.exact21.toFixed(3), 'exact5', r.exact5.toFixed(3), 'exact24', r.exact24.toFixed(3), 'exact2123', r.exact2123.toFixed(3));
  console.log('set21', r.set21.toFixed(2), 'set5', r.set5.toFixed(2), 'set24', r.set24.toFixed(2), 'large4', r.large4.toFixed(2), 'large4_24', r.large4_24.toFixed(2), 'all9', r.all9.toFixed(2), 'derived', r.derived);
  r.sens.forEach(s => console.log(s.name, s.own.toFixed(2), s.factor.toFixed(1), s.mult));
  console.log('PE', r.pe21, r.peTrough, r.pe24, r.peSet21.toFixed(1), r.peSet24.toFixed(1), r.peDerived, r.pePost);
}
