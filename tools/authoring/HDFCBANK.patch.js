// HDFCBANK: in-memory fix to Screener's STANDALONE data, applied by src/model.js on every build (patchRaw).
// Idempotent; screener.json itself is never edited. Originals kept under S._gamPatch.
// Screener's annual "Tax %" and "Dividend Payout %" rows arrive one column late in this fetch (NHPC.patch.js precedent):
// the value under Mar 2024 (25%) is FY23's, FY24's 14% sits under Mar 2025, and FY26's (22% / 32%) sits under TTM.
// Checked against AR FY26 '10 Year Financial Highlights' (p.238-239): tax FY24 ₹10,083 cr on PBT ₹70,895 cr = 14.2%,
// FY25 23.9%, FY26 21.5%; dividend payout FY21 11.54%, FY22 23.28%, FY23 24.07%, FY24 24.38%, FY25 25.00%, FY26 31.94%.
// Re-aligned by moving each value one column left; FY26 payout set to the AR's 31.94% (rounded 32).
// Usage: node tools/authoring/HDFCBANK.patch.js (prints the check).
const fs = require('fs');
const path = require('path');
const F = path.join(__dirname, '..', '..', 'data', 'raw', 'HDFCBANK', 'screener.json');

// Q2FY27 update (19-Oct-2026): Screener's stored price series is weekly (16-Oct, 23-Oct). The 19-Oct-2026 close of
// ₹712.00 is from Screener's daily series (api/company/1298/chart, days=365, fetched 22-Dec-2026); inserted so a
// model as of 19-Oct prices on that day. Points dated after an as-of are dropped by src/model.js as usual.
const DAILY = [['2026-10-19', 712.0]];
function addDaily(S) {
  const P = S.charts?.price?.Price; if (!P) return;
  for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
}

function patchRaw(S) {
  addDaily(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'HDFCBANK.patch.js: Tax % and Dividend Payout % re-aligned one column left (Screener arrives one year late). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const pl = S.tables['profit-loss'], j = pl.periods.indexOf('Mar 2026');
  if (j < 0) throw new Error('HDFCBANK patch: no Mar 2026 column');
  for (const k of ['Tax %', 'Dividend Payout %']) {
    const r = pl.rows[k]; keep.original[k] = r.slice();
    pl.rows[k] = r.map((v, i) => (i < r.length - 1 ? r[i + 1] : v));
  }
  pl.rows['Dividend Payout %'][j] = 32;
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(fs.readFileSync(F, 'utf8')));
  const pl = S.tables['profit-loss'];
  console.log(pl.periods.slice(-7).join(' '));
  for (const k of ['Tax %', 'Dividend Payout %']) console.log(k, pl.rows[k].slice(-7).join(' '), '| was', S._gamPatch.original[k].slice(-7).join(' '));
}
