// GROWW: in-memory fixes to Screener's consolidated data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1) Screener's annual "Tax %" row arrives one column late in this fetch (NHPC / ANGELONE precedent): the value under Mar 2026
//    belongs to FY25 and FY26's sits under TTM. Company (AR FY26 p.43, consolidated P&L): FY26 tax Rs738.4 cr on PBT Rs2,821.4 cr
//    = 26.2%; FY25 Rs639.4 cr on Rs2,463.8 cr = 26.0%.
// 2) FY25 revenue: Screener puts FY25 total income (Rs4,061.6 cr) under Sales and shows nil other income. The audited split
//    (AR FY26 p.43 comparatives; consolidated note 19-20) is revenue from operations Rs3,901.72 cr and other income Rs159.92 cr.
//    PBT and profit are unchanged; operating profit and OPM are restated to match.
// Net Profit is already profit to owners (no non-controlling interest in FY25-26; AR note 29: "profit attributable to
// shareholders" Rs2,083.0 cr), so no profit-for-EPS patch is needed.
function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'GROWW.patch.js: Tax % re-aligned one column (Screener lag); FY25 revenue / other income split per AR FY26.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'];
  const j26 = pl.periods.indexOf('Mar 2026'), j25 = pl.periods.indexOf('Mar 2025');
  if (j26 < 0 || j25 < 0) throw new Error('GROWW patch: no Mar 2025 / Mar 2026 column');
  const r = pl.rows['Tax %'];
  keep.original['Tax %'] = r.slice();
  pl.rows['Tax %'] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  pl.rows['Tax %'][j26] = 26; pl.rows['Tax %'][j25] = 26;
  if (Math.round(pl.rows.Sales[j25]) === 4061) {
    keep.original.fy25 = { sales: pl.rows.Sales[j25], oi: pl.rows['Other Income'][j25], op: pl.rows['Operating Profit'][j25], opm: pl.rows['OPM %'][j25] };
    pl.rows.Sales[j25] = 3901.72;
    pl.rows['Other Income'][j25] = 159.92;
    pl.rows['Operating Profit'][j25] = Math.round((3901.72 - pl.rows.Expenses[j25]) * 100) / 100;
    pl.rows['OPM %'][j25] = Math.round(pl.rows['Operating Profit'][j25] / 3901.72 * 100);
    const g = pl.rows['Sales growth']; if (g) { g[j25] = Math.round((3901.72 / pl.rows.Sales[j25 - 1] - 1) * 100); g[j26] = Math.round((pl.rows.Sales[j26] / 3901.72 - 1) * 100); }
  }
  S._gamPatch = keep;
  return S;
}
module.exports = { patchRaw };

if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'GROWW', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'];
  for (const k of ['Sales', 'Expenses', 'Operating Profit', 'OPM %', 'Other Income', 'Profit before tax', 'Tax %', 'Net Profit', 'EPS in Rs']) console.log(k.padEnd(18), pl.rows[k].join(' '));
}
