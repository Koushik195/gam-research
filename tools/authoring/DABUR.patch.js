// DABUR: in-memory fix applied by src/model.js on every build (patchRaw); idempotent. Never edit screener.json.
// Net Profit on the attributable basis. Screener's consolidated "Net Profit" is profit for the year BEFORE non-controlling
// interests (FY26 ₹1,869 cr = AR FY26 "Net profit for the year" ₹1,868.69 cr) while "EPS in Rs" is the owners' EPS
// (owners ₹1,895.03 cr, basic EPS ₹10.69). Here the minorities ADD to owners' profit: Badshah Masala (51% owned) reports a
// loss after the amortisation of acquired brands pushed down into it (FY26 −₹57.90 cr, 49% = −₹28.37 cr to NCI), partly
// offset by Dabur Nepal's 2.5% minority (+₹2.03 cr): NCI −₹26.34 cr (AR FY26 consolidated note 54). The engine infers shares
// as Net Profit / EPS (175.0 cr instead of the 177.37 cr in issue), so we replace the row with Screener's own "Profit for
// EPS" schedule (UPL / TATACHEM / BRITANNIA precedent). The Sep-2026 quarter and balance-sheet columns in the 26-Nov fetch
// are dropped by the engine's as-of freeze, not here.
// Q2FY27 results update: ₹385.00 is the 5-Nov-2026 close from Screener's daily series (api/company/757/chart, days=90,
// fetched 22-Dec-2026); inserted so a model as of 5-Nov prices on that day (the weekly series has no 5-Nov point). Points
// dated after an as-of are dropped by src/model.js as usual (MARICO.patch.js precedent).
const DAILY = [['2026-11-05', 385.0]];
function addDaily(S) {
  const P = S.charts?.price?.Price; if (!P) return;
  for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
}
function patchRaw(S) {
  addDaily(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (owners\' share). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables?.[tab], pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`DABUR patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  // Cover market value: the engine infers shares as Screener's current Market Cap / Current Price (26-Nov fetch: ₹74,400 cr /
  // ₹418 = 177.99 cr, a post-as-of figure; WORK-SPLIT, OLAELEC precedent). Restate it on the 177.37 cr shares in issue at
  // Mar-2026 (AR FY26 note 20), the last count published before the as-of date.
  const SHARES_ASOF = 177.37, top = S.topRatios || {}, num = s => Number(String(s || '').replace(/[^0-9.\-]/g, ''));
  if (num(top['Current Price']) > 0) { keep.marketCapOriginal = top['Market Cap']; top['Market Cap'] = `₹ ${Math.round(SHARES_ASOF * num(top['Current Price']))} Cr.`; }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'DABUR', 'screener.json'), 'utf8')));
  for (const t of ['profit-loss', 'quarters']) console.log(t, S.tables[t].periods.join(' | '), '\n', S.tables[t].rows['Net Profit'].join(' | '), '\n', S.tables[t].rows['EPS in Rs'].join(' | '));
}
