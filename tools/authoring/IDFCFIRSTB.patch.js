// IDFCFIRSTB: in-memory fix to Screener's consolidated bank data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// 1. Bank layout -> lender layout. On Screener a bank's "Revenue" is interest earned only and its fee, commission,
//    distribution and card income sits in "Other Income" with treasury gains. The lender engine treats Revenue as
//    interest + fees and Other Income as non-operating, so without this patch every history ratio (cost-to-income,
//    PPOP, fee yield) would be wrong. We move the bank's reported "Fee & other income" (standalone, investor
//    presentations: FY21-FY22 Q4FY22 deck p56; FY22-FY23 Q4FY23 deck p61; FY23-FY24 Q4FY24 deck p58; FY25-FY26
//    Q4FY26 deck p48) from Other Income into Revenue. What stays in Other Income is treasury/trading gains (FY26
//    ₹215 cr = ₹488 cr trading gain less the ₹274 cr loss on a stressed power company's shares, which the bank
//    grossed up against a provision release). PBT and net profit are unchanged.
//    Consolidated vs standalone: the subsidiary (IDFC FIRST Bharat, a business correspondent) is immaterial;
//    Screener's consolidated FY26 PAT ₹1,611 cr vs standalone ₹1,636 cr.
// 2. Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late (the Mar 2026 cell holds FY25's
//    20%; FY26's 11% sits under TTM; FY26 PBT ₹1,807 cr, PAT ₹1,611 cr = 10.8%). Re-aligned as NHPC.patch.js does.
//    FY26 dividend ₹0.25 a share (Q4FY26 deck p56) on EPS ₹1.87 = 13%.
// Quarters are left as fetched (Screener bank layout); quarterly bank KPIs come from company.json.
const FEE = { 'Mar 2021': 1622, 'Mar 2022': 2691, 'Mar 2023': 4142, 'Mar 2024': 5795, 'Mar 2025': 6676, 'Mar 2026': 7659 };

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'IDFCFIRSTB.patch.js: fee & other income moved from Other Income to Revenue (bank -> lender layout); Tax %/payout re-aligned. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], R = pl.rows;
  for (const k of ['Revenue', 'Other Income', 'Financing Profit', 'Financing Margin %', 'Revenue growth', 'Tax %', 'Dividend Payout %']) if (R[k]) keep.original[k] = R[k].slice();
  for (const [p, fee] of Object.entries(FEE)) {
    const i = pl.periods.indexOf(p);
    if (i < 0) throw new Error(`IDFCFIRSTB patch: no ${p} column`);
    R.Revenue[i] += fee;
    R['Other Income'][i] -= fee;
    R['Financing Profit'][i] = R.Revenue[i] - R.Interest[i] - R.Expenses[i];
    if (R['Financing Margin %']) R['Financing Margin %'][i] = Math.round(R['Financing Profit'][i] / R.Revenue[i] * 100);
  }
  const t = pl.periods.indexOf('TTM');
  if (t >= 0) { // TTM = FY26 fee + Q1FY27 - Q1FY26 fee (Q1FY27 deck p44: ₹2,128 cr vs ₹1,731 cr)
    const fee = FEE['Mar 2026'] + 2128 - 1731;
    R.Revenue[t] += fee; R['Other Income'][t] -= fee;
    R['Financing Profit'][t] = R.Revenue[t] - R.Interest[t] - R.Expenses[t];
    if (R['Financing Margin %']) R['Financing Margin %'][t] = Math.round(R['Financing Profit'][t] / R.Revenue[t] * 100);
  }
  if (R['Revenue growth']) R['Revenue growth'] = R.Revenue.map((v, i) => (i > 0 && R.Revenue[i - 1] > 0 && pl.periods[i] !== 'TTM' ? Math.round((v / R.Revenue[i - 1] - 1) * 100) : R['Revenue growth'][i]));
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = R[k];
    R[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  R['Dividend Payout %'][pl.periods.indexOf('Mar 2026')] = 13;
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
