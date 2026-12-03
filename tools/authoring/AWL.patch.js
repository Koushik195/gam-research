// AWL (AWL Agri Business): one correction to Screener's consolidated data, applied in memory by src/model.js on every build.
// OPERATING PROFIT ON THE COMPANY'S "OPERATIONAL EBITDA" BASIS. AWL hedges its oil stocks with commodity derivatives. In the
// reported accounts a net derivative GAIN for a period sits in "Other Income" and a net LOSS in "Other Expenses", so
// Screener's Operating Profit (sales less expenses) swings with where the hedge result is booked, not with the business:
// FY23 ₹962 cr (the gain of ~₹699 cr is in other income, ₹961 cr) against ₹1,661 cr on the company's basis; FY26 ₹2,131 cr
// against ₹2,343.34 cr (₹212.53 cr net gain in other income, AR FY26 note 28). The company's "operational EBITDA"
// (AR FY26 ten-year table: reported EBITDA − other income + derivative gain recognised under other income) regroups the
// hedge result into cost of materials, which is also the basis of the segment EBITDA it publishes and of our forecasts.
// We therefore set, for the periods where the two differ:
//   annual   Mar 2023 → 1,661 (ten-year table);  Mar 2026 → 2,343.34 (note 43: 2,130.81 + 212.53)
//   quarters Jun 2025 → 519, Sep 2025 → 559, Dec 2025 → 637, Mar 2026 → 628 (Q4FY26 and Q1FY27 presentations; sum 2,343)
//            Jun 2026 → 693 (as reported on 30-Jul-2026; Screener's file of 17-Nov shows 725, a ₹32 cr difference we could
//            not trace and which may come from a regrouping in a later filing: we keep the figure published by the as-of date)
// and move the same amount out of "Other Income" (and its "Other income normal" schedule) so that profit before tax, tax,
// net profit and EPS are untouched. FY22, FY24 and FY25 need no change (operational = reported: ₹1,736 / 1,135 / 2,482 cr).
// Not changed: the balance sheet (trade credits are handled through assumptions.otherTreasury, because the Excel export
// reads the unpatched file), Net Profit (Screener's figure includes ₹2.84 cr of minorities in FY26, 0.3%; implied shares
// 129.97 cr = shares issued), prices, shareholding. The TTM column is recomputed by the as-of freeze from the patched
// quarters. Originals are kept under _gamPatch. Idempotent. Usage: node tools/authoring/AWL.patch.js (prints the checks).
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'AWL', 'screener.json');
const OPERATIONAL = {
  'profit-loss': { 'Mar 2023': 1661, 'Mar 2026': 2343.34 },
  quarters: { 'Jun 2025': 519, 'Sep 2025': 559, 'Dec 2025': 637, 'Mar 2026': 628, 'Jun 2026': 693 },
};
const r1 = v => Math.round(v * 10) / 10, r2 = v => Math.round(v * 100) / 100;

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Operating Profit on the company\'s operational-EBITDA basis (derivative gains/losses regrouped); Other Income reduced by the same amount. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const [tab, map] of Object.entries(OPERATIONAL)) {
    const T = S.tables[tab]; if (!T) throw new Error(`AWL patch: table ${tab} missing`);
    const R = T.rows, sched = S.schedules?.[tab]?.['Other Income']?.['Other income normal'];
    keep.original[tab] = {};
    for (const [p, op] of Object.entries(map)) {
      const i = T.periods.indexOf(p); if (i < 0) throw new Error(`AWL patch: ${tab} has no ${p}`);
      const d = r2(op - R['Operating Profit'][i]);
      keep.original[tab][p] = { 'Operating Profit': R['Operating Profit'][i], Expenses: R.Expenses[i], 'Other Income': R['Other Income'][i], 'OPM %': R['OPM %'][i] };
      R['Operating Profit'][i] = op;
      R.Expenses[i] = r2(R.Expenses[i] - d);
      R['Other Income'][i] = r2(R['Other Income'][i] - d);
      R['OPM %'][i] = r1(op / R.Sales[i] * 100);
      if (sched && typeof sched[p] === 'number') sched[p] = r2(sched[p] - d);
    }
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, OPERATIONAL };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(FILE, 'utf8')));
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab], R = T.rows;
    for (const p of Object.keys(OPERATIONAL[tab])) {
      const i = T.periods.indexOf(p), o = S._gamPatch.original[tab][p];
      const pbt = R['Operating Profit'][i] + R['Other Income'][i] - R.Interest[i] - R.Depreciation[i];
      console.log(`${tab} ${p} | operating profit ${o['Operating Profit']} -> ${R['Operating Profit'][i]} | other income ${o['Other Income']} -> ${R['Other Income'][i]} | OPM ${R['OPM %'][i]}% | PBT check ${pbt.toFixed(1)} vs ${R['Profit before tax'][i]}`);
    }
  }
  const pl = S.tables['profit-loss'], k = pl.periods.indexOf('Mar 2026');
  console.log(`implied shares FY26: ${(pl.rows['Net Profit'][k] / pl.rows['EPS in Rs'][k]).toFixed(2)} cr (issued 129.97 cr)`);
}
