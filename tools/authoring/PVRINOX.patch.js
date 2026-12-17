// PVRINOX: in-memory fixes applied by src/model.js on every build (patchRaw); idempotent. Never edit screener.json.
// 1. Net Profit on the owners' basis: Screener's consolidated "Net Profit" is before non-controlling interests while "EPS in Rs"
//    is after them (minorities are tiny, Rs1 cr a year), so the annual row goes on Screener's own "Profit for EPS" schedule
//    (UPL / BHARATFORG precedent). FY26 owners' profit Rs334.1 cr (AR FY26), incl. the Rs195 cr pre-tax gain on the sale of
//    Zea Maize (4700BC); the report says so wherever FY26 profit or EPS appears.
// 2. Post-buyback share count (BHARATFORG.patch.js precedent, in reverse). PVR INOX bought back 20,68,965 shares at Rs1,450
//    (Rs299.99 cr) in a tender offer settled on 24-Sep-2026 (post-buyback public announcement published 28-Sep-2026): shares go
//    from 9,81,99,962 to 9,61,30,997. The engine fixes shares at FY26 profit / EPS, so FY26 EPS is restated to a pro forma
//    Rs334.1 cr / 9.6131 cr = Rs34.75 (reported Rs34.02); every forecast EPS and the target are then on the post-buyback count.
//    The Rs300 cr of cash paid is taken out through assumptions.otherTreasury (Excel reads assumptions, not this patch).
// 3. Screener's annual "Tax %" row arrives one column late in this fetch (FY26 shows -25%, which is FY25's; the TTM column
//    holds FY26's 13%): re-aligned as in NHPC.patch.js / SAPPHIRE.patch.js. "Dividend Payout %" is zero from FY22, so the same
//    shift changes nothing that the report uses.
// The Sep-2026 quarter and balance-sheet columns are dropped by the as-of freeze (Q2FY27 results came out after 30-Sep-2026).
const SHARES_POST_BUYBACK = 9.6130997; // crore
const PAT_OWNERS_FY26 = 334.1; // Rs crore (AR FY26 consolidated P&L: Rs3,341 mn attributable to owners)

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'PVRINOX.patch.js: Net Profit = Profit for EPS; FY26 EPS pro forma on 9.613 cr post-buyback shares; Tax % re-aligned. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'];
  const pfe = S.schedules?.['profit-loss']?.['Net Profit']?.['Profit for EPS'];
  if (!pfe) throw new Error('PVRINOX patch: Profit for EPS schedule missing');
  keep.original['profit-loss'] = pl.rows['Net Profit'].slice();
  pl.rows['Net Profit'] = pl.periods.map((p, i) => (p === 'TTM' ? pl.rows['Net Profit'][i] : typeof pfe[p] === 'number' ? pfe[p] : pl.rows['Net Profit'][i]));
  const j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('PVRINOX patch: no Mar 2026 column');
  keep.original.eps = pl.rows['EPS in Rs'].slice();
  pl.rows['Net Profit'][j] = PAT_OWNERS_FY26;
  pl.rows['EPS in Rs'][j] = PAT_OWNERS_FY26 / SHARES_POST_BUYBACK;
  const tx = pl.rows['Tax %']; keep.original.tax = tx.slice();
  pl.rows['Tax %'] = tx.map((v, i) => (i < tx.length - 1 ? tx[i + 1] : v));
  const dp = pl.rows['Dividend Payout %']; if (dp) { keep.original.payout = dp.slice(); pl.rows['Dividend Payout %'] = dp.map((v, i) => (i < dp.length - 1 ? dp[i + 1] : v)); }
  // 4. Shareholding: the as-of freeze keeps Screener's 'Sep 2026' and 'Oct 2026' columns, both filed after 30-Sep-2026: dropped.
  for (const k of ['quarterly', 'yearly']) { const sh = S.shareholding?.[k]; if (!sh?.periods) continue;
    const cut = sh.periods.map((p, i) => (/^(Sep|Oct|Nov|Dec) 2026$|20(2[7-9]|[3-9]\d)$/.test(p) ? i : -1)).filter(i => i >= 0);
    if (!cut.length) continue; const ok = (_, i) => !cut.includes(i);
    sh.periods = sh.periods.filter(ok); for (const r of Object.keys(sh.rows)) sh.rows[r] = sh.rows[r].filter(ok); }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw, SHARES_POST_BUYBACK, PAT_OWNERS_FY26 };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'PVRINOX', 'screener.json'), 'utf8')));
  const pl = S.tables['profit-loss'];
  for (const r of ['Net Profit', 'EPS in Rs', 'Tax %', 'Dividend Payout %']) console.log(r.padEnd(18), pl.rows[r].join(' | '));
}
