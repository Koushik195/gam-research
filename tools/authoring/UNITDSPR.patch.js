// UNITDSPR (United Spirits): three corrections to Screener's consolidated data, applied in memory by src/model.js on every
// build (never edit screener.json by hand: a re-fetch would undo it). Originals are kept under _gamPatch. Idempotent.
// (1) ATTRIBUTABLE PROFIT. Screener's "Net Profit" row is before minorities in the years Pioneer Distilleries had outside
//     holders (FY21 Rs362 cr vs Rs384 cr attributable, FY22 811 vs 829, FY23 1,126 vs 1,137). From FY24 the two agree
//     (FY26 Rs1,838 cr both; NAO's 2.93% minority is -Rs0.1 cr). We use Screener's "Profit for EPS" schedule (= profit
//     attributable to owners) in the annual and quarterly rows, as HINDUNILVR.patch.js does. The base-year share count the
//     engine infers (FY26 Net Profit / EPS = 1,838 / 25.27 = 72.74 cr) is then the real 72.735 cr shares in issue.
// (2) FY25 ON THE CONTINUING BASIS. The Royal Challengers Sports (RCB) sale signed on 24-Mar-2026 made RCSPL a discontinued
//     operation in FY26: Screener's FY26 column excludes RCB's revenue and EBITDA (RCB's profit sits in "other income" as
//     profit from discontinued operations), but its FY25 column is the FY25 report as first published, with RCB inside
//     (revenue Rs12,069 cr). FY26 growth would read +3.3% instead of +7.7%. We restate FY25 to the continuing basis the
//     company itself published in the FY26 annual report (consolidated statement of profit and loss, notes 22, 26, 28, 29,
//     42): net revenue Rs11,573 cr (Rs26,780 cr gross less Rs15,207 cr excise), EBITDA Rs2,060 cr before the Rs7 cr share
//     of joint-venture losses (Screener nets it, as in FY26: Rs2,286 cr company vs Rs2,279 cr Screener), other income
//     Rs325 cr, exceptional items -Rs65 cr, RCB profit after tax Rs137 cr, finance cost Rs89 cr, depreciation Rs274 cr, tax
//     on continuing operations Rs505 cr. Net profit (Rs1,582 cr) and EPS (Rs21.75) do not change. FY24 and earlier stay as
//     reported (RCB inside: FY24 RCSPL revenue Rs635 cr, profit Rs222 cr); quarters stay as reported (Jun quarters before
//     Jun-2026 include the IPL season). Our own continuing-basis exhibits come from segments.json (company releases).
// (3) NON-OPERATING BALANCES OUT OF WORKING CAPITAL (engine workaround, as HINDUNILVR.patch.js note 2). Screener's Mar-26
//     "Other Assets" carry Rs1,260 cr that is not working capital and does not grow with sales (AR FY26 consolidated
//     balance sheet, notes 7, 8, 42): current tax assets Rs1,191 cr + deferred tax assets Rs284 cr + RCSPL assets held for
//     sale Rs701 cr, less current tax liabilities Rs571 cr, deferred tax liabilities Rs18 cr and liabilities held for sale
//     Rs327 cr (RCSPL's net assets are part of what the buyers pay Rs16,663 cr for, valued separately). assumptions.json
//     sets otherTreasury.base = Y - 80 = +Rs1,180 cr (Y out of working capital; less Rs80 cr that is not treasury: unpaid-
//     dividend bank balances Rs19 cr, deposits under lien Rs42 + 5 cr, joint-venture investments Rs14 cr). Investments are
//     lowered here by Y and CWIP raised by Y (a modelling line the engine holds flat), so the balance sheet still balances
//     and opening net cash equals the company's cash Rs859 cr + bank deposits Rs1,118 cr + liquid/debt funds Rs1,157 cr
//     - Rs66 cr earmarked/lien balances - leases Rs407 cr - borrowings Rs6 cr = Rs2,655 cr. Working capital falls from 38.6% to 28.5% of sales.
// Usage: node tools/authoring/UNITDSPR.patch.js (prints the checks).
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'UNITDSPR', 'screener.json');
const NONWC = { taxAssetCur: 1191, dta: 284, hfsAssets: 701, taxLiabCur: 571, dtl: 18, hfsLiab: 327 };
const Y = NONWC.taxAssetCur + NONWC.dta + NONWC.hfsAssets - NONWC.taxLiabCur - NONWC.dtl - NONWC.hfsLiab; // 1,260
const NOT_TREASURY = 19 + 42 + 5 + 14; // 80
const OT = Y - NOT_TREASURY; // 1,180 = assumptions.otherTreasury.base
const COMPANY_TREASURY = 859 + 1118 + 1157, LEASES = 407, BORROW = 6; // AR FY26 notes 3.2, 4.2, 12, 13, 16
const JV = 14, NET_CASH = COMPANY_TREASURY - (NOT_TREASURY - JV) - LEASES - BORROW; // 2,655 (company treasury already excludes the JV stakes)
const FY25 = { Sales: 11573, Expenses: 9520, 'Operating Profit': 2053, 'OPM %': 18, 'Other Income': 397, Interest: 89, Depreciation: 274, 'Profit before tax': 2087, 'Tax %': 24, 'Net Profit': 1582 };

// Exact close for the Q2FY27 results-update date, 29-Oct-2026 (Screener's stored series is weekly). Source: Screener daily
// chart API (api/company/3555/chart/?q=Price&days=90), fetched 22-Dec-2026. src/model.js drops points after the as-of date,
// so the 30-Sep-2026 initiation build is unaffected.
const EXTRA_CLOSES = [['2026-10-29', 1289.5]];
function addCloses(S) {
  const P = S.charts?.price?.Price; if (!P) return;
  for (const [d, v] of EXTRA_CLOSES) if (!P.some(p => p[0] === d)) P.push([d, v]);
  P.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
}

function patchRaw(S) {
  addCloses(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: `Net Profit -> Profit for EPS; FY25 P&L restated to continuing operations (RCB out); Mar-26 Investments -${Y} / CWIP +${Y}. Originals below.`, fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab], pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`UNITDSPR patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2025');
  if (j < 0) throw new Error('UNITDSPR patch: no Mar 2025 column');
  keep.original.plMar25 = {};
  for (const [k, v] of Object.entries(FY25)) { if (!pl.rows[k]) throw new Error(`UNITDSPR patch: no row ${k}`); keep.original.plMar25[k] = pl.rows[k][j]; pl.rows[k][j] = v; }
  if (pl.rows['Sales growth']) { const i24 = pl.periods.indexOf('Mar 2024'); keep.original.plMar25['Sales growth'] = pl.rows['Sales growth'][j]; pl.rows['Sales growth'][j] = Math.round((FY25.Sales / pl.rows.Sales[i24] - 1) * 100); }
  const bs = S.tables['balance-sheet'], k = bs.periods.indexOf('Mar 2026');
  if (k < 0) throw new Error('UNITDSPR patch: no Mar 2026 balance sheet');
  keep.original.bsMar26 = { Investments: bs.rows.Investments[k], CWIP: bs.rows.CWIP[k] };
  bs.rows.Investments[k] -= Y;
  bs.rows.CWIP[k] += Y;
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, NONWC, Y, NOT_TREASURY, OT, JV, COMPANY_TREASURY, LEASES, BORROW, NET_CASH, FY25 };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(FILE, 'utf8')));
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026'), j = pl.periods.indexOf('Mar 2025'), bs = S.tables['balance-sheet'], k = bs.periods.indexOf('Mar 2026'), R = bs.rows;
  const cash = S.schedules['balance-sheet']['Other Assets']['Cash Equivalents']['Mar 2026'];
  const tl = R['Equity Capital'][k] + R.Reserves[k] + R.Borrowings[k] + R['Other Liabilities'][k], ta = R['Fixed Assets'][k] + R.CWIP[k] + R.Investments[k] + R['Other Assets'][k];
  const f = (r, c) => pl.rows[r][c];
  console.log(`FY26 NP ${f('Net Profit', i)} EPS ${f('EPS in Rs', i)} shares ${(f('Net Profit', i) / f('EPS in Rs', i)).toFixed(3)} (actual 72.735) | FY25 restated: sales ${f('Sales', j)} OP ${f('Operating Profit', j)} PBT check ${f('Operating Profit', j) + f('Other Income', j) - f('Interest', j) - f('Depreciation', j)} vs ${f('Profit before tax', j)} NP ${f('Net Profit', j)} EPS ${f('EPS in Rs', j)}`);
  console.log(`Mar-26 Y ${Y} OT ${OT} | liabilities ${tl} assets ${ta} | engine net cash ${cash + R.Investments[k] + OT - R.Borrowings[k]} vs company ${NET_CASH}`);
  console.log(`working capital % of sales: patched ${((R['Other Assets'][k] - cash - OT - R['Other Liabilities'][k]) / f('Sales', i) * 100).toFixed(2)} | unpatched ${((R['Other Assets'][k] - cash + NOT_TREASURY - R['Other Liabilities'][k]) / f('Sales', i) * 100).toFixed(2)}`);
}
