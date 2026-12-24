// IDBI: in-memory fix to Screener's consolidated bank data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. FY25 and FY26 tax. In Indian bank accounts "Provisions and contingencies" INCLUDE income tax. For FY25 and FY26
//    Screener has left the tax inside Expenses, so its "Profit before tax" equals net profit (FY26 ₹9,237 cr both) and
//    "Tax %" is 0. Company figures (AR FY26 consolidated P&L, pdf p598: provisions and contingencies incl. tax ₹1,370.19
//    cr FY26, ₹3,594.19 cr FY25; standalone P&L pdf p416 and Q4FY26 deck p9: standalone tax ₹2,413 cr FY26, ₹3,053 cr
//    FY25). Consolidated tax = standalone tax + subsidiaries' tax (AR FY26 Form AOC-1, pdf p702: ₹13.2 + 14.3 + 2.9 +
//    3.6 + ~0 cr = ₹34 cr in FY26); FY25 subsidiaries' tax not read: ~₹30 cr omitted (0.3% of FY25 PBT, gap noted).
//    Fix: Expenses −= tax; Profit before tax = net profit + tax; Financing Profit recomputed; Tax % = tax ÷ PBT.
//    Net profit is unchanged.
// 2. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late (the Mar 2026 cell holds FY25's 30%
//    payout; FY26's 0 sits under TTM). Re-aligned as NHPC.patch.js / IDFCFIRSTB.patch.js do. FY26 payout = 0: the AR
//    says "Dividend payment date: Not Applicable for FY 2025-26" (pdf p215); FY25's ₹2.10 a share (₹2,258 cr) was paid
//    in FY26 (standalone P&L appropriation, pdf p416).
// Quarters are left as fetched (their PBT and tax are separate). Book value per share is Screener's (net worth incl.
// revaluation reserve: ₹63.77 at Mar-26 vs the bank's ₹55.41 excluding it): the PSU-bank set uses the same series.
const TAX = { 'Mar 2025': 3053, 'Mar 2026': 2413 + 34 };

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'IDBI.patch.js: FY25-FY26 tax taken out of Expenses (PBT = profit + tax); Tax %/payout re-aligned. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], R = pl.rows;
  for (const k of ['Expenses', 'Financing Profit', 'Financing Margin %', 'Profit before tax', 'Tax %', 'Dividend Payout %']) if (R[k]) keep.original[k] = R[k].slice();
  for (const k of ['Tax %', 'Dividend Payout %']) { const r = R[k]; R[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v)); }
  for (const [p, tax] of Object.entries(TAX)) {
    const i = pl.periods.indexOf(p);
    if (i < 0) throw new Error(`IDBI patch: no ${p} column`);
    if (Math.abs(R['Profit before tax'][i] - R['Net Profit'][i]) > 1) throw new Error(`IDBI patch: ${p} PBT already differs from net profit; check the fetch`);
    R.Expenses[i] -= tax;
    R['Profit before tax'][i] = R['Net Profit'][i] + tax;
    R['Financing Profit'][i] = R.Revenue[i] - R.Interest[i] - R.Expenses[i];
    if (R['Financing Margin %']) R['Financing Margin %'][i] = Math.round(R['Financing Profit'][i] / R.Revenue[i] * 100);
    R['Tax %'][i] = Math.round(tax / R['Profit before tax'][i] * 100);
  }
  R['Dividend Payout %'][pl.periods.indexOf('Mar 2026')] = 0;
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };

if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'IDBI', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'];
  for (const k of ['Expenses', 'Profit before tax', 'Net Profit', 'Tax %', 'Dividend Payout %']) console.log(k.padEnd(18), pl.periods.slice(-6).map((p, i) => `${p} ${pl.rows[k][pl.periods.length - 6 + i]}`).join(' | '));
}
