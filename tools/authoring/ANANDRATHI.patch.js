// Anand Rathi Wealth: in-memory fixes to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late (NHPC.patch.js precedent): moved one column
//    left. Checks (company decks): FY26 tax ₹138.68 cr on PBT ₹535.84 cr = 25.9% (AR FY26 consolidated P&L); FY22 24.2%; FY24 26.1%.
//    Payout after the shift matches the deck's dividends (Q1FY27 deck p.19) except FY25, where Screener shows 39%: the company's
//    FY25 dividends were ₹87.17 cr on PAT ₹300.5 cr = 29% (the ₹164.65 cr buyback is not a dividend); set to 29.
// 2. Years before FY21 are dropped (FY16/FY18 standalone; FY19-FY20 have no company-basis split of other income). History FY21-FY26.
// 3. Annual Sales: Screener puts other income inside annual sales for this company (FY26 ₹1,253 cr = revenue from operations
//    ₹1,148.8 cr + other income ₹104.3 cr; its annual "Other Income" row is ~0), while its quarterly rows keep them apart. We set
//    Sales = revenue from operations and Other Income = the company's "Others" line (Q1FY27 deck p.41; AR FY26 notes 22-23),
//    and recompute operating profit and OPM. PBT, expenses, depreciation and interest are unchanged.
// 4. Net Profit FY25-FY26 = profit attributable to owners (AR FY26 consolidated P&L: ₹39,591.14 lakh FY26, ₹29,982.53 lakh FY25;
//    non-controlling interest ₹1.5 cr / ₹1.0 cr), so the engine's implied share count (profit ÷ EPS) is 16.61 cr against
//    16,60,41,268 shares after the Jun-2026 bonus (UPL / TATACHEM precedent).
// 5. Shareholding: periods not filed by 30-Sep-2026 (Sep-2026 onward) are dropped (GESHIP / 360ONE precedent).
// Usage: node tools/authoring/ANANDRATHI.patch.js (prints the result).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'ANANDRATHI', 'screener.json');
const FIRST = 2021;
const yr = p => (/^Mar \d{4}/.test(p) ? +p.slice(4, 8) : 9999);
const DECK = { 2021: [265.3, 13.9], 2022: [417.6, 7.7], 2023: [548.7, 10.3], 2024: [724.3, 27.6], 2025: [939.1, 41.2], 2026: [1148.8, 104.3] };
const OWNERS = { 2025: 299.83, 2026: 395.91 };

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'ANANDRATHI.patch.js: tax/payout shifted left; pre-FY21 dropped; sales = revenue from operations with other income split out; net profit to owners FY25-26; post-as-of shareholding dropped. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'];
  const t = pl.periods.indexOf('TTM'), j = pl.periods.indexOf('Mar 2026');
  if (j < 0 || t !== j + 1) throw new Error('ANANDRATHI patch: unexpected profit-loss periods');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    if (r[0] != null && r[0] !== '') throw new Error(`ANANDRATHI patch: ${k} no longer looks shifted (first column ${r[0]}); re-check`);
    pl.rows[k] = r.map((_, i) => (i < t ? r[i + 1] : r[i]));
  }
  pl.rows['Dividend Payout %'][pl.periods.indexOf('Mar 2025')] = 29;
  for (const k of ['Sales', 'Other Income', 'Operating Profit', 'OPM %', 'Net Profit']) keep.original[k] = pl.rows[k].slice();
  pl.periods.forEach((p, i) => {
    const y = yr(p), d = DECK[y]; if (!d) return;
    const tot = pl.rows.Sales[i] + pl.rows['Other Income'][i];
    if (Math.abs(tot - (d[0] + d[1])) > 2) throw new Error(`ANANDRATHI patch: ${p} total revenue ${tot} vs deck ${d[0] + d[1]}`);
    pl.rows.Sales[i] = d[0]; pl.rows['Other Income'][i] = d[1];
    pl.rows['Operating Profit'][i] = Math.round((d[0] - pl.rows.Expenses[i]) * 10) / 10;
    pl.rows['OPM %'][i] = Math.round(pl.rows['Operating Profit'][i] / d[0] * 100);
    if (OWNERS[y]) pl.rows['Net Profit'][i] = OWNERS[y];
  });
  for (const name of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables[name]; if (!T) continue;
    const ok = T.periods.map(p => yr(p) >= FIRST);
    T.periods = T.periods.filter((_, i) => ok[i]);
    for (const k of Object.keys(T.rows)) T.rows[k] = T.rows[k].filter((_, i) => ok[i]);
  }
  const SQ = S.shareholding && S.shareholding.quarterly;
  if (SQ) {
    const late = p => !/^(Mar|Jun|Sep|Dec) \d{4}$/.test(p) || p === 'Sep 2026' || +p.slice(-4) > 2026;
    const ok = SQ.periods.map(p => !late(p)); keep.original.shareholdingPeriods = SQ.periods.filter((_, i) => !ok[i]);
    SQ.periods = SQ.periods.filter((_, i) => ok[i]);
    for (const k of Object.keys(SQ.rows)) SQ.rows[k] = SQ.rows[k].filter((_, i) => ok[i]);
  }
  const SY = S.shareholding && S.shareholding.yearly;
  if (SY) {
    const ok = SY.periods.map(p => /^Mar \d{4}$/.test(p));
    SY.periods = SY.periods.filter((_, i) => ok[i]);
    for (const k of Object.keys(SY.rows)) SY.rows[k] = SY.rows[k].filter((_, i) => ok[i]);
  }
  // 6. Q2FY27 update (13-Oct-2026): Screener's stored price series is weekly (9-Oct, 16-Oct); add the 13-Oct-2026 close
  //    ₹2,100.00 from Screener's daily series (chart API, fetched 22-Dec-2026) so the update prices on its own date.
  //    No effect on the 30-Sep initiation (the as-of filter drops points after the as-of).
  const PX = S.charts && S.charts.price && S.charts.price.Price;
  if (PX && !PX.some(p => p[0] === '2026-10-13')) { PX.push(['2026-10-13', 2100]); PX.sort((a, b) => a[0].localeCompare(b[0])); }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'];
  console.log(pl.periods.join(' | '));
  for (const k of ['Sales', 'Expenses', 'Operating Profit', 'OPM %', 'Other Income', 'Interest', 'Depreciation', 'Profit before tax', 'Tax %', 'Net Profit', 'EPS in Rs', 'Dividend Payout %']) console.log(k.padEnd(18), pl.rows[k].join(' | '));
  console.log('shareholding', S.shareholding.quarterly.periods.join(', '));
}
