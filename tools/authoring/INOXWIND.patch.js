// INOXWIND: in-memory fixes applied by src/model.js on every build (patchRaw); idempotent. Never edit screener.json by hand.
// 1) Minorities. Screener's consolidated "Net Profit" is profit BEFORE minorities (FY26 Rs449 cr) while "EPS in Rs" (Rs2.34) is
//    after them. Inox Wind owns 51.13% of Inox Green Energy Services (listed O&M arm) and 88.84% of Inox Renewable Solutions
//    (AR FY26, BRSR section V-23), so minorities took Rs44.06 cr of FY26 profit (AR FY26 consolidated P&L: owners Rs405.04 cr,
//    non-controlling interests Rs44.06 cr). The engine infers shares as Net Profit / EPS (449 / 2.34 = 192 cr, against 172.82 cr
//    in issue), so we replace Net Profit (annual and quarterly) with Screener's own "Profit for EPS" schedule (= profit
//    attributable to owners), as UPL.patch.js does. The tax line in assumptions.json then carries tax plus minorities.
// 2) FY26 EPS on the share count in issue. 172,82,37,822 shares at 31-Mar-2026 and at the AR date (AR FY26 shareholding
//    table; IWEL merger allotment of 76.14 cr shares on 24-Jun-2025 and the 10.41 cr-share rights issue at Rs120 allotted
//    21-Aug-2025, AR FY26 Directors' report 4 and 6). No shares were issued between 1-Apr and 30-Sep-2026 (Screener
//    balance sheet: equity capital Rs1,728 cr at Mar-26 and Sep-26; ESOS 2024 options are not yet exercised). FY26 EPS is set to
//    Rs405 cr / 172.82 cr = Rs2.3434 so every forecast EPS is on the actual count. The audited consolidated P&L prints basic
//    EPS of Rs2.65, which divides profit BEFORE minorities (Rs449.10 cr) by the weighted 169.42 cr shares; on profit
//    attributable to owners it would be Rs2.39 (we flag this in the earnings-quality chapter).
const SHARES_ASOF = 172.8238; // crore
const PAT_OWNERS_FY26 = 405.04; // Rs crore, AR FY26 consolidated P&L (owners of the company)

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (after minorities); FY26 EPS on 172.82 cr shares. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables[tab];
    const pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`INOXWIND patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('INOXWIND patch: no Mar 2026 column');
  keep.original.eps = pl.rows['EPS in Rs'].slice();
  pl.rows['EPS in Rs'][j] = Math.round(pl.rows['Net Profit'][j] / SHARES_ASOF * 10000) / 10000;
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_ASOF, PAT_OWNERS_FY26 };
