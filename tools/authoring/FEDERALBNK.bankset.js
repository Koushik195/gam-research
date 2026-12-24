// Bank set (mid-size private banks): P/B histories and the set's P/B move at 30-Sep-2026. Written by the FEDERALBNK
// agent (21-Dec-2026, Q1FY27 basis); the method note is at the top of FEDERALBNK.ctx.js. Read-only for other banks:
//   const BS = require('./FEDERALBNK.bankset'); const set = BS.setMove('AUBANK');   // excludes the caller
// Book value per share = Screener's "Book value" series (charts.pb), which steps on each results date, is adjusted for
// splits and bonuses like the price series, and is not rounded (Screener's own P/B series is rounded to 0.1x, too coarse
// at 1-2x). Trailing P/B = price ÷ the last book per share published on or before that date (no look-ahead).
// Forward P/B (house definition, forwardSeries) = price ÷ book at the next-but-one March (Apr-25 → Mar-27); for peers we
// have no forecasts, so it is shown only where the March book is realised (dates to Mar-2025).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const ASOF = '2026-09-30', FROM = '2021-04-01', FROM5 = '2021-09-30';
const MEMBERS = ['FEDERALBNK', 'AUBANK', 'IDFCFIRSTB', 'RBLBANK', 'BANDHANBNK', 'CUB', 'KARURVYSYA', 'INDUSINDBK', 'YESBANK'];
const LARGE = ['HDFCBANK', 'ICICIBANK', 'AXISBANK', 'KOTAKBANK'];
// Distortion screen (PLAYBOOK §7c pharma/power rule: a loss year, or P/E above 100x, inside the window) plus capital-
// structure breaks that re-base book per share. Evidence is computed below (lossYears, peMax) and echoed in the note.
const EXCLUDED = {
  IDFCFIRSTB: 'FY22 EPS ₹0.21 (P/E on last full-year EPS up to ~312x in May-2023); merger with IDFC Ltd (Oct-2024) re-based the share count',
  RBLBANK: 'FY22 loss (EPS ₹−2.77: negative P/E through FY23 results); Emirates NBD preferential issue (2025-26) re-bases book per share',
  BANDHANBNK: 'FY22 EPS ₹0.78 (P/E on last full-year EPS up to ~416x in May-2022); FY26 EPS halved again (₹7.60 vs ₹17.04)',
  INDUSINDBK: 'loss quarters Q4FY25 and Q2FY26; FY26 EPS ₹11.41 vs ₹115.34 in FY24 (trough rule: below half the prior peak)',
  YESBANK: 'post-2020 reconstruction: FY21 loss (negative P/E to May-2022), P/E on last full-year EPS up to ~121x (Feb-2024)',
};
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const med = a => { const s = a.filter(x => x != null && isFinite(x)).sort((x, y) => x - y), m = s.length / 2; return !s.length ? null : s.length % 2 ? s[Math.floor(m)] : (s[m - 1] + s[m]) / 2; };
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const cache = {};
function bank(sym) {
  if (cache[sym]) return cache[sym];
  const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
  const bv = S.charts.pb['Book value'].filter(([d, v]) => d <= ASOF && v > 0);
  const steps = []; bv.forEach(([d, v]) => { if (!steps.length || steps.at(-1)[1] !== v) steps.push([d, v]); });
  const bookAt = d => { let b = null; for (const [x, v] of steps) { if (x <= d) b = v; else break; } return b; };
  // March book of fiscal year fy = first step published between 1-Apr and 15-Jul of that year (results date)
  const marBook = fy => (steps.find(([x]) => x >= `${fy}-04-01` && x <= `${fy}-07-15`) || [])[1] ?? null;
  const px = S.charts.price.Price.filter(([d, v]) => d >= '2016-04-01' && d <= ASOF && v > 0);
  const trail = px.map(([d, p]) => { const b = bookAt(d); return b ? [d, p / b] : null; }).filter(Boolean);
  const fwd = px.map(([d, p]) => { const b = marBook(fyOf(d)); return b ? [d, p / b] : null; }).filter(Boolean);
  const close = closes[sym] ?? px.at(-1)[1], bookNow = bookAt(ASOF), pbNow = close / bookNow;
  const medTrail = med(trail.filter(([d]) => d >= FROM).map(x => x[1])), medTrail5 = med(trail.filter(([d]) => d >= FROM5).map(x => x[1]));
  const fwdWin = fwd.filter(([d]) => d >= FROM), medFwd = med(fwdWin.map(x => x[1]));
  const pl = S.tables['profit-loss'], np = {}; pl.periods.forEach((p, i) => { if (/^Mar 20(2[1-6])$/.test(p)) np[`FY${p.slice(-2)}`] = pl.rows['Net Profit'][i]; });
  const qt = S.tables.quarters, qLoss = qt.periods.filter((p, i) => qt.rows['Net Profit'][i] < 0 && !/Sep 2026|Dec 2026/.test(p));
  const pe = (S.charts.pe?.['Price to Earning'] || []).filter(([d, v]) => d >= FROM && d <= ASOF && v != null);
  return (cache[sym] = { sym, name: S.name, basis: S.basis, close, bookNow, bookDate: steps.filter(([x]) => x <= ASOF).at(-1)[0], pbNow,
    medTrail, medTrail5, moveTrail: (pbNow / medTrail - 1) * 100, moveTrail5: (pbNow / medTrail5 - 1) * 100,
    medFwd, fwdTo: fwdWin.length ? fwdWin.at(-1)[0] : null, nTrail: trail.filter(([d]) => d >= FROM).length,
    lossYears: Object.entries(np).filter(([, v]) => v < 0).map(([k]) => k), lossQuarters: qLoss, np,
    peMax: pe.length ? Math.max(...pe.map(x => x[1])) : null, trail, fwd, steps });
}
// The set's move for a given bank: median of the usable members' trailing-P/B move vs their own since-Apr-2021 median,
// excluding the bank itself. opts.five = five-year window (since 30-Sep-2021); opts.syms = a different list (sensitivity).
function setMove(self, opts = {}) {
  const syms = (opts.syms || MEMBERS.filter(s => !EXCLUDED[s])).filter(s => s !== self);
  const rows = syms.map(bank), mv = rows.map(r => (opts.five ? r.moveTrail5 : r.moveTrail));
  return { self, syms, rows, move: med(mv) };
}
module.exports = { ASOF, FROM, FROM5, MEMBERS, LARGE, EXCLUDED, bank, setMove, med };

if (require.main === module) {
  const f = v => (v == null ? '–' : v.toFixed(2)), p = v => `${v >= 0 ? '+' : ''}${v.toFixed(1)}%`;
  for (const s of [...MEMBERS, ...LARGE]) { const r = bank(s);
    console.log(`${s.padEnd(11)} ${r.basis.slice(0, 4)} close ${r.close} book ${r.bookNow} (${r.bookDate}) P/B ${f(r.pbNow)} med21 ${f(r.medTrail)} ${p(r.moveTrail)} | 5y ${f(r.medTrail5)} ${p(r.moveTrail5)} | fwdMed(to ${r.fwdTo}) ${f(r.medFwd)} | loss ${r.lossYears.join('/') || '-'} q ${r.lossQuarters.join('/') || '-'} | PEmax ${r.peMax}`); }
  for (const s of ['FEDERALBNK', 'AUBANK', 'IDFCFIRSTB']) { const m = setMove(s); console.log(s, 'set', m.syms.join(','), p(m.move), '5y', p(setMove(s, { five: true }).move)); }
  console.log('large four', p(setMove('X', { syms: LARGE }).move), 'all nine excl FED', p(setMove('FEDERALBNK', { syms: MEMBERS }).move));
}
