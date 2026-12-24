// BRITANNIA: in-memory fix applied by src/model.js on every build (patchRaw); idempotent. Never edit screener.json.
// Net Profit on the attributable basis. Screener's consolidated "Net Profit" is profit BEFORE non-controlling interests
// (FY26 ₹2,537 cr = AR FY26 profit for the year ₹2,537.01 cr) while "EPS in Rs" is after them (owners ₹2,533.49 cr,
// EPS ₹105.18; NCI ₹3.52 cr: minority holders in Britannia's Nepal, Oman, Dubai, Kenya and Egypt subsidiaries). The engine
// infers shares as Net Profit / EPS (24.12 cr instead of 24.087 cr), so we replace the row with Screener's own
// "Profit for EPS" schedule (UPL / TATACHEM / JUBLFOOD precedent). The Bel cheese JV (51%) is equity-accounted, so it
// carries no minority; its loss (FY26 −₹30.09 cr) sits inside Screener's expenses (EBITDA). The Sep-2026 quarter and
// balance-sheet columns in the 26-Nov fetch are dropped by the engine's as-of freeze, not here.
// Q2FY27 results update: Rs4,785 is the 6-Nov-2026 close from Screener's daily series (api/company/553/chart, days=365,
// fetched 22-Dec-2026); inserted so a model as of 6-Nov prices on that day (the weekly series has no 6-Nov point). Points dated
// after an as-of are dropped by src/model.js as usual (HCLTECH.patch.js precedent).
const DAILY = [['2026-11-06', 4785]];
function addDaily(S) {
  const P = S.charts?.price?.Price; if (!P) return;
  for (const [d, v] of DAILY) if (!P.some(p => p[0] === d)) { P.push([d, v]); P.sort((a, b) => (a[0] < b[0] ? -1 : 1)); }
}

function patchRaw(S) {
  addDaily(S);
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'Net Profit rows replaced by Screener "Profit for EPS" (after minorities). Originals below.', fetchedAt: S.fetchedAt, original: {} };
  for (const tab of ['profit-loss', 'quarters']) {
    const T = S.tables?.[tab], pfe = S.schedules?.[tab]?.['Net Profit']?.['Profit for EPS'];
    if (!T || !pfe) throw new Error(`BRITANNIA patch: no Profit for EPS schedule for ${tab}`);
    const row = T.rows['Net Profit'];
    keep.original[tab] = row.slice();
    T.rows['Net Profit'] = T.periods.map((p, i) => (p === 'TTM' ? row[i] : typeof pfe[p] === 'number' ? pfe[p] : row[i]));
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
if (require.main === module) {
  const S = patchRaw(JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'BRITANNIA', 'screener.json'), 'utf8')));
  for (const t of ['profit-loss', 'quarters']) console.log(t, S.tables[t].periods.join(' | '), '\n', S.tables[t].rows['Net Profit'].join(' | '), '\n', S.tables[t].rows['EPS in Rs'].join(' | '));
}
