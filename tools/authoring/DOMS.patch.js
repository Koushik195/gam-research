// DOMS (DOMS Industries): two corrections applied in memory by src/model.js on every build (patchRaw); idempotent. Never
// edit screener.json by hand: a re-fetch would undo it. Originals are kept under _gamPatch.
// (1) NET PROFIT ON THE ATTRIBUTABLE BASIS. DOMS owns 51-75% of five subsidiaries (Uniclan Healthcare 51.77%, Pioneer
//     Stationery 51% -> 64% during FY26, Micro Wood 75%, Skido Industries 51%, Super Treads 51%), so Screener's "Net
//     Profit" (Rs240 cr in FY26) includes minorities (Rs9.38 cr). The engine has no minority line and infers the share count
//     as Net Profit / EPS, which gives 6.32 cr shares instead of 6.07 cr. We replace annual and quarterly Net Profit with
//     profit attributable to DOMS shareholders: FY25 Rs202.34 cr and FY26 Rs230.18 cr from the annual report (AR FY26
//     consolidated P&L: owners Rs23,018.22 lakh; FY25 Rs20,233.67 lakh), other years and quarters from Screener's own
//     "Profit for EPS" schedule (UPL / TATACHEM precedent). FY26: 230.18 / EPS 37.93 = 6.0686 cr shares (actual 6.0688).
//     Forecast minorities sit in the tax line (assumptions.json _taxWhy).
// (2) COVER SHARE COUNT AS OF 30-SEP-2026. The engine infers the cover's share count as Screener's live Market Cap /
//     Current Price (Rs13,993 cr / Rs2,306 = 6.068 cr, rounded). Shares in issue: 6,06,88,336 at 31-Mar-2026 (AR FY26
//     Board's report: 1,100 ESOP shares allotted in FY26) and the same at the June-2026 FILA block sale (42,48,184 shares
//     = 7.00%); no allotment between then and 30-Sep found in our sources. No bonus or split since listing (FV Rs10).
// Not patched: the "Sep 2026" quarter, balance sheet and shareholding columns are dropped by the engine's as-of freeze.
// Usage: node tools/authoring/DOMS.patch.js (prints the checks).
const SHARES_ASOF = 6.0688336; // crore, 30-Sep-2026
const AR_OWNERS = { 'Mar 2025': 202.34, 'Mar 2026': 230.18 };
const num = s => Number(String(s || '').replace(/[^0-9.\-]/g, ''));

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit restated to profit attributable to DOMS shareholders (annual and quarterly); cover Market Cap on 6,06,88,336 shares. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const [tab, sched] of [['profit-loss', 'profit-loss'], ['quarters', 'quarters']]) {
    const T = S.tables?.[tab], E = S.schedules?.[sched]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !E || !Array.isArray(T.rows['Net Profit'])) continue;
    keep.original[tab] = [...T.rows['Net Profit']];
    T.rows['Net Profit'] = T.rows['Net Profit'].map((v, i) => {
      const p = T.periods[i];
      if (tab === 'profit-loss' && AR_OWNERS[p] != null) return AR_OWNERS[p];
      return E[p] != null && Number.isFinite(+E[p]) ? +E[p] : v;
    });
  }
  const top = S.topRatios || {};
  if (num(top['Current Price']) > 0) {
    keep.original.marketCap = top['Market Cap'];
    top['Market Cap'] = `₹ ${Math.round(SHARES_ASOF * num(top['Current Price']))} Cr.`;
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_ASOF };
if (require.main === module) {
  const fs = require('fs'), path = require('path');
  const S = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'DOMS', 'screener.json'), 'utf8'));
  const before = num(S.topRatios['Market Cap']) / num(S.topRatios['Current Price']);
  patchRaw(S);
  const after = num(S.topRatios['Market Cap']) / num(S.topRatios['Current Price']);
  const pl = S.tables['profit-loss'], i = pl.periods.indexOf('Mar 2026');
  console.log(`annual Net Profit: ${S._gamPatch.original['profit-loss'].join(' | ')} -> ${pl.rows['Net Profit'].join(' | ')}`);
  console.log(`quarterly Net Profit -> ${S.tables.quarters.rows['Net Profit'].join(' | ')}`);
  console.log(`shares implied by Market Cap: ${before.toFixed(4)} cr -> ${after.toFixed(4)} cr | FY26 Net Profit ${pl.rows['Net Profit'][i]} / EPS ${pl.rows['EPS in Rs'][i]} = ${(pl.rows['Net Profit'][i] / pl.rows['EPS in Rs'][i]).toFixed(4)} cr (engine forecast count)`);
}
