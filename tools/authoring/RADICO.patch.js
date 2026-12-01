// RADICO (Radico Khaitan): two corrections to Screener's consolidated data, applied in memory by src/model.js on every
// build (never edit screener.json by hand: a re-fetch would undo it). Originals are kept under _gamPatch. Idempotent.
// Net Profit is already attributable profit: Screener's "Profit for EPS" schedule equals its Net Profit row in every
// year (FY26 Rs604 cr = Rs604.47 cr in AR FY26; no minorities: all subsidiaries are 100% owned), and the engine's
// implied share count (FY26 604 / 45.14 = 13.38 cr) is the real 13.38 cr shares (Rs26.8 cr of Rs2 shares). No profit patch.
// (1) STRAY 2007 COLUMN. Screener's consolidated annual tables start with "Mar 2007" and then jump to "Mar 2016" (no
//     consolidated accounts in between on Screener). Kept, it shows FY16 revenue growth of +183% over FY07 and breaks
//     growth rates and the FY-axis charts. We drop it (MRF.patch.js precedent); history starts at FY16 (eleven years).
//     forwardSeries/forwardMedian read screener.json directly and use only FY22-FY26 EPS, so the P/E median is unaffected.
// (2) JOINT-VENTURE STAKES OUT OF TREASURY (engine workaround, as UNITDSPR.patch.js note 3). Screener's Mar-26 Investments
//     (Rs240 cr) are equity-accounted joint-venture stakes, not cash (AR FY26 consolidated note 4): Radico NV Distilleries
//     Maharashtra (36%) Rs201.78 cr and D'YAVOL Spirits (47.5% in the Indian and Dutch companies) Rs38.16 cr. The engine
//     counts investments as treasury and would earn interest on them. We move the base-year amount to CWIP (a line the
//     engine holds flat), so the balance sheet still balances, opening net debt is cash less debt, and the JV profit
//     share stays in "other income" as Screener reports it (FY26 Rs5.5 cr). Earlier years are left as reported.
//     Acceptances (Rs300 cr of interest-bearing supplier credit inside "other liabilities") are moved to debt through
//     assumptions.json otherTreasury.base = -300, not here (the Excel export reads the borrowing schedules unpatched).
// Usage: node tools/authoring/RADICO.patch.js (prints the checks).
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'RADICO', 'screener.json');
const DROP = /^Mar 2007$/;
const JV = { rnv: 201.78, dyavol: 38.16 }; // AR FY26 consolidated note 4 (Rs lakh 20,178.28 + 428.30 + 3,387.93)
const JV_TOTAL = JV.rnv + JV.dyavol; // 239.94; Screener shows 240

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Mar 2007 column removed from annual tables; Mar-26 Investments (JV stakes) moved to CWIP. Originals below.', fetchedAt: S.fetchedAt, dropped: {}, original: {} };
  for (const tab of ['profit-loss', 'balance-sheet', 'cash-flow', 'ratios']) {
    const T = S.tables?.[tab];
    if (!T) continue;
    const idx = T.periods.map((p, i) => (DROP.test(p) ? i : -1)).filter(i => i >= 0);
    if (!idx.length) continue;
    keep.dropped[tab] = Object.fromEntries(Object.keys(T.rows).map(k => [k, idx.map(i => T.rows[k][i])]));
    T.periods = T.periods.filter((_, i) => !idx.includes(i));
    for (const k of Object.keys(T.rows)) if (Array.isArray(T.rows[k])) T.rows[k] = T.rows[k].filter((_, i) => !idx.includes(i));
  }
  const bs = S.tables['balance-sheet'], k = bs.periods.indexOf('Mar 2026');
  if (k < 0) throw new Error('RADICO patch: no Mar 2026 balance sheet');
  const inv = bs.rows.Investments[k];
  if (Math.abs(inv - JV_TOTAL) > 1.5) throw new Error(`RADICO patch: Mar-26 investments ${inv} != JV stakes ${JV_TOTAL.toFixed(1)}`);
  keep.original.bsMar26 = { Investments: inv, CWIP: bs.rows.CWIP[k] };
  bs.rows.Investments[k] = 0;
  bs.rows.CWIP[k] += inv;
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, JV, JV_TOTAL };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(FILE, 'utf8')));
  const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], R = bs.rows;
  const i = pl.periods.indexOf('Mar 2026'), k = bs.periods.indexOf('Mar 2026');
  console.log('P&L periods', pl.periods.join(', '));
  console.log(`FY26 NP ${pl.rows['Net Profit'][i]} EPS ${pl.rows['EPS in Rs'][i]} shares ${(pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(3)} (actual 13.38)`);
  const tl = R['Equity Capital'][k] + R.Reserves[k] + R.Borrowings[k] + R['Other Liabilities'][k], ta = R['Fixed Assets'][k] + R.CWIP[k] + R.Investments[k] + R['Other Assets'][k];
  console.log(`Mar-26 liabilities ${tl} assets ${ta} | investments ${R.Investments[k]} CWIP ${R.CWIP[k]} | FY16 sales growth ${pl.rows['Sales growth'][0]}`);
}
